// Helper function to clean data and remove unnecessary fields for Strapi v5
function cleanData(data) {
  if (!data || typeof data !== 'object') return data;
  
  // Remove unnecessary metadata fields that Strapi v5 always includes
  const fieldsToRemove = [
    'id', 'documentId', 'createdAt', 'updatedAt', 'publishedAt', 'locale',
    'createdBy', 'updatedBy', 'localizations', 'password', 'resetPasswordToken',
    'registrationToken', 'isActive', 'blocked', 'preferedLanguage'
  ];
  
  const cleaned = {};
  
  for (const [key, value] of Object.entries(data)) {
    if (!fieldsToRemove.includes(key)) {
      if (Array.isArray(value)) {
        cleaned[key] = value.map(item => cleanData(item));
      } else if (value && typeof value === 'object' && value !== null) {
        cleaned[key] = cleanData(value);
      } else {
        cleaned[key] = value;
      }
    }
  }
  
  return cleaned;
}

export default {
  async getAggregated(ctx) {
    try {
      console.log('Starting aggregated data fetch...');
      
      // Fetch all content types in parallel for better performance
      // Using Strapi v5 syntax to exclude unnecessary metadata
      const [
        siteConfig,
        brandColors,
        heroSection,
        portfolioSection,
        callToAction,
        aboutSection,
        footerContent,
        services,
        socialLinks
      ] = await Promise.all([
        // Single Types - using v5 syntax with minimal populate to avoid metadata
        strapi.documents('api::site-config.site-config').findMany({ 
          populate: {}
        }).catch(err => {
          console.error('Error fetching site-config:', err);
          return [];
        }),
        strapi.documents('api::brand-colors.brand-color').findMany({ 
          populate: {}
        }).catch(err => {
          console.error('Error fetching brand-colors:', err);
          return [];
        }),
        strapi.documents('api::hero-section.hero-section').findMany({ 
          populate: {
            headingImage: {
              fields: ['url', 'alternativeText', 'caption', 'width', 'height', 'size']
            },
            backgroundMedia: {
              fields: ['url', 'alternativeText', 'caption', 'width', 'height', 'size']
            }
          }
        }).catch(err => {
          console.error('Error fetching hero-section:', err);
          return [];
        }),
        strapi.documents('api::portfolio-section.portfolio-section').findMany({ 
          populate: {
            portfolioImages: {
              fields: ['url', 'alternativeText', 'caption', 'width', 'height', 'size']
            }
          }
        }).catch(err => {
          console.error('Error fetching portfolio-section:', err);
          return [];
        }),
        strapi.documents('api::call-to-action.call-to-action').findMany({ 
          populate: {}
        }).catch(err => {
          console.error('Error fetching call-to-action:', err);
          return [];
        }),
        strapi.documents('api::about-section.about-section').findMany({ 
          populate: {
            imageUrl: {
              fields: ['url', 'alternativeText', 'caption', 'width', 'height', 'size']
            }
          }
        }).catch(err => {
          console.error('Error fetching about-section:', err);
          return [];
        }),
        strapi.documents('api::footer-content.footer-content').findMany({ 
          populate: {
            brandLogo: {
              fields: ['url', 'alternativeText', 'caption', 'width', 'height', 'size']
            }
          }
        }).catch(err => {
          console.error('Error fetching footer-content:', err);
          return [];
        }),
        // Collection Types - using v5 syntax with minimal populate
        strapi.documents('api::services.service').findMany({
          populate: {},
          sort: { createdAt: 'asc' }
        }).catch(err => {
          console.error('Error fetching services:', err);
          return [];
        }),
        strapi.documents('api::social-links.social-link').findMany({
          populate: {},
          sort: { createdAt: 'asc' }
        }).catch(err => {
          console.error('Error fetching social-links:', err);
          return [];
        }),
      ]);

      const response = {
        data: {
          // Single Types (get first item from array in v5) - cleaned for v5
          siteConfig: cleanData(siteConfig?.[0] || {}),
          brandColors: cleanData(brandColors?.[0] || {}),
          heroSection: cleanData(heroSection?.[0] || {}),
          portfolioSection: cleanData(portfolioSection?.[0] || {}),
          callToAction: cleanData(callToAction?.[0] || {}),
          aboutSection: cleanData(aboutSection?.[0] || {}),
          footerContent: cleanData(footerContent?.[0] || {}),
          // Collection Types (return arrays) - cleaned for v5
          services: Array.isArray(services) ? services.map(cleanData) : [],
          socialLinks: Array.isArray(socialLinks) ? socialLinks.map(cleanData) : [],
        },
        meta: {
          timestamp: new Date().toISOString()
        }
      };

      console.log('Final response:', JSON.stringify(response, null, 2));
      ctx.send(response);
    } catch (error) {
      console.error('Aggregated endpoint error:', error);
      ctx.badRequest('Unable to fetch aggregated data', { 
        error: error.message,
        stack: error.stack 
      });
    }
  },
};