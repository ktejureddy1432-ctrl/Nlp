document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and pages
            navLinks.forEach(l => l.classList.remove('active'));
            pages.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding page
            const pageId = this.getAttribute('data-page');
            document.getElementById(pageId).classList.add('active');
        });
    });
    
    // CTA buttons functionality
    const ctaButtons = document.querySelectorAll('.cta-buttons .btn');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const pageId = this.getAttribute('data-page');
            
            // Remove active class from all links and pages
            navLinks.forEach(l => l.classList.remove('active'));
            pages.forEach(p => p.classList.remove('active'));
            
            // Add active class to corresponding link
            document.querySelector(`.nav-link[data-page="${pageId}"]`).classList.add('active');
            
            // Show corresponding page
            document.getElementById(pageId).classList.add('active');
        });
    });
    
    // Theme toggle functionality
    const themeBtn = document.getElementById('theme-btn');
    const body = document.body;
    
    themeBtn.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        
        // Change icon
        const icon = this.querySelector('i');
        if (body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
        
        // Save theme preference
        localStorage.setItem('theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
    });
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeBtn.querySelector('i').classList.remove('fa-moon');
        themeBtn.querySelector('i').classList.add('fa-sun');
    }
    
    // File upload functionality
    const fileInput = document.getElementById('file-upload');
    const fileName = document.getElementById('file-name');
    
    fileInput.addEventListener('change', function() {
        if (this.files.length > 0) {
            fileName.textContent = this.files[0].name;
        } else {
            fileName.textContent = 'No file selected';
        }
    });
    
    // Dataset upload functionality
    const uploadBtn = document.getElementById('upload-btn');
    uploadBtn.addEventListener('click', function() {
        const datasetName = document.getElementById('dataset-name').value;
        const languageCode = document.getElementById('language-code').value;
        const description = document.getElementById('description').value;
        const file = fileInput.files[0];
        
        if (!datasetName || !languageCode || !description || !file) {
            showNotification('Please fill in all fields and select a file', 'warning');
            return;
        }
        
        // Simulate upload process
        this.disabled = true;
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Uploading...';
        
        setTimeout(() => {
            this.disabled = false;
            this.innerHTML = 'Upload Dataset';
            
            // Reset form
            document.getElementById('dataset-name').value = '';
            document.getElementById('language-code').value = '';
            document.getElementById('description').value = '';
            fileInput.value = '';
            fileName.textContent = 'No file selected';
            
            showNotification('Dataset uploaded successfully!', 'success');
            
            // Add new dataset to the list (simulation)
            addNewDataset(datasetName, languageCode, description);
        }, 2000);
    });
    
    // NLP Tools functionality
    const analyzeBtn = document.getElementById('analyze-btn');
    analyzeBtn.addEventListener('click', function() {
        const language = document.getElementById('language-select').value;
        const task = document.getElementById('task-select').value;
        const text = document.getElementById('text-input').value;
        
        if (!text) {
            showNotification('Please enter some text to analyze', 'warning');
            return;
        }
        
        // Simulate analysis
        this.disabled = true;
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
        
        setTimeout(() => {
            this.disabled = false;
            this.innerHTML = 'Analyze Text';
            
            // Display results
            displayResults(language, task, text);
        }, 1500);
    });
    
    // Model training functionality
    const trainBtn = document.getElementById('train-btn');
    trainBtn.addEventListener('click', function() {
        const modelName = document.getElementById('model-name').value;
        const dataset = document.getElementById('dataset-select').value;
        const modelType = document.getElementById('model-type').value;
        const epochs = document.getElementById('epochs').value;
        const batchSize = document.getElementById('batch-size').value;
        
        if (!modelName) {
            showNotification('Please enter a model name', 'warning');
            return;
        }
        
        // Simulate training
        this.disabled = true;
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Training...';
        
        // Show training status
        showTrainingStatus(modelName, dataset, modelType, epochs, batchSize);
        
        // Simulate training completion
        setTimeout(() => {
            this.disabled = false;
            this.innerHTML = 'Start Training';
            
            // Update training status
            updateTrainingStatus('completed');
            showNotification('Model training completed successfully!', 'success');
        }, 5000);
    });
    
    // Helper functions
    function showNotification(message, type) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add to DOM
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Remove after delay
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    function addNewDataset(name, language, description) {
        const datasetList = document.querySelector('.dataset-list');
        const newDataset = document.createElement('div');
        newDataset.className = 'dataset-card';
        newDataset.innerHTML = `
            <div class="dataset-header">
                <h3>${name}</h3>
                <span class="language-tag">${language}</span>
            </div>
            <div class="dataset-info">
                <p><i class="fas fa-file-alt"></i> New dataset</p>
                <p><i class="fas fa-info-circle"></i> ${description}</p>
            </div>
            <div class="dataset-actions">
                <button class="btn btn-primary">Download</button>
                <button class="btn btn-secondary">Details</button>
            </div>
        `;
        
        datasetList.insertBefore(newDataset, datasetList.firstChild);
    }
    
    function displayResults(language, task, text) {
        const resultsContainer = document.getElementById('results-container');
        
        // Simulate different results based on task
        let resultContent = '';
        
        if (task === 'sentiment') {
            const sentiment = Math.random() > 0.5 ? 'Positive' : 'Negative';
            const confidence = (Math.random() * 0.3 + 0.7).toFixed(2);
            
            resultContent = `
                <div class="result-item">
                    <h3>Sentiment Analysis</h3>
                    <div class="result-data">
                        <p><strong>Sentiment:</strong> ${sentiment}</p>
                        <p><strong>Confidence:</strong> ${confidence}</p>
                        <p><strong>Language:</strong> ${getLanguageName(language)}</p>
                    </div>
                </div>
            `;
        } else if (task === 'translation') {
            const translations = {
                'ne': 'This is a simulated translation to Nepali',
                'rw': 'Iyi ni simulesiyoni y\'umusanzu mu Kinyarwanda',
                'sn': 'Chinhu chiri kufanidzwa kuturikira kuShona',
                'yo': 'Eyi ni afimo ayẹwo si Yorùbá'
            };
            
            resultContent = `
                <div class="result-item">
                    <h3>Translation</h3>
                    <div class="result-data">
                        <p><strong>Original:</strong> ${text}</p>
                        <p><strong>Translation:</strong> ${translations[language]}</p>
                        <p><strong>Language:</strong> ${getLanguageName(language)}</p>
                    </div>
                </div>
            `;
        } else if (task === 'ner') {
            resultContent = `
                <div class="result-item">
                    <h3>Named Entity Recognition</h3>
                    <div class="result-data">
                        <p><strong>Entities found:</strong></p>
                        <ul>
                            <li>PERSON: <span class="entity">John Doe</span></li>
                            <li>LOCATION: <span class="entity">New York</span></li>
                            <li>ORGANIZATION: <span class="entity">Tech Corp</span></li>
                        </ul>
                        <p><strong>Language:</strong> ${getLanguageName(language)}</p>
                    </div>
                </div>
            `;
        }
        
        resultsContainer.innerHTML = resultContent;
    }
    
    function showTrainingStatus(modelName, dataset, modelType, epochs, batchSize) {
        const statusContainer = document.getElementById('training-status');
        
        statusContainer.innerHTML = `
            <div class="training-status-item">
                <h3>Training in Progress</h3>
                <div class="status-info">
                    <p><strong>Model:</strong> ${modelName}</p>
                    <p><strong>Dataset:</strong> ${dataset}</p>
                    <p><strong>Type:</strong> ${modelType}</p>
                    <p><strong>Epochs:</strong> ${epochs}</p>
                    <p><strong>Batch Size:</strong> ${batchSize}</p>
                </div>
                <div class="progress-bar">
                    <div class="progress" style="width: 0%"></div>
                </div>
                <div class="status-message">
                    <i class="fas fa-spinner fa-spin"></i> Initializing training...
                </div>
            </div>
        `;
        
        // Simulate progress
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress > 100) progress = 100;
            
            const progressBar = statusContainer.querySelector('.progress');
            progressBar.style.width = `${progress}%`;
            
            const statusMessage = statusContainer.querySelector('.status-message');
            if (progress < 30) {
                statusMessage.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Initializing training...';
            } else if (progress < 70) {
                statusMessage.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Training in progress...';
            } else if (progress < 100) {
                statusMessage.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Finalizing model...';
            } else {
                clearInterval(progressInterval);
            }
        }, 500);
    }
    
    function updateTrainingStatus(status) {
        const statusContainer = document.getElementById('training-status');
        const statusMessage = statusContainer.querySelector('.status-message');
        
        if (status === 'completed') {
            statusMessage.innerHTML = '<i class="fas fa-check-circle"></i> Training completed successfully!';
            statusMessage.style.color = 'var(--success-color)';
        }
    }
    
    function getLanguageName(code) {
        const languages = {
            'ne': 'Nepali',
            'rw': 'Kinyarwanda',
            'sn': 'Shona',
            'yo': 'Yoruba'
        };
        
        return languages[code] || code;
    }
    
    // Add notification styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: white;
            border-radius: 0.5rem;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            padding: 1rem;
            z-index: 1000;
            transform: translateX(120%);
            transition: transform 0.3s ease-in-out;
            max-width: 300px;
        }
        
        body.dark-mode .notification {
            background-color: #1e293b;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification.success {
            border-left: 4px solid var(--success-color);
        }
        
        .notification.warning {
            border-left: 4px solid var(--warning-color);
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        
        .notification i {
            font-size: 1.25rem;
        }
        
        .notification.success i {
            color: var(--success-color);
        }
        
        .notification.warning i {
            color: var(--warning-color);
        }
        
        .result-item {
            background-color: #f8fafc;
            border-radius: 0.5rem;
            padding: 1.5rem;
            margin-bottom: 1rem;
        }
        
        body.dark-mode .result-item {
            background-color: #334155;
        }
        
        .result-item h3 {
            margin-bottom: 1rem;
            color: var(--dark-color);
        }
        
        body.dark-mode .result-item h3 {
            color: #f1f5f9;
        }
        
        .result-data p {
            margin-bottom: 0.5rem;
        }
        
        .entity {
            background-color: #dbeafe;
            color: #1d4ed8;
            padding: 0.125rem 0.375rem;
            border-radius: 0.25rem;
            font-weight: 500;
        }
        
        body.dark-mode .entity {
            background-color: #1e3a8a;
            color: #93c5fd;
        }
        
        .training-status-item h3 {
            margin-bottom: 1rem;
            color: var(--dark-color);
        }
        
        body.dark-mode .training-status-item h3 {
            color: #f1f5f9;
        }
        
        .status-info p {
            margin-bottom: 0.5rem;
        }
        
        .progress-bar {
            height: 8px;
            background-color: #e2e8f0;
            border-radius: 4px;
            margin: 1rem 0;
            overflow: hidden;
        }
        
        body.dark-mode .progress-bar {
            background-color: #334155;
        }
        
        .progress {
            height: 100%;
            background-color: var(--primary-color);
            border-radius: 4px;
            transition: width 0.3s ease-in-out;
        }
        
        .status-message {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: var(--text-color);
        }
        
        body.dark-mode .status-message {
            color: #cbd5e1;
        }
        
        .status-message i {
            color: var(--primary-color);
        }
    `;
    
    document.head.appendChild(style);
});