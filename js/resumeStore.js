// resumeStore.js - funções para salvar/carregar currículos de usuários
(function(){
    function carregarResumesSalvos() {
        return JSON.parse(localStorage.getItem('resumesSalvos')) || [];
    }

    function salvarResumes(resumes) {
        localStorage.setItem('resumesSalvos', JSON.stringify(resumes));
    }

    function salvarResume(resume) {
        const resumes = carregarResumesSalvos();
        resumes.push(resume);
        salvarResumes(resumes);
    }

    function gerarIdUnico() {
        // tenta usar um contador em localStorage; se não existir, pega maior id dos simulatedResumes + 1
        let next = parseInt(localStorage.getItem('nextResumeId'), 10);
        if (!next || isNaN(next)) {
            let maxId = 0;
            try {
                if (typeof simulatedResumes !== 'undefined' && Array.isArray(simulatedResumes)) {
                    maxId = simulatedResumes.reduce((m, r) => Math.max(m, r.id || 0), 0);
                }
            } catch (e) {
                maxId = 0;
            }
            next = maxId + 1;
        }
        localStorage.setItem('nextResumeId', (next + 1).toString());
        return next;
    }

    window.carregarResumesSalvos = carregarResumesSalvos;
    window.salvarResumes = salvarResumes;
    window.salvarResume = salvarResume;
    window.gerarIdUnico = gerarIdUnico;
})();
