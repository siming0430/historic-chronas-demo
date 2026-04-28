const fs = require('fs');

let rawData = fs.readFileSync('events.js', 'utf-8');

// Extract the array from the file content
let jsonString = rawData.replace('const historyEvents = ', '').replace(/;\s*$/, '');
// it might not be pure JSON since keys don't have quotes, let's use eval
let events;
eval(`events = ${jsonString}`);

// Function to assign categories
function getCategory(title, desc) {
    const text = (title + ' ' + desc).toLowerCase();
    if (text.includes('war') || text.includes('battle') || text.includes('attack') || text.includes('surrender') || text.includes('fall of') || text.includes('revolution') || text.includes('independence') || text.includes('rebellion') || text.includes('truce') || text.includes('invasion')) {
        return 'Conflict & Politics';
    }
    if (text.includes('discovery') || text.includes('landing') || text.includes('voyage') || text.includes('invention') || text.includes('publication') || text.includes('launch') || text.includes('structure') || text.includes('scientific')) {
        return 'Science & Exploration';
    }
    if (text.includes('empire') || text.includes('dynasty') || text.includes('shogunate') || text.includes('charter') || text.includes('council') || text.includes('act') || text.includes('agreement') || text.includes('conference') || text.includes('restoration') || text.includes('unification') || text.includes('republic') || text.includes('apartheid')) {
        return 'Politics & Empires';
    }
    if (text.includes('eruption') || text.includes('plague') || text.includes('black death') || text.includes('destruction')) {
        return 'Disasters';
    }
    return 'Culture & Religion';
}

events.forEach(e => {
    e.category = getCategory(e.title, e.description);
});

// Sort by category, then year
events.sort((a, b) => {
    if (a.category < b.category) return -1;
    if (a.category > b.category) return 1;
    return a.year - b.year;
});

// Stringify back
let newContent = 'const historyEvents = [\n';
events.forEach((e, idx) => {
    newContent += '    {\n';
    newContent += `        year: ${e.year},\n`;
    newContent += `        title: "${e.title.replace(/"/g, '\\"')}",\n`;
    newContent += `        category: "${e.category}",\n`;
    newContent += `        location: "${e.location.replace(/"/g, '\\"')}",\n`;
    newContent += `        lat: ${e.lat},\n`;
    newContent += `        lng: ${e.lng},\n`;
    newContent += `        description: "${e.description.replace(/"/g, '\\"')}"\n`;
    newContent += '    }' + (idx === events.length - 1 ? '' : ',') + '\n';
});
newContent += '];\n';

fs.writeFileSync('events.js', newContent);
console.log('Done modifying events.js');
