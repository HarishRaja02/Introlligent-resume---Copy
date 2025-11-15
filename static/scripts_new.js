function renderLandingPage() {
    const page = document.createElement('div');
    page.className = 'container mx-auto fade-in-up';
    page.appendChild(renderHeader());
    page.innerHTML += `
    <main class="text-center py-16">
    <div class="hero-section">
    <div class="hero-content">
    <h1 class="hero-title text-gray-800 dark:text-gray-100">
    AI-Powered Resume Evaluation for <span class="text-primary-orange">Smarter Hiring</span>
    </h1>
    <p class="hero-subtitle text-gray-600 dark:text-gray-300">
    Upload a resume or connect your Gmail to get an instant AI-powered analysis of your qualifications, skills, and job fit.
    </p>
    
    <div class="mt-8">
        <div class="process-tabs inline-flex mx-auto">
            <div class="process-tab active" data-tab="main-process">Main Process</div>
            <div class="process-tab" data-tab="quick-process">Quick Process</div>
        </div>

        <div id="main-process" class="process-content active mt-6">
            <div class="hero-buttons">
                <button onclick="navigateTo('new_project')" class="btn-primary flex items-center gap-2">
                    <i class="fas fa-plus"></i> New Recruitment
                </button>
                <button onclick="navigateTo('open_project')" class="btn-secondary flex items-center gap-2">
                    <i class="fas fa-folder-open"></i> Open Recruitment
                </button>
            </div>
        </div>

        <div id="quick-process" class="process-content mt-6">
            <div class="hero-buttons">
                <button onclick="navigateTo('upload')" class="btn-primary flex items-center gap-2">
                    <i class="fas fa-upload"></i> Upload Resume
                </button>
                <button onclick="navigateTo('gmail')" class="btn-secondary flex items-center gap-2">
                    <i class="fas fa-envelope"></i> Fetch from Gmail
                </button>
            </div>
        </div>
    </div>
    </div>
    <div class="hero-image-container">
    <img src="https://i.postimg.cc/jq349Dcj/feature.png" alt="Recruiter and candidate" class="recruiter-image">
    </div>
    </div>
    </main>
    `;
    
    page.appendChild(renderFooter());
    
    // Add tab switching functionality
    const tabs = page.querySelectorAll('.process-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            page.querySelectorAll('.process-content').forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and its content
            tab.classList.add('active');
            const contentId = tab.getAttribute('data-tab');
            page.querySelector(`#${contentId}`).classList.add('active');
        });
    });
    
    return page;
}