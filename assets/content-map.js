/**
 * Content Map Module - Site Content Sections & Search
 * Manages content partitions, keyword tags, and provides search/filter functionality.
 * @module content-map
 */

/** @constant {string} SITE_URL - Base URL for the site */
const SITE_URL = 'https://jingcai-sports.com';

/** @constant {string} SITE_KEYWORD - Core keyword for the platform */
const SITE_KEYWORD = '竞彩网';

/**
 * Content section data structure
 * @typedef {Object} ContentSection
 * @property {number} id - Unique section identifier
 * @property {string} title - Section display title
 * @property {string} slug - URL-friendly slug
 * @property {string[]} tags - Keyword tags for this section
 * @property {boolean} active - Whether section is currently active
 * @property {number} order - Display order priority
 */

/**
 * Predefined content sections with tags and metadata.
 * Each section represents a major content partition on the site.
 */
const contentSections = [
  {
    id: 1,
    title: '首页推荐',
    slug: 'home-featured',
    tags: [SITE_KEYWORD, '推荐', '热门', '赛事精选'],
    active: true,
    order: 1
  },
  {
    id: 2,
    title: '即时比分',
    slug: 'live-scores',
    tags: [SITE_KEYWORD, '比分', '实时', '赛况'],
    active: true,
    order: 2
  },
  {
    id: 3,
    title: '赛事分析',
    slug: 'match-analysis',
    tags: [SITE_KEYWORD, '分析', '预测', '数据', '专家推荐'],
    active: true,
    order: 3
  },
  {
    id: 4,
    title: '竞彩攻略',
    slug: 'betting-guide',
    tags: [SITE_KEYWORD, '攻略', '技巧', '玩法', '新手'],
    active: true,
    order: 4
  },
  {
    id: 5,
    title: '新闻资讯',
    slug: 'news',
    tags: [SITE_KEYWORD, '新闻', '资讯', '体育', '动态'],
    active: false,
    order: 5
  },
  {
    id: 6,
    title: '数据统计',
    slug: 'statistics',
    tags: [SITE_KEYWORD, '统计', '数据', '走势', '历史'],
    active: true,
    order: 6
  }
];

/**
 * Retrieves all active sections sorted by display order.
 * @returns {ContentSection[]} Active sections array
 */
function getActiveSections() {
  return contentSections
    .filter(section => section.active)
    .sort((a, b) => a.order - b.order);
}

/**
 * Searches content sections by query string, matching against title and tags.
 * Performs case-insensitive partial matching.
 * @param {string} query - The search query
 * @returns {ContentSection[]} Matching sections, sorted by relevance (title match first)
 */
function searchSections(query) {
  if (!query || query.trim() === '') {
    return getActiveSections();
  }

  const lowerQuery = query.toLowerCase().trim();

  const results = contentSections.filter(section => {
    // Check title match
    if (section.title.toLowerCase().includes(lowerQuery)) {
      return true;
    }
    // Check tags match
    return section.tags.some(tag =>
      tag.toLowerCase().includes(lowerQuery)
    );
  });

  // Sort: title matches first, then by order
  return results.sort((a, b) => {
    const aTitleMatch = a.title.toLowerCase().includes(lowerQuery);
    const bTitleMatch = b.title.toLowerCase().includes(lowerQuery);
    if (aTitleMatch && !bTitleMatch) return -1;
    if (!aTitleMatch && bTitleMatch) return 1;
    return a.order - b.order;
  });
}

/**
 * Filters sections by a specific tag keyword.
 * @param {string} tag - Tag to filter by (case-insensitive)
 * @returns {ContentSection[]} Sections containing the specified tag
 */
function filterByTag(tag) {
  if (!tag || tag.trim() === '') {
    return getActiveSections();
  }

  const lowerTag = tag.toLowerCase().trim();

  return contentSections
    .filter(section =>
      section.active &&
      section.tags.some(t => t.toLowerCase().includes(lowerTag))
    )
    .sort((a, b) => a.order - b.order);
}

/**
 * Generates a full URL for a content section based on its slug.
 * @param {string} slug - Section slug
 * @returns {string} Complete URL
 */
function getSectionUrl(slug) {
  return `${SITE_URL}/${slug}`;
}

/**
 * Retrieves all unique tags across all active sections.
 * @returns {string[]} Array of unique tag strings
 */
function getAllTags() {
  const tagSet = new Set();
  contentSections
    .filter(section => section.active)
    .forEach(section => {
      section.tags.forEach(tag => tagSet.add(tag));
    });
  return Array.from(tagSet);
}

// Example usage (uncomment to test):
// console.log('Active sections:', getActiveSections());
// console.log('Search "比分":', searchSections('比分'));
// console.log('Filter by tag "数据":', filterByTag('数据'));
// console.log('Section URL for match-analysis:', getSectionUrl('match-analysis'));
// console.log('All tags:', getAllTags());

// Export for use in other modules (if using modules)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    contentSections,
    getActiveSections,
    searchSections,
    filterByTag,
    getSectionUrl,
    getAllTags
  };
}