"use strict";

const TRANSLATIONS = {"en":{"common.skip":"Skip to main content","common.menu":"Open menu","common.navAbout":"About Us","common.navServices":"Services","common.navChina":"China Logistics","common.navConsulting":"Consulting","common.navThreeDay":"3-Day Service","common.navContact":"Contact","common.home":"Home","common.ctaTitle":"Need a logistics solution tailored to your business?","common.ctaDesc":"We design an optimized transport strategy around your cargo, schedule and business needs.","common.ctaButton":"Contact Us","common.footerDesc":"We manage sea and air freight, China consolidation, customs clearance and logistics consulting as one connected flow.","common.footerMenu":"Quick Menu","common.footerSupport":"Support","common.footerPrivacy":"Privacy Policy","common.footerLang":"Support in Korean · English · Chinese","index.kicker":"Sea, Air, China Service, Strategic Consulting","index.title":"Connecting the Flow of Global Logistics","index.desc":"With decades of experience, we responsibly manage every stage—from sea and air transport to inland China connections, customs clearance and risk response.","index.serviceButton":"View Services","index.contactButton":"Contact Us","index.badge":"DAY CHINA TO KOREA","index.servicesEyebrow":"Core Services","index.servicesTitle":"One Connected Flow, from Transport to Customs","index.servicesDesc":"Explore each service page for coverage, operating details and process information.","index.allServices":"View All Services","index.seaTitle":"Sea & Air Logistics","index.seaLead":"Experience makes the difference","index.seaDesc":"Built on accumulated know-how and global route operations, we manage cargo responsibly from departure to arrival.","index.seaBullet1":"Worldwide FCL and LCL ocean freight","index.seaBullet2":"Door-to-door service","index.seaBullet3":"Multimodal transport across the Americas, Asia and Europe","index.seaAlt":"Container vessel at sea","index.chinaTitle":"China Consolidation","index.chinaLead":"Local operations require real field experience","index.chinaDesc":"We manage the complex export flow from Yiwu handling and Shandong loading through arrival in Incheon.","index.chinaBullet1":"Yiwu consolidation","index.chinaBullet2":"Linyi consolidation","index.chinaBullet3":"Stable schedules based on Shandong ferry routes","index.chinaAlt":"China logistics warehouse","index.consultTitle":"Logistics Consulting","index.consultLead":"Expertise creates the flow","index.consultDesc":"With practical knowledge of logistics and customs, we set the direction before clearance begins.","index.consultBullet1":"Logistics operations","index.consultBullet2":"Certification and quarantine","index.consultBullet3":"FTA Certificate of Origin","index.consultBullet4":"Customs clearance","index.consultAlt":"Logistics consulting meeting","index.threeTitle":"China → Korea 3-Day Service","index.yiwuTitle":"Yiwu Consolidation","index.yiwuDesc":"Yiwu pickup → Incheon/Pyeongtaek arrival (3 days)","index.linyiTitle":"Linyi Consolidation","index.linyiDesc":"Linyi pickup → Pyeongtaek arrival (3 days)","index.southTitle":"South China Cargo","index.southDesc":"Guangzhou · Dongguan · Shenzhen → Weihai by truck (2 days)","index.shandongTitle":"Shandong: Weihai · Rizhao","index.shandongDesc":"Arrival in Incheon/Pyeongtaek (3 days)","index.routeDetail":"View Route Details","index.stat1Label":"Global Transport Network","index.stat1Note":"Connections to major markets worldwide","index.stat2Label":"China Partner Network","index.stat2Note":"Coverage across key cities and ports","index.stat3Label":"Project Experience","index.stat3Note":"Operating experience across industries","index.stat4Label":"On-Time Schedule Reliability","index.stat4Note":"Stable transport execution","index.globalEyebrow":"Global Communication","index.globalTitle":"Korean · English · Chinese Support","index.globalDesc":"Multilingual consultation and operational support keep communication with overseas partners clear and efficient.","index.langKo":"Korean","about.eyebrow":"Company","about.heroTitle":"BNC Sea & Air Logistics","about.heroDesc":"We turn complex international logistics into a clear, reliable flow through field experience and accountable operations.","about.imageAlt":"Global sea and air freight operations","about.introEyebrow":"Who We Are","about.introTitle":"We Read Every Logistics Variable and Design a Stable Flow","about.introP1":"BNC Sea & Air provides integrated sea and air freight, China consolidation, customs clearance and supply-chain consulting.","about.introP2":"From schedules and capacity to local handling, certification and clearance, we check the hidden variables that protect our customers’ time and cost.","about.bullet1":"Integrated sea, air and multimodal transport management","about.bullet2":"China local operations connected to Korean arrivals","about.bullet3":"Practical consulting that starts before customs clearance","about.quote":"“Beyond transport, we manage the flow so your business keeps moving.”","about.quoteSub":"BNC SEA&AIR","about.valuesEyebrow":"Our Principles","about.valuesTitle":"Three Principles Behind the Way We Work","about.valuesDesc":"We identify field issues quickly, recommend executable alternatives and stay responsible through the result.","about.value1Title":"Field First","about.value1Desc":"We make decisions based on actual operations and route conditions, not documents alone.","about.value2Title":"Clear Communication","about.value2Desc":"Korean, English and Chinese support keeps schedules and issues moving quickly.","about.value3Title":"Accountable Execution","about.value3Desc":"We manage the full flow from planning through arrival and follow-up.","services.eyebrow":"Sea & Air Logistics","services.heroTitle":"Sea & Air Logistics","services.heroDesc":"From cargo departure to final arrival, decades of transport experience guide every stage.","services.imageAlt":"Container vessel in ocean freight service","services.introEyebrow":"Experience Makes the Difference","services.introTitle":"Experience Makes the Difference","services.introP1":"Backed by decades of accumulated transport know-how and global route operating experience, we manage every stage from departure to arrival with responsibility.","services.introP2":"Our sea and air freight services consider every hidden variable, including schedule control, vessel and air capacity, transshipment and risk response.","services.bullet1":"Worldwide FCL and LCL ocean freight","services.bullet2":"Door-to-door service from origin to destination","services.bullet3":"Global multimodal service across the Americas, Asia and Europe","services.scopeEyebrow":"Service Scope","services.scopeTitle":"Transport Modes Matched to Your Cargo","services.scopeDesc":"We review volume, schedule, cost and cargo characteristics to recommend the most practical transport combination.","services.fclTitle":"FCL Ocean Freight","services.fclDesc":"We secure reliable vessel space and schedules for full-container cargo.","services.lclTitle":"LCL Cargo","services.lclDesc":"We consolidate smaller shipments efficiently while balancing cost and lead time.","services.doorTitle":"Door to Door","services.doorDesc":"We manage inland transport, loading, customs and final delivery as one multimodal process.","services.airTitle":"Air Freight","services.airDesc":"For urgent and high-value cargo, we secure air capacity and connected transport.","services.processEyebrow":"Process","services.processTitle":"One Team Manages the Journey from Start to Arrival","services.step1Title":"Cargo Analysis","services.step1Desc":"We review commodity, volume, schedule, destination and regulatory requirements.","services.step2Title":"Transport Design","services.step2Desc":"We propose sea, air and inland combinations together with cost options.","services.step3Title":"Shipment Operation","services.step3Desc":"We manage capacity, documents, departure schedules and exceptions.","services.step4Title":"Arrival Management","services.step4Desc":"We share progress through customs clearance and final delivery.","china.eyebrow":"China Consolidation","china.heroTitle":"China Logistics Service","china.heroDesc":"From Yiwu and Linyi pickup to Shandong loading and arrival in Korea, our local operating experience connects every step.","china.imageAlt":"Local logistics warehouse in China","china.introEyebrow":"Local Operations","china.introTitle":"China Logistics Is Built on Understanding the Field","china.introP1":"We manage complex export procedures as one flow—from local handling in Yiwu to loading in Shandong and arrival in Incheon.","china.introP2":"Our local operating experience minimizes schedule delays and unnecessary cost, then connects arrival in Korea to customs clearance and delivery.","china.bullet1":"Yiwu pickup · Shandong loading · Incheon/Pyeongtaek arrival","china.bullet2":"Linyi pickup · Rizhao loading · Pyeongtaek arrival","china.bullet3":"Stable schedules based on Shandong ferry routes","china.routesEyebrow":"China Routes","china.routesTitle":"Main Pickup and Loading Routes","china.routesDesc":"We combine inland pickup with Shandong ferry routes for fast and stable schedules.","china.threeDayLink":"View 3-Day Service","china.yiwuTitle":"Yiwu Consolidation","china.threeDays":"3 Days","china.yiwuStart":"Yiwu Pickup","china.yiwuEnd":"Incheon / Pyeongtaek","china.yiwuDesc":"Cargo collected in Yiwu is connected to Korea through loading in Shandong.","china.linyiTitle":"Linyi Consolidation","china.linyiStart":"Linyi Pickup","china.linyiEnd":"Pyeongtaek Arrival","china.linyiDesc":"Linyi pickup is connected to Rizhao loading and transport to Pyeongtaek.","china.southTitle":"South China Cargo","china.twoDays":"2 Days","china.southStart":"Guangzhou · Dongguan · Shenzhen","china.southEnd":"Weihai","china.southDesc":"Cargo from South China is trucked to Weihai and connected to ferry service.","china.shandongTitle":"Shandong Ferry","china.shandongStart":"Weihai · Rizhao","china.shandongEnd":"Incheon / Pyeongtaek","china.shandongDesc":"Stable Korea-bound schedules operate through major Shandong ports.","china.processEyebrow":"Operation Flow","china.processTitle":"From Local China Operations to Arrival in Korea","china.step1Title":"Local Pickup","china.step1Desc":"Cargo from each supplier is collected at a designated warehouse.","china.step2Title":"Inspection & Packing","china.step2Desc":"Quantity and condition are checked and prepared for loading.","china.step3Title":"Shandong Loading","china.step3Desc":"Trucking and ferry schedules are coordinated for loading.","china.step4Title":"Arrival in Korea","china.step4Desc":"After arrival in Incheon or Pyeongtaek, cargo is connected to clearance and delivery.","consulting.eyebrow":"Strategic Supply Chain Consulting","consulting.heroTitle":"Logistics Consulting","consulting.heroDesc":"Before freight cost and customs risk occur, we provide practical direction.","consulting.imageAlt":"Supply-chain and logistics consulting","consulting.introEyebrow":"Practical Consulting","consulting.introTitle":"Movement Is Routine. Creating the Flow Takes Expertise.","consulting.introP1":"Transport is visible, but cost and risk often arise where they cannot be seen.","consulting.introP2":"With broad knowledge of logistics and customs operations, we provide practical consulting that sets direction before clearance begins.","consulting.bullet1":"Transport mode and cost-saving recommendations","consulting.bullet2":"Advance review of certification and quarantine requirements","consulting.bullet3":"Origin rules, HS code and customs guidance","consulting.scopeEyebrow":"Consulting Areas","consulting.scopeTitle":"From Before Clearance to Post-Operation Review","consulting.scopeDesc":"Rather than reacting after a problem occurs, we inspect the structure before it begins.","consulting.opsTitle":"Logistics Operations","consulting.opsDesc":"We recommend transport methods, routes and cost-saving options based on cargo and schedule.","consulting.ops1":"Transport mode comparison","consulting.ops2":"Lead-time and cost analysis","consulting.certTitle":"Certification & Quarantine","consulting.certDesc":"We review mandatory certification and quarantine requirements by commodity in advance.","consulting.cert1":"Required certification review","consulting.cert2":"Quarantine document preparation","consulting.ftaTitle":"FTA C/O","consulting.ftaDesc":"We advise on origin criteria and potential duty savings from a practical perspective.","consulting.fta1":"Rules of origin","consulting.fta2":"Duty-saving options","consulting.customsTitle":"Customs Clearance","consulting.customsDesc":"We reduce risk through HS classification and review of declaration and clearance procedures.","consulting.customs1":"HS code classification","consulting.customs2":"Customs procedure advice","consulting.processEyebrow":"Consulting Process","consulting.processTitle":"A Process for Building Executable Answers","consulting.step1Title":"Current-State Review","consulting.step1Desc":"We review the current transport structure, cost, commodity and customs issues.","consulting.step2Title":"Risk Analysis","consulting.step2Desc":"We assess certification, quarantine, origin, HS code and schedule variables.","consulting.step3Title":"Alternative Design","consulting.step3Desc":"We compare cost and lead time to propose practical options.","consulting.step4Title":"Operational Support","consulting.step4Desc":"We support issues that arise during transport and customs clearance.","threeDay.eyebrow":"3-Day China to Korea Service","threeDay.heroTitle":"China → Korea 3-Day Transport Service","threeDay.heroDesc":"A fast and stable solution connecting inland China pickup, Shandong loading and arrival in Korea.","threeDay.routesEyebrow":"Route Overview","threeDay.routesTitle":"From Major Chinese Production Hubs to Korea","threeDay.routesDesc":"We build the optimal route around pickup location and port, then share progress as one connected flow.","threeDay.yiwuTitle":"Yiwu Consolidation","threeDay.threeDays":"3 Days","threeDay.yiwuStart":"Yiwu Pickup","threeDay.yiwuEnd":"Incheon / Pyeongtaek Arrival","threeDay.yiwuDesc":"Cargo from the Yiwu area is collected and connected to Korea through Shandong ferry routes.","threeDay.linyiTitle":"Linyi Consolidation","threeDay.linyiStart":"Linyi Pickup","threeDay.linyiEnd":"Pyeongtaek Arrival","threeDay.linyiDesc":"Cargo is picked up in Linyi, loaded in Rizhao and transported to Pyeongtaek.","threeDay.southTitle":"South China Cargo","threeDay.twoDays":"2 Days","threeDay.southStart":"Guangzhou · Dongguan · Shenzhen","threeDay.southEnd":"Arrival in Weihai","threeDay.southDesc":"Cargo from southern production hubs is moved to Weihai by trucking service.","threeDay.shandongTitle":"Shandong → Korea","threeDay.shandongStart":"Weihai · Rizhao","threeDay.shandongEnd":"Incheon / Pyeongtaek Arrival","threeDay.shandongDesc":"Stable ferry schedules connect major Shandong ports to Korea.","threeDay.flowEyebrow":"Fast & Connected","threeDay.flowTitle":"Fast Transport Starts with Connected Planning","threeDay.flowP1":"When pickup, trucking, loading and arrival are handled separately, delays and extra cost can occur at any stage.","threeDay.flowP2":"BNC Sea & Air integrates local China handling, Shandong ferry routes and Korean arrival operations to manage lead time.","threeDay.notice":"The stated transit times are general operating targets and may vary depending on origin, commodity, customs, weather and carrier schedules.","threeDay.mapLabel":"CHINA → KOREA","threeDay.processEyebrow":"3-Day Flow","threeDay.processTitle":"Operating Flow from Pickup to Arrival","threeDay.step1Title":"Local Pickup","threeDay.step1Desc":"Cargo is collected from Yiwu, Linyi and southern production hubs.","threeDay.step2Title":"Move to Shandong","threeDay.step2Desc":"Trucking connects cargo to Weihai, Qingdao or Rizhao loading points.","threeDay.step3Title":"Ferry Loading","threeDay.step3Desc":"Documents and loading are completed according to the booked schedule.","threeDay.step4Title":"Arrival in Korea","threeDay.step4Desc":"After arrival in Incheon or Pyeongtaek, cargo is connected to clearance and delivery.","contact.eyebrow":"Contact","contact.heroTitle":"Logistics Consultation","contact.heroDesc":"Share your cargo details and schedule, and we will review the most suitable transport direction.","contact.infoEyebrow":"Let’s Connect","contact.infoTitle":"Let’s Find the Right Logistics Solution for Your Business","contact.infoDesc":"Send us origin, destination, commodity, volume and target schedule for review by our team.","contact.phoneLabel":"Main Phone","contact.phoneValue":"Phone number to be added","contact.emailLabel":"Email","contact.emailValue":"Email address to be added","contact.addressLabel":"Address","contact.addressValue":"Business address to be added","contact.formTitle":"Inquiry Details","contact.formDesc":"Please fill in the required fields. Your inquiry will be delivered to our team by email.","contact.nameLabel":"Name / Company","contact.namePlaceholder":"Your name or company","contact.emailFormLabel":"Email","contact.emailPlaceholder":"name@example.com","contact.phoneFormLabel":"Phone","contact.phonePlaceholder":"Phone number","contact.serviceLabel":"Service of Interest","contact.selectPlaceholder":"Please select","contact.serviceSeaAir":"Sea & Air Logistics","contact.routeLabel":"Origin / Destination","contact.routePlaceholder":"Example: Yiwu, China → Incheon","contact.messageLabel":"Cargo and Inquiry Details","contact.messagePlaceholder":"Enter commodity, quantity, weight, target schedule and other details.","contact.submit":"Send Inquiry","contact.formNote":"We will review your inquiry and get back to you as soon as possible.","contact.consentLabel":"I agree to the collection and use of personal information (required)","contact.consentView":"View","contact.sending":"Sending…","contact.success":"Your inquiry has been sent. We will contact you shortly.","contact.error":"Sending failed. Please try again later or contact us by phone/email.","contact.notConfigured":"The inquiry form is not connected yet. Please contact us by phone or email.","contact.consentRequired":"Please agree to the collection and use of personal information.","privacy.eyebrow":"Privacy","privacy.heroTitle":"Privacy Policy","privacy.heroDesc":"How BNC SEA&AIR collects, uses and protects personal information.","location.eyebrow":"Location","location.title":"Directions","location.naver":"Naver Map","location.kakao":"Kakao Map","location.google":"Google Maps","location.desc":"Visit us on the 12th floor of Star Valley in Gasan Digital Complex (G-Valley), Seoul.","location.copy":"Copy address","location.copied":"Copied","location.subwayTitle":"Subway","location.subwayDesc":"Get off at Gasan Digital Complex Station (Lines 1 & 7) and head toward Digital-ro 9-gil.","location.carTitle":"By car","location.carDesc":"Search “Gasan Star Valley” or the address in your navigation app. Please call ahead to check parking availability.","location.contactTitle":"Call before visiting"},"zh":{"common.skip":"跳转到主要内容","common.menu":"打开菜单","common.navAbout":"公司介绍","common.navServices":"服务","common.navChina":"中国物流","common.navConsulting":"物流咨询","common.navThreeDay":"3日运输服务","common.navContact":"联系我们","common.home":"首页","common.ctaTitle":"需要适合贵司的定制物流方案吗？","common.ctaDesc":"我们将根据货物、时效和业务需求设计更合适的运输方案。","common.ctaButton":"立即咨询","common.footerDesc":"将海运、空运、中国集运、清关与物流咨询整合为一体化流程进行管理。","common.footerMenu":"快捷菜单","common.footerSupport":"客户支持","common.footerPrivacy":"隐私政策","common.footerLang":"支持 한국어 · English · 中文","index.kicker":"海运、空运、中国物流、战略咨询","index.title":"连接全球物流的每一段流动","index.desc":"凭借数十年的经验与专业能力，我们负责管理从海空运输、中国内陆衔接到清关与风险应对的全过程。","index.serviceButton":"查看服务","index.contactButton":"联系我们","index.badge":"天 中国至韩国","index.servicesEyebrow":"核心服务","index.servicesTitle":"从运输到清关，一体化衔接","index.servicesDesc":"可在各服务详情页查看服务范围、运营方式与流程。","index.allServices":"查看全部服务","index.seaTitle":"海运 · 空运","index.seaLead":"最终体现的是经验差异","index.seaDesc":"依托长期积累的运输经验与全球航线运营能力，从出运到到达全程负责管理。","index.seaBullet1":"全球 FCL、LCL 海运","index.seaBullet2":"门到门服务","index.seaBullet3":"覆盖美洲、亚洲、欧洲的海空联运","index.seaAlt":"海上集装箱船","index.chinaTitle":"中国集运服务","index.chinaLead":"理解现场才能做好中国物流","index.chinaDesc":"从义乌现场操作、山东装船到仁川入港，将复杂出口流程统一管理。","index.chinaBullet1":"义乌集运","index.chinaBullet2":"临沂集运","index.chinaBullet3":"基于山东轮渡航线的稳定船期","index.chinaAlt":"中国物流仓库","index.consultTitle":"物流咨询服务","index.consultLead":"专业能力决定物流流向","index.consultDesc":"基于对物流与海关业务的理解，在清关前就明确可执行的方向。","index.consultBullet1":"物流运营","index.consultBullet2":"认证与检疫","index.consultBullet3":"FTA 原产地证","index.consultBullet4":"海关清关","index.consultAlt":"物流咨询会议","index.threeTitle":"中国 → 韩国 3日运输服务","index.yiwuTitle":"义乌集运","index.yiwuDesc":"义乌集货 → 仁川/平泽入港（3天）","index.linyiTitle":"临沂集运","index.linyiDesc":"临沂集货 → 平泽入港（3天）","index.southTitle":"中国南部货物","index.southDesc":"广州 · 东莞 · 深圳 → 威海，卡车运输（2天）","index.shandongTitle":"山东省 威海 · 日照","index.shandongDesc":"仁川/平泽入港（3天）","index.routeDetail":"查看航线详情","index.stat1Label":"全球运输网络","index.stat1Note":"连接全球主要市场","index.stat2Label":"中国当地合作网络","index.stat2Note":"覆盖主要城市与港口","index.stat3Label":"项目运营经验","index.stat3Note":"覆盖多种行业的执行经验","index.stat4Label":"准班率可靠性","index.stat4Note":"稳定执行运输计划","index.globalEyebrow":"全球沟通","index.globalTitle":"支持 한국어 · English · 中文","index.globalDesc":"通过多语言咨询与实务支持，帮助海外合作伙伴顺畅沟通。","index.langKo":"韩语","about.eyebrow":"公司介绍","about.heroTitle":"BNC 海运航空","about.heroDesc":"以现场经验和负责的运营，将复杂的国际物流转化为清晰、稳定的流程。","about.imageAlt":"全球海运与空运业务","about.introEyebrow":"关于我们","about.introTitle":"读懂物流中的每个变量，设计稳定的供应链流向","about.introP1":"BNC 海运航空综合提供海运、空运、中国集运、清关及供应链咨询服务。","about.introP2":"从船期、舱位、当地操作到认证与清关，我们检查看不见的变量，守护客户的时间与成本。","about.bullet1":"海运、空运与多式联运一体化管理","about.bullet2":"中国当地运营与韩国入港衔接","about.bullet3":"从清关前开始的实务型咨询","about.quote":"“不止运输，更管理业务持续运转所需的物流流向。”","about.quoteSub":"BNC SEA&AIR","about.valuesEyebrow":"我们的原则","about.valuesTitle":"BNC 的三项工作原则","about.valuesDesc":"快速掌握现场问题，提出可执行方案，并对结果负责到底。","about.value1Title":"现场优先","about.value1Desc":"不只看文件，更根据实际操作与航线条件做出判断。","about.value2Title":"清晰沟通","about.value2Desc":"提供韩语、英语、中文支持，及时共享日程与问题。","about.value3Title":"负责执行","about.value3Desc":"从方案制定到到港及后续处理，全流程统一管理。","services.eyebrow":"海运与空运","services.heroTitle":"海运 · 空运","services.heroDesc":"从货物出运到最终到达，以数十年的运输经验负责管理每个环节。","services.imageAlt":"海运中的集装箱船","services.introEyebrow":"经验决定差异","services.introTitle":"最终体现的是经验差异","services.introP1":"凭借数十年积累的运输经验和全球航线运营能力，我们对货物从出运到到达的全过程负责。","services.introP2":"在船期管理、船舶与空运舱位、转运及风险应对等看不见的变量上，也进行细致管理。","services.bullet1":"全球 FCL、LCL 海运","services.bullet2":"从出发地到目的地的门到门服务","services.bullet3":"覆盖美洲、亚洲、欧洲的全球多式联运","services.scopeEyebrow":"服务范围","services.scopeTitle":"根据货物特性选择运输方式","services.scopeDesc":"综合货量、时效、成本与品类特点，提出更现实的运输组合。","services.fclTitle":"FCL 整柜海运","services.fclDesc":"为整柜货物安排稳定舱位与船期。","services.lclTitle":"LCL 拼箱货物","services.lclDesc":"高效拼箱小批量货物，平衡成本与运输时效。","services.doorTitle":"门到门","services.doorDesc":"统一管理内陆运输、装船、清关与末端配送。","services.airTitle":"空运","services.airDesc":"为紧急及高价值货物安排空运舱位与衔接运输。","services.processEyebrow":"服务流程","services.processTitle":"从开始到到达，由同一团队管理","services.step1Title":"货物分析","services.step1Desc":"确认品类、货量、时效、目的地与监管要求。","services.step2Title":"运输设计","services.step2Desc":"提出海运、空运、内陆运输组合及费用方案。","services.step3Title":"出运运营","services.step3Desc":"管理舱位、文件、出运日程及异常情况。","services.step4Title":"到达管理","services.step4Desc":"持续共享清关与最终配送进度。","china.eyebrow":"中国集运","china.heroTitle":"中国物流服务","china.heroDesc":"从义乌、临沂集货到山东装船与韩国入港，以现场运营经验连接每个环节。","china.imageAlt":"中国当地物流仓库","china.introEyebrow":"当地运营","china.introTitle":"中国物流是理解现场的经验领域","china.introP1":"从义乌现场操作到山东装船、仁川入港，将复杂出口流程整合为一体化管理。","china.introP2":"依托当地运营经验，减少日程延误与不必要成本，并衔接韩国到港后的清关与配送。","china.bullet1":"义乌集货 · 山东装船 · 仁川/平泽入港","china.bullet2":"临沂集货 · 日照装船 · 平泽入港","china.bullet3":"基于山东轮渡航线的稳定船期","china.routesEyebrow":"中国航线","china.routesTitle":"主要集货与装船路线","china.routesDesc":"结合中国内陆集货与山东轮渡航线，运营快速稳定的运输计划。","china.threeDayLink":"查看3日运输服务","china.yiwuTitle":"义乌集运","china.threeDays":"3天","china.yiwuStart":"义乌集货","china.yiwuEnd":"仁川 / 平泽","china.yiwuDesc":"义乌集货后经山东装船连接韩国。","china.linyiTitle":"临沂集运","china.linyiStart":"临沂集货","china.linyiEnd":"平泽入港","china.linyiDesc":"临沂集货衔接日照装船并运往平泽。","china.southTitle":"中国南部货物","china.twoDays":"2天","china.southStart":"广州 · 东莞 · 深圳","china.southEnd":"威海","china.southDesc":"中国南部货物通过卡车运输至威海并衔接轮渡。","china.shandongTitle":"山东轮渡","china.shandongStart":"威海 · 日照","china.shandongEnd":"仁川 / 平泽","china.shandongDesc":"以山东主要港口为基础，稳定运营赴韩船期。","china.processEyebrow":"运营流程","china.processTitle":"从中国现场到韩国到港","china.step1Title":"当地集货","china.step1Desc":"将各供应商货物集中到指定仓库。","china.step2Title":"验货与包装","china.step2Desc":"确认数量与外观，并按装船条件进行作业。","china.step3Title":"山东装船","china.step3Desc":"衔接卡车与轮渡船期完成装船。","china.step4Title":"韩国入港","china.step4Desc":"仁川或平泽到港后衔接清关与末端配送。","consulting.eyebrow":"战略供应链咨询","consulting.heroTitle":"物流咨询服务","consulting.heroDesc":"在运费与清关风险发生之前，提供实务型方向。","consulting.imageAlt":"供应链与物流咨询","consulting.introEyebrow":"实务型咨询","consulting.introTitle":"运输是日常，创造流向需要专业","consulting.introP1":"运输看得见，但成本与风险往往发生在看不见的地方。","consulting.introP2":"基于对物流与海关业务的全面理解，在清关前就提供明确方向的实务型物流咨询。","consulting.bullet1":"运输方式与降本方案建议","consulting.bullet2":"提前检查必要认证与检疫要求","consulting.bullet3":"原产地规则、HS 编码与清关咨询","consulting.scopeEyebrow":"咨询领域","consulting.scopeTitle":"从清关前到运营后的全程支持","consulting.scopeDesc":"不是问题发生后才处理，而是在开始前检查整体结构。","consulting.opsTitle":"物流运营","consulting.opsDesc":"根据货物与时效，建议运输方式、路线和降本方案。","consulting.ops1":"运输方式比较","consulting.ops2":"时效与成本分析","consulting.certTitle":"认证与检疫","consulting.certDesc":"按品类提前确认必要认证与检疫要求。","consulting.cert1":"必要认证审查","consulting.cert2":"检疫文件准备","consulting.ftaTitle":"FTA 原产地证","consulting.ftaDesc":"从实务角度咨询原产地标准与关税节省空间。","consulting.fta1":"原产地规则","consulting.fta2":"关税节省方案","consulting.customsTitle":"海关清关","consulting.customsDesc":"通过 HS 编码分类及申报、清关流程审查降低风险。","consulting.customs1":"HS 编码分类","consulting.customs2":"清关流程咨询","consulting.processEyebrow":"咨询流程","consulting.processTitle":"形成可执行答案的过程","consulting.step1Title":"现状诊断","consulting.step1Desc":"确认现有运输结构、成本、品类与清关问题。","consulting.step2Title":"风险分析","consulting.step2Desc":"检查认证、检疫、原产地、HS 编码和时效变量。","consulting.step3Title":"方案设计","consulting.step3Desc":"比较成本与时效，提出可执行方案。","consulting.step4Title":"实务支持","consulting.step4Desc":"共同应对运输与清关过程中出现的问题。","threeDay.eyebrow":"中国至韩国3日运输","threeDay.heroTitle":"中国 → 韩国 3日运输服务","threeDay.heroDesc":"连接中国内陆集货、山东装船与韩国入港的快速稳定运输方案。","threeDay.routesEyebrow":"路线概览","threeDay.routesTitle":"从中国主要生产地到韩国","threeDay.routesDesc":"根据集货地点与装船港制定合适路线，并统一共享全过程进度。","threeDay.yiwuTitle":"义乌集运","threeDay.threeDays":"3天","threeDay.yiwuStart":"义乌集货","threeDay.yiwuEnd":"仁川 / 平泽入港","threeDay.yiwuDesc":"义乌地区货物集货后，通过山东轮渡航线连接韩国。","threeDay.linyiTitle":"临沂集运","threeDay.linyiStart":"临沂集货","threeDay.linyiEnd":"平泽入港","threeDay.linyiDesc":"临沂集货后经日照装船运往平泽。","threeDay.southTitle":"中国南部货物","threeDay.twoDays":"2天","threeDay.southStart":"广州 · 东莞 · 深圳","threeDay.southEnd":"到达威海","threeDay.southDesc":"南部生产地货物通过卡车运输服务运至威海。","threeDay.shandongTitle":"山东 → 韩国","threeDay.shandongStart":"威海 · 日照","threeDay.shandongEnd":"仁川 / 平泽入港","threeDay.shandongDesc":"从山东主要港口稳定运营赴韩轮渡船期。","threeDay.flowEyebrow":"快速衔接","threeDay.flowTitle":"快速运输始于一体化衔接设计","threeDay.flowP1":"如果集货、卡车、装船与入港分别管理，任何环节都可能产生延误和额外费用。","threeDay.flowP2":"BNC 海运航空将中国当地操作、山东轮渡航线与韩国到港业务整合管理，以控制整体时效。","threeDay.notice":"所示运输天数为一般运营参考，可能因出发地、品类、清关、天气及船公司船期而变化。","threeDay.mapLabel":"中国 → 韩国","threeDay.processEyebrow":"3日运输流程","threeDay.processTitle":"从集货到入港的运营流程","threeDay.step1Title":"当地集货","threeDay.step1Desc":"在义乌、临沂及南部生产地进行集货。","threeDay.step2Title":"转运至山东","threeDay.step2Desc":"通过卡车运输衔接威海、青岛或日照装船点。","threeDay.step3Title":"轮渡装船","threeDay.step3Desc":"按照预订船期完成文件与装船作业。","threeDay.step4Title":"韩国入港","threeDay.step4Desc":"仁川或平泽到港后衔接清关与配送。","contact.eyebrow":"联系我们","contact.heroTitle":"物流咨询","contact.heroDesc":"请提供货物信息与所需时效，我们将评估更合适的运输方向。","contact.infoEyebrow":"保持联系","contact.infoTitle":"一起寻找适合贵司的物流方案","contact.infoDesc":"请发送出发地、目的地、品类、货量与期望时效，由负责人进行评估。","contact.phoneLabel":"代表电话","contact.phoneValue":"待填写联系电话","contact.emailLabel":"电子邮箱","contact.emailValue":"待填写邮箱地址","contact.addressLabel":"地址","contact.addressValue":"待填写公司地址","contact.formTitle":"咨询内容","contact.formDesc":"请填写必填项。您的咨询将通过邮件发送给我们的负责人。","contact.nameLabel":"姓名 / 公司名","contact.namePlaceholder":"请输入姓名或公司名","contact.emailFormLabel":"电子邮箱","contact.emailPlaceholder":"name@example.com","contact.phoneFormLabel":"联系电话","contact.phonePlaceholder":"请输入联系电话","contact.serviceLabel":"感兴趣的服务","contact.selectPlaceholder":"请选择","contact.serviceSeaAir":"海运 · 空运","contact.routeLabel":"出发地 / 目的地","contact.routePlaceholder":"例如：中国义乌 → 仁川","contact.messageLabel":"货物与咨询内容","contact.messagePlaceholder":"请输入品类、数量、重量、期望时效等信息。","contact.submit":"发送咨询","contact.formNote":"我们会尽快确认您的咨询并与您联系。","contact.consentLabel":"同意收集和使用个人信息（必选）","contact.consentView":"查看","contact.sending":"发送中…","contact.success":"咨询已发送，我们会尽快与您联系。","contact.error":"发送失败，请稍后再试或通过电话/邮件联系我们。","contact.notConfigured":"咨询表单尚未连接，请通过电话或邮件联系我们。","contact.consentRequired":"请同意收集和使用个人信息。","privacy.eyebrow":"Privacy","privacy.heroTitle":"隐私政策","privacy.heroDesc":"BNC 海运航空如何收集、使用和保护个人信息。","location.eyebrow":"Location","location.title":"交通指南","location.naver":"Naver 地图","location.kakao":"Kakao 地图","location.google":"谷歌地图","location.desc":"欢迎莅临首尔加山数码园区（G-Valley）Star Valley 12层。","location.copy":"复制地址","location.copied":"已复制","location.subwayTitle":"地铁","location.subwayDesc":"乘坐1号线、7号线至加山数码园区站下车，向数码路9街方向步行。","location.carTitle":"自驾","location.carDesc":"在导航中搜索“加山 Star Valley”或输入地址。停车事宜请提前致电确认。","location.contactTitle":"来访前请联系"}};
const PAGE_TITLES = {"ko":{"home":"비앤씨 해운항공 | 글로벌 물류 솔루션","about":"회사소개 | 비앤씨 해운항공","services":"해운·항공운송 | 비앤씨 해운항공","china":"중국 물류 | 비앤씨 해운항공","consulting":"물류 컨설팅 | 비앤씨 해운항공","three-day":"중국→한국 3일 운송 | 비앤씨 해운항공","contact":"문의하기 | 비앤씨 해운항공"},"en":{"home":"BNC Sea & Air | Global Logistics Solutions","about":"About Us | BNC Sea & Air","services":"Sea & Air Logistics | BNC Sea & Air","china":"China Logistics | BNC Sea & Air","consulting":"Logistics Consulting | BNC Sea & Air","three-day":"China to Korea 3-Day Service | BNC Sea & Air","contact":"Contact | BNC Sea & Air"},"zh":{"home":"BNC 海运航空 | 全球物流方案","about":"公司介绍 | BNC 海运航空","services":"海运·空运 | BNC 海运航空","china":"中国物流 | BNC 海运航空","consulting":"物流咨询 | BNC 海运航空","three-day":"中国至韩国3日运输 | BNC 海运航空","contact":"联系我们 | BNC 海运航空"}};
const BRAND = {
  ko: { name: "비앤씨 해운항공", subtitle: "BNC Sea & Air Logistics", footer: "assets/images/logo-ko-white.svg", footerAlt: "비앤씨 해운항공" },
  en: { name: "BNC SEA&AIR", subtitle: "Global Logistics Solutions", footer: "assets/images/logo-en-white.svg", footerAlt: "BNC SEA&AIR" },
  zh: { name: "BNC 海运航空", subtitle: "Global Logistics Solutions", footer: "assets/images/logo-en-white.svg", footerAlt: "BNC 海运航空" }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function safeStorageGet(key) {
  try { return window.localStorage.getItem(key); } catch (error) { return null; }
}

function safeStorageSet(key, value) {
  try { window.localStorage.setItem(key, value); } catch (error) { /* storage may be unavailable in local preview/private mode */ }
}

function cacheOriginalContent() {
  $$('[data-i18n]').forEach((el) => {
    if (!el.dataset.originalText) el.dataset.originalText = el.textContent.trim();
  });
  $$('[data-i18n-alt]').forEach((el) => {
    if (!el.dataset.originalAlt) el.dataset.originalAlt = el.getAttribute('alt') || '';
  });
  $$('[data-i18n-placeholder]').forEach((el) => {
    if (!el.dataset.originalPlaceholder) el.dataset.originalPlaceholder = el.getAttribute('placeholder') || '';
  });
}

function translatedValue(language, key, fallback) {
  if (language === 'ko') return fallback;
  return TRANSLATIONS[language]?.[key] ?? fallback;
}

function applyLanguage(language) {
  const lang = ['ko', 'en', 'zh'].includes(language) ? language : 'ko';
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  safeStorageSet('bnc-language', lang);

  $$('[data-i18n]').forEach((el) => {
    el.textContent = translatedValue(lang, el.dataset.i18n, el.dataset.originalText || el.textContent);
  });
  $$('[data-i18n-alt]').forEach((el) => {
    el.setAttribute('alt', translatedValue(lang, el.dataset.i18nAlt, el.dataset.originalAlt || ''));
  });
  $$('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', translatedValue(lang, el.dataset.i18nPlaceholder, el.dataset.originalPlaceholder || ''));
  });

  const brand = BRAND[lang];
  $$('[data-brand-name]').forEach((el) => { el.textContent = brand.name; });
  $$('[data-brand-subtitle]').forEach((el) => { el.textContent = brand.subtitle; });
  $$('.footer-logo').forEach((img) => { img.src = brand.footer; img.alt = brand.footerAlt; });
  $$('.lang-button').forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  const page = document.body.dataset.page || 'home';
  document.title = PAGE_TITLES[lang]?.[page] || PAGE_TITLES.ko[page] || 'BNC SEA&AIR';
}

