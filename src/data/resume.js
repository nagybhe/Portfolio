/**
 * Currículo — fonte única.
 *
 * A seção Qualificações e o gerador de PDF leem daqui. Enquanto estes dados
 * viviam dentro do Resume.jsx, qualquer atualização do portfólio deixava o PDF
 * defasado; agora os dois saem do mesmo lugar por construção.
 */

export const experiences = [
    {
        title: 'Quality Analyst (QA) Level II',
        company: 'ArcHIA',
        period: '2026 - 2026',
        location: 'Remota',
        type: 'Tempo integral',
        responsibilities: [
            'Atuação como Quality Analyst Level II em projetos enterprise, garantindo qualidade funcional, técnica e excelência do código-fonte',
            'Planejamento e execução de testes de caixa branca, caixa preta e caixa cinza em conjunto com a equipe de desenvolvimento',
            'Análise de qualidade de código utilizando .NET Core, JavaScript e React',
            'Execução de testes de integração com SQL Server, PostgreSQL e MongoDB',
            'Gerenciamento de issues, pipelines CI/CD e fluxo de qualidade utilizando GitLab',
            'Rastreamento de tarefas, bugs e acompanhamento do fluxo de QA através do Runrun.it',
            'Análise arquitetural e validação estrutural utilizando MDL, UML e Archimate',
            'Execução de testes de performance e carga utilizando K6 e Artillery',
            'Aplicação de BDD, TDD e Gherkin para definição de cenários de testes e critérios de aceite',
            'Automação de testes com Cypress e Playwright para garantir entregas confiáveis e escaláveis',
            'Execução de testes manuais exploratórios e validação de fluxos complexos',
            'Validação de requisitos funcionais e não funcionais junto ao time de produto e desenvolvimento',
            'Colaboração ativa em cerimônias ágeis (Scrum/Kanban) e alinhamento com stakeholders'
        ],
        technologies: ['.NET Core','JavaScript','React','SQL Server','PostgreSQL','MongoDB','GitLab','Runrun.it','MDL','UML','Archimate','Cypress','Playwright','K6','Artillery','BDD','TDD','Gherkin','CI/CD','API Testing']
    },
    {
        title: 'QA Automation Engineer',
        company: 'Freelance',
        period: '2025 - 2026',
        location: 'Remota',
        type: 'Tempo integral',
        responsibilities: [
            'Planejamento e execução de testes funcionais, regressão e integração garantindo qualidade do software',
            'Desenvolvimento e manutenção de testes automatizados com Cypress, Playwright e Robot Framework',
            'Execução de testes de performance e carga utilizando K6 e Artillery',
            'Criação e otimização de pipelines CI/CD integrados ao Jenkins',
            'Aplicação de BDD com Gherkin para definição de cenários e melhoria da rastreabilidade',
            'Acompanhamento do ciclo de vida de bugs, garantindo priorização e correção eficiente',
            'Validação de requisitos funcionais e não funcionais junto ao time de produto e desenvolvimento',
            'Versionamento de testes automatizados e colaboração em revisão de código utilizando Git',
            'Colaboração ativa em cerimônias ágeis (Scrum/Kanban) e alinhamento com stakeholders',
        ],
        technologies: ['Cypress', 'Playwright', 'Robot Framework', 'K6', 'Artillery', 'Jenkins', 'Git', 'BDD', 'Gherkin', 'API Testing']
    },
    {
        title: 'Analista de Requisitos (PO)',
        company: 'MSB Tecnologia',
        period: '2025 - 2025',
        location: 'Híbrido',
        type: 'Tempo integral',
        responsibilities: [
            'Levantamento, análise e gestão de requisitos funcionais e não funcionais',
            'Priorização e refinamento de backlog com foco em valor de negócio',
            'Facilitação de cerimônias ágeis (Scrum, Kanban)',
            'Elaboração de user stories e critérios de aceitação',
            'Facilitação de cerimônias ágeis (Scrum, Kanban)',
            'Modelagem de processos e fluxos (UML, BPMN)',
            'Gestão de demandas e documentação técnica',
            'Comunicação com stakeholders e validação de entregas',
        ],
        technologies: ['Jira', 'Confluence', 'Trello', 'Redmine', 'Lucidchart', 'Visio', 'Scrum', 'Kanban']
    },
    {
        title: 'Automation Developer (RPA)',
        company: 'Tributei',
        period: '2023 - 2025',
        location: 'Híbrido',
        type: 'Tempo integral',
        responsibilities: [
            'Desenvolvimento e manutenção de robôs RPA',
            'Integração com APIs e sistemas legados',
            'Automação de processos fiscais e contábeis',
            'Otimização de performance e monitoramento',
            'Colaboração em arquitetura de soluções'
        ],
        technologies: ['Python', 'ElectroNeek', 'SQL', 'REST APIs', 'Azure']
    },
    {
        title: 'Head Customer Success',
        company: 'Tributei',
        period: '2023 (6 meses)',
        location: 'Híbrido',
        type: 'Tempo integral',
        responsibilities: [
            'Liderança da equipe de Customer Success',
            'Estratégia de retenção e expansão de clientes',
            'Análise de métricas NPS, CSAT e churn rate',
            'Desenvolvimento de processos de onboarding',
            'Gestão de relacionamento com clientes enterprise'
        ],
        technologies: ['CRM', 'Analytics', 'Zendesk', 'Metabase']
    },
    {
        title: 'Customer Support & Success',
        company: 'Tributei',
        period: '2021 - 2023',
        location: 'Híbrido',
        type: 'Tempo integral',
        responsibilities: [
            'Atendimento especializado a clientes',
            'Resolução de problemas técnicos complexos',
            'Treinamento e capacitação de usuários',
            'Documentação de base de conhecimento',
            'Suporte a processos de upsell e cross-sell'
        ],
        technologies: ['Zendesk', 'Intercom', 'Notion', 'Slack']
    }
];

