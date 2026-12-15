import numpy as np,glob,matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as p
N=['clash_0','clash_3','perfect_0','guard_0','block_0','hit_0','hit_3','hitbig_0','hurt_0','cut_0','cut_2','heavy_0','glint_0','grunt_0','grunt_2','effort_1','growl_0','roar_0','slam_0','break_0','armor_0','step_0','magic_0','boom_0','fall_0','stab_0','drum_0','hall_0']
f,a=p.subplots(4,7,figsize=(21,11))
for q,n in zip(a.flat,N):
    x=np.fromfile(f'snd/{n}.f32',np.float32);q.specgram(x[:44100*2]+1e-7,512,44100,noverlap=384,vmin=-120,vmax=-35,cmap='magma');q.set_yscale('symlog',linthresh=400);q.set_ylim(30,16000)
    X=abs(np.fft.rfft(x))**2;fr=np.fft.rfftfreq(len(x),1/44100);e=np.sqrt((x[:int(.3*44100)]**2).mean())
    q.set_title(f'{n} {len(x)/44100:.2f}s rms{e:.2f} sub{X[fr<120].sum()/X.sum()*100:.0f} hi{X[fr>3000].sum()/X.sum()*100:.0f}%',fontsize=9)
p.tight_layout();p.savefig('snd.png',dpi=70)