function setupLanguageSwitchers() {
  $$('.lang-button').forEach((button) => {
    button.addEventListener('click', () => {
      applyLanguage(button.dataset.lang);
      closeMenu();
    });
  });
}

function openMenu() {
  document.body.classList.add('menu-open');
  const toggle = $('[data-menu-toggle]');
  if (toggle) toggle.setAttribute('aria-expanded', 'true');
}

function closeMenu() {
  document.body.classList.remove('menu-open');
  const toggle = $('[data-menu-toggle]');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
}

function setupMenu() {
  const toggle = $('[data-menu-toggle]');
  if (!toggle) return;
  toggle.addEventListener('click', () => document.body.classList.contains('menu-open') ? closeMenu() : openMenu());
  $$('.site-nav a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
}

function setActiveNavigation() {
  const page = document.body.dataset.page;
  $$('[data-nav]').forEach((link) => {
    const active = link.dataset.nav === page;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function setupReveal() {
  const items = $$('.reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
  items.forEach((item) => observer.observe(item));
}

let toastTimer;
function showToast(message) {
  const toast = $('[data-toast]');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 3600);
}

const KO_MESSAGES = {
  'contact.sending': '보내는 중…',
  'contact.success': '문의가 접수되었습니다. 담당자가 확인 후 연락드리겠습니다.',
  'contact.error': '전송에 실패했습니다. 잠시 후 다시 시도하시거나 전화·이메일로 문의해 주세요.',
  'contact.notConfigured': '문의 접수 기능이 아직 연결되지 않았습니다. 전화 또는 이메일로 문의해 주세요.',
  'contact.consentRequired': '개인정보 수집·이용에 동의해 주세요.'
};

function uiMessage(key) {
  const lang = safeStorageGet('bnc-language') || 'ko';
  if (lang === 'ko') return KO_MESSAGES[key] || key;
  return translatedValue(lang, key, KO_MESSAGES[key] || key);
}

/* site-config.js 의 회사 연락처를 화면과 번역 사전에 반영 */
function applySiteConfig() {
  const config = window.SITE_CONFIG || {};
  const map = { phone: 'contact.phoneValue', email: 'contact.emailValue', address: 'contact.addressValue' };
  Object.entries(map).forEach(([field, key]) => {
    const value = String(config[field] || '').trim();
    if (!value) return;
    Object.keys(TRANSLATIONS).forEach((lang) => { TRANSLATIONS[lang][key] = value; });
    $$('[data-i18n="' + key + '"]').forEach((el) => { el.textContent = value; });
  });
  // 영어·중국어 주소가 따로 있으면 그 언어에만 적용
  [['addressEn', 'en'], ['addressZh', 'zh']].forEach(([field, lang]) => {
    const value = String(config[field] || '').trim();
    if (value && TRANSLATIONS[lang]) TRANSLATIONS[lang]['contact.addressValue'] = value;
  });
}

/* 문의 폼 → Web3Forms → 회사 메일 */
function setupContactForm() {
  const form = $('#contactForm');
  if (!form) return;
  const button = form.querySelector('button[type="submit"]');
  let sending = false;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;

    const consent = form.querySelector('#consent');
    if (consent && !consent.checked) {
      showToast(uiMessage('contact.consentRequired'));
      consent.focus();
      return;
    }
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const key = String((window.SITE_CONFIG || {}).web3formsKey || '').trim();
    if (!key) {
      showToast(uiMessage('contact.notConfigured'));
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    if (data.botcheck) return; // 스팸 봇이 숨은 칸을 채운 경우 조용히 무시

    const serviceSelect = form.querySelector('#service');
    const serviceText = serviceSelect && serviceSelect.value
      ? serviceSelect.options[serviceSelect.selectedIndex].text
      : '-';

    const payload = {
      access_key: key,
      subject: '[홈페이지 문의] ' + (data.name || ''),
      from_name: '비앤씨 해운항공 홈페이지',
      replyto: data.email,
      '이름/회사명': data.name,
      '이메일': data.email,
      '연락처': data.phone || '-',
      '관심 서비스': serviceText,
      '출발지/도착지': data.route || '-',
      '문의 내용': data.message,
      '개인정보 수집·이용 동의': '동의함',
      '작성 언어': safeStorageGet('bnc-language') || 'ko'
    };

    const originalLabel = button.textContent;
    sending = true;
    button.disabled = true;
    button.textContent = uiMessage('contact.sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) {
        throw new Error(result.message || String(response.status));
      }
      form.reset();
      showToast(uiMessage('contact.success'));
    } catch (error) {
      console.error('Inquiry send failed:', error);
      showToast(uiMessage('contact.error'));
    } finally {
      sending = false;
      button.disabled = false;
      button.textContent = originalLabel;
    }
  });
}

function setCurrentYear() {
  $$('[data-current-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
}

document.addEventListener('DOMContentLoaded', () => {
  applySiteConfig();
  cacheOriginalContent();
  setupLanguageSwitchers();
  setupMenu();
  setActiveNavigation();
  setupReveal();
  setupContactForm();
  setCurrentYear();
  applyLanguage(safeStorageGet('bnc-language') || 'ko');
});
