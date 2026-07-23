import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Rendimiento a Gran Escala',
    Svg: require('@site/static/img/db-icon.svg').default,
    description: (
      <>
        Optimizado para manejar peticiones masivas con latencia mínima, 
        garantizando que tu Big-O sea siempre rápido y confiable.
      </>
    ),
  },
  {
    title: 'Seguridad Robusta',
    Svg: require('@site/static/img/security-icon.svg').default,
    description: (
      <>
        Implementamos los estándares más altos de encriptación y control de acceso 
        para proteger tus datos más valiosos contra cualquier amenaza.
      </>
    ),
  },
  {
    title: 'Arquitectura Cloud-Native',
    Svg: require('@site/static/img/cloud-icon.svg').default,
    description: (
      <>
        Diseñado para escalar dinámicamente en entornos de nube, 
        facilitando la expansión de tus bases de datos sin ninguna fricción.
      </>
    ),
  },
];

function Feature({title, Svg, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
