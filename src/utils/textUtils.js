const formatAlias = (alias) => {
  if (!alias) return '';
  return alias.replace(/-/g, ' ');
};

module.exports = { formatAlias };