export const education = [
    {
        institution: 'Estácio',
        period: '2025 - 2026',
        course: 'Engenharia de Software',
        type: 'Pós-graduação',
        status: 'Em andamento'
    },
    {
        institution: 'Faculdade de Informática e Administração Paulista (FIAP)',
        period: '2024',
        course: 'Offensive Cyber Security - Red Team Operations',
        type: 'Pós-graduação',
        status: 'Trancado'
    },
    {
        institution: 'Faculdade de Tecnologia do Amapá - Meta',
        period: '2021 - 2024',
        course: 'Sistemas para Internet',
        type: 'Graduação',
        status: 'Concluído'
    }
];

export const certificates = [
    {
        name: 'Orchestrator Admin: Automation Management with ElectroNeek Orchestrator',
        category: 'Desenvolvimento Back-end & Automação'
    },
    {
        name: 'RPA Developer: Automation Development in ElectroNeek Studio Pro',
        category: 'Desenvolvimento Back-end & Automação'
    },
    {
        name: 'DevOps & Agile Culture',
        category: 'Metodologias & Ferramentas QA'
    },
    {
        name: 'Projetos Ágeis com Scrum',
        category: 'Metodologias & Ferramentas QA'
    },
    {
        name: 'Fundamentos em Gestão por OKRs',
        category: 'Metodologias & Ferramentas QA'
    },
    {
        name: 'User Experience',
        category: 'Fundamentos de Desenvolvimento'
    },
    {
        name: 'Conceitos de Responsividade e Experiência do Usuário',
        category: 'Fundamentos de Desenvolvimento'
    },
    {
        name: 'Programação para internet com JavaScript',
        category: 'Fundamentos de Desenvolvimento'
    },
    {
        name: 'Lógica de programação essencial',
        category: 'Fundamentos de Desenvolvimento'
    },
    {
        name: 'Introdução a banco de dados com MySQL & PHPMyAdmin',
        category: 'Desenvolvimento Back-end & Automação'
    },
    {
        name: 'Arquitetura de Sistemas',
        category: 'Desenvolvimento Back-end & Automação'
    },
    {
        name: 'Fundamentos de Arquitetura de Sistemas',
        category: 'Desenvolvimento Back-end & Automação'
    },
    {
        name: 'Cloud Computing & Serverless',
        category: 'Desenvolvimento Back-end & Automação'
    },
    {
        name: 'Fundamentos da Computação em Nuvem',
        category: 'Desenvolvimento Back-end & Automação'
    },
    {
        name: 'Fundamentos do Azure',
        category: 'Desenvolvimento Back-end & Automação'
    },
    {
        name: 'Introdução aos Conceitos de Serverless e Azure Functions',
        category: 'Desenvolvimento Back-end & Automação'
    },
    {
        name: 'Desenvolvimento de software com Azure Static Web Apps e GitHub Actions',
        category: 'Desenvolvimento Back-end & Automação'
    },
    {
        name: 'Linux: A introdução ao sistema operacional',
        category: 'Desenvolvimento Back-end & Automação'
    },
    {
        name: 'Criando um repositório para seus projetos inovadores',
        category: 'Desenvolvimento Back-end & Automação'
    },
    {
        name: 'Engenharia de Software',
        category: 'Qualidade de Software & Testes'
    },
    {
        name: 'Cybersecurity',
        category: 'Qualidade de Software & Testes'
    },
    {
        name: 'Introdução ao Teste de Software',
        category: 'Qualidade de Software & Testes'
    },
    {
        name: 'Quality Assurance (QA) - Automação',
        category: 'Qualidade de Software & Testes'
    },
    {
        name: 'Testes de software',
        category: 'Qualidade de Software & Testes'
    }
];

/** Agrupa os certificados por categoria, preservando a ordem de declaração. */
export const groupCertificatesByCategory = (lista = certificates) =>
    lista.reduce((acc, cert) => {
        (acc[cert.category] ??= []).push(cert);
        return acc;
    }, {});
