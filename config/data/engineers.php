<?php

return json_decode(<<<'JSON'
{
    "engineerGroups": [
        {
            "en": "Full Stack & DevOps Engineers",
            "ar": "مهندسو Full Stack وDevOps",
            "links": [
                {
                    "slug": "python-developers",
                    "en": "Hire Python Developers",
                    "ar": "توظيف مطوري Python"
                },
                {
                    "slug": "devops-developers",
                    "en": "Hire DevOps Developers",
                    "ar": "توظيف مهندسي DevOps"
                },
                {
                    "slug": "react-js-developers",
                    "en": "Hire React JS Developers",
                    "ar": "توظيف مطوري React JS"
                }
            ]
        },
        {
            "en": "Mobile App Engineers",
            "ar": "مهندسو تطبيقات الجوال",
            "links": [
                {
                    "slug": "flutter-developers",
                    "en": "Hire Flutter Developers",
                    "ar": "توظيف مطوري Flutter"
                },
                {
                    "slug": "react-native-developers",
                    "en": "Hire React Native Developers",
                    "ar": "توظيف مطوري React Native"
                },
                {
                    "slug": "android-developers",
                    "en": "Hire Android Developers",
                    "ar": "توظيف مطوري Android"
                }
            ]
        },
        {
            "en": "Web Applications",
            "ar": "تطبيقات الويب",
            "links": [
                {
                    "slug": "ruby-on-rails-developers",
                    "en": "Hire Ruby on Rails Developers",
                    "ar": "توظيف مطوري Ruby on Rails"
                },
                {
                    "slug": "django-developers",
                    "en": "Hire Django Developers",
                    "ar": "توظيف مطوري Django"
                },
                {
                    "slug": "go-lang-developers",
                    "en": "Hire Go Developers",
                    "ar": "توظيف مطوري Go"
                }
            ]
        }
    ],
    "engineers": [
        {
            "slug": "machine-learning-engineers",
            "icon": "sparkles",
            "group": "AI & Data Engineers",
            "title": "Machine Learning Engineers",
            "titleAr": "مهندسو تعلم الآلة",
            "short": "Build, evaluate and deploy machine learning systems that solve practical business problems.",
            "shortAr": "بناء وتقييم ونشر أنظمة تعلم الآلة لحل تحديات الأعمال الفعلية.",
            "overview": "Bring machine learning into production with engineers who can work across data preparation, model development, evaluation and deployment. We match the team to your use case and existing platform.",
            "overviewAr": "أدخل تعلم الآلة إلى بيئة الإنتاج مع مهندسين يعملون على إعداد البيانات وتطوير النماذج وتقييمها ونشرها. نختار الفريق وفق حالة الاستخدام والمنصة الحالية لديك.",
            "capabilities": [
                "Model development and evaluation",
                "Feature engineering and data pipelines",
                "Model serving and monitoring",
                "Computer vision and NLP applications"
            ],
            "capabilitiesAr": [
                "تطوير النماذج وتقييمها",
                "هندسة الخصائص وخطوط البيانات",
                "تقديم النماذج ومراقبتها",
                "تطبيقات الرؤية الحاسوبية ومعالجة اللغة"
            ],
            "technologies": [
                "Python",
                "PyTorch",
                "TensorFlow",
                "scikit-learn",
                "MLflow"
            ]
        },
        {
            "slug": "data-scientist-engineers",
            "icon": "database",
            "group": "AI & Data Engineers",
            "title": "Data Scientists",
            "titleAr": "علماء البيانات",
            "short": "Turn business data into useful analysis, forecasts and data products.",
            "shortAr": "تحويل بيانات الأعمال إلى تحليلات وتوقعات ومنتجات بيانات مفيدة.",
            "overview": "Add analytical capacity to your team for discovery, experimentation and decision support. Our data scientists help organize questions, validate assumptions and communicate results in ways stakeholders can act on.",
            "overviewAr": "عزز فريقك بالتحليل والاستكشاف والتجارب ودعم القرار. يساعدك علماء البيانات على تنظيم الأسئلة والتحقق من الفرضيات وعرض النتائج بطريقة عملية لأصحاب القرار.",
            "capabilities": [
                "Exploratory and statistical analysis",
                "Forecasting and predictive models",
                "Experiment design and measurement",
                "Data visualization and stakeholder reporting"
            ],
            "capabilitiesAr": [
                "التحليل الاستكشافي والإحصائي",
                "التنبؤ والنماذج التحليلية",
                "تصميم التجارب وقياس النتائج",
                "تصور البيانات وإعداد التقارير"
            ],
            "technologies": [
                "Python",
                "SQL",
                "Pandas",
                "Jupyter",
                "Power BI"
            ]
        },
        {
            "slug": "python-developers",
            "icon": "code",
            "group": "Full Stack & DevOps Engineers",
            "title": "Python Developers",
            "titleAr": "مطورو Python",
            "short": "Ship backend services, APIs and automation with maintainable Python code.",
            "shortAr": "تطوير خدمات خلفية وواجهات API وأتمتة باستخدام Python قابل للصيانة.",
            "overview": "Extend your delivery team with Python developers for backend products, integrations, data workflows and automation. Engineers work within your code review and release practices from the start.",
            "overviewAr": "عزز فريق التطوير بمطوري Python للأنظمة الخلفية والتكاملات وتدفقات البيانات والأتمتة، مع الالتزام بممارسات مراجعة الكود والإصدار لديك.",
            "capabilities": [
                "Backend APIs and service development",
                "Django, FastAPI and Flask applications",
                "Data processing and integrations",
                "Testing, performance and maintenance"
            ],
            "capabilitiesAr": [
                "واجهات API وخدمات خلفية",
                "تطبيقات Django وFastAPI وFlask",
                "معالجة البيانات والتكاملات",
                "الاختبارات والأداء والصيانة"
            ],
            "technologies": [
                "Python",
                "Django",
                "FastAPI",
                "PostgreSQL",
                "Redis"
            ]
        },
        {
            "slug": "devops-developers",
            "icon": "server",
            "group": "Full Stack & DevOps Engineers",
            "title": "DevOps Engineers",
            "titleAr": "مهندسو DevOps",
            "short": "Improve delivery pipelines, infrastructure reliability and cloud operations.",
            "shortAr": "تحسين مسارات التسليم وموثوقية البنية التحتية وعمليات السحابة.",
            "overview": "Bring in DevOps expertise to make releases repeatable, infrastructure observable and cloud usage easier to manage. We can support a defined migration, a platform improvement or ongoing collaboration with your engineers.",
            "overviewAr": "أضف خبرة DevOps لجعل الإصدارات قابلة للتكرار والبنية التحتية قابلة للمراقبة واستخدام السحابة أسهل في الإدارة، لمشروع نقل أو تحسين منصة أو تعاون مستمر.",
            "capabilities": [
                "CI/CD pipeline design and automation",
                "Cloud infrastructure and Infrastructure as Code",
                "Containers, orchestration and deployment",
                "Monitoring, incident readiness and optimization"
            ],
            "capabilitiesAr": [
                "تصميم وأتمتة مسارات CI/CD",
                "البنية السحابية والبنية ككود",
                "الحاويات والتنظيم والنشر",
                "المراقبة والاستعداد للحوادث والتحسين"
            ],
            "technologies": [
                "AWS",
                "Docker",
                "Kubernetes",
                "Terraform",
                "GitHub Actions"
            ]
        },
        {
            "slug": "react-js-developers",
            "icon": "layout",
            "group": "Full Stack & DevOps Engineers",
            "title": "React JS Developers",
            "titleAr": "مطورو React JS",
            "short": "Build responsive web products and interfaces with a reusable React foundation.",
            "shortAr": "بناء منتجات وواجهات ويب متجاوبة بهندسة React قابلة لإعادة الاستخدام.",
            "overview": "Add frontend engineers who can turn product requirements and design systems into accessible, production-ready React applications. They collaborate with backend, design and QA roles to keep delivery moving.",
            "overviewAr": "أضف مهندسي واجهات يحولون متطلبات المنتج وأنظمة التصميم إلى تطبيقات React متاحة وجاهزة للإنتاج، بالتعاون مع فرق الخلفية والتصميم وضمان الجودة.",
            "capabilities": [
                "Reusable React components and application architecture",
                "Responsive interfaces and accessibility",
                "API integration and state management",
                "Frontend testing and performance tuning"
            ],
            "capabilitiesAr": [
                "مكونات React قابلة لإعادة الاستخدام",
                "واجهات متجاوبة وإمكانية الوصول",
                "تكامل API وإدارة الحالة",
                "اختبارات الواجهة وتحسين الأداء"
            ],
            "technologies": [
                "React",
                "TypeScript",
                "Next.js",
                "Redux",
                "Jest"
            ]
        },
        {
            "slug": "flutter-developers",
            "icon": "smartphone",
            "group": "Mobile App Engineers",
            "title": "Flutter Developers",
            "titleAr": "مطورو Flutter",
            "short": "Create polished cross-platform mobile apps from a shared Flutter codebase.",
            "shortAr": "إنشاء تطبيقات جوال متقنة ومتعددة المنصات باستخدام Flutter.",
            "overview": "Hire Flutter developers to build and evolve iOS and Android applications with shared product logic and carefully adapted platform experiences. Engineers can join at discovery, implementation or ongoing feature delivery.",
            "overviewAr": "استعن بمطوري Flutter لبناء تطبيقات iOS وAndroid وتطويرها بمنطق مشترك وتجربة تراعي كل منصة. يمكن للمهندسين الانضمام في الاستكشاف أو التنفيذ أو تطوير الميزات.",
            "capabilities": [
                "Cross-platform app architecture",
                "Custom UI and native integrations",
                "API, authentication and offline workflows",
                "Store preparation and release support"
            ],
            "capabilitiesAr": [
                "هندسة تطبيقات متعددة المنصات",
                "واجهات مخصصة وتكاملات أصلية",
                "واجهات API والمصادقة والعمل دون اتصال",
                "إعداد المتاجر ودعم النشر"
            ],
            "technologies": [
                "Flutter",
                "Dart",
                "Firebase",
                "REST APIs",
                "Git"
            ]
        },
        {
            "slug": "react-native-developers",
            "icon": "smartphone",
            "group": "Mobile App Engineers",
            "title": "React Native Developers",
            "titleAr": "مطورو React Native",
            "short": "Deliver iOS and Android features using React Native and shared product expertise.",
            "shortAr": "تطوير ميزات iOS وAndroid باستخدام React Native وخبرة مشتركة بالمنتج.",
            "overview": "Extend your mobile team with React Native developers who build maintainable app features, connect platform services and support a reliable release cycle across both stores.",
            "overviewAr": "عزز فريق الجوال بمطوري React Native لبناء ميزات قابلة للصيانة وربط خدمات المنصات ودعم دورة إصدار موثوقة على المتجرين.",
            "capabilities": [
                "Cross-platform application development",
                "Native modules and device integrations",
                "Mobile API and data workflows",
                "Automated testing and store releases"
            ],
            "capabilitiesAr": [
                "تطوير تطبيقات متعددة المنصات",
                "الوحدات الأصلية وتكامل الأجهزة",
                "واجهات الجوال وتدفقات البيانات",
                "الاختبارات الآلية وإصدارات المتاجر"
            ],
            "technologies": [
                "React Native",
                "TypeScript",
                "Expo",
                "Firebase",
                "Detox"
            ]
        },
        {
            "slug": "android-developers",
            "icon": "smartphone",
            "group": "Mobile App Engineers",
            "title": "Android Developers",
            "titleAr": "مطورو Android",
            "short": "Build native Android applications designed for real devices and users.",
            "shortAr": "تطوير تطبيقات Android أصلية مصممة للأجهزة والمستخدمين الفعليين.",
            "overview": "Add native Android expertise for new applications, complex device features or modernization of an existing product. Our engineers focus on stability, clear architecture and an experience that works across device sizes.",
            "overviewAr": "أضف خبرة Android الأصلية للتطبيقات الجديدة وميزات الأجهزة المعقدة أو تحديث منتج قائم، مع التركيز على الاستقرار والهندسة الواضحة ودعم أحجام الأجهزة المختلفة.",
            "capabilities": [
                "Native Android app architecture",
                "Kotlin development and Android APIs",
                "Device, location and notification features",
                "Testing, performance and Play Store releases"
            ],
            "capabilitiesAr": [
                "هندسة تطبيقات Android الأصلية",
                "تطوير Kotlin وواجهات Android",
                "ميزات الجهاز والموقع والإشعارات",
                "الاختبارات والأداء والنشر على Play Store"
            ],
            "technologies": [
                "Kotlin",
                "Jetpack Compose",
                "Android SDK",
                "Room",
                "Firebase"
            ]
        },
        {
            "slug": "ruby-on-rails-developers",
            "icon": "code",
            "group": "Web Applications",
            "title": "Ruby on Rails Developers",
            "titleAr": "مطورو Ruby on Rails",
            "short": "Develop and maintain robust web products with Ruby on Rails.",
            "shortAr": "تطوير وصيانة منتجات ويب موثوقة باستخدام Ruby on Rails.",
            "overview": "Bring Ruby on Rails developers into your team to deliver product features, improve application foundations and connect external services. We focus on readable code, dependable tests and releases that fit your workflow.",
            "overviewAr": "أضف مطوري Ruby on Rails لفريقك لتطوير ميزات المنتج وتحسين أساس التطبيق وربط الخدمات الخارجية، مع التركيز على كود واضح واختبارات موثوقة وإصدارات تناسب سير العمل.",
            "capabilities": [
                "Rails applications and API development",
                "Database design and query optimization",
                "Background jobs and third-party integrations",
                "Automated tests and ongoing upgrades"
            ],
            "capabilitiesAr": [
                "تطبيقات Rails وتطوير API",
                "تصميم قواعد البيانات وتحسين الاستعلامات",
                "المهام الخلفية وتكامل الخدمات",
                "الاختبارات الآلية والتحديثات المستمرة"
            ],
            "technologies": [
                "Ruby",
                "Rails",
                "PostgreSQL",
                "Redis",
                "RSpec"
            ]
        },
        {
            "slug": "django-developers",
            "icon": "code",
            "group": "Web Applications",
            "title": "Django Developers",
            "titleAr": "مطورو Django",
            "short": "Build secure, scalable web applications and APIs with Django.",
            "shortAr": "بناء تطبيقات ويب وواجهات API آمنة وقابلة للتوسع باستخدام Django.",
            "overview": "Hire Django developers to build data-backed web applications, business platforms and APIs. Engineers can help design application structure, integrate existing systems and keep quality high as the product grows.",
            "overviewAr": "استعن بمطوري Django لبناء تطبيقات ويب ومنصات أعمال وواجهات API تعتمد على البيانات، مع تصميم بنية التطبيق وربط الأنظمة والحفاظ على الجودة مع النمو.",
            "capabilities": [
                "Django applications and REST APIs",
                "Authentication, permissions and admin workflows",
                "Data modeling and integrations",
                "Testing, security and performance improvements"
            ],
            "capabilitiesAr": [
                "تطبيقات Django وواجهات REST API",
                "المصادقة والصلاحيات ولوحات الإدارة",
                "نمذجة البيانات والتكاملات",
                "الاختبارات والأمان وتحسين الأداء"
            ],
            "technologies": [
                "Python",
                "Django",
                "Django REST Framework",
                "PostgreSQL",
                "Celery"
            ]
        },
        {
            "slug": "go-lang-developers",
            "icon": "code",
            "group": "Web Applications",
            "title": "Go Developers",
            "titleAr": "مطورو Go",
            "short": "Create efficient backend services and APIs with Go.",
            "shortAr": "إنشاء خدمات خلفية وواجهات API فعالة باستخدام Go.",
            "overview": "Add Go engineering capacity for backend services, distributed systems and performance-sensitive APIs. We help build clear service boundaries, observable deployments and code that is straightforward to support.",
            "overviewAr": "عزز فريقك بخبرة Go للخدمات الخلفية والأنظمة الموزعة وواجهات API التي تتطلب أداءً عاليًا، مع حدود واضحة للخدمات ونشر قابل للمراقبة وكود يسهل دعمه.",
            "capabilities": [
                "Go backend and microservice development",
                "Concurrent processing and service integration",
                "API design and data persistence",
                "Profiling, testing and production readiness"
            ],
            "capabilitiesAr": [
                "تطوير خدمات Go والأنظمة المصغرة",
                "المعالجة المتزامنة وربط الخدمات",
                "تصميم API وحفظ البيانات",
                "تحليل الأداء والاختبارات والجاهزية للإنتاج"
            ],
            "technologies": [
                "Go",
                "gRPC",
                "PostgreSQL",
                "Docker",
                "Kubernetes"
            ]
        }
    ],
    "engineerHiringProcess": {
        "en": [
            {
                "title": "Share your needs",
                "text": "Tell us about the role, skills, team and delivery goals."
            },
            {
                "title": "Meet candidates",
                "text": "Review relevant profiles and speak with engineers before deciding."
            },
            {
                "title": "Start collaborating",
                "text": "Agree on onboarding, communication and the first milestones."
            }
        ],
        "ar": [
            {
                "title": "شارك احتياجاتك",
                "text": "أخبرنا عن الدور والمهارات والفريق وأهداف التسليم."
            },
            {
                "title": "تعرّف على المرشحين",
                "text": "راجع الملفات المناسبة وتحدث مع المهندسين قبل الاختيار."
            },
            {
                "title": "ابدأ التعاون",
                "text": "اتفق على التهيئة والتواصل والمراحل الأولى للعمل."
            }
        ]
    }
}
JSON, true, 512, JSON_THROW_ON_ERROR);
