// Research Brief - AI-Powered Literature Synthesis
// Script for enhanced interactivity and analytics

console.log('🔬 Research Brief Loaded - AI-Powered Literature Synthesis');

// Track DOI clicks for analytics
document.addEventListener('DOMContentLoaded', () => {
    const doiLinks = document.querySelectorAll('.doi a');
    
    doiLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const doiUrl = link.href;
            console.log(`📖 Accessed DOI: ${doiUrl}`);
            // Track in analytics if available
            if (window.gtag) {
                gtag('event', 'doi_click', {
                    doi_url: doiUrl,
                    timestamp: new Date().toISOString()
                });
            }
        });
    });
    
    // Track page load
    console.log('✅ Document ready - Research brief initialized');
    console.log(`📊 Total citations: ${document.querySelectorAll('.citation-item').length}`);
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Print functionality
function printBrief() {
    window.print();
    console.log('📄 Print dialog opened');
}

// Citation counter
function getCitationCount() {
    return document.querySelectorAll('.citation-item').length;
}

console.log(`🎯 Total research papers cited: ${getCitationCount()}`);

// Export to JSON (for programmatic access)
function exportCitationsJSON() {
    const citations = [];
    document.querySelectorAll('.citation-item').forEach((item, index) => {
        const titleEl = item.querySelector('.citation-title');
        const doiEl = item.querySelector('.doi a');
        citations.push({
            id: index + 1,
            title: titleEl ? titleEl.textContent.trim() : '',
            doi: doiEl ? doiEl.href : '',
            timestamp: new Date().toISOString()
        });
    });
    return JSON.stringify(citations, null, 2);
}

console.log('💾 Function: exportCitationsJSON() available for data export');
