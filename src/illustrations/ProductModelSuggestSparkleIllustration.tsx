import React from 'react';
import {IllustrationProps} from './IllustrationProps';
import ProductModelSuggestSparkle from '../../static/illustrations/ProductModelSuggestSparkle.svg';

const ProductModelSuggestSparkleIllustration = ({title, size = 256, ...props}: IllustrationProps) => (
  <svg width={size} height={size} viewBox="0 0 161 161" {...props}>
    {title && <title>{title}</title>}
    <image href={ProductModelSuggestSparkle} />
  </svg>
);

export {ProductModelSuggestSparkleIllustration};
