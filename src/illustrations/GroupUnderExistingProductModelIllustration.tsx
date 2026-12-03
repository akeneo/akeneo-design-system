import React from 'react';
import {IllustrationProps} from './IllustrationProps';
import GroupUnderExistingProductModel from '../../static/illustrations/GroupUnderExistingProductModel.svg';

const GroupUnderExistingProductModelIllustration = ({title, size = 256, ...props}: IllustrationProps) => (
  <svg width={size} height={size} viewBox="0 0 160 152" {...props}>
    {title && <title>{title}</title>}
    <image href={GroupUnderExistingProductModel} />
  </svg>
);

export {GroupUnderExistingProductModelIllustration};
