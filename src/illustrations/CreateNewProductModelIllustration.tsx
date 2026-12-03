import React from 'react';
import {IllustrationProps} from './IllustrationProps';
import CreateNewProductModel from '../../static/illustrations/CreateNewProductModel.svg';

const CreateNewProductModelIllustration = ({title, size = 256, ...props}: IllustrationProps) => (
  <svg width={size} height={size} viewBox="0 0 154 152" {...props}>
    {title && <title>{title}</title>}
    <image href={CreateNewProductModel} />
  </svg>
);

export {CreateNewProductModelIllustration};
