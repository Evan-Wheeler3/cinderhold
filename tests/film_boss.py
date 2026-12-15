from film import film
T=(.04,.07,.17,.28,.42,.6,.9,1.2)
film([('b',k,T,'f') for k in('hL','hR','hD','hU')]+[('b','stum',T,'f'),('b','hU',T,'s'),('b','stum',T,'s')],'f1.png')
film([('b',k,T,'f') for k in('reL','reR','reD','reU','over','stuck','regain')],'f2.png')
film([('b',k,(.07,.13,.2,.27,.35,.5,.7,.85),'f') for k in('gL','gR','gD','gU')]+[('b',k,T,'f') for k in('kL','kR','kU')]+[('b','guard',(0,.3,.55,.85,1.1,1.95,2.2,2.8),'f')],'f3.png')
