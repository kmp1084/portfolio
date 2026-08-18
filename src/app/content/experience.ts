import type { Experience } from './models';

export const experience: Experience[] = [
    {
        company: "TCS – client Google (remote)",
        period: {
            start: "2023-06",
            end: "2026-07"
        },
        roles: [
            {
                title: "Team Lead/Senior Software Engineer",
            }
        ],
        sections: [
            {
                heading: "Global Network Monitoring Platform",
                bullets: [
                    "Built the ingestion layer — a SolarWinds connector plus service layer, DTOs, and JPA persistence — normalizing KPI taxonomies that differed by vendor and device type into a single canonical model.",
                    "Consolidated two commercial monitoring products — each covering half the picture with its own terminology — into a single source of truth spanning thousands of network devices: firewalls, access points, routers, switches, and wireless controllers across global data centers. Served the result as JSON to an Angular dashboard with geographic drill-down and alerting on both thresholds and anomalies.",
                    "Prototyped the platform with one other engineer, then moved into the lead role for its production build-out, directing a cross-functional team of 12 across development, QA, UI/UX, DBAs, and product owners."
                ],
                tech: ["Java", "Spring Boot", "JPA / Hibernate", "SolarWinds API", "REST"]
            },
            {
                heading: "Financial Data Warehouse",
                bullets: [
                    "Developed and maintained daily ETL pipelines that ingested financial data from four business units — YouTube, Google Ads, Google Cloud, and Waymo — into a centralized data warehouse, promoting each pipeline through staged environments to production.",
                ],
                tech: ["Java", "Dremel", "Google SQL", "ETL"]
            }
        ],
        tech: ["Java", "Spring Boot", "JPA / Hibernate", "REST", "Dremel", "Google SQL", "SolarWinds API"],
    },
    {
        company: "VAI",
        industry: "e-commerce",
        location: "Ronkonkoma, NY",
        period: {
            start: "2018-01",
            end: "2023-06"
        },
        roles: [
            {
                title: "Senior Software Engineer",
            }
        ],
        summary: "Customized VAI's base e-commerce product for enterprise clients, owning full-stack delivery on each account. Accounts included dbetances.com, a B2B wholesale portal processing roughly $1M/day in order volume, and nasscoinc.com (B2C).",
        sections: [
            {
                bullets: [
                    "Integrated a SOAP-based Jamaican bank payment API so a wholesale client could transact in both USD and Jamaican dollars, and added PayPal as an alternate tender.",
                    "Built shareable product buying lists with a role-based permission model: account managers shared lists with sales associates, and a user's role determined whether they could edit a list, selectively unshare it, make it private, or delete it.",
                    "Delivered a purchase-order approval workflow: buyers raised POs, supervisors approved or rejected them with automated notification at each step, and approved orders flowed through to the OMS.",
                    "Ran the release path end to end — packaged each client's customizations, produced deployment JARs through the internal build tooling, deployed to production, and supported production stability.",
                ]
            },
        ],
        tech: ["Java", "IBM WebSphere Portal", "Portlets", "JSP", "JavaScript", "IBM DB2", "SOAP"],
    },
    {
        company: "Service Span",
        industry: "healthcare",
        location: "Plainview, NY",
        period: {
            start: "2015-05",
            end: "2018-01"
        },
        roles: [
            {
                title: "Senior Software Developer",
            }
        ],
        summary: "Built reusable UI components in jQuery on top of the DHTMLX library, which gave this healthcare product a desktop-application interface.",
        sections: [
            {
                bullets: [
                    "Implemented an image picker as a jQuery plugin — type-ahead search suggestions, lazy-loaded results, theme-based filtering with remembered preferences, and visibility of images already in use.",
                    "Created a workflow editor as a stateful jQuery UI widget: users composed organizational workflows as a directed graph of nodes joined by arcs, clicking any node to open and edit the business logic behind it.",
                    ]
            },
        ],
        tech: ["JavaScript", "jQuery", "jQuery UI", "DHTMLX", "HTML", "CSS"],
    },
    {
        company: "eBay Enterprise",
        industry: "e-commerce",
        location: "King of Prussia, PA",
        period: {
            start: "2010-05",
            end: "2015-05"
        },
        roles: [
            {
                title: "Software Developer",
            }
        ],
        sections: [
            {
                bullets: [
                    "Instrumented the e-commerce platform eBay Enterprise ran for retail clients including Ralph Lauren, Sony, and Toys R Us, covering product through checkout — client-side tracking backed by server-side work to populate the page data the tags consumed.",
                    "Integrated the platform with Adobe SiteCatalyst (Omniture) and Google Analytics, extending KPI and conversion tracking across client storefronts serving millions of page views a day.",
                    ]
            },
        ],
        tech: ["Java", "Spring", "JSP", "JavaScript", "Adobe SiteCatalyst", "Google Analytics"],
    }]