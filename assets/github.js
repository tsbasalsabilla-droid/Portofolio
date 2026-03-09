// GitHub API Configuration - Ambil dari REPOSITORI, bukan Projects
const githubUsername = 'tsbasalsabilla-droid';
const githubAPI = `https://api.github.com/users/${githubUsername}/repos`;

// Fetch GitHub Repositories
async function fetchGitHubRepos() {
  try {
    const response = await fetch(githubAPI);
    const repos = await response.json();
    
    // Sort by stars and last updated, get top repos
    const featuredRepos = repos
      .filter(repo => !repo.fork) // Exclude forks
      .sort((a, b) => {
        // Prioritize repos with stars
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        // Then by last updated
        return new Date(b.updated_at) - new Date(a.updated_at);
      })
      .slice(0, 6);
    
    displayGitHubRepos(featuredRepos);
  } catch (error) {
    console.error('Error fetching GitHub repos:', error);
  }
}

// Display GitHub Repositories
function displayGitHubRepos(repos) {
  const projectGrid = document.querySelector('.grid');
  if (!projectGrid) return;
  
  // Tambahkan setelah project yang sudah ada
  repos.forEach((repo, index) => {
    const repoCard = createRepoCard(repo, index + 6); // Mulai dari nomor 6
    projectGrid.appendChild(repoCard);
  });
}

// Create Repository Card
function createRepoCard(repo, number) {
  const card = document.createElement('div');
  card.className = 'card project-card rounded-2xl p-8 flex flex-col min-h-[380px]';
  
  // Determine language color
  const langColors = {
    'JavaScript': 'bg-yellow-500',
    'HTML': 'bg-orange-500',
    'CSS': 'bg-blue-500',
    'PHP': 'bg-purple-500',
    'Python': 'bg-green-500',
    'Dart': 'bg-cyan-500',
    'Java': 'bg-red-500',
    'Go': 'bg-cyan-600',
    'Vue': 'bg-green-600',
    'React': 'bg-blue-600'
  };
  
  const mainLang = repo.language || 'Other';
  const langColor = langColors[mainLang] || 'bg-gray-500';
  
  // Format date
  const date = new Date(repo.updated_at).getFullYear();
  
  // Shorten description if too long
  const description = repo.description 
    ? (repo.description.length > 100 ? repo.description.substring(0, 100) + '...' : repo.description)
    : 'No description available';
  
  card.innerHTML = `
    <div class="pnum">${String(number).padStart(2, '0')}</div>
    <div class="flex items-center justify-between mb-6">
      <span class="fm text-xs text-blue-400 tracking-wider uppercase">GitHub</span>
      <div class="w-2 h-2 bg-blue-400 rounded-full adp"></div>
    </div>
    <h3 class="font-semibold text-white text-xl mb-3">${repo.name}</h3>
    <p class="text-gray-500 text-sm leading-relaxed flex-1 mb-6">${description}</p>
    <div class="flex items-center justify-between pt-4 border-t border-white/5">
      <div class="flex flex-wrap gap-2">
        <span class="stag">${mainLang}</span>
        ${repo.stargazers_count > 0 ? `<span class="stag">⭐ ${repo.stargazers_count}</span>` : ''}
        ${repo.forks_count > 0 ? `<span class="stag">🔀 ${repo.forks_count}</span>` : ''}
      </div>
      <span class="fm text-xs text-gray-700">${date}</span>
    </div>
    <div class="mt-4 pt-4 border-t border-white/5">
      <a href="${repo.html_url}" target="_blank" class="text-purple-400 hover:text-purple-300 text-sm fm transition-colors flex items-center gap-2">
        View Repository <span>→</span>
      </a>
    </div>
  `;
  
  return card;
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  fetchGitHubRepos();
});
