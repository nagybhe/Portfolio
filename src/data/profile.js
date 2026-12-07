/**
 * Perfil — fonte única.
 *
 * A seção Sobre e o gerador de PDF leem daqui. A biografia é modelada como
 * segmentos ({ text, strong }) em vez de string com HTML: a página renderiza os
 * trechos em <strong> e o PDF aplica a fonte em negrito nos mesmos trechos, sem
 * ninguém precisar interpretar markup.
 */

export const profile = {
    name: 'André Nagybhe',
    role: 'QA Engineer & Software Developer',
    headline: 'QA Automation Engineer',
    location: 'Amapá, Macapá, AP',
    email: 'andre.nagybhe.ramos@gmail.com',
    age: '28 Anos',
    photo: '/assets/img/thotos/photo-rounded-circle.webp',
    links: [
        { label: 'GitHub', url: 'https://github.com/nagybhe' },
        {
            label: 'LinkedIn',
            url: 'https://www.linkedin.com/in/andr%C3%A9-nagybhe-153b171b2/'
        },
        { label: 'Portfólio', url: 'https://portfolio-eta-two-51.vercel.app/' }
    ]
};

export const aboutTitle = 'Especialista em Qualidade de Software & QA';

export const bio = [
    [
        { text: 'Formado em ' },
        { text: 'Sistemas para Internet', strong: true },
        { text: ' pela Faculdade Meta e atualmente cursando pós-graduação em ' },
        { text: 'Engenharia de Software', strong: true },
        {
            text: ', com foco em arquitetura de testes, qualidade de software e processos de garantia da qualidade.'
        }
    ],
    [
        { text: 'Minha trajetória em ' },
        { text: 'Customer Success', strong: true },
        {
            text: ' me proporcionou uma visão centrada no usuário final, compreendendo profundamente a importância da qualidade em todas as etapas do ciclo de vida do produto e como bugs impactam a experiência do cliente.'
        }
    ],
    [
        { text: 'Atuo como ' },
        { text: 'Quality Assurance Engineer', strong: true },
        { text: ' com expertise em: ' },
        { text: 'testes manuais e automatizados', strong: true },
        { text: ', ' },
        { text: 'desenvolvimento de frameworks de teste', strong: true },
        { text: ', ' },
        { text: 'integrações via API', strong: true },
        { text: ', e ' },
        { text: 'Quality Analytics', strong: true },
        {
            text: '. Experiência em Pentests White Box e Gray Box para validação de segurança em aplicações.'
        }
    ],
    [
        {
            text: 'Participei de projetos de automação de testes e processos, sempre com foco em confiabilidade, segurança e escalabilidade. Em 2024, conquistei o '
        },
        { text: '1º lugar no Hackathon Gamefica (TITCS)', strong: true },
        { text: ', demonstrando capacidade de inovação e entrega de qualidade sob pressão.' }
    ],
    [
        { text: 'Como ' },
        { text: 'faixa preta em judô e atleta de alto rendimento', strong: true },
        {
            text: ', desenvolvi disciplina, resiliência e pensamento estratégico - habilidades que aplico na metodologia de testes, na antecipação de riscos e na busca constante pela excelência.'
        }
    ]
];

export const specializationsTitle = 'Especializações em QA & Testing';

export const specializations = [
    'QA Engineering',
    'Test Automation',
    'Cypress',
    'Playwright',
    'Selenium WebDriver',
    'Robot Framework',
    'API Testing',
    'Postman',
    'Performance Testing',
    'K6',
    'Artillery',
    'BDD',
    'Gherkin',
    'CI/CD Pipelines',
    'Jenkins',
    'Git',
    'QAOps',
    'Test Strategy',
    'Quality Metrics'
];

/** Junta os segmentos de um parágrafo em texto puro. */
export const paragraphToText = (paragrafo) =>
    paragrafo.map((segmento) => segmento.text).join('');
