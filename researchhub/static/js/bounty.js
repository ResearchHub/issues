const awardBountyBanner = (bountyCreator) => {
    const banner = document.createElement('div');
    banner.className = 'award-banner';
    banner.textContent = `Awarded bounty to ${bountyCreator}`;
    document.body.appendChild(banner);
}

// Example usage
awardBountyBanner('John Doe');
