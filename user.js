document.addEventListener('DOMContentLoaded', function() {
    // Simulate fetching user data
    const userData = {
        name: "John Doe",
        policies: [
            {
                id: 1,
                name: "Auto Insurance Premium",
                provider: "Acme Insurance",
                status: "active",
                renewalDate: "2023-12-15",
                premium: "$45.00/month",
                coverage: "$50,000"
            },
            {
                id: 2,
                name: "Home Insurance Basic",
                provider: "SafeGuard Insurance",
                status: "active",
                renewalDate: "2024-02-20",
                premium: "$85.00/month",
                coverage: "$250,000"
            }
        ],
        claims: [
            {
                id: 101,
                policy: "Auto Insurance Premium",
                date: "2023-10-15",
                status: "pending",
                amount: "$2,500"
            }
        ]
    };
    
    // Populate user info
    const userInfoElements = document.querySelectorAll('.user-info strong');
    userInfoElements.forEach(el => {
        el.textContent = userData.name;
    });
    
    // Populate active policies
    const policyCardsContainer = document.querySelector('.policy-cards');
    if (policyCardsContainer) {
        userData.policies.forEach(policy => {
            const policyCard = document.createElement('div');
            policyCard.className = 'policy-card';
            policyCard.innerHTML = `
                <h3>${policy.name}</h3>
                <p><strong>Provider:</strong> ${policy.provider}</p>
                <p><strong>Status:</strong> <span class="status-badge ${policy.status}">${policy.status}</span></p>
                <p><strong>Renewal Date:</strong> ${policy.renewalDate}</p>
                <p><strong>Premium:</strong> ${policy.premium}</p>
                <p><strong>Coverage:</strong> ${policy.coverage}</p>
                <div class="policy-actions">
                    <button class="btn btn-secondary">View Details</button>
                    <button class="btn btn-tertiary">File Claim</button>
                </div>
            `;
            policyCardsContainer.appendChild(policyCard);
        });
    }
    
    // File claim button functionality
    document.querySelector('.quick-actions .btn-primary')?.addEventListener('click', function() {
        window.location.href = 'claims.html';
    });
    
    // Browse plans button functionality
    document.querySelector('.quick-actions .btn-secondary')?.addEventListener('click', function() {
        window.location.href = 'browse.html';
    });
    
    // Make payment button functionality
    document.querySelector('.quick-actions .btn-tertiary')?.addEventListener('click', function() {
        window.location.href = 'payment.html';
    });
});