import React from 'react';
import PropTypes from 'prop-types';


export default function Header({ title, subtitle }) {
return (
<div style={{ display: 'flex', flexDirection: 'column' }}>
<h2 style={{ margin: 0 }}>{title}</h2>
<p style={{ margin: '6px 0 0', color: '#6b7280' }}>{subtitle}</p>
</div>
);
}


Header.propTypes = {
title: PropTypes.string,
subtitle: PropTypes.string,
};


Header.defaultProps = {
title: 'App',
subtitle: '',
};