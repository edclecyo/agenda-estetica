theme: {
  extend: {
    colors: { primary: '#8B5CF6', secondary:'#6366F1', success:'#10B981', light:'#F3F4F6' },
    keyframes: {
      float: { '0%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' }, '100%': { transform: 'translateY(0)' } }
    },
    animation: { float: 'float 3s ease-in-out infinite' }
  }
}
