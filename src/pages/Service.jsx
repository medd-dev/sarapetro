import React from "react";
import { FaOilCan, FaGasPump, FaCarBattery } from "react-icons/fa";
import { GoDiscussionClosed } from "react-icons/go";
import { RiOilFill } from "react-icons/ri";
import { BsFire } from "react-icons/bs";
import ServicesPageCard from "../layouts/ServicesPageCard";
import { FaRegCheckCircle } from "react-icons/fa";
import ServicesPageCard2 from "../layouts/ServicesPageCard2";
import ServicesPageCard3 from "../layouts/ServicesPageCard3";

const services = [
  {
    id: 1,
    title: "Premium Carburant",
    description:
      "Carburants essence et diesel de haute qualité conformes aux normes internationales. Nos produits garantissent des performances moteur optimales et une durée de vie prolongée.",
    icon: <FaGasPump />,
    image: "https://images.unsplash.com/photo-1563861466017-a0a26c16bb08",
  },
  {
    id: 2,
    title: "Gaz Butane",
    description:
      "Service de ravitaillement rapide et efficace avec des employés qualifiés à votre disposition. Nous minimisons votre temps d'attente et maximisons votre confort.",
    icon: <BsFire />,
    image: "https://images.unsplash.com/photo-1644246905181-c3753e9a82bd",
  },
  {
    id: 3,
    title: "Entretien",
    description:
      "Magasin de proximité bien approvisionné proposant des collations, des boissons, des fournitures automobiles et des articles essentiels pour votre voyage.",
    icon: <FaCarBattery />,
    image: "https://images.pexels.com/photos/3396669/pexels-photo-3396669.jpeg",
  },
  {
    id: 4,
    title: "Vidange",
    description:
      "Service disponible 24h/24 et 7j/7 dans certains points de vente. Nous sommes là pour vous, de jour comme de nuit.",
    icon: <FaOilCan />,
    image: "https://images.unsplash.com/photo-1709536240401-58dff8e8d597",
  },
  {
    id: 5,
    title: "Huile de qualité",
    description:
      "Services de lavage auto professionnels pour une voiture impeccable. Options de lavage automatique et manuel disponibles.",
    icon: <RiOilFill />,
    image: "https://images.unsplash.com/photo-1629241290025-6bb716261f5f",
  },
  {
    id: 6,
    title: "Conseil",
    description:
      "Gagnez des récompenses à chaque achat. Rejoignez notre programme de fidélité et profitez d'avantages et de réductions exclusifs.",
    icon: <GoDiscussionClosed />,
    image: "https://images.unsplash.com/photo-1759835324314-a4f5c49cb9a7",
  },
];


const difference = [
  {
    title:'Assurance qualité', desc:'Tous nos carburants répondent aux normes de qualité internationales et sont soumis à des tests rigoureux afin de garantir des performances optimales pour votre véhicule.', 
    icon:<FaRegCheckCircle />, texte1:'produits de carburant certifiés ISO',texte2:'Contrôles de qualité réguliers',texte3:'systèmes de filtration avancés',
  },
  {
    title:'Expérience client', desc:'Nous accordons la priorité à votre confort et à votre satisfaction grâce à des installations modernes, un personnel qualifié et un service efficace.', 
    icon:<FaRegCheckCircle />, texte1:'Personnel professionnel',texte2:'Garantie de service rapide',texte3:'Installations propres et sûres',
  },
  {
    title:'Technologie et innovation', desc:'Nous investissons dans les technologies les plus récentes pour vous offrir une expérience de ravitaillement fluide et moderne.', 
    icon:<FaRegCheckCircle />, texte1:'Prix ​​du carburant en temps réel',texte2:'Prix ​​du carburant en temps réel',texte3:'Programme de récompenses de fidélité',
  },
  {
    title:'Engagement environnemental', desc:'Nous sommes attachés aux pratiques durables et à la réduction de notre impact environnemental tout en servant nos clients.', 
    icon:<FaRegCheckCircle />, texte1:"opérations respectueuses de l'environnement",texte2:'programmes de réduction des déchets',texte3:"participation à l'initiative verte",
  },
]


const process = [
  { step: "01", title: "Arrivée", description: "Rendez-vous dans l'une de nos stations-service bien éclairées et accessibles." },
  { step: "02", title: "Sélection de services", description: "Choisissez parmi notre gamme de carburants de qualité supérieure et de services additionnels." },
  { step: "03", title: "Ravitaillement rapide", description: "Notre personnel qualifié assure un ravitaillement rapide, efficace et sûr" },
  { step: "04", title: "Paiements et récompenses", description: "Plusieurs options de paiement disponibles avec points de fidélité instantanés" }

]

const Service = () => {
  return (
    <section className="bg-orange-100 pt-28 md:pt-32">
      {/* first part */}
      <div className="relative pt-32 pb-20 bg-gradient-to-br from-orange-50 via-white to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-orange-600 mb-6\">
            Solutions complètes en matière de carburant
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Du carburant de qualité supérieure aux services de proximité, nous vous offrons tout ce dont vous avez besoin pour une expérience de service complète.
          </p>
        </div>
      </div>

      {/* second part */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-orange-100">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((item) => (
            <ServicesPageCard key={item.id} {...item} />
          ))}
        </div>
      </div>

      {/* third part */}
      <div className="bg-orange-100 px-6 md:px-16 lg:px-32 py-20">
            <h2 className="text-orange-600 text-3xl text-center mb-4 font-semibold">Ce qui nous différencie</h2>
            <p className="text-center text-base mb-12">Découvrez l'excellence de notre service, qui nous distingue des autres.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {difference.map((item, index)=>(
                <ServicesPageCard2 key={index} {...item} />
              ))}
            </div>
      </div>

      {/* forth part */}
      <div className="px-6 md:px-16 lg:px-32 py-10">
        <h2 className="text-orange-600 text-3xl text-center mb-4 font-semibold">Comment nous vous servons</h2>
            <p className="text-center text-base mb-12">Une expérience sans accroc de l'arrivée au départ</p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {process.map((item, index)=>(
                  <ServicesPageCard3 key={index} {...item} />
                ))}
            </div>
      </div>

      {/* fifth part */}

      <div className="py-20 bg-gradient-to-r from-orange-600 to-red-600">
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Prêt à profiter d'un service haut de gamme ?
          </h2>
          <p className="text-xl text-orange-100 mb-10">
            Visitez l'un de nos établissements dès aujourd'hui ou contactez-nous pour en savoir plus sur nos services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-orange-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-200 shadow-xl transform hover:-translate-y-1"
            >
              Trouver un site
              {/* <ArrowRight className="ml-2 w-5 h-5" /> */}
            </a>
            <a
              href="/"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-orange-600 transition-all duration-200"
            >
              En savoir plus sur nous
            </a>
          </div>
        </div>


      </div>
    </section>
  );
};

export default Service;
