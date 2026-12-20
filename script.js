function lamejs(){function X(c){return new Int32Array(c)}function K(c){return new Float32Array(c)}function ca(c){if(1==c.length)return K(c[0]);var k=c[0];c=c.slice(1);for(var n=[],u=0;u<k;u++)n.push(ca(c));return n}function Ia(c){if(1==c.length)return X(c[0]);var k=c[0];c=c.slice(1);for(var n=[],u=0;u<k;u++)n.push(Ia(c));return n}function dc(c){if(1==c.length)return new Int16Array(c[0]);var k=c[0];c=c.slice(1);for(var n=[],u=0;u<k;u++)n.push(dc(c));return n}function Ob(c){if(1==c.length)return Array(c[0]);
var k=c[0];c=c.slice(1);for(var n=[],u=0;u<k;u++)n.push(Ob(c));return n}function ra(c){this.ordinal=c}function G(c){this.ordinal=c}function la(c){this.ordinal=function(){return c}}function mc(){this.getLameVersion=function(){return"3.98.4"};this.getLameShortVersion=function(){return"3.98.4"};this.getLameVeryShortVersion=function(){return"LAME3.98r"};this.getPsyVersion=function(){return"0.93"};this.getLameUrl=function(){return"http://www.mp3dev.org/"};this.getLameOsBitness=function(){return"32bits"}}
function Y(){function c(f,b,c,a,m,k){for(;0!=m--;)c[a]=1E-10+f[b+0]*k[0]-c[a-1]*k[1]+f[b-1]*k[2]-c[a-2]*k[3]+f[b-2]*k[4]-c[a-3]*k[5]+f[b-3]*k[6]-c[a-4]*k[7]+f[b-4]*k[8]-c[a-5]*k[9]+f[b-5]*k[10]-c[a-6]*k[11]+f[b-6]*k[12]-c[a-7]*k[13]+f[b-7]*k[14]-c[a-8]*k[15]+f[b-8]*k[16]-c[a-9]*k[17]+f[b-9]*k[18]-c[a-10]*k[19]+f[b-10]*k[20],++a,++b}function k(f,b,c,a,m,k){for(;0!=m--;)c[a]=f[b+0]*k[0]-c[a-1]*k[1]+f[b-1]*k[2]-c[a-2]*k[3]+f[b-2]*k[4],++a,++b}function n(f){return f*f}var V=Y.RMS_WINDOW_TIME_NUMERATOR,
E=Y.RMS_WINDOW_TIME_DENOMINATOR,B=[[.038575994352,-3.84664617118067,-.02160367184185,7.81501653005538,-.00123395316851,-11.34170355132042,-9.291677959E-5,13.05504219327545,-.01655260341619,-12.28759895145294,.02161526843274,9.4829380631979,-.02074045215285,-5.87257861775999,.00594298065125,2.75465861874613,.00306428023191,-.86984376593551,1.2025322027E-4,.13919314567432,.00288463683916],[.0541865640643,-3.47845948550071,-.02911007808948,6.36317777566148,-.00848709379851,-8.54751527471874,-.00851165645469,
9.4769360780128,-.00834990904936,-8.81498681370155,.02245293253339,6.85401540936998,-.02596338512915,-4.39470996079559,.01624864962975,2.19611684890774,-.00240879051584,-.75104302451432,.00674613682247,.13149317958808,-.00187763777362],[.15457299681924,-2.37898834973084,-.09331049056315,2.84868151156327,-.06247880153653,-2.64577170229825,.02163541888798,2.23697657451713,-.05588393329856,-1.67148153367602,.04781476674921,1.00595954808547,.00222312597743,-.45953458054983,.03174092540049,.16378164858596,
-.01390589421898,-.05032077717131,.00651420667831,.0234789740702,-.00881362733839],[.30296907319327,-1.61273165137247,-.22613988682123,1.0797749225997,-.08587323730772,-.2565625775407,.03282930172664,-.1627671912044,-.00915702933434,-.22638893773906,-.02364141202522,.39120800788284,-.00584456039913,-.22138138954925,.06276101321749,.04500235387352,-8.28086748E-6,.02005851806501,.00205861885564,.00302439095741,-.02950134983287],[.33642304856132,-1.49858979367799,-.2557224142557,.87350271418188,-.11828570177555,
.12205022308084,.11921148675203,-.80774944671438,-.07834489609479,.47854794562326,-.0046997791438,-.12453458140019,-.0058950022444,-.04067510197014,.05724228140351,.08333755284107,.00832043980773,-.04237348025746,-.0163538138454,.02977207319925,-.0176017656815],[.4491525660845,-.62820619233671,-.14351757464547,.29661783706366,-.22784394429749,-.372563729424,-.01419140100551,.00213767857124,.04078262797139,-.42029820170918,-.12398163381748,.22199650564824,.04097565135648,.00613424350682,.10478503600251,
.06747620744683,-.01863887810927,.05784820375801,-.03193428438915,.03222754072173,.00541907748707],[.56619470757641,-1.04800335126349,-.75464456939302,.29156311971249,.1624213774223,-.26806001042947,.16744243493672,.00819999645858,-.18901604199609,.45054734505008,.3093178284183,-.33032403314006,-.27562961986224,.0673936833311,.00647310677246,-.04784254229033,.08647503780351,.01639907836189,-.0378898455484,.01807364323573,-.00588215443421],[.58100494960553,-.51035327095184,-.53174909058578,-.31863563325245,
-.14289799034253,-.20256413484477,.17520704835522,.1472815413433,.02377945217615,.38952639978999,.15558449135573,-.23313271880868,-.25344790059353,-.05246019024463,.01628462406333,-.02505961724053,.06920467763959,.02442357316099,-.03721611395801,.01818801111503,-.00749618797172],[.53648789255105,-.2504987195602,-.42163034350696,-.43193942311114,-.00275953611929,-.03424681017675,.04267842219415,-.04678328784242,-.10214864179676,.26408300200955,.14590772289388,.15113130533216,-.02459864859345,-.17556493366449,
-.11202315195388,-.18823009262115,-.04060034127,.05477720428674,.0478866554818,.0470440968812,-.02217936801134]],w=[[.98621192462708,-1.97223372919527,-1.97242384925416,.97261396931306,.98621192462708],[.98500175787242,-1.96977855582618,-1.97000351574484,.9702284756635,.98500175787242],[.97938932735214,-1.95835380975398,-1.95877865470428,.95920349965459,.97938932735214],[.97531843204928,-1.95002759149878,-1.95063686409857,.95124613669835,.97531843204928],[.97316523498161,-1.94561023566527,-1.94633046996323,
.94705070426118,.97316523498161],[.96454515552826,-1.92783286977036,-1.92909031105652,.93034775234268,.96454515552826],[.96009142950541,-1.91858953033784,-1.92018285901082,.92177618768381,.96009142950541],[.95856916599601,-1.9154210807478,-1.91713833199203,.91885558323625,.95856916599601],[.94597685600279,-1.88903307939452,-1.89195371200558,.89487434461664,.94597685600279]];this.InitGainAnalysis=function(f,b){a:{for(var c=0;c<MAX_ORDER;c++)f.linprebuf[c]=f.lstepbuf[c]=f.loutbuf[c]=f.rinprebuf[c]=
f.rstepbuf[c]=f.routbuf[c]=0;switch(0|b){case 48E3:f.reqindex=0;break;case 44100:f.reqindex=1;break;case 32E3:f.reqindex=2;break;case 24E3:f.reqindex=3;break;case 22050:f.reqindex=4;break;case 16E3:f.reqindex=5;break;case 12E3:f.reqindex=6;break;case 11025:f.reqindex=7;break;case 8E3:f.reqindex=8;break;default:b=INIT_GAIN_ANALYSIS_ERROR;break a}f.sampleWindow=0|(b*V+E-1)/E;f.lsum=0;f.rsum=0;f.totsamp=0;na.ill(f.A,0);b=INIT_GAIN_ANALYSIS_OK}if(b!=INIT_GAIN_ANALYSIS_OK)return INIT_GAIN_ANALYSIS_ERROR;
f.linpre=MAX_ORDER;f.rinpre=MAX_ORDER;f.lstep=MAX_ORDER;f.rstep=MAX_ORDER;f.lout=MAX_ORDER;f.rout=MAX_ORDER;na.fill(f.B,0);return INIT_GAIN_ANALYSIS_OK};this.AnalyzeSamples=function(f,b,v,a,m,u,e){if(0==u)return GAIN_ANALYSIS_OK;var l=0;var d=u;switch(e){case 1:a=b;m=v;break;case 2:break;default:return GAIN_ANALYSIS_ERROR}u<MAX_ORDER?(T.arraycopy(b,v,f.linprebuf,MAX_ORDER,u),T.arraycopy(a,m,f.rinprebuf,MAX_ORDER,u)):(T.arraycopy(b,v,f.linprebuf,MAX_ORDER,MAX_ORDER),T.arraycopy(a,m,f.rinprebuf,MAX_ORDER,
MAX_ORDER));for(;0<d;){var g=d>f.sampleWindow-f.totsamp?f.sampleWindow-f.totsamp:d;if(l<MAX_ORDER){e=f.linpre+l;var q=f.linprebuf;var D=f.rinpre+l;var p=f.rinprebuf;g>MAX_ORDER-l&&(g=MAX_ORDER-l)}else e=v+l,q=b,D=m+l,p=a;c(q,e,f.lstepbuf,f.lstep+f.totsamp,g,B[f.reqindex]);c(p,D,f.rstepbuf,f.rstep+f.totsamp,g,B[f.reqindex]);k(f.lstepbuf,f.lstep+f.totsamp,f.loutbuf,f.lout+f.totsamp,g,w[f.reqindex]);k(f.rstepbuf,f.rstep+f.totsamp,f.routbuf,f.rout+f.totsamp,g,w[f.reqindex]);e=f.lout+f.totsamp;q=f.loutbuf;
D=f.rout+f.totsamp;p=f.routbuf;for(var r=g%8;0!=r--;)f.lsum+=n(q[e++]),f.rsum+=n(p[D++]);for(r=g/8;0!=r--;)f.lsum+=n(q[e+0])+n(q[e+1])+n(q[e+2])+n(q[e+3])+n(q[e+4])+n(q[e+5])+n(q[e+6])+n(q[e+7]),e+=8,f.rsum+=n(p[D+0])+n(p[D+1])+n(p[D+2])+n(p[D+3])+n(p[D+4])+n(p[D+5])+n(p[D+6])+n(p[D+7]),D+=8;d-=g;l+=g;f.totsamp+=g;f.totsamp==f.sampleWindow&&(e=10*Y.STEPS_per_dB*Math.log10((f.lsum+f.rsum)/f.totsamp*.5+1E-37),e=0>=e?0:0|e,e>=f.A.length&&(e=f.A.length-1),f.A[e]++,f.lsum=f.rsum=0,T.arraycopy(f.loutbuf,
f.totsamp,f.loutbuf,0,MAX_ORDER),T.arraycopy(f.routbuf,f.totsamp,f.routbuf,0,MAX_ORDER),T.arraycopy(f.lstepbuf,f.totsamp,f.lstepbuf,0,MAX_ORDER),T.arraycopy(f.rstepbuf,f.totsamp,f.rstepbuf,0,MAX_ORDER),f.totsamp=0);if(f.totsamp>f.sampleWindow)return GAIN_ANALYSIS_ERROR}u<MAX_ORDER?(T.arraycopy(f.linprebuf,u,f.linprebuf,0,MAX_ORDER-u),T.arraycopy(f.rinprebuf,u,f.rinprebuf,0,MAX_ORDER-u),T.arraycopy(b,v,f.linprebuf,MAX_ORDER-u,u),T.arraycopy(a,m,f.rinprebuf,MAX_ORDER-u,u)):(T.arraycopy(b,v+u-MAX_ORDER,
f.linprebuf,0,MAX_ORDER),T.arraycopy(a,m+u-MAX_ORDER,f.rinprebuf,0,MAX_ORDER));return GAIN_ANALYSIS_OK};this.GetTitleGain=function(f){var b=f.A;var c=f.A.length,a,m=0;for(a=0;a<c;a++)m+=b[a];if(0==m)b=GAIN_NOT_ENOUGH_SAMPLES;else{m=0|Math.ceil(m*(1-.95));for(a=c;0<a--&&!(0>=(m-=b[a])););b=64.82-a/Y.STEPS_per_dB}for(c=0;c<f.A.length;c++)f.B[c]+=f.A[c],f.A[c]=0;for(c=0;c<MAX_ORDER;c++)f.linprebuf[c]=f.lstepbuf[c]=f.loutbuf[c]=f.rinprebuf[c]=f.rstepbuf[c]=f.routbuf[c]=0;f.totsamp=0;f.lsum=f.rsum=0;return b}}
function wc(){function c(b,c,a,f,k,e,l,d,g,q,D,p,r,t,J){this.vbr_q=b;this.quant_comp=c;this.quant_comp_s=a;this.expY=f;this.st_lrm=k;this.st_s=e;this.masking_adj=l;this.masking_adj_short=d;this.ath_lower=g;this.ath_curve=q;this.ath_sensitivity=D;this.interch=p;this.safejoint=r;this.sfb21mod=t;this.msfix=J}function k(b,c,a,f,k,e,l,d,g,q,D,p,r,t){this.quant_comp=c;this.quant_comp_s=a;this.safejoint=f;this.nsmsfix=k;this.st_lrm=e;this.st_s=l;this.nsbass=d;this.scale=g;this.masking_adj=q;this.ath_lower=
D;this.ath_curve=p;this.interch=r;this.sfscale=t}function n(b,c,a){var f=b.VBR==G.vbr_rh?B:w,k=b.VBR_q_frac,e=f[c];f=f[c+1];e.st_lrm+=k*(f.st_lrm-e.st_lrm);e.st_s+=k*(f.st_s-e.st_s);e.masking_adj+=k*(f.masking_adj-e.masking_adj);e.masking_adj_short+=k*(f.masking_adj_short-e.masking_adj_short);e.ath_lower+=k*(f.ath_lower-e.ath_lower);e.ath_curve+=k*(f.ath_curve-e.ath_curve);e.ath_sensitivity+=k*(f.ath_sensitivity-e.ath_sensitivity);e.interch+=k*(f.interch-e.interch);e.msfix+=k*(f.msfix-e.msfix);f=
e.vbr_q;0>f&&(f=0);9<f&&(f=9);b.VBR_q=f;b.VBR_q_frac=0;0!=a?b.quant_comp=e.quant_comp:0<Math.abs(b.quant_comp- -1)||(b.quant_comp=e.quant_comp);0!=a?b.quant_comp_short=e.quant_comp_s:0<Math.abs(b.quant_comp_short- -1)||(b.quant_comp_short=e.quant_comp_s);0!=e.expY&&(b.experimentalY=0!=e.expY);0!=a?b.internal_flags.nsPsy.attackthre=e.st_lrm:0<Math.abs(b.internal_flags.nsPsy.attackthre- -1)||(b.internal_flags.nsPsy.attackthre=e.st_lrm);0!=a?b.internal_flags.nsPsy.attackthre_s=e.st_s:0<Math.abs(b.internal_flags.nsPsy.attackthre_s-
-1)||(b.internal_flags.nsPsy.attackthre_s=e.st_s);0!=a?b.maskingadjust=e.masking_adj:0<Math.abs(b.maskingadjust-0)||(b.maskingadjust=e.masking_adj);0!=a?b.maskingadjust_short=e.masking_adj_short:0<Math.abs(b.maskingadjust_short-0)||(b.maskingadjust_short=e.masking_adj_short);0!=a?b.ATHlower=-e.ath_lower/10:0<Math.abs(10*-b.ATHlower)||(b.ATHlower=-e.ath_lower/10);0!=a?b.ATHcurve=e.ath_curve:0<Math.abs(b.ATHcurve- -1)||(b.ATHcurve=e.ath_curve);0!=a?b.athaa_sensitivity=e.ath_sensitivity:0<Math.abs(b.athaa_sensitivity-
-1)||(b.athaa_sensitivity=e.ath_sensitivity);0<e.interch&&(0!=a?b.interChRatio=e.interch:0<Math.abs(b.interChRatio- -1)||(b.interChRatio=e.interch));0<e.safejoint&&(b.exp_nspsytune|=e.safejoint);0<e.sfb21mod&&(b.exp_nspsytune|=e.sfb21mod<<20);0!=a?b.msfix=e.msfix:0<Math.abs(b.msfix- -1)||(b.msfix=e.msfix);0==a&&(b.VBR_q=c,b.VBR_q_frac=k)}function V(b,c,a){var m=E.nearestBitrateFullIndex(c);b.VBR=G.vbr_abr;b.VBR_mean_bitrate_kbps=c;b.VBR_mean_bitrate_kbps=Math.min(b.VBR_mean_bitrate_kbps,320);b.VBR_mean_bitrate_kbps=
Math.max(b.VBR_mean_bitrate_kbps,8);b.brate=b.VBR_mean_bitrate_kbps;320<b.VBR_mean_bitrate_kbps&&(b.disable_reservoir=!0);0<f[m].safejoint&&(b.exp_nspsytune|=2);0<f[m].sfscale&&(b.internal_flags.noise_shaping=2);if(0<Math.abs(f[m].nsbass)){var k=int(4*f[m].nsbass);0>k&&(k+=64);b.exp_nspsytune|=k<<2}0!=a?b.quant_comp=f[m].quant_comp:0<Math.abs(b.quant_comp- -1)||(b.quant_comp=f[m].quant_comp);0!=a?b.quant_comp_short=f[m].quant_comp_s:0<Math.abs(b.quant_comp_short- -1)||(b.quant_comp_short=f[m].quant_comp_s);
0!=a?b.msfix=f[m].nsmsfix:0<Math.abs(b.msfix- -1)||(b.msfix=f[m].nsmsfix);0!=a?b.internal_flags.nsPsy.attackthre=f[m].st_lrm:0<Math.abs(b.internal_flags.nsPsy.attackthre- -1)||(b.internal_flags.nsPsy.attackthre=f[m].st_lrm);0!=a?b.internal_flags.nsPsy.attackthre_s=f[m].st_s:0<Math.abs(b.internal_flags.nsPsy.attackthre_s- -1)||(b.internal_flags.nsPsy.attackthre_s=f[m].st_s);0!=a?b.scale=f[m].scale:0<Math.abs(b.scale- -1)||(b.scale=f[m].scale);0!=a?b.maskingadjust=f[m].masking_adj:0<Math.abs(b.maskingadjust-
0)||(b.maskingadjust=f[m].masking_adj);0<f[m].masking_adj?0!=a?b.maskingadjust_short=.9*f[m].masking_adj:0<Math.abs(b.maskingadjust_short-0)||(b.maskingadjust_short=.9*f[m].masking_adj):0!=a?b.maskingadjust_short=1.1*f[m].masking_adj:0<Math.abs(b.maskingadjust_short-0)||(b.maskingadjust_short=1.1*f[m].masking_adj);0!=a?b.ATHlower=-f[m].ath_lower/10:0<Math.abs(10*-b.ATHlower)||(b.ATHlower=-f[m].ath_lower/10);0!=a?b.ATHcurve=f[m].ath_curve:0<Math.abs(b.ATHcurve- -1)||(b.ATHcurve=f[m].ath_curve);0!=
a?b.interChRatio=f[m].interch:0<Math.abs(b.interChRatio- -1)||(b.interChRatio=f[m].interch);return c}var E;this.setModules=function(b){E=b};var B=[new c(0,9,9,0,5.2,125,-4.2,-6.3,4.8,1,0,0,2,21,.97),new c(1,9,9,0,5.3,125,-3.6,-5.6,4.5,1.5,0,0,2,21,1.35),new c(2,9,9,0,5.6,125,-2.2,-3.5,2.8,2,0,0,2,21,1.49),new c(3,9,9,1,5.8,130,-1.8,-2.8,2.6,3,-4,0,2,20,1.64),new c(4,9,9,1,6,135,-.7,-1.1,1.1,3.5,-8,0,2,0,1.79),new c(5,9,9,1,6.4,140,.5,.4,-7.5,4,-12,2E-4,0,0,1.95),new c(6,9,9,1,6.6,145,.67,.65,-14.7,
6.5,-19,4E-4,0,0,2.3),new c(7,9,9,1,6.6,145,.8,.75,-19.7,8,-22,6E-4,0,0,2.7),new c(8,9,9,1,6.6,145,1.2,1.15,-27.5,10,-23,7E-4,0,0,0),new c(9,9,9,1,6.6,145,1.6,1.6,-36,11,-25,8E-4,0,0,0),new c(10,9,9,1,6.6,145,2,2,-36,12,-25,8E-4,0,0,0)],w=[new c(0,9,9,0,4.2,25,-7,-4,7.5,1,0,0,2,26,.97),new c(1,9,9,0,4.2,25,-5.6,-3.6,4.5,1.5,0,0,2,21,1.35),new c(2,9,9,0,4.2,25,-4.4,-1.8,2,2,0,0,2,18,1.49),new c(3,9,9,1,4.2,25,-3.4,-1.25,1.1,3,-4,0,2,15,1.64),new c(4,9,9,1,4.2,25,-2.2,.1,0,3.5,-8,0,2,0,1.79),new c(5,
9,9,1,4.2,25,-1,1.65,-7.7,4,-12,2E-4,0,0,1.95),new c(6,9,9,1,4.2,25,-0,2.47,-7.7,6.5,-19,4E-4,0,0,2),new c(7,9,9,1,4.2,25,.5,2,-14.5,8,-22,6E-4,0,0,2),new c(8,9,9,1,4.2,25,1,2.4,-22,10,-23,7E-4,0,0,2),new c(9,9,9,1,4.2,25,1.5,2.95,-30,11,-25,8E-4,0,0,2),new c(10,9,9,1,4.2,25,2,2.95,-36,12,-30,8E-4,0,0,2)],f=[new k(8,9,9,0,0,6.6,145,0,.95,0,-30,11,.0012,1),new k(16,9,9,0,0,6.6,145,0,.95,0,-25,11,.001,1),new k(24,9,9,0,0,6.6,145,0,.95,0,-20,11,.001,1),new k(32,9,9,0,0,6.6,145,0,.95,0,-15,11,.001,1),
new k(40,9,9,0,0,6.6,145,0,.95,0,-10,11,9E-4,1),new k(48,9,9,0,0,6.6,145,0,.95,0,-10,11,9E-4,1),new k(56,9,9,0,0,6.6,145,0,.95,0,-6,11,8E-4,1),new k(64,9,9,0,0,6.6,145,0,.95,0,-2,11,8E-4,1),new k(80,9,9,0,0,6.6,145,0,.95,0,0,8,7E-4,1),new k(96,9,9,0,2.5,6.6,145,0,.95,0,1,5.5,6E-4,1),new k(112,9,9,0,2.25,6.6,145,0,.95,0,2,4.5,5E-4,1),new k(128,9,9,0,1.95,6.4,140,0,.95,0,3,4,2E-4,1),new k(160,9,9,1,1.79,6,135,0,.95,-2,5,3.5,0,1),new k(192,9,9,1,1.49,5.6,125,0,.97,-4,7,3,0,0),new k(224,9,9,1,1.25,5.2,
125,0,.98,-6,9,2,0,0),new k(256,9,9,1,.97,5.2,125,0,1,-8,10,1,0,0),new k(320,9,9,1,.9,5.2,125,0,1,-10,12,0,0,0)];this.apply_preset=function(b,c,a){switch(c){case W.R3MIX:c=W.V3;b.VBR=G.vbr_mtrh;break;case W.MEDIUM:c=W.V4;b.VBR=G.vbr_rh;break;case W.MEDIUM_FAST:c=W.V4;b.VBR=G.vbr_mtrh;break;case W.STANDARD:c=W.V2;b.VBR=G.vbr_rh;break;case W.STANDARD_FAST:c=W.V2;b.VBR=G.vbr_mtrh;break;case W.EXTREME:c=W.V0;b.VBR=G.vbr_rh;break;case W.EXTREME_FAST:c=W.V0;b.VBR=G.vbr_mtrh;break;case W.INSANE:return c=
320,b.preset=c,V(b,c,a),b.VBR=G.vbr_off,c}b.preset=c;switch(c){case W.V9:return n(b,9,a),c;case W.V8:return n(b,8,a),c;case W.V7:return n(b,7,a),c;case W.V6:return n(b,6,a),c;case W.V5:return n(b,5,a),c;case W.V4:return n(b,4,a),c;case W.V3:return n(b,3,a),c;case W.V2:return n(b,2,a),c;case W.V1:return n(b,1,a),c;case W.V0:return n(b,0,a),c}if(8<=c&&320>=c)return V(b,c,a);b.preset=0;return c}}function qb(){function u(a){this.bits=0|a}function k(a,d,p,b,e,c){d=.5946/d;for(a>>=1;0!=a--;)e[c++]=d>p[b++]?
0:1,e[c++]=d>p[b++]?0:1}function n(a,d,b,e,c,l){a>>=1;var h=a%2;for(a>>=1;0!=a--;){var p=b[e++]*d;var r=b[e++]*d;var t=0|p;var f=b[e++]*d;var g=0|r;var J=b[e++]*d;var D=0|f;p+=B.adj43[t];t=0|J;r+=B.adj43[g];c[l++]=0|p;f+=B.adj43[D];c[l++]=0|r;J+=B.adj43[t];c[l++]=0|f;c[l++]=0|J}0!=h&&(p=b[e++]*d,r=b[e++]*d,p+=B.adj43[0|p],r+=B.adj43[0|r],c[l++]=0|p,c[l++]=0|r)}function V(a,d,b,e){var p,c=d,h=p=0;do{var r=a[c++],l=a[c++];p<r&&(p=r);h<l&&(h=l)}while(c<b);p<h&&(p=h);switch(p){case 0:return p;case 1:c=
d;d=0;p=w.ht[1].hlen;do h=2*a[c+0]+a[c+1],c+=2,d+=p[h];while(c<b);e.bits+=d;return 1;case 2:case 3:c=d;d=f[p-1];p=0;h=w.ht[d].xlen;r=2==d?w.table23:w.table56;do l=a[c+0]*h+a[c+1],c+=2,p+=r[l];while(c<b);a=p&65535;p>>=16;p>a&&(p=a,d++);e.bits+=p;return d;case 4:case 5:case 6:case 7:case 8:case 9:case 10:case 11:case 12:case 13:case 14:case 15:c=d;d=f[p-1];r=h=p=0;l=w.ht[d].xlen;var g=w.ht[d].hlen,D=w.ht[d+1].hlen,q=w.ht[d+2].hlen;do{var m=a[c+0]*l+a[c+1];c+=2;p+=g[m];h+=D[m];r+=q[m]}while(c<b);a=d;
p>h&&(p=h,a++);p>r&&(p=r,a=d+2);e.bits+=p;return a;default:if(p>ia.IXMAX_VAL)return e.bits=ia.LARGE_BITS,-1;p-=15;for(c=24;32>c&&!(w.ht[c].linmax>=p);c++);for(h=c-8;24>h&&!(w.ht[h].linmax>=p);h++);p=h;r=65536*w.ht[p].xlen+w.ht[c].xlen;h=0;do l=a[d++],g=a[d++],0!=l&&(14<l&&(l=15,h+=r),l*=16),0!=g&&(14<g&&(g=15,h+=r),l+=g),h+=w.largetbl[l];while(d<b);a=h&65535;h>>=16;h>a&&(h=a,p=c);e.bits+=h;return p}}function E(a,d,p,b,e,l,h,g){for(var r=d.big_values,f=2;f<c.SBMAX_l+1;f++){var x=a.scalefac_band.l[f];
if(x>=r)break;var t=e[f-2]+d.count1bits;if(p.part2_3_length<=t)break;t=new u(t);x=V(b,x,r,t);t=t.bits;p.part2_3_length<=t||(p.assign(d),p.part2_3_length=t,p.region0_count=l[f-2],p.region1_count=f-2-l[f-2],p.table_select[0]=h[f-2],p.table_select[1]=g[f-2],p.table_select[2]=x)}}var B=null;this.qupvt=null;this.setModules=function(a){B=this.qupvt=a};var ha=[[0,0],[0,0],[0,0],[0,0],[0,0],[0,1],[1,1],[1,1],[1,2],[2,2],[2,3],[2,3],[3,4],[3,4],[3,4],[4,5],[4,5],[4,6],[5,6],[5,6],[5,7],[6,7],[6,7]],f=[1,2,
5,7,7,10,10,13,13,13,13,13,13,13,13];this.noquant_count_bits=function(a,d,p){var b=d.l3_enc,e=Math.min(576,d.max_nonzero_coeff+2>>1<<1);null!=p&&(p.sfb_count1=0);for(;1<e&&0==(b[e-1]|b[e-2]);e-=2);d.count1=e;for(var l=0,h=0;3<e&&!(1<((b[e-1]|b[e-2]|b[e-3]|b[e-4])&2147483647));e-=4){var f=2*(2*(2*b[e-4]+b[e-3])+b[e-2])+b[e-1];l+=w.t32l[f];h+=w.t33l[f]}f=l;d.count1table_select=0;l>h&&(f=h,d.count1table_select=1);d.count1bits=f;d.big_values=e;if(0==e)return f;d.block_type==c.SHORT_TYPE?(l=3*a.scalefac_band.s[3],
l>d.big_values&&(l=d.big_values),h=d.big_values):d.block_type==c.NORM_TYPE?(l=d.region0_count=a.bv_scf[e-2],h=d.region1_count=a.bv_scf[e-1],h=a.scalefac_band.l[l+h+2],l=a.scalefac_band.l[l+1],h<e&&(f=new u(f),d.table_select[2]=V(b,h,e,f),f=f.bits)):(d.region0_count=7,d.region1_count=c.SBMAX_l-1-7-1,l=a.scalefac_band.l[8],h=e,l>h&&(l=h));l=Math.min(l,e);h=Math.min(h,e);0<l&&(f=new u(f),d.table_select[0]=V(b,0,l,f),f=f.bits);l<h&&(f=new u(f),d.table_select[1]=V(b,l,h,f),f=f.bits);2==a.use_best_huffman&&
(d.part2_3_length=f,best_huffman_divide(a,d),f=d.part2_3_length);if(null!=p&&d.block_type==c.NORM_TYPE){for(b=0;a.scalefac_band.l[b]<d.big_values;)b++;p.sfb_count1=b}return f};this.count_bits=function(a,d,e,b){var p=e.l3_enc,l=ia.IXMAX_VAL/B.IPOW20(e.global_gain);if(e.xrpow_max>l)return ia.LARGE_BITS;l=B.IPOW20(e.global_gain);var h,f=0,g=0,r=0,D=0,m=0,q=p,v=0,C=d,I=0;var Q=null!=b&&e.global_gain==b.global_gain;var S=e.block_type==c.SHORT_TYPE?38:21;for(h=0;h<=S;h++){var u=-1;if(Q||e.block_type==c.NORM_TYPE)u=
e.global_gain-(e.scalefac[h]+(0!=e.preflag?B.pretab[h]:0)<<e.scalefac_scale+1)-8*e.subblock_gain[e.window[h]];if(Q&&b.step[h]==u)0!=g&&(n(g,l,C,I,q,v),g=0),0!=r&&(k(r,l,C,I,q,v),r=0);else{var Z=e.width[h];f+e.width[h]>e.max_nonzero_coeff&&(h=e.max_nonzero_coeff-f+1,na.fill(p,e.max_nonzero_coeff,576,0),Z=h,0>Z&&(Z=0),h=S+1);0==g&&0==r&&(q=p,v=m,C=d,I=D);null!=b&&0<b.sfb_count1&&h>=b.sfb_count1&&0<b.step[h]&&u>=b.step[h]?(0!=g&&(n(g,l,C,I,q,v),g=0,q=p,v=m,C=d,I=D),r+=Z):(0!=r&&(k(r,l,C,I,q,v),r=0,q=
p,v=m,C=d,I=D),g+=Z);if(0>=Z){0!=r&&(k(r,l,C,I,q,v),r=0);0!=g&&(n(g,l,C,I,q,v),g=0);break}}h<=S&&(m+=e.width[h],D+=e.width[h],f+=e.width[h])}0!=g&&n(g,l,C,I,q,v);0!=r&&k(r,l,C,I,q,v);if(0!=(a.substep_shaping&2))for(l=0,S=.634521682242439/B.IPOW20(e.global_gain+e.scalefac_scale),f=0;f<e.sfbmax;f++)if(Q=e.width[f],0==a.pseudohalf[f])l+=Q;else for(g=l,l+=Q;g<l;++g)p[g]=d[g]>=S?p[g]:0;return this.noquant_count_bits(a,e,b)};this.best_huffman_divide=function(a,d){var e=new rb,b=d.l3_enc,l=X(23),f=X(23),
h=X(23),g=X(23);if(d.block_type!=c.SHORT_TYPE||1!=a.mode_gr){e.assign(d);if(d.block_type==c.NORM_TYPE){for(var y=d.big_values,m=0;22>=m;m++)l[m]=ia.LARGE_BITS;for(m=0;16>m;m++){var D=a.scalefac_band.l[m+1];if(D>=y)break;var q=0,k=new u(q),v=V(b,0,D,k);q=k.bits;for(var C=0;8>C;C++){var I=a.scalefac_band.l[m+C+2];if(I>=y)break;k=q;k=new u(k);I=V(b,D,I,k);k=k.bits;l[m+C]>k&&(l[m+C]=k,f[m+C]=m,h[m+C]=v,g[m+C]=I)}}E(a,e,d,b,l,f,h,g)}y=e.big_values;if(!(0==y||1<(b[y-2]|b[y-1])||(y=d.count1+2,576<y))){e.assign(d);
e.count1=y;for(D=m=0;y>e.big_values;y-=4)q=2*(2*(2*b[y-4]+b[y-3])+b[y-2])+b[y-1],m+=w.t32l[q],D+=w.t33l[q];e.big_values=y;e.count1table_select=0;m>D&&(m=D,e.count1table_select=1);e.count1bits=m;e.block_type==c.NORM_TYPE?E(a,e,d,b,l,f,h,g):(e.part2_3_length=m,m=a.scalefac_band.l[8],m>y&&(m=y),0<m&&(a=new u(e.part2_3_length),e.table_select[0]=V(b,0,m,a),e.part2_3_length=a.bits),y>m&&(a=new u(e.part2_3_length),e.table_select[1]=V(b,m,y,a),e.part2_3_length=a.bits),d.part2_3_length>e.part2_3_length&&d.assign(e))}}};
var b=[1,1,1,1,8,2,2,2,4,4,4,8,8,8,16,16],v=[1,2,4,8,1,2,4,8,2,4,8,2,4,8,4,8],a=[0,0,0,0,3,1,1,1,2,2,2,3,3,3,4,4],m=[0,1,2,3,0,1,2,3,1,2,3,1,2,3,2,3];qb.slen1_tab=a;qb.slen2_tab=m;this.best_scalefac_store=function(d,e,p,l){var f=l.tt[e][p],g,h,r=0;for(g=h=0;g<f.sfbmax;g++){var y=f.width[g];h+=y;for(y=-y;0>y&&0==f.l3_enc[y+h];y++);0==y&&(f.scalefac[g]=r=-2)}if(0==f.scalefac_scale&&0==f.preflag){for(g=h=0;g<f.sfbmax;g++)0<f.scalefac[g]&&(h|=f.scalefac[g]);if(0==(h&1)&&0!=h){for(g=0;g<f.sfbmax;g++)0<
f.scalefac[g]&&(f.scalefac[g]>>=1);f.scalefac_scale=r=1}}if(0==f.preflag&&f.block_type!=c.SHORT_TYPE&&2==d.mode_gr){for(g=11;g<c.SBPSY_l&&!(f.scalefac[g]<B.pretab[g]&&-2!=f.scalefac[g]);g++);if(g==c.SBPSY_l){for(g=11;g<c.SBPSY_l;g++)0<f.scalefac[g]&&(f.scalefac[g]-=B.pretab[g]);f.preflag=r=1}}for(g=0;4>g;g++)l.scfsi[p][g]=0;if(2==d.mode_gr&&1==e&&l.tt[0][p].block_type!=c.SHORT_TYPE&&l.tt[1][p].block_type!=c.SHORT_TYPE){e=l.tt[1][p];h=l.tt[0][p];for(r=0;r<w.scfsi_band.length-1;r++){for(g=w.scfsi_band[r];g<
w.scfsi_band[r+1]&&!(h.scalefac[g]!=e.scalefac[g]&&0<=e.scalefac[g]);g++);if(g==w.scfsi_band[r+1]){for(g=w.scfsi_band[r];g<w.scfsi_band[r+1];g++)e.scalefac[g]=-1;l.scfsi[p][r]=1}}for(g=l=p=0;11>g;g++)-1!=e.scalefac[g]&&(l++,p<e.scalefac[g]&&(p=e.scalefac[g]));for(y=h=0;g<c.SBPSY_l;g++)-1!=e.scalefac[g]&&(y++,h<e.scalefac[g]&&(h=e.scalefac[g]));for(r=0;16>r;r++)p<b[r]&&h<v[r]&&(g=a[r]*l+m[r]*y,e.part2_length>g&&(e.part2_length=g,e.scalefac_compress=r));r=0}for(g=0;g<f.sfbmax;g++)-2==f.scalefac[g]&&
(f.scalefac[g]=0);0!=r&&(2==d.mode_gr?this.scale_bitcount(f):this.scale_bitcount_lsf(d,f))};var z=[0,18,36,54,54,36,54,72,54,72,90,72,90,108,108,126],e=[0,18,36,54,51,35,53,71,52,70,88,69,87,105,104,122],l=[0,10,20,30,33,21,31,41,32,42,52,43,53,63,64,74];this.scale_bitcount=function(a){var d,g=0,f=0,t=a.scalefac;if(a.block_type==c.SHORT_TYPE){var m=z;0!=a.mixed_block_flag&&(m=e)}else if(m=l,0==a.preflag){for(d=11;d<c.SBPSY_l&&!(t[d]<B.pretab[d]);d++);if(d==c.SBPSY_l)for(a.preflag=1,d=11;d<c.SBPSY_l;d++)t[d]-=
B.pretab[d]}for(d=0;d<a.sfbdivide;d++)g<t[d]&&(g=t[d]);for(;d<a.sfbmax;d++)f<t[d]&&(f=t[d]);a.part2_length=ia.LARGE_BITS;for(d=0;16>d;d++)g<b[d]&&f<v[d]&&a.part2_length>m[d]&&(a.part2_length=m[d],a.scalefac_compress=d);return a.part2_length==ia.LARGE_BITS};var d=[[15,15,7,7],[15,15,7,0],[7,3,0,0],[15,31,31,0],[7,7,7,0],[3,3,0,0]];this.scale_bitcount_lsf=function(a,e){var b,f,l,m,h=X(4),x=e.scalefac;a=0!=e.preflag?2:0;for(l=0;4>l;l++)h[l]=0;if(e.block_type==c.SHORT_TYPE){var y=1;var k=B.nr_of_sfb_block[a][y];
for(b=m=0;4>b;b++){var q=k[b]/3;for(l=0;l<q;l++,m++)for(f=0;3>f;f++)x[3*m+f]>h[b]&&(h[b]=x[3*m+f])}}else for(y=0,k=B.nr_of_sfb_block[a][y],b=m=0;4>b;b++)for(q=k[b],l=0;l<q;l++,m++)x[m]>h[b]&&(h[b]=x[m]);q=!1;for(b=0;4>b;b++)h[b]>d[a][b]&&(q=!0);if(!q){e.sfb_partition_table=B.nr_of_sfb_block[a][y];for(b=0;4>b;b++)e.slen[b]=g[h[b]];y=e.slen[0];b=e.slen[1];h=e.slen[2];f=e.slen[3];switch(a){case 0:e.scalefac_compress=(5*y+b<<4)+(h<<2)+f;break;case 1:e.scalefac_compress=400+(5*y+b<<2)+h;break;case 2:e.scalefac_compress=
500+3*y+b;break;default:T.err.printf("intensity stereo not implemented yet\n")}}if(!q)for(b=e.part2_length=0;4>b;b++)e.part2_length+=e.slen[b]*e.sfb_partition_table[b];return q};var g=[0,1,2,2,3,3,3,3,4,4,4,4,4,4,4,4];this.huffman_init=function(a){for(var d=2;576>=d;d+=2){for(var e=0,b;a.scalefac_band.l[++e]<d;);for(b=ha[e][0];a.scalefac_band.l[b+1]>d;)b--;0>b&&(b=ha[e][0]);a.bv_scf[d-2]=b;for(b=ha[e][1];a.scalefac_band.l[b+a.bv_scf[d-2]+2]>d;)b--;0>b&&(b=ha[e][1]);a.bv_scf[d-1]=b}}}function xc(){var c;
this.setModules=function(k){c=k};this.ResvFrameBegin=function(k,n){var u=k.internal_flags,E=u.l3_side,B=c.getframebits(k);n.bits=(B-8*u.sideinfo_len)/u.mode_gr;var w=2048*u.mode_gr-8;if(320<k.brate)var f=8*int(1E3*k.brate/(k.out_samplerate/1152)/8+.5);else f=11520,k.strict_ISO&&(f=8*int(32E4/(k.out_samplerate/1152)/8+.5));u.ResvMax=f-B;u.ResvMax>w&&(u.ResvMax=w);if(0>u.ResvMax||k.disable_reservoir)u.ResvMax=0;k=n.bits*u.mode_gr+Math.min(u.ResvSize,u.ResvMax);k>f&&(k=f);E.resvDrain_pre=0;null!=u.pinfo&&
(u.pinfo.mean_bits=n.bits/2,u.pinfo.resvsize=u.ResvSize);return k};this.ResvMaxBits=function(c,n,u,E){var k=c.internal_flags,w=k.ResvSize,f=k.ResvMax;0!=E&&(w+=n);0!=(k.substep_shaping&1)&&(f*=.9);u.bits=n;10*w>9*f?(E=w-9*f/10,u.bits+=E,k.substep_shaping|=128):(E=0,k.substep_shaping&=127,c.disable_reservoir||0!=(k.substep_shaping&1)||(u.bits-=.1*n));c=w<6*k.ResvMax/10?w:6*k.ResvMax/10;c-=E;0>c&&(c=0);return c};this.ResvAdjust=function(c,n){c.ResvSize-=n.part2_3_length+n.part2_length};this.ResvFrameEnd=
function(c,n){var k,u=c.l3_side;c.ResvSize+=n*c.mode_gr;n=0;u.resvDrain_post=0;u.resvDrain_pre=0;0!=(k=c.ResvSize%8)&&(n+=k);k=c.ResvSize-n-c.ResvMax;0<k&&(n+=k);k=Math.min(8*u.main_data_begin,n)/8;u.resvDrain_pre+=8*k;n-=8*k;c.ResvSize-=8*k;u.main_data_begin-=k;u.resvDrain_post+=n;c.ResvSize-=n}}function qa(){function u(a,e,b){for(;0<b;){if(0==D){D=8;q++;if(a.header[a.w_ptr].write_timing==g){var c=a;T.arraycopy(c.header[c.w_ptr].buf,0,d,q,c.sideinfo_len);q+=c.sideinfo_len;g+=8*c.sideinfo_len;c.w_ptr=
c.w_ptr+1&da.MAX_HEADER_BUF-1}d[q]=0}c=Math.min(b,D);b-=c;D-=c;d[q]|=e>>b<<D;g+=c}}function k(a,d){var b=a.internal_flags,c;8<=d&&(u(b,76,8),d-=8);8<=d&&(u(b,65,8),d-=8);8<=d&&(u(b,77,8),d-=8);8<=d&&(u(b,69,8),d-=8);if(32<=d){var h=e.getLameShortVersion();if(32<=d)for(c=0;c<h.length&&8<=d;++c)d-=8,u(b,h.charAt(c),8)}for(;1<=d;--d)u(b,b.ancillary_flag,1),b.ancillary_flag^=a.disable_reservoir?0:1}function n(a,d,e){for(var b=a.header[a.h_ptr].ptr;0<e;){var h=Math.min(e,8-(b&7));e-=h;a.header[a.h_ptr].buf[b>>
3]|=d>>e<<8-(b&7)-h;b+=h}a.header[a.h_ptr].ptr=b}function V(a,d){a<<=8;for(var e=0;8>e;e++)a<<=1,d<<=1,0!=((d^a)&65536)&&(d^=32773);return d}function E(a,d){var e=w.ht[d.count1table_select+32],b,h=0,c=d.big_values,g=d.big_values;for(b=(d.count1-d.big_values)/4;0<b;--b){var l=0,f=0;var p=d.l3_enc[c+0];0!=p&&(f+=8,0>d.xr[g+0]&&l++);p=d.l3_enc[c+1];0!=p&&(f+=4,l*=2,0>d.xr[g+1]&&l++);p=d.l3_enc[c+2];0!=p&&(f+=2,l*=2,0>d.xr[g+2]&&l++);p=d.l3_enc[c+3];0!=p&&(f++,l*=2,0>d.xr[g+3]&&l++);c+=4;g+=4;u(a,l+e.table[f],
e.hlen[f]);h+=e.hlen[f]}return h}function B(a,d,e,b,h){var c=w.ht[d],g=0;if(0==d)return g;for(;e<b;e+=2){var l=0,f=0,p=c.xlen,r=c.xlen,m=0,C=h.l3_enc[e],k=h.l3_enc[e+1];0!=C&&(0>h.xr[e]&&m++,l--);15<d&&(14<C&&(m|=C-15<<1,f=p,C=15),14<k&&(r=k-15,m<<=p,m|=r,f+=p,k=15),r=16);0!=k&&(m<<=1,0>h.xr[e+1]&&m++,l--);C=C*r+k;f-=l;l+=c.hlen[C];u(a,c.table[C],l);u(a,m,f);g+=l+f}return g}function K(a,d){var e=3*a.scalefac_band.s[3];e>d.big_values&&(e=d.big_values);var b=B(a,d.table_select[0],0,e,d);return b+=B(a,
d.table_select[1],e,d.big_values,d)}function f(a,d){var e=d.big_values;var b=d.region0_count+1;var h=a.scalefac_band.l[b];b+=d.region1_count+1;var c=a.scalefac_band.l[b];h>e&&(h=e);c>e&&(c=e);b=B(a,d.table_select[0],0,h,d);b+=B(a,d.table_select[1],h,c,d);return b+=B(a,d.table_select[2],c,e,d)}function b(){this.total=0}function v(d,e){var b=d.internal_flags;var c=b.w_ptr;var h=b.h_ptr-1;-1==h&&(h=da.MAX_HEADER_BUF-1);var l=b.header[h].write_timing-g;e.total=l;if(0<=l){var f=1+h-c;h<c&&(f=1+h-c+da.MAX_HEADER_BUF);
l-=8*f*b.sideinfo_len}d=a.getframebits(d);l+=d;e.total+=d;e.total=0!=e.total%8?1+e.total/8:e.total/8;e.total+=q+1;0>l&&T.err.println("strange error flushing buffer ... \n");return l}var a=this,m=null,z=null,e=null,l=null;this.setModules=function(a,d,b,c){m=a;z=d;e=b;l=c};var d=null,g=0,q=0,D=0;this.getframebits=function(a){var d=a.internal_flags;return 8*(0|72E3*(a.version+1)*(0!=d.bitrate_index?w.bitrate_table[a.version][d.bitrate_index]:a.brate)/a.out_samplerate+d.padding)};this.CRC_writeheader=
function(a,d){var e=V(d[2]&255,65535);e=V(d[3]&255,e);for(var b=6;b<a.sideinfo_len;b++)e=V(d[b]&255,e);d[4]=byte(e>>8);d[5]=byte(e&255)};this.flush_bitstream=function(a){var d=a.internal_flags,e;var c=d.l3_side;0>(e=v(a,new b))||(k(a,e),d.ResvSize=0,c.main_data_begin=0,d.findReplayGain&&(c=m.GetTitleGain(d.rgdata),d.RadioGain=Math.floor(10*c+.5)|0),d.findPeakSample&&(d.noclipGainChange=Math.ceil(200*Math.log10(d.PeakSample/32767))|0,0<d.noclipGainChange?EQ(a.scale,1)||EQ(a.scale,0)?d.noclipScale=
Math.floor(32767/d.PeakSample*100)/100:d.noclipScale=-1:d.noclipScale=-1))};this.add_dummy_byte=function(a,e,b){a=a.internal_flags;for(var c;0<b--;){c=e;for(var h=8;0<h;){0==D&&(D=8,q++,d[q]=0);var l=Math.min(h,D);h-=l;D-=l;d[q]|=c>>h<<D;g+=l}for(c=0;c<da.MAX_HEADER_BUF;++c)a.header[c].write_timing+=8}};this.format_bitstream=function(a){var d=a.internal_flags;var e=d.l3_side;var l=this.getframebits(a);k(a,e.resvDrain_pre);var h=a.internal_flags,p,y;var m=h.l3_side;h.header[h.h_ptr].ptr=0;na.fill(h.header[h.h_ptr].buf,
0,h.sideinfo_len,0);16E3>a.out_samplerate?n(h,4094,12):n(h,4095,12);n(h,a.version,1);n(h,1,2);n(h,a.error_protection?0:1,1);n(h,h.bitrate_index,4);n(h,h.samplerate_index,2);n(h,h.padding,1);n(h,a.extension,1);n(h,a.mode.ordinal(),2);n(h,h.mode_ext,2);n(h,a.copyright,1);n(h,a.original,1);n(h,a.emphasis,2);a.error_protection&&n(h,0,16);if(1==a.version){n(h,m.main_data_begin,9);2==h.channels_out?n(h,m.private_bits,3):n(h,m.private_bits,5);for(y=0;y<h.channels_out;y++)for(p=0;4>p;p++)n(h,m.scfsi[y][p],
1);for(p=0;2>p;p++)for(y=0;y<h.channels_out;y++){var q=m.tt[p][y];n(h,q.part2_3_length+q.part2_length,12);n(h,q.big_values/2,9);n(h,q.global_gain,8);n(h,q.scalefac_compress,4);q.block_type!=c.NORM_TYPE?(n(h,1,1),n(h,q.block_type,2),n(h,q.mixed_block_flag,1),14==q.table_select[0]&&(q.table_select[0]=16),n(h,q.table_select[0],5),14==q.table_select[1]&&(q.table_select[1]=16),n(h,q.table_select[1],5),n(h,q.subblock_gain[0],3),n(h,q.subblock_gain[1],3),n(h,q.subblock_gain[2],3)):(n(h,0,1),14==q.table_select[0]&&
(q.table_select[0]=16),n(h,q.table_select[0],5),14==q.table_select[1]&&(q.table_select[1]=16),n(h,q.table_select[1],5),14==q.table_select[2]&&(q.table_select[2]=16),n(h,q.table_select[2],5),n(h,q.region0_count,4),n(h,q.region1_count,3));n(h,q.preflag,1);n(h,q.scalefac_scale,1);n(h,q.count1table_select,1)}}else for(n(h,m.main_data_begin,8),n(h,m.private_bits,h.channels_out),y=p=0;y<h.channels_out;y++)q=m.tt[p][y],n(h,q.part2_3_length+q.part2_length,12),n(h,q.big_values/2,9),n(h,q.global_gain,8),n(h,
q.scalefac_compress,9),q.block_type!=c.NORM_TYPE?(n(h,1,1),n(h,q.block_type,2),n(h,q.mixed_block_flag,1),14==q.table_select[0]&&(q.table_select[0]=16),n(h,q.table_select[0],5),14==q.table_select[1]&&(q.table_select[1]=16),n(h,q.table_select[1],5),n(h,q.subblock_gain[0],3),n(h,q.subblock_gain[1],3),n(h,q.subblock_gain[2],3)):(n(h,0,1),14==q.table_select[0]&&(q.table_select[0]=16),n(h,q.table_select[0],5),14==q.table_select[1]&&(q.table_select[1]=16),n(h,q.table_select[1],5),14==q.table_select[2]&&
(q.table_select[2]=16),n(h,q.table_select[2],5),n(h,q.region0_count,4),n(h,q.region1_count,3)),n(h,q.scalefac_scale,1),n(h,q.count1table_select,1);a.error_protection&&CRC_writeheader(h,h.header[h.h_ptr].buf);m=h.h_ptr;h.h_ptr=m+1&da.MAX_HEADER_BUF-1;h.header[h.h_ptr].write_timing=h.header[m].write_timing+l;h.h_ptr==h.w_ptr&&T.err.println("Error: MAX_HEADER_BUF too small in bitstream.c \n");h=8*d.sideinfo_len;var D=0,B=a.internal_flags,z=B.l3_side;if(1==a.version)for(m=0;2>m;m++)for(y=0;y<B.channels_out;y++){var C=
z.tt[m][y],I=qb.slen1_tab[C.scalefac_compress],Q=qb.slen2_tab[C.scalefac_compress];for(p=q=0;p<C.sfbdivide;p++)-1!=C.scalefac[p]&&(u(B,C.scalefac[p],I),q+=I);for(;p<C.sfbmax;p++)-1!=C.scalefac[p]&&(u(B,C.scalefac[p],Q),q+=Q);q=C.block_type==c.SHORT_TYPE?q+K(B,C):q+f(B,C);q+=E(B,C);D+=q}else for(y=m=0;y<B.channels_out;y++){C=z.tt[m][y];var S=0;Q=p=q=0;if(C.block_type==c.SHORT_TYPE){for(;4>Q;Q++){var w=C.sfb_partition_table[Q]/3,Z=C.slen[Q];for(I=0;I<w;I++,p++)u(B,Math.max(C.scalefac[3*p],0),Z),u(B,
Math.max(C.scalefac[3*p+1],0),Z),u(B,Math.max(C.scalefac[3*p+2],0),Z),S+=3*Z}q+=K(B,C)}else{for(;4>Q;Q++)for(w=C.sfb_partition_table[Q],Z=C.slen[Q],I=0;I<w;I++,p++)u(B,Math.max(C.scalefac[p],0),Z),S+=Z;q+=f(B,C)}q+=E(B,C);D+=S+q}h+=D;k(a,e.resvDrain_post);h+=e.resvDrain_post;e.main_data_begin+=(l-h)/8;v(a,new b)!=d.ResvSize&&T.err.println("Internal buffer inconsistency. flushbits <> ResvSize");8*e.main_data_begin!=d.ResvSize&&(T.err.printf("bit reservoir error: \nl3_side.main_data_begin: %d \nResvoir size:             %d \nresv drain (post)         %d \nresv drain (pre)          %d \nheader and sideinfo:      %d \ndata bits:                %d \ntotal bits:               %d (remainder: %d) \nbitsperframe:             %d \n",
8*e.main_data_begin,d.ResvSize,e.resvDrain_post,e.resvDrain_pre,8*d.sideinfo_len,h-e.resvDrain_post-8*d.sideinfo_len,h,h%8,l),T.err.println("This is a fatal error.  It has several possible causes:"),T.err.println("90%%  LAME compiled with buggy version of gcc using advanced optimizations"),T.err.println(" 9%%  Your system is overclocked"),T.err.println(" 1%%  bug in LAME encoding library"),d.ResvSize=8*e.main_data_begin);if(1E9<g){for(a=0;a<da.MAX_HEADER_BUF;++a)d.header[a].write_timing-=g;g=0}return 0};
this.copy_buffer=function(a,e,b,c,h){var g=q+1;if(0>=g)return 0;if(0!=c&&g>c)return-1;T.arraycopy(d,0,e,b,g);q=-1;D=0;if(0!=h&&(c=X(1),c[0]=a.nMusicCRC,l.updateMusicCRC(c,e,b,g),a.nMusicCRC=c[0],0<g&&(a.VBR_seek_table.nBytesWritten+=g),a.decode_on_the_fly)){c=ca([2,1152]);h=g;for(var f=-1,p;0!=f;)if(f=z.hip_decode1_unclipped(a.hip,e,b,h,c[0],c[1]),h=0,-1==f&&(f=0),0<f){if(a.findPeakSample){for(p=0;p<f;p++)c[0][p]>a.PeakSample?a.PeakSample=c[0][p]:-c[0][p]>a.PeakSample&&(a.PeakSample=-c[0][p]);if(1<
a.channels_out)for(p=0;p<f;p++)c[1][p]>a.PeakSample?a.PeakSample=c[1][p]:-c[1][p]>a.PeakSample&&(a.PeakSample=-c[1][p])}if(a.findReplayGain&&m.AnalyzeSamples(a.rgdata,c[0],0,c[1],0,f,a.channels_out)==Y.GAIN_ANALYSIS_ERROR)return-6}}return g};this.init_bit_stream_w=function(a){d=new Int8Array(W.LAME_MAXMP3BUFFER);a.h_ptr=a.w_ptr=0;a.header[a.h_ptr].write_timing=0;q=-1;g=D=0}}function zb(){function c(a,b){var d=a[b+0]&255;d=d<<8|a[b+1]&255;d=d<<8|a[b+2]&255;return d=d<<8|a[b+3]&255}function k(a,b,d){a[b+
0]=d>>24&255;a[b+1]=d>>16&255;a[b+2]=d>>8&255;a[b+3]=d&255}function n(a,b,d){a[b+0]=d>>8&255;a[b+1]=d&255}function V(a,b,d){return 255&(a<<b|d&~(-1<<b))}function E(a,b){var d=a.internal_flags;b[0]=V(b[0],8,255);b[1]=V(b[1],3,7);b[1]=V(b[1],1,16E3>a.out_samplerate?0:1);b[1]=V(b[1],1,a.version);b[1]=V(b[1],2,1);b[1]=V(b[1],1,a.error_protection?0:1);b[2]=V(b[2],4,d.bitrate_index);b[2]=V(b[2],2,d.samplerate_index);b[2]=V(b[2],1,0);b[2]=V(b[2],1,a.extension);b[3]=V(b[3],2,a.mode.ordinal());b[3]=V(b[3],
2,d.mode_ext);b[3]=V(b[3],1,a.copyright);b[3]=V(b[3],1,a.original);b[3]=V(b[3],2,a.emphasis);b[0]=255;d=b[1]&241;var e=1==a.version?128:16E3>a.out_samplerate?32:64;a.VBR==G.vbr_off&&(e=a.brate);e=a.free_format?0:255&16*K.BitrateIndex(e,a.version,a.out_samplerate);b[1]=1==a.version?255&(d|10):255&(d|2);d=b[2]&13;b[2]=255&(e|d)}function B(a,b){return b=b>>8^z[(b^a)&255]}var K,f,b;this.setModules=function(a,c,d){K=a;f=c;b=d};var v=zb.NUMTOCENTRIES,a=zb.MAXFRAMESIZE,m=v+4+4+4+4+4+9+1+1+8+1+1+3+1+1+2+
4+2+2,z=[0,49345,49537,320,49921,960,640,49729,50689,1728,1920,51009,1280,50625,50305,1088,52225,3264,3456,52545,3840,53185,52865,3648,2560,51905,52097,2880,51457,2496,2176,51265,55297,6336,6528,55617,6912,56257,55937,6720,7680,57025,57217,8E3,56577,7616,7296,56385,5120,54465,54657,5440,55041,6080,5760,54849,53761,4800,4992,54081,4352,53697,53377,4160,61441,12480,12672,61761,13056,62401,62081,12864,13824,63169,63361,14144,62721,13760,13440,62529,15360,64705,64897,15680,65281,16320,16E3,65089,64001,
15040,15232,64321,14592,63937,63617,14400,10240,59585,59777,10560,60161,11200,10880,59969,60929,11968,12160,61249,11520,60865,60545,11328,58369,9408,9600,58689,9984,59329,59009,9792,8704,58049,58241,9024,57601,8640,8320,57409,40961,24768,24960,41281,25344,41921,41601,25152,26112,42689,42881,26432,42241,26048,25728,42049,27648,44225,44417,27968,44801,28608,28288,44609,43521,27328,27520,43841,26880,43457,43137,26688,30720,47297,47489,31040,47873,31680,31360,47681,48641,32448,32640,48961,32E3,48577,
48257,31808,46081,29888,30080,46401,30464,47041,46721,30272,29184,45761,45953,29504,45313,29120,28800,45121,20480,37057,37249,20800,37633,21440,21120,37441,38401,22208,22400,38721,21760,38337,38017,21568,39937,23744,23936,40257,24320,40897,40577,24128,23040,39617,39809,23360,39169,22976,22656,38977,34817,18624,18816,35137,19200,35777,35457,19008,19968,36545,36737,20288,36097,19904,19584,35905,17408,33985,34177,17728,34561,18368,18048,34369,33281,17088,17280,33601,16640,33217,32897,16448];this.addVbrFrame=
function(a){var b=a.internal_flags;var d=b.VBR_seek_table;a=w.bitrate_table[a.version][b.bitrate_index];d.nVbrNumFrames++;d.sum+=a;d.seen++;if(!(d.seen<d.want)&&(d.pos<d.size&&(d.bag[d.pos]=d.sum,d.pos++,d.seen=0),d.pos==d.size)){for(a=1;a<d.size;a+=2)d.bag[a/2]=d.bag[a];d.want*=2;d.pos/=2}};this.getVbrTag=function(a){var b=new VBRTagData,d=0;b.flags=0;var e=a[d+1]>>3&1,f=a[d+2]>>2&3,m=a[d+3]>>6&3,p=a[d+2]>>4&15;p=w.bitrate_table[e][p];b.samprate=14==a[d+1]>>4?w.samplerate_table[2][f]:w.samplerate_table[e][f];
f=d=0!=e?3!=m?d+36:d+21:3!=m?d+21:d+13;if(!(new String(a,f,4(),null)).equals("Xing")&&!(new String(a,f,4(),null)).equals("Info"))return null;d+=4;b.hId=e;f=b.flags=c(a,d);d+=4;0!=(f&1)&&(b.frames=c(a,d),d+=4);0!=(f&2)&&(b.bytes=c(a,d),d+=4);if(0!=(f&4)){if(null!=b.toc)for(m=0;m<v;m++)b.toc[m]=a[d+m];d+=v}b.vbrScale=-1;0!=(f&8)&&(b.vbrScale=c(a,d),d+=4);b.headersize=72E3*(e+1)*p/b.samprate;d+=21;e=a[d+0]<<4;e+=a[d+1]>>4;p=(a[d+1]&15)<<8;p+=a[d+2]&255;if(0>e||3E3<e)e=-1;if(0>p||3E3<p)p=-1;b.encDelay=
e;b.encPadding=p;return b};this.InitVbrTag=function(b){var e=b.internal_flags;var d=1==b.version?128:16E3>b.out_samplerate?32:64;b.VBR==G.vbr_off&&(d=b.brate);d=72E3*(b.version+1)*d/b.out_samplerate;var c=e.sideinfo_len+m;e.VBR_seek_table.TotalFrameSize=d;if(d<c||d>a)b.bWriteVbrTag=!1;else for(e.VBR_seek_table.nVbrNumFrames=0,e.VBR_seek_table.nBytesWritten=0,e.VBR_seek_table.sum=0,e.VBR_seek_table.seen=0,e.VBR_seek_table.want=1,e.VBR_seek_table.pos=0,null==e.VBR_seek_table.bag&&(e.VBR_seek_table.bag=
new int[400],e.VBR_seek_table.size=400),d=new Int8Array(a),E(b,d),e=e.VBR_seek_table.TotalFrameSize,c=0;c<e;++c)f.add_dummy_byte(b,d[c]&255,1)};this.updateMusicCRC=function(a,b,d,c){for(var e=0;e<c;++e)a[0]=B(b[d+e],a[0])};this.getLameTagFrame=function(a,c){var d=a.internal_flags;if(!a.bWriteVbrTag||d.Class_ID!=W.LAME_ID||0>=d.VBR_seek_table.pos)return 0;if(c.length<d.VBR_seek_table.TotalFrameSize)return d.VBR_seek_table.TotalFrameSize;na.fill(c,0,d.VBR_seek_table.TotalFrameSize,0);E(a,c);var e=new Int8Array(v);
if(a.free_format)for(var l=1;l<v;++l)e[l]=255&255*l/100;else{var m=d.VBR_seek_table;if(!(0>=m.pos))for(l=1;l<v;++l){var p=0|Math.floor(l/v*m.pos);p>m.pos-1&&(p=m.pos-1);p=0|256*m.bag[p]/m.sum;255<p&&(p=255);e[l]=255&p}}p=d.sideinfo_len;a.error_protection&&(p-=2);c[p++]=0;c[p++]=0;c[p++]=0;c[p++]=0;k(c,p,15);p+=4;k(c,p,d.VBR_seek_table.nVbrNumFrames);p+=4;m=d.VBR_seek_table.nBytesWritten+d.VBR_seek_table.TotalFrameSize;k(c,p,0|m);p+=4;T.arraycopy(e,0,c,p,e.length);p+=e.length;a.error_protection&&f.CRC_writeheader(d,
c);var r=0;for(l=0;l<p;l++)r=B(c[l],r);e=p;l=r;var t=a.internal_flags;p=0;r=a.encoder_delay;var u=a.encoder_padding,h=100-10*a.VBR_q-a.quality,x=b.getLameVeryShortVersion();var y=[1,5,3,2,4,0,3];var A=0|(255<a.lowpassfreq/100+.5?255:a.lowpassfreq/100+.5),z=0,w=0,O=a.internal_flags.noise_shaping,F=0,C,I=0!=(a.exp_nspsytune&1);var Q=0!=(a.exp_nspsytune&2);var S=C=!1,ma=a.internal_flags.nogap_total,Z=a.internal_flags.nogap_current,L=a.ATHtype;switch(a.VBR){case vbr_abr:var V=a.VBR_mean_bitrate_kbps;
break;case vbr_off:V=a.brate;break;default:V=a.VBR_min_bitrate_kbps}y=0+(a.VBR.ordinal()<y.length?y[a.VBR.ordinal()]:0);t.findReplayGain&&(510<t.RadioGain&&(t.RadioGain=510),-510>t.RadioGain&&(t.RadioGain=-510),w=11264,w=0<=t.RadioGain?w|t.RadioGain:w|512|-t.RadioGain);t.findPeakSample&&(z=Math.abs(0|t.PeakSample/32767*Math.pow(2,23)+.5));-1!=ma&&(0<Z&&(S=!0),Z<ma-1&&(C=!0));I=L+((I?1:0)<<4)+((Q?1:0)<<5)+((C?1:0)<<6)+((S?1:0)<<7);0>h&&(h=0);switch(a.mode){case MONO:Q=0;break;case STEREO:Q=1;break;
case DUAL_CHANNEL:Q=2;break;case JOINT_STEREO:Q=a.force_ms?4:3;break;default:Q=7}C=32E3>=a.in_samplerate?0:48E3==a.in_samplerate?2:48E3<a.in_samplerate?3:1;if(a.short_blocks==ra.short_block_forced||a.short_blocks==ra.short_block_dispensed||-1==a.lowpassfreq&&-1==a.highpassfreq||a.scale_left<a.scale_right||a.scale_left>a.scale_right||a.disable_reservoir&&320>a.brate||a.noATH||a.ATHonly||0==L||32E3>=a.in_samplerate)F=1;O=O+(Q<<2)+(F<<5)+(C<<6);t=t.nMusicCRC;k(c,e+p,h);p+=4;for(h=0;9>h;h++)c[e+p+h]=
255&x.charAt(h);p+=9;c[e+p]=255&y;p++;c[e+p]=255&A;p++;k(c,e+p,z);p+=4;n(c,e+p,w);p+=2;n(c,e+p,0);p+=2;c[e+p]=255&I;p++;c[e+p]=255<=V?255:255&V;p++;c[e+p]=255&r>>4;c[e+p+1]=255&(r<<4)+(u>>8);c[e+p+2]=255&u;p+=3;c[e+p]=255&O;p++;c[e+p++]=0;n(c,e+p,a.preset);p+=2;k(c,e+p,m);p+=4;n(c,e+p,t);p+=2;for(a=0;a<p;a++)l=B(c[e+a],l);n(c,e+p,l);return d.VBR_seek_table.TotalFrameSize};this.putVbrTag=function(b,c){if(0>=b.internal_flags.VBR_seek_table.pos)return-1;c.seek(c.length());if(0==c.length())return-1;c.seek(0);
var d=new Int8Array(10);c.readFully(d);d=(new String(d,"ISO-8859-1")).startsWith("ID3")?0:((d[6]&127)<<21|(d[7]&127)<<14|(d[8]&127)<<7|d[9]&127)+d.length;c.seek(d);d=new Int8Array(a);b=getLameTagFrame(b,d);if(b>d.length)return-1;if(1>b)return 0;c.write(d,0,b);return 0}}function U(c,k,n,w){this.xlen=c;this.linmax=k;this.table=n;this.hlen=w}function xa(c){this.bits=c}function yc(){this.setModules=function(c,k){}}function sb(){this.bits=this.over_SSD=this.over_count=this.max_noise=this.tot_noise=this.over_noise=
0}function zc(){this.scale_right=this.scale_left=this.scale=this.out_samplerate=this.in_samplerate=this.num_channels=this.num_samples=this.class_id=0;this.decode_only=this.bWriteVbrTag=this.analysis=!1;this.quality=0;this.mode=la.STEREO;this.write_id3tag_automatic=this.decode_on_the_fly=this.findReplayGain=this.free_format=this.force_ms=!1;this.error_protection=this.emphasis=this.extension=this.original=this.copyright=this.compression_ratio=this.brate=0;this.disable_reservoir=this.strict_ISO=!1;this.quant_comp_short=
this.quant_comp=0;this.experimentalY=!1;this.preset=this.exp_nspsytune=this.experimentalZ=0;this.VBR=null;this.maskingadjust_short=this.maskingadjust=this.highpasswidth=this.lowpasswidth=this.highpassfreq=this.lowpassfreq=this.VBR_hard_min=this.VBR_max_bitrate_kbps=this.VBR_min_bitrate_kbps=this.VBR_mean_bitrate_kbps=this.VBR_q=this.VBR_q_frac=0;this.noATH=this.ATHshort=this.ATHonly=!1;this.athaa_sensitivity=this.athaa_loudapprox=this.athaa_type=this.ATHlower=this.ATHcurve=this.ATHtype=0;this.short_blocks=
null;this.useTemporal=!1;this.msfix=this.interChRatio=0;this.tune=!1;this.lame_allocated_gfp=this.frameNum=this.framesize=this.encoder_padding=this.encoder_delay=this.version=this.tune_value_a=0;this.internal_flags=null}function Ac(){this.linprebuf=K(2*Y.MAX_ORDER);this.linpre=0;this.lstepbuf=K(Y.MAX_SAMPLES_PER_WINDOW+Y.MAX_ORDER);this.lstep=0;this.loutbuf=K(Y.MAX_SAMPLES_PER_WINDOW+Y.MAX_ORDER);this.lout=0;this.rinprebuf=K(2*Y.MAX_ORDER);this.rinpre=0;this.rstepbuf=K(Y.MAX_SAMPLES_PER_WINDOW+Y.MAX_ORDER);
this.rstep=0;this.routbuf=K(Y.MAX_SAMPLES_PER_WINDOW+Y.MAX_ORDER);this.first=this.freqindex=this.rsum=this.lsum=this.totsamp=this.sampleWindow=this.rout=0;this.A=X(0|Y.STEPS_per_dB*Y.MAX_dB);this.B=X(0|Y.STEPS_per_dB*Y.MAX_dB)}function Bc(u){this.quantize=u;this.iteration_loop=function(k,n,u,w){var B=k.internal_flags,E=K(sa.SFBMAX),f=K(576),b=X(2),v=B.l3_side;var a=new xa(0);this.quantize.rv.ResvFrameBegin(k,a);a=a.bits;for(var m=0;m<B.mode_gr;m++){var z=this.quantize.qupvt.on_pe(k,n,b,a,m,m);B.mode_ext==
c.MPG_MD_MS_LR&&(this.quantize.ms_convert(B.l3_side,m),this.quantize.qupvt.reduce_side(b,u[m],a,z));for(z=0;z<B.channels_out;z++){var e=v.tt[m][z];if(e.block_type!=c.SHORT_TYPE){var l=0;l=B.PSY.mask_adjust-l}else l=0,l=B.PSY.mask_adjust_short-l;B.masking_lower=Math.pow(10,.1*l);this.quantize.init_outer_loop(B,e);this.quantize.init_xrpow(B,e,f)&&(this.quantize.qupvt.calc_xmin(k,w[m][z],e,E),this.quantize.outer_loop(k,e,E,f,z,b[z]));this.quantize.iteration_finish_one(B,m,z)}}this.quantize.rv.ResvFrameEnd(B,
a)}}function Cc(){this.floor=this.decay=this.adjustLimit=this.adjust=this.aaSensitivityP=this.useAdjust=0;this.l=K(c.SBMAX_l);this.s=K(c.SBMAX_s);this.psfb21=K(c.PSFB21);this.psfb12=K(c.PSFB12);this.cb_l=K(c.CBANDS);this.cb_s=K(c.CBANDS);this.eql_w=K(c.BLKSIZE/2)}function za(u,k,n,w){this.l=X(1+c.SBMAX_l);this.s=X(1+c.SBMAX_s);this.psfb21=X(1+c.PSFB21);this.psfb12=X(1+c.PSFB12);var E=this.l,B=this.s;4==arguments.length&&(this.arrL=arguments[0],this.arrS=arguments[1],this.arr21=arguments[2],this.arr12=
arguments[3],T.arraycopy(this.arrL,0,E,0,Math.min(this.arrL.length,this.l.length)),T.arraycopy(this.arrS,0,B,0,Math.min(this.arrS.length,this.s.length)),T.arraycopy(this.arr21,0,this.psfb21,0,Math.min(this.arr21.length,this.psfb21.length)),T.arraycopy(this.arr12,0,this.psfb12,0,Math.min(this.arr12.length,this.psfb12.length)))}function ia(){function u(a,b){b=E.ATHformula(b,a);return b=Math.pow(10,(b-100)/10+a.ATHlower)}function k(a){this.s=a}var n=null,w=null,E=null;this.setModules=function(a,b,d){n=
a;w=b;E=d};this.IPOW20=function(b){return a[b]};var B=ia.IXMAX_VAL+2,ha=ia.Q_MAX,f=ia.Q_MAX2;this.nr_of_sfb_block=[[[6,5,5,5],[9,9,9,9],[6,9,9,9]],[[6,5,7,3],[9,9,12,6],[6,9,12,6]],[[11,10,0,0],[18,18,0,0],[15,18,0,0]],[[7,7,7,0],[12,12,12,0],[6,15,12,0]],[[6,6,6,3],[12,9,9,6],[6,12,9,6]],[[8,8,5,0],[15,12,9,0],[6,18,9,0]]];var b=[0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,3,2,0];this.pretab=b;this.sfBandIndex=[new za([0,6,12,18,24,30,36,44,54,66,80,96,116,140,168,200,238,284,336,396,464,522,576],[0,4,
8,12,18,24,32,42,56,74,100,132,174,192],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new za([0,6,12,18,24,30,36,44,54,66,80,96,114,136,162,194,232,278,332,394,464,540,576],[0,4,8,12,18,26,36,48,62,80,104,136,180,192],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new za([0,6,12,18,24,30,36,44,54,66,80,96,116,140,168,200,238,284,336,396,464,522,576],[0,4,8,12,18,26,36,48,62,80,104,134,174,192],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new za([0,4,8,12,16,20,24,30,36,44,52,62,74,90,110,134,162,196,238,288,342,418,576],[0,4,8,12,16,22,
30,40,52,66,84,106,136,192],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new za([0,4,8,12,16,20,24,30,36,42,50,60,72,88,106,128,156,190,230,276,330,384,576],[0,4,8,12,16,22,28,38,50,64,80,100,126,192],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new za([0,4,8,12,16,20,24,30,36,44,54,66,82,102,126,156,194,240,296,364,448,550,576],[0,4,8,12,16,22,30,42,58,78,104,138,180,192],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new za([0,6,12,18,24,30,36,44,54,66,80,96,116,140,168,200,238,284,336,396,464,522,576],[0,4,8,12,18,26,36,48,62,80,104,
134,174,192],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new za([0,6,12,18,24,30,36,44,54,66,80,96,116,140,168,200,238,284,336,396,464,522,576],[0,4,8,12,18,26,36,48,62,80,104,134,174,192],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]),new za([0,12,24,36,48,60,72,88,108,132,160,192,232,280,336,400,476,566,568,570,572,574,576],[0,8,16,24,36,52,72,96,124,160,162,164,166,192],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0])];var v=K(ha+f+1),a=K(ha),m=K(B),z=K(B);this.adj43=z;this.iteration_init=function(b){var e=b.internal_flags,d=e.l3_side;
if(0==e.iteration_init_init){e.iteration_init_init=1;d.main_data_begin=0;d=b.internal_flags.ATH.l;for(var g=b.internal_flags.ATH.psfb21,q=b.internal_flags.ATH.s,k=b.internal_flags.ATH.psfb12,p=b.internal_flags,r=b.out_samplerate,t=0;t<c.SBMAX_l;t++){var J=p.scalefac_band.l[t],h=p.scalefac_band.l[t+1];for(d[t]=Ma.MAX_VALUE;J<h;J++){var x=J*r/1152;x=u(b,x);d[t]=Math.min(d[t],x)}}for(t=0;t<c.PSFB21;t++)for(J=p.scalefac_band.psfb21[t],h=p.scalefac_band.psfb21[t+1],g[t]=Ma.MAX_VALUE;J<h;J++)x=J*r/1152,
x=u(b,x),g[t]=Math.min(g[t],x);for(t=0;t<c.SBMAX_s;t++){J=p.scalefac_band.s[t];h=p.scalefac_band.s[t+1];for(q[t]=Ma.MAX_VALUE;J<h;J++)x=J*r/384,x=u(b,x),q[t]=Math.min(q[t],x);q[t]*=p.scalefac_band.s[t+1]-p.scalefac_band.s[t]}for(t=0;t<c.PSFB12;t++){J=p.scalefac_band.psfb12[t];h=p.scalefac_band.psfb12[t+1];for(k[t]=Ma.MAX_VALUE;J<h;J++)x=J*r/384,x=u(b,x),k[t]=Math.min(k[t],x);k[t]*=p.scalefac_band.s[13]-p.scalefac_band.s[12]}if(b.noATH){for(t=0;t<c.SBMAX_l;t++)d[t]=1E-20;for(t=0;t<c.PSFB21;t++)g[t]=
1E-20;for(t=0;t<c.SBMAX_s;t++)q[t]=1E-20;for(t=0;t<c.PSFB12;t++)k[t]=1E-20}p.ATH.floor=10*Math.log10(u(b,-1));m[0]=0;for(d=1;d<B;d++)m[d]=Math.pow(d,4/3);for(d=0;d<B-1;d++)z[d]=d+1-Math.pow(.5*(m[d]+m[d+1]),.75);z[d]=.5;for(d=0;d<ha;d++)a[d]=Math.pow(2,-.1875*(d-210));for(d=0;d<=ha+f;d++)v[d]=Math.pow(2,.25*(d-210-f));n.huffman_init(e);d=b.exp_nspsytune>>2&63;32<=d&&(d-=64);g=Math.pow(10,d/4/10);d=b.exp_nspsytune>>8&63;32<=d&&(d-=64);q=Math.pow(10,d/4/10);d=b.exp_nspsytune>>14&63;32<=d&&(d-=64);k=
Math.pow(10,d/4/10);d=b.exp_nspsytune>>20&63;32<=d&&(d-=64);b=k*Math.pow(10,d/4/10);for(d=0;d<c.SBMAX_l;d++)p=6>=d?g:13>=d?q:20>=d?k:b,e.nsPsy.longfact[d]=p;for(d=0;d<c.SBMAX_s;d++)p=5>=d?g:10>=d?q:11>=d?k:b,e.nsPsy.shortfact[d]=p}};this.on_pe=function(a,b,d,c,f,m){var e=a.internal_flags,g=0,l=X(2),q;g=new xa(g);a=w.ResvMaxBits(a,c,g,m);g=g.bits;var h=g+a;h>da.MAX_BITS_PER_GRANULE&&(h=da.MAX_BITS_PER_GRANULE);for(q=m=0;q<e.channels_out;++q)d[q]=Math.min(da.MAX_BITS_PER_CHANNEL,g/e.channels_out),l[q]=
0|d[q]*b[f][q]/700-d[q],l[q]>3*c/4&&(l[q]=3*c/4),0>l[q]&&(l[q]=0),l[q]+d[q]>da.MAX_BITS_PER_CHANNEL&&(l[q]=Math.max(0,da.MAX_BITS_PER_CHANNEL-d[q])),m+=l[q];if(m>a)for(q=0;q<e.channels_out;++q)l[q]=a*l[q]/m;for(q=0;q<e.channels_out;++q)d[q]+=l[q],a-=l[q];for(q=m=0;q<e.channels_out;++q)m+=d[q];if(m>da.MAX_BITS_PER_GRANULE)for(q=0;q<e.channels_out;++q)d[q]*=da.MAX_BITS_PER_GRANULE,d[q]/=m;return h};this.reduce_side=function(a,b,d,c){b=.33*(.5-b)/.5;0>b&&(b=0);.5<b&&(b=.5);b=0|.5*b*(a[0]+a[1]);b>da.MAX_BITS_PER_CHANNEL-
a[0]&&(b=da.MAX_BITS_PER_CHANNEL-a[0]);0>b&&(b=0);125<=a[1]&&(125<a[1]-b?(a[0]<d&&(a[0]+=b),a[1]-=b):(a[0]+=a[1]-125,a[1]=125));b=a[0]+a[1];b>c&&(a[0]=c*a[0]/b,a[1]=c*a[1]/b)};this.athAdjust=function(a,b,d){b=aa.FAST_LOG10_X(b,10);a*=a;var c=0;b-=d;1E-20<a&&(c=1+aa.FAST_LOG10_X(a,10/90.30873362));0>c&&(c=0);return Math.pow(10,.1*(b*c+(d+90.30873362-94.82444863)))};this.calc_xmin=function(a,b,d,f){var e=0,g=a.internal_flags,m,l=0,k=0,v=g.ATH,h=d.xr,x=a.VBR==G.vbr_mtrh?1:0,y=g.masking_lower;if(a.VBR==
G.vbr_mtrh||a.VBR==G.vbr_mt)y=1;for(m=0;m<d.psy_lmax;m++){var A=a.VBR==G.vbr_rh||a.VBR==G.vbr_mtrh?athAdjust(v.adjust,v.l[m],v.floor):v.adjust*v.l[m];var n=d.width[m];var u=A/n;var B=2.220446049250313E-16;var z=n>>1;var C=0;do{var I=h[l]*h[l];C+=I;B+=I<u?I:u;l++;I=h[l]*h[l];C+=I;B+=I<u?I:u;l++}while(0<--z);C>A&&k++;m==c.SBPSY_l&&(u=A*g.nsPsy.longfact[m],B<u&&(B=u));0!=x&&(A=B);a.ATHonly||(B=b.en.l[m],0<B&&(u=C*b.thm.l[m]*y/B,0!=x&&(u*=g.nsPsy.longfact[m]),A<u&&(A=u)));0!=x?f[e++]=A:f[e++]=A*g.nsPsy.longfact[m]}C=
575;if(d.block_type!=c.SHORT_TYPE)for(A=576;0!=A--&&qa.EQ(h[A],0);)C=A;d.max_nonzero_coeff=C;for(var Q=d.sfb_smin;m<d.psymax;Q++,m+=3){var S;var w=a.VBR==G.vbr_rh||a.VBR==G.vbr_mtrh?athAdjust(v.adjust,v.s[Q],v.floor):v.adjust*v.s[Q];n=d.width[m];for(S=0;3>S;S++){C=0;z=n>>1;u=w/n;B=2.220446049250313E-16;do I=h[l]*h[l],C+=I,B+=I<u?I:u,l++,I=h[l]*h[l],C+=I,B+=I<u?I:u,l++;while(0<--z);C>w&&k++;Q==c.SBPSY_s&&(u=w*g.nsPsy.shortfact[Q],B<u&&(B=u));A=0!=x?B:w;a.ATHonly||a.ATHshort||(B=b.en.s[Q][S],0<B&&(u=
C*b.thm.s[Q][S]*y/B,0!=x&&(u*=g.nsPsy.shortfact[Q]),A<u&&(A=u)));0!=x?f[e++]=A:f[e++]=A*g.nsPsy.shortfact[Q]}a.useTemporal&&(f[e-3]>f[e-3+1]&&(f[e-3+1]+=(f[e-3]-f[e-3+1])*g.decay),f[e-3+1]>f[e-3+2]&&(f[e-3+2]+=(f[e-3+1]-f[e-3+2])*g.decay))}return k};this.calc_noise_core=function(a,b,d,c){var e=0,f=b.s,g=a.l3_enc;if(f>a.count1)for(;0!=d--;){var l=a.xr[f];f++;e+=l*l;l=a.xr[f];f++;e+=l*l}else if(f>a.big_values){var k=K(2);k[0]=0;for(k[1]=c;0!=d--;)l=Math.abs(a.xr[f])-k[g[f]],f++,e+=l*l,l=Math.abs(a.xr[f])-
k[g[f]],f++,e+=l*l}else for(;0!=d--;)l=Math.abs(a.xr[f])-m[g[f]]*c,f++,e+=l*l,l=Math.abs(a.xr[f])-m[g[f]]*c,f++,e+=l*l;b.s=f;return e};this.calc_noise=function(a,c,d,f,m){var e=0,g=0,l,q=0,u=0,h=0,x=-20,y=0,A=a.scalefac,n=0;for(l=f.over_SSD=0;l<a.psymax;l++){var B=a.global_gain-(A[n++]+(0!=a.preflag?b[l]:0)<<a.scalefac_scale+1)-8*a.subblock_gain[a.window[l]];if(null!=m&&m.step[l]==B){var z=m.noise[l];y+=a.width[l];d[e++]=z/c[g++];z=m.noise_log[l]}else{z=v[B+ia.Q_MAX2];var w=a.width[l]>>1;y+a.width[l]>
a.max_nonzero_coeff&&(w=a.max_nonzero_coeff-y+1,w=0<w?w>>1:0);y=new k(y);z=this.calc_noise_core(a,y,w,z);y=y.s;null!=m&&(m.step[l]=B,m.noise[l]=z);z=d[e++]=z/c[g++];z=aa.FAST_LOG10(Math.max(z,1E-20));null!=m&&(m.noise_log[l]=z)}null!=m&&(m.global_gain=a.global_gain);h+=z;0<z&&(B=Math.max(0|10*z+.5,1),f.over_SSD+=B*B,q++,u+=z);x=Math.max(x,z)}f.over_count=q;f.tot_noise=h;f.over_noise=u;f.max_noise=x;return q};this.set_pinfo=function(a,f,d,g,m){var e=a.internal_flags,l,k,q=0==f.scalefac_scale?.5:1,
v=f.scalefac,h=K(sa.SFBMAX),x=K(sa.SFBMAX),y=new sb;calc_xmin(a,d,f,h);calc_noise(f,h,x,y,null);var u=0;var n=f.sfb_lmax;f.block_type!=c.SHORT_TYPE&&0==f.mixed_block_flag&&(n=22);for(l=0;l<n;l++){var B=e.scalefac_band.l[l],z=e.scalefac_band.l[l+1],w=z-B;for(k=0;u<z;u++)k+=f.xr[u]*f.xr[u];k/=w;var C=1E15;e.pinfo.en[g][m][l]=C*k;e.pinfo.xfsf[g][m][l]=C*h[l]*x[l]/w;k=0<d.en.l[l]&&!a.ATHonly?k/d.en.l[l]:0;e.pinfo.thr[g][m][l]=C*Math.max(k*d.thm.l[l],e.ATH.l[l]);e.pinfo.LAMEsfb[g][m][l]=0;0!=f.preflag&&
11<=l&&(e.pinfo.LAMEsfb[g][m][l]=-q*b[l]);l<c.SBPSY_l&&(e.pinfo.LAMEsfb[g][m][l]-=q*v[l])}if(f.block_type==c.SHORT_TYPE)for(n=l,l=f.sfb_smin;l<c.SBMAX_s;l++){B=e.scalefac_band.s[l];z=e.scalefac_band.s[l+1];w=z-B;for(var I=0;3>I;I++){k=0;for(C=B;C<z;C++)k+=f.xr[u]*f.xr[u],u++;k=Math.max(k/w,1E-20);C=1E15;e.pinfo.en_s[g][m][3*l+I]=C*k;e.pinfo.xfsf_s[g][m][3*l+I]=C*h[n]*x[n]/w;k=0<d.en.s[l][I]?k/d.en.s[l][I]:0;if(a.ATHonly||a.ATHshort)k=0;e.pinfo.thr_s[g][m][3*l+I]=C*Math.max(k*d.thm.s[l][I],e.ATH.s[l]);
e.pinfo.LAMEsfb_s[g][m][3*l+I]=-2*f.subblock_gain[I];l<c.SBPSY_s&&(e.pinfo.LAMEsfb_s[g][m][3*l+I]-=q*v[n]);n++}}e.pinfo.LAMEqss[g][m]=f.global_gain;e.pinfo.LAMEmainbits[g][m]=f.part2_3_length+f.part2_length;e.pinfo.LAMEsfbits[g][m]=f.part2_length;e.pinfo.over[g][m]=y.over_count;e.pinfo.max_noise[g][m]=10*y.max_noise;e.pinfo.over_noise[g][m]=10*y.over_noise;e.pinfo.tot_noise[g][m]=10*y.tot_noise;e.pinfo.over_SSD[g][m]=y.over_SSD}}function Dc(){this.sfb_count1=this.global_gain=0;this.step=X(39);this.noise=
K(39);this.noise_log=K(39)}function rb(){this.xr=K(576);this.l3_enc=X(576);this.scalefac=X(sa.SFBMAX);this.mixed_block_flag=this.block_type=this.scalefac_compress=this.global_gain=this.count1=this.big_values=this.part2_3_length=this.xrpow_max=0;this.table_select=X(3);this.subblock_gain=X(4);this.sfbdivide=this.psymax=this.sfbmax=this.psy_lmax=this.sfb_smin=this.sfb_lmax=this.part2_length=this.count1table_select=this.scalefac_scale=this.preflag=this.region1_count=this.region0_count=0;this.width=X(sa.SFBMAX);
this.window=X(sa.SFBMAX);this.count1bits=0;this.sfb_partition_table=null;this.slen=X(4);this.max_nonzero_coeff=0;var c=this;this.assign=function(k){c.xr=new Float32Array(k.xr);c.l3_enc=new Int32Array(k.l3_enc);c.scalefac=new Int32Array(k.scalefac);c.xrpow_max=k.xrpow_max;c.part2_3_length=k.part2_3_length;c.big_values=k.big_values;c.count1=k.count1;c.global_gain=k.global_gain;c.scalefac_compress=k.scalefac_compress;c.block_type=k.block_type;c.mixed_block_flag=k.mixed_block_flag;c.table_select=new Int32Array(k.table_select);
c.subblock_gain=new Int32Array(k.subblock_gain);c.region0_count=k.region0_count;c.region1_count=k.region1_count;c.preflag=k.preflag;c.scalefac_scale=k.scalefac_scale;c.count1table_select=k.count1table_select;c.part2_length=k.part2_length;c.sfb_lmax=k.sfb_lmax;c.sfb_smin=k.sfb_smin;c.psy_lmax=k.psy_lmax;c.sfbmax=k.sfbmax;c.psymax=k.psymax;c.sfbdivide=k.sfbdivide;c.width=new Int32Array(k.width);c.window=new Int32Array(k.window);c.count1bits=k.count1bits;c.sfb_partition_table=k.sfb_partition_table.slice(0);
c.slen=new Int32Array(k.slen);c.max_nonzero_coeff=k.max_nonzero_coeff}}function Ec(){function u(c){this.ordinal=c}function k(c){for(var b=0;b<c.sfbmax;b++)if(0==c.scalefac[b]+c.subblock_gain[c.window[b]])return!1;return!0}var n;this.rv=null;var w;this.qupvt=null;var E,B=new yc,ha;this.setModules=function(c,b,k,a){n=c;this.rv=w=b;this.qupvt=E=k;ha=a;B.setModules(E,ha)};this.ms_convert=function(c,b){for(var f=0;576>f;++f){var a=c.tt[b][0].xr[f],m=c.tt[b][1].xr[f];c.tt[b][0].xr[f]=.5*(a+m)*aa.SQRT2;
c.tt[b][1].xr[f]=.5*(a-m)*aa.SQRT2}};this.init_xrpow=function(c,b,k){var a=0|b.max_nonzero_coeff;b.xrpow_max=0;na.fill(k,a,576,0);for(var f,v=f=0;v<=a;++v){var e=Math.abs(b.xr[v]);f+=e;k[v]=Math.sqrt(e*Math.sqrt(e));k[v]>b.xrpow_max&&(b.xrpow_max=k[v])}if(1E-20<f){k=0;0!=(c.substep_shaping&2)&&(k=1);for(a=0;a<b.psymax;a++)c.pseudohalf[a]=k;return!0}na.fill(b.l3_enc,0,576,0);return!1};this.init_outer_loop=function(f,b){b.part2_3_length=0;b.big_values=0;b.count1=0;b.global_gain=210;b.scalefac_compress=
0;b.table_select[0]=0;b.table_select[1]=0;b.table_select[2]=0;b.subblock_gain[0]=0;b.subblock_gain[1]=0;b.subblock_gain[2]=0;b.subblock_gain[3]=0;b.region0_count=0;b.region1_count=0;b.preflag=0;b.scalefac_scale=0;b.count1table_select=0;b.part2_length=0;b.sfb_lmax=c.SBPSY_l;b.sfb_smin=c.SBPSY_s;b.psy_lmax=f.sfb21_extra?c.SBMAX_l:c.SBPSY_l;b.psymax=b.psy_lmax;b.sfbmax=b.sfb_lmax;b.sfbdivide=11;for(var k=0;k<c.SBMAX_l;k++)b.width[k]=f.scalefac_band.l[k+1]-f.scalefac_band.l[k],b.window[k]=3;if(b.block_type==
c.SHORT_TYPE){var a=K(576);b.sfb_smin=0;b.sfb_lmax=0;0!=b.mixed_block_flag&&(b.sfb_smin=3,b.sfb_lmax=2*f.mode_gr+4);b.psymax=b.sfb_lmax+3*((f.sfb21_extra?c.SBMAX_s:c.SBPSY_s)-b.sfb_smin);b.sfbmax=b.sfb_lmax+3*(c.SBPSY_s-b.sfb_smin);b.sfbdivide=b.sfbmax-18;b.psy_lmax=b.sfb_lmax;var m=f.scalefac_band.l[b.sfb_lmax];T.arraycopy(b.xr,0,a,0,576);for(k=b.sfb_smin;k<c.SBMAX_s;k++)for(var n=f.scalefac_band.s[k],e=f.scalefac_band.s[k+1],l=0;3>l;l++)for(var d=n;d<e;d++)b.xr[m++]=a[3*d+l];a=b.sfb_lmax;for(k=
b.sfb_smin;k<c.SBMAX_s;k++)b.width[a]=b.width[a+1]=b.width[a+2]=f.scalefac_band.s[k+1]-f.scalefac_band.s[k],b.window[a]=0,b.window[a+1]=1,b.window[a+2]=2,a+=3}b.count1bits=0;b.sfb_partition_table=E.nr_of_sfb_block[0][0];b.slen[0]=0;b.slen[1]=0;b.slen[2]=0;b.slen[3]=0;b.max_nonzero_coeff=575;na.fill(b.scalefac,0);k=f.ATH;a=b.xr;if(b.block_type!=c.SHORT_TYPE)for(b=!1,m=c.PSFB21-1;0<=m&&!b;m--)for(n=f.scalefac_band.psfb21[m],e=f.scalefac_band.psfb21[m+1],l=E.athAdjust(k.adjust,k.psfb21[m],k.floor),1E-12<
f.nsPsy.longfact[21]&&(l*=f.nsPsy.longfact[21]),--e;e>=n;e--)if(Math.abs(a[e])<l)a[e]=0;else{b=!0;break}else for(l=0;3>l;l++)for(b=!1,m=c.PSFB12-1;0<=m&&!b;m--)for(n=3*f.scalefac_band.s[12]+(f.scalefac_band.s[13]-f.scalefac_band.s[12])*l+(f.scalefac_band.psfb12[m]-f.scalefac_band.psfb12[0]),e=n+(f.scalefac_band.psfb12[m+1]-f.scalefac_band.psfb12[m]),d=E.athAdjust(k.adjust,k.psfb12[m],k.floor),1E-12<f.nsPsy.shortfact[12]&&(d*=f.nsPsy.shortfact[12]),--e;e>=n;e--)if(Math.abs(a[e])<d)a[e]=0;else{b=!0;
break}};u.BINSEARCH_NONE=new u(0);u.BINSEARCH_UP=new u(1);u.BINSEARCH_DOWN=new u(2);this.trancate_smallspectrums=function(f,b,k,a){var m=K(sa.SFBMAX);if((0!=(f.substep_shaping&4)||b.block_type!=c.SHORT_TYPE)&&0==(f.substep_shaping&128)){E.calc_noise(b,k,m,new sb,null);for(var n=0;576>n;n++){var e=0;0!=b.l3_enc[n]&&(e=Math.abs(b.xr[n]));a[n]=e}n=0;e=8;b.block_type==c.SHORT_TYPE&&(e=6);do{var l,d,g=b.width[e];n+=g;if(!(1<=m[e]||(na.sort(a,n-g,g),qa.EQ(a[n-1],0)))){var q=(1-m[e])*k[e];var v=l=0;do{for(d=
1;v+d<g&&!qa.NEQ(a[v+n-g],a[v+n+d-g]);d++);var p=a[v+n-g]*a[v+n-g]*d;if(q<p){0!=v&&(l=a[v+n-g-1]);break}q-=p;v+=d}while(v<g);if(!qa.EQ(l,0)){do Math.abs(b.xr[n-g])<=l&&(b.l3_enc[n-g]=0);while(0<--g)}}}while(++e<b.psymax);b.part2_3_length=ha.noquant_count_bits(f,b,null)}};this.outer_loop=function(f,b,n,a,m,B){var e=f.internal_flags,l=new rb,d=K(576),g=K(sa.SFBMAX),q=new sb,v=new Dc,p=9999999,r=!1,t=!1,w=0,h,x=e.CurrentStep[m],y=!1,A=e.OldValue[m];var z=u.BINSEARCH_NONE;b.global_gain=A;for(h=B-b.part2_length;;){var H=
ha.count_bits(e,a,b,null);if(1==x||H==h)break;H>h?(z==u.BINSEARCH_DOWN&&(y=!0),y&&(x/=2),z=u.BINSEARCH_UP,H=x):(z==u.BINSEARCH_UP&&(y=!0),y&&(x/=2),z=u.BINSEARCH_DOWN,H=-x);b.global_gain+=H;0>b.global_gain&&(b.global_gain=0,y=!0);255<b.global_gain&&(b.global_gain=255,y=!0)}for(;H>h&&255>b.global_gain;)b.global_gain++,H=ha.count_bits(e,a,b,null);e.CurrentStep[m]=4<=A-b.global_gain?4:2;e.OldValue[m]=b.global_gain;b.part2_3_length=H;if(0==e.noise_shaping)return 100;E.calc_noise(b,n,g,q,v);q.bits=b.part2_3_length;
l.assign(b);m=0;for(T.arraycopy(a,0,d,0,576);!r;){do{h=new sb;y=255;x=0!=(e.substep_shaping&2)?20:3;if(e.sfb21_extra){if(1<g[l.sfbmax])break;if(l.block_type==c.SHORT_TYPE&&(1<g[l.sfbmax+1]||1<g[l.sfbmax+2]))break}A=l;H=a;z=f.internal_flags;var O=A,F=g,C=H,I=f.internal_flags;var Q=0==O.scalefac_scale?1.2968395546510096:1.6817928305074292;for(var S=0,ma=0;ma<O.sfbmax;ma++)S<F[ma]&&(S=F[ma]);ma=I.noise_shaping_amp;3==ma&&(ma=t?2:1);switch(ma){case 2:break;case 1:S=1<S?Math.pow(S,.5):.95*S;break;default:S=
1<S?1:.95*S}var Z=0;for(ma=0;ma<O.sfbmax;ma++){var L=O.width[ma];Z+=L;if(!(F[ma]<S)){if(0!=(I.substep_shaping&2)&&(I.pseudohalf[ma]=0==I.pseudohalf[ma]?1:0,0==I.pseudohalf[ma]&&2==I.noise_shaping_amp))break;O.scalefac[ma]++;for(L=-L;0>L;L++)C[Z+L]*=Q,C[Z+L]>O.xrpow_max&&(O.xrpow_max=C[Z+L]);if(2==I.noise_shaping_amp)break}}if(Q=k(A))A=!1;else if(Q=2==z.mode_gr?ha.scale_bitcount(A):ha.scale_bitcount_lsf(z,A)){if(1<z.noise_shaping)if(na.fill(z.pseudohalf,0),0==A.scalefac_scale){Q=A;for(F=O=0;F<Q.sfbmax;F++){I=
Q.width[F];C=Q.scalefac[F];0!=Q.preflag&&(C+=E.pretab[F]);O+=I;if(0!=(C&1))for(C++,I=-I;0>I;I++)H[O+I]*=1.2968395546510096,H[O+I]>Q.xrpow_max&&(Q.xrpow_max=H[O+I]);Q.scalefac[F]=C>>1}Q.preflag=0;Q.scalefac_scale=1;Q=!1}else if(A.block_type==c.SHORT_TYPE&&0<z.subblock_gain){b:{Q=z;O=A;F=H;C=O.scalefac;for(H=0;H<O.sfb_lmax;H++)if(16<=C[H]){H=!0;break b}for(I=0;3>I;I++){ma=S=0;for(H=O.sfb_lmax+I;H<O.sfbdivide;H+=3)S<C[H]&&(S=C[H]);for(;H<O.sfbmax;H+=3)ma<C[H]&&(ma=C[H]);if(!(16>S&&8>ma)){if(7<=O.subblock_gain[I]){H=
!0;break b}O.subblock_gain[I]++;S=Q.scalefac_band.l[O.sfb_lmax];for(H=O.sfb_lmax+I;H<O.sfbmax;H+=3)if(ma=O.width[H],Z=C[H],Z-=4>>O.scalefac_scale,0<=Z)C[H]=Z,S+=3*ma;else{C[H]=0;Z=E.IPOW20(210+(Z<<O.scalefac_scale+1));S+=ma*(I+1);for(L=-ma;0>L;L++)F[S+L]*=Z,F[S+L]>O.xrpow_max&&(O.xrpow_max=F[S+L]);S+=ma*(3-I-1)}Z=E.IPOW20(202);S+=O.width[H]*(I+1);for(L=-O.width[H];0>L;L++)F[S+L]*=Z,F[S+L]>O.xrpow_max&&(O.xrpow_max=F[S+L])}}H=!1}Q=H||k(A)}Q||(Q=2==z.mode_gr?ha.scale_bitcount(A):ha.scale_bitcount_lsf(z,
A));A=!Q}else A=!0;if(!A)break;0!=l.scalefac_scale&&(y=254);A=B-l.part2_length;if(0>=A)break;for(;(l.part2_3_length=ha.count_bits(e,a,l,v))>A&&l.global_gain<=y;)l.global_gain++;if(l.global_gain>y)break;if(0==q.over_count){for(;(l.part2_3_length=ha.count_bits(e,a,l,v))>p&&l.global_gain<=y;)l.global_gain++;if(l.global_gain>y)break}E.calc_noise(l,n,g,h,v);h.bits=l.part2_3_length;z=b.block_type!=c.SHORT_TYPE?f.quant_comp:f.quant_comp_short;y=q;A=h;Q=l;H=g;switch(z){default:case 9:0<y.over_count?(z=A.over_SSD<=
y.over_SSD,A.over_SSD==y.over_SSD&&(z=A.bits<y.bits)):z=0>A.max_noise&&10*A.max_noise+A.bits<=10*y.max_noise+y.bits;break;case 0:z=A.over_count<y.over_count||A.over_count==y.over_count&&A.over_noise<y.over_noise||A.over_count==y.over_count&&qa.EQ(A.over_noise,y.over_noise)&&A.tot_noise<y.tot_noise;break;case 8:z=A;F=1E-37;for(O=0;O<Q.psymax;O++)C=H[O],C=aa.FAST_LOG10(.368+.632*C*C*C),F+=C;z.max_noise=Math.max(1E-20,F);case 1:z=A.max_noise<y.max_noise;break;case 2:z=A.tot_noise<y.tot_noise;break;case 3:z=
A.tot_noise<y.tot_noise&&A.max_noise<y.max_noise;break;case 4:z=0>=A.max_noise&&.2<y.max_noise||0>=A.max_noise&&0>y.max_noise&&y.max_noise>A.max_noise-.2&&A.tot_noise<y.tot_noise||0>=A.max_noise&&0<y.max_noise&&y.max_noise>A.max_noise-.2&&A.tot_noise<y.tot_noise+y.over_noise||0<A.max_noise&&-.05<y.max_noise&&y.max_noise>A.max_noise-.1&&A.tot_noise+A.over_noise<y.tot_noise+y.over_noise||0<A.max_noise&&-.1<y.max_noise&&y.max_noise>A.max_noise-.15&&A.tot_noise+A.over_noise+A.over_noise<y.tot_noise+y.over_noise+
y.over_noise;break;case 5:z=A.over_noise<y.over_noise||qa.EQ(A.over_noise,y.over_noise)&&A.tot_noise<y.tot_noise;break;case 6:z=A.over_noise<y.over_noise||qa.EQ(A.over_noise,y.over_noise)&&(A.max_noise<y.max_noise||qa.EQ(A.max_noise,y.max_noise)&&A.tot_noise<=y.tot_noise);break;case 7:z=A.over_count<y.over_count||A.over_noise<y.over_noise}0==y.over_count&&(z=z&&A.bits<y.bits);z=z?1:0;if(0!=z)p=b.part2_3_length,q=h,b.assign(l),m=0,T.arraycopy(a,0,d,0,576);else if(0==e.full_outer_loop){if(++m>x&&0==
q.over_count)break;if(3==e.noise_shaping_amp&&t&&30<m)break;if(3==e.noise_shaping_amp&&t&&15<l.global_gain-w)break}}while(255>l.global_gain+l.scalefac_scale);3==e.noise_shaping_amp?t?r=!0:(l.assign(b),T.arraycopy(d,0,a,0,576),m=0,w=l.global_gain,t=!0):r=!0}f.VBR==G.vbr_rh||f.VBR==G.vbr_mtrh?T.arraycopy(d,0,a,0,576):0!=(e.substep_shaping&1)&&trancate_smallspectrums(e,b,n,a);return q.over_count};this.iteration_finish_one=function(c,b,k){var a=c.l3_side,f=a.tt[b][k];ha.best_scalefac_store(c,b,k,a);1==
c.use_best_huffman&&ha.best_huffman_divide(c,f);w.ResvAdjust(c,f)};this.VBR_encode_granule=function(c,b,k,a,m,n,e){var f=c.internal_flags,d=new rb,g=K(576),q=e,v=(e+n)/2,p=0,r=f.sfb21_extra;na.fill(d.l3_enc,0);do{f.sfb21_extra=v>q-42?!1:r;var t=outer_loop(c,b,k,a,m,v);0>=t?(p=1,e=b.part2_3_length,d.assign(b),T.arraycopy(a,0,g,0,576),e-=32,t=e-n,v=(e+n)/2):(n=v+32,t=e-n,v=(e+n)/2,0!=p&&(p=2,b.assign(d),T.arraycopy(g,0,a,0,576)))}while(12<t);f.sfb21_extra=r;2==p&&T.arraycopy(d.l3_enc,0,b.l3_enc,0,576)};
this.get_framebits=function(c,b){var f=c.internal_flags;f.bitrate_index=f.VBR_min_bitrate;n.getframebits(c);f.bitrate_index=1;var a=n.getframebits(c);for(var m=1;m<=f.VBR_max_bitrate;m++)f.bitrate_index=m,a=new xa(a),b[m]=w.ResvFrameBegin(c,a),a=a.bits};this.VBR_old_prepare=function(f,b,k,a,m,n,e,l,d){var g=f.internal_flags,q=1,v=0;g.bitrate_index=g.VBR_max_bitrate;var p=w.ResvFrameBegin(f,new xa(0))/g.mode_gr;get_framebits(f,n);for(var r=0;r<g.mode_gr;r++){var t=E.on_pe(f,b,l[r],p,r,0);g.mode_ext==
c.MPG_MD_MS_LR&&(ms_convert(g.l3_side,r),E.reduce_side(l[r],k[r],p,t));for(t=0;t<g.channels_out;++t){var u=g.l3_side.tt[r][t];if(u.block_type!=c.SHORT_TYPE){var h=1.28/(1+Math.exp(3.5-b[r][t]/300))-.05;h=g.PSY.mask_adjust-h}else h=2.56/(1+Math.exp(3.5-b[r][t]/300))-.14,h=g.PSY.mask_adjust_short-h;g.masking_lower=Math.pow(10,.1*h);init_outer_loop(g,u);d[r][t]=E.calc_xmin(f,a[r][t],u,m[r][t]);0!=d[r][t]&&(q=0);e[r][t]=126;v+=l[r][t]}}for(r=0;r<g.mode_gr;r++)for(t=0;t<g.channels_out;t++)v>n[g.VBR_max_bitrate]&&
(l[r][t]*=n[g.VBR_max_bitrate],l[r][t]/=v),e[r][t]>l[r][t]&&(e[r][t]=l[r][t]);return q};this.bitpressure_strategy=function(f,b,k,a){for(var m=0;m<f.mode_gr;m++)for(var n=0;n<f.channels_out;n++){for(var e=f.l3_side.tt[m][n],l=b[m][n],d=0,g=0;g<e.psy_lmax;g++)l[d++]*=1+.029*g*g/c.SBMAX_l/c.SBMAX_l;if(e.block_type==c.SHORT_TYPE)for(g=e.sfb_smin;g<c.SBMAX_s;g++)l[d++]*=1+.029*g*g/c.SBMAX_s/c.SBMAX_s,l[d++]*=1+.029*g*g/c.SBMAX_s/c.SBMAX_s,l[d++]*=1+.029*g*g/c.SBMAX_s/c.SBMAX_s;a[m][n]=0|Math.max(k[m][n],
.9*a[m][n])}};this.VBR_new_prepare=function(f,b,k,a,m,n){var e=f.internal_flags,l=1,d=0,g=0;if(f.free_format){e.bitrate_index=0;d=new xa(d);var q=w.ResvFrameBegin(f,d);d=d.bits;m[0]=q}else e.bitrate_index=e.VBR_max_bitrate,d=new xa(d),w.ResvFrameBegin(f,d),d=d.bits,get_framebits(f,m),q=m[e.VBR_max_bitrate];for(m=0;m<e.mode_gr;m++){E.on_pe(f,b,n[m],d,m,0);e.mode_ext==c.MPG_MD_MS_LR&&ms_convert(e.l3_side,m);for(var v=0;v<e.channels_out;++v){var p=e.l3_side.tt[m][v];e.masking_lower=Math.pow(10,.1*e.PSY.mask_adjust);
init_outer_loop(e,p);0!=E.calc_xmin(f,k[m][v],p,a[m][v])&&(l=0);g+=n[m][v]}}for(m=0;m<e.mode_gr;m++)for(v=0;v<e.channels_out;v++)g>q&&(n[m][v]*=q,n[m][v]/=g);return l};this.calc_target_bits=function(f,b,k,a,m,u){var e=f.internal_flags,l=e.l3_side;e.bitrate_index=e.VBR_max_bitrate;var d=new xa(0);u[0]=w.ResvFrameBegin(f,d);e.bitrate_index=1;d=n.getframebits(f)-8*e.sideinfo_len;m[0]=d/(e.mode_gr*e.channels_out);d=f.VBR_mean_bitrate_kbps*f.framesize*1E3;0!=(e.substep_shaping&1)&&(d*=1.09);d/=f.out_samplerate;
d-=8*e.sideinfo_len;d/=e.mode_gr*e.channels_out;var g=.93+.07*(11-f.compression_ratio)/5.5;.9>g&&(g=.9);1<g&&(g=1);for(f=0;f<e.mode_gr;f++){var q=0;for(m=0;m<e.channels_out;m++){a[f][m]=int(g*d);if(700<b[f][m]){var v=int((b[f][m]-700)/1.4),p=l.tt[f][m];a[f][m]=int(g*d);p.block_type==c.SHORT_TYPE&&v<d/2&&(v=d/2);v>3*d/2?v=3*d/2:0>v&&(v=0);a[f][m]+=v}a[f][m]>da.MAX_BITS_PER_CHANNEL&&(a[f][m]=da.MAX_BITS_PER_CHANNEL);q+=a[f][m]}if(q>da.MAX_BITS_PER_GRANULE)for(m=0;m<e.channels_out;++m)a[f][m]*=da.MAX_BITS_PER_GRANULE,
a[f][m]/=q}if(e.mode_ext==c.MPG_MD_MS_LR)for(f=0;f<e.mode_gr;f++)E.reduce_side(a[f],k[f],d*e.channels_out,da.MAX_BITS_PER_GRANULE);for(f=b=0;f<e.mode_gr;f++)for(m=0;m<e.channels_out;m++)a[f][m]>da.MAX_BITS_PER_CHANNEL&&(a[f][m]=da.MAX_BITS_PER_CHANNEL),b+=a[f][m];if(b>u[0])for(f=0;f<e.mode_gr;f++)for(m=0;m<e.channels_out;m++)a[f][m]*=u[0],a[f][m]/=b}}function Fc(){function u(b,c,a){for(var f=10,n=c+238-14-286,e=-15;0>e;e++){var l=k[f+-10];var d=b[n+-224]*l;var g=b[c+224]*l;l=k[f+-9];d+=b[n+-160]*
l;g+=b[c+160]*l;l=k[f+-8];d+=b[n+-96]*l;g+=b[c+96]*l;l=k[f+-7];d+=b[n+-32]*l;g+=b[c+32]*l;l=k[f+-6];d+=b[n+32]*l;g+=b[c+-32]*l;l=k[f+-5];d+=b[n+96]*l;g+=b[c+-96]*l;l=k[f+-4];d+=b[n+160]*l;g+=b[c+-160]*l;l=k[f+-3];d+=b[n+224]*l;g+=b[c+-224]*l;l=k[f+-2];d+=b[c+-256]*l;g-=b[n+256]*l;l=k[f+-1];d+=b[c+-192]*l;g-=b[n+192]*l;l=k[f+0];d+=b[c+-128]*l;g-=b[n+128]*l;l=k[f+1];d+=b[c+-64]*l;g-=b[n+64]*l;l=k[f+2];d+=b[c+0]*l;g-=b[n+0]*l;l=k[f+3];d+=b[c+64]*l;g-=b[n+-64]*l;l=k[f+4];d+=b[c+128]*l;g-=b[n+-128]*l;
l=k[f+5];d+=b[c+192]*l;g-=b[n+-192]*l;d*=k[f+6];l=g-d;a[30+2*e]=g+d;a[31+2*e]=k[f+7]*l;f+=18;c--;n++}g=b[c+-16]*k[f+-10];d=b[c+-32]*k[f+-2];g+=(b[c+-48]-b[c+16])*k[f+-9];d+=b[c+-96]*k[f+-1];g+=(b[c+-80]+b[c+48])*k[f+-8];d+=b[c+-160]*k[f+0];g+=(b[c+-112]-b[c+80])*k[f+-7];d+=b[c+-224]*k[f+1];g+=(b[c+-144]+b[c+112])*k[f+-6];d-=b[c+32]*k[f+2];g+=(b[c+-176]-b[c+144])*k[f+-5];d-=b[c+96]*k[f+3];g+=(b[c+-208]+b[c+176])*k[f+-4];d-=b[c+160]*k[f+4];g+=(b[c+-240]-b[c+208])*k[f+-3];d-=b[c+224];b=d-g;c=d+g;g=a[14];
d=a[15]-g;a[31]=c+g;a[30]=b+d;a[15]=b-d;a[14]=c-g;d=a[28]-a[0];a[0]+=a[28];a[28]=d*k[f+-36+7];d=a[29]-a[1];a[1]+=a[29];a[29]=d*k[f+-36+7];d=a[26]-a[2];a[2]+=a[26];a[26]=d*k[f+-72+7];d=a[27]-a[3];a[3]+=a[27];a[27]=d*k[f+-72+7];d=a[24]-a[4];a[4]+=a[24];a[24]=d*k[f+-108+7];d=a[25]-a[5];a[5]+=a[25];a[25]=d*k[f+-108+7];d=a[22]-a[6];a[6]+=a[22];a[22]=d*aa.SQRT2;d=a[23]-a[7];a[7]+=a[23];a[23]=d*aa.SQRT2-a[7];a[7]-=a[6];a[22]-=a[7];a[23]-=a[22];d=a[6];a[6]=a[31]-d;a[31]+=d;d=a[7];a[7]=a[30]-d;a[30]+=d;d=
a[22];a[22]=a[15]-d;a[15]+=d;d=a[23];a[23]=a[14]-d;a[14]+=d;d=a[20]-a[8];a[8]+=a[20];a[20]=d*k[f+-180+7];d=a[21]-a[9];a[9]+=a[21];a[21]=d*k[f+-180+7];d=a[18]-a[10];a[10]+=a[18];a[18]=d*k[f+-216+7];d=a[19]-a[11];a[11]+=a[19];a[19]=d*k[f+-216+7];d=a[16]-a[12];a[12]+=a[16];a[16]=d*k[f+-252+7];d=a[17]-a[13];a[13]+=a[17];a[17]=d*k[f+-252+7];d=-a[20]+a[24];a[20]+=a[24];a[24]=d*k[f+-216+7];d=-a[21]+a[25];a[21]+=a[25];a[25]=d*k[f+-216+7];d=a[4]-a[8];a[4]+=a[8];a[8]=d*k[f+-216+7];d=a[5]-a[9];a[5]+=a[9];a[9]=
d*k[f+-216+7];d=a[0]-a[12];a[0]+=a[12];a[12]=d*k[f+-72+7];d=a[1]-a[13];a[1]+=a[13];a[13]=d*k[f+-72+7];d=a[16]-a[28];a[16]+=a[28];a[28]=d*k[f+-72+7];d=-a[17]+a[29];a[17]+=a[29];a[29]=d*k[f+-72+7];d=aa.SQRT2*(a[2]-a[10]);a[2]+=a[10];a[10]=d;d=aa.SQRT2*(a[3]-a[11]);a[3]+=a[11];a[11]=d;d=aa.SQRT2*(-a[18]+a[26]);a[18]+=a[26];a[26]=d-a[18];d=aa.SQRT2*(-a[19]+a[27]);a[19]+=a[27];a[27]=d-a[19];d=a[2];a[19]-=a[3];a[3]-=d;a[2]=a[31]-d;a[31]+=d;d=a[3];a[11]-=a[19];a[18]-=d;a[3]=a[30]-d;a[30]+=d;d=a[18];a[27]-=
a[11];a[19]-=d;a[18]=a[15]-d;a[15]+=d;d=a[19];a[10]-=d;a[19]=a[14]-d;a[14]+=d;d=a[10];a[11]-=d;a[10]=a[23]-d;a[23]+=d;d=a[11];a[26]-=d;a[11]=a[22]-d;a[22]+=d;d=a[26];a[27]-=d;a[26]=a[7]-d;a[7]+=d;d=a[27];a[27]=a[6]-d;a[6]+=d;d=aa.SQRT2*(a[0]-a[4]);a[0]+=a[4];a[4]=d;d=aa.SQRT2*(a[1]-a[5]);a[1]+=a[5];a[5]=d;d=aa.SQRT2*(a[16]-a[20]);a[16]+=a[20];a[20]=d;d=aa.SQRT2*(a[17]-a[21]);a[17]+=a[21];a[21]=d;d=-aa.SQRT2*(a[8]-a[12]);a[8]+=a[12];a[12]=d-a[8];d=-aa.SQRT2*(a[9]-a[13]);a[9]+=a[13];a[13]=d-a[9];d=
-aa.SQRT2*(a[25]-a[29]);a[25]+=a[29];a[29]=d-a[25];d=-aa.SQRT2*(a[24]+a[28]);a[24]-=a[28];a[28]=d-a[24];d=a[24]-a[16];a[24]=d;d=a[20]-d;a[20]=d;d=a[28]-d;a[28]=d;d=a[25]-a[17];a[25]=d;d=a[21]-d;a[21]=d;d=a[29]-d;a[29]=d;d=a[17]-a[1];a[17]=d;d=a[9]-d;a[9]=d;d=a[25]-d;a[25]=d;d=a[5]-d;a[5]=d;d=a[21]-d;a[21]=d;d=a[13]-d;a[13]=d;d=a[29]-d;a[29]=d;d=a[1]-a[0];a[1]=d;d=a[16]-d;a[16]=d;d=a[17]-d;a[17]=d;d=a[8]-d;a[8]=d;d=a[9]-d;a[9]=d;d=a[24]-d;a[24]=d;d=a[25]-d;a[25]=d;d=a[4]-d;a[4]=d;d=a[5]-d;a[5]=d;d=
a[20]-d;a[20]=d;d=a[21]-d;a[21]=d;d=a[12]-d;a[12]=d;d=a[13]-d;a[13]=d;d=a[28]-d;a[28]=d;d=a[29]-d;a[29]=d;d=a[0];a[0]+=a[31];a[31]-=d;d=a[1];a[1]+=a[30];a[30]-=d;d=a[16];a[16]+=a[15];a[15]-=d;d=a[17];a[17]+=a[14];a[14]-=d;d=a[8];a[8]+=a[23];a[23]-=d;d=a[9];a[9]+=a[22];a[22]-=d;d=a[24];a[24]+=a[7];a[7]-=d;d=a[25];a[25]+=a[6];a[6]-=d;d=a[4];a[4]+=a[27];a[27]-=d;d=a[5];a[5]+=a[26];a[26]-=d;d=a[20];a[20]+=a[11];a[11]-=d;d=a[21];a[21]+=a[10];a[10]-=d;d=a[12];a[12]+=a[19];a[19]-=d;d=a[13];a[13]+=a[18];
a[18]-=d;d=a[28];a[28]+=a[3];a[3]-=d;d=a[29];a[29]+=a[2];a[2]-=d}var k=[-.1482523854003001,32.308141959636465,296.40344946382766,883.1344870032432,11113.947376231741,1057.2713659324597,305.7402417275812,30.825928907280012,3.8533188138216365,59.42900443849514,709.5899960123345,5281.91112291017,-5829.66483675846,-817.6293103748613,-76.91656988279972,-4.594269939176596,.9063471690191471,.1960342806591213,-.15466694054279598,34.324387823855965,301.8067566458425,817.599602898885,11573.795901679885,1181.2520595540152,
321.59731579894424,31.232021761053772,3.7107095756221318,53.650946155329365,684.167428119626,5224.56624370173,-6366.391851890084,-908.9766368219582,-89.83068876699639,-5.411397422890401,.8206787908286602,.3901806440322567,-.16070888947830023,36.147034243915876,304.11815768187864,732.7429163887613,11989.60988270091,1300.012278487897,335.28490093152146,31.48816102859945,3.373875931311736,47.232241542899175,652.7371796173471,5132.414255594984,-6909.087078780055,-1001.9990371107289,-103.62185754286375,
-6.104916304710272,.7416505462720353,.5805693545089249,-.16636367662261495,37.751650073343995,303.01103387567713,627.9747488785183,12358.763425278165,1412.2779918482834,346.7496836825721,31.598286663170416,3.1598635433980946,40.57878626349686,616.1671130880391,5007.833007176154,-7454.040671756168,-1095.7960341867115,-118.24411666465777,-6.818469345853504,.6681786379192989,.7653668647301797,-.1716176790982088,39.11551877123304,298.3413246578966,503.5259106886539,12679.589408408976,1516.5821921214542,
355.9850766329023,31.395241710249053,2.9164211881972335,33.79716964664243,574.8943997801362,4853.234992253242,-7997.57021486075,-1189.7624067269965,-133.6444792601766,-7.7202770609839915,.5993769336819237,.9427934736519954,-.17645823955292173,40.21879108166477,289.9982036694474,359.3226160751053,12950.259102786438,1612.1013903507662,362.85067106591504,31.045922092242872,2.822222032597987,26.988862316190684,529.8996541764288,4671.371946949588,-8535.899136645805,-1282.5898586244496,-149.58553632943463,
-8.643494270763135,.5345111359507916,1.111140466039205,-.36174739330527045,41.04429910497807,277.5463268268618,195.6386023135583,13169.43812144731,1697.6433561479398,367.40983966190305,30.557037410382826,2.531473372857427,20.070154905927314,481.50208566532336,4464.970341588308,-9065.36882077239,-1373.62841526722,-166.1660487028118,-9.58289321133207,.4729647758913199,1.268786568327291,-.36970682634889585,41.393213350082036,261.2935935556502,12.935476055240873,13336.131683328815,1772.508612059496,369.76534388639965,
29.751323653701338,2.4023193045459172,13.304795348228817,430.5615775526625,4237.0568611071185,-9581.931701634761,-1461.6913552409758,-183.12733958476446,-10.718010163869403,.41421356237309503,1.414213562373095,-.37677560326535325,41.619486213528496,241.05423794991074,-187.94665032361226,13450.063605744153,1836.153896465782,369.4908799925761,29.001847876923147,2.0714759319987186,6.779591200894186,377.7767837205709,3990.386575512536,-10081.709459700915,-1545.947424837898,-200.3762958015653,-11.864482073055006,
.3578057213145241,1.546020906725474,-.3829366947518991,41.1516456456653,216.47684307105183,-406.1569483347166,13511.136535077321,1887.8076599260432,367.3025214564151,28.136213436723654,1.913880671464418,.3829366947518991,323.85365704338597,3728.1472257487526,-10561.233882199509,-1625.2025997821418,-217.62525175416,-13.015432208941645,.3033466836073424,1.66293922460509,-.5822628872992417,40.35639251440489,188.20071124269245,-640.2706748618148,13519.21490106562,1927.6022433578062,362.8197642637487,
26.968821921868447,1.7463817695935329,-5.62650678237171,269.3016715297017,3453.386536448852,-11016.145278780888,-1698.6569643425091,-234.7658734267683,-14.16351421663124,.2504869601913055,1.76384252869671,-.5887180101749253,39.23429103868072,155.76096234403798,-889.2492977967378,13475.470561874661,1955.0535223723712,356.4450994756727,25.894952980042156,1.5695032905781554,-11.181939564328772,214.80884394039484,3169.1640829158237,-11443.321309975563,-1765.1588461316153,-251.68908574481912,-15.49755935939164,
.198912367379658,1.847759065022573,-.7912582233652842,37.39369355329111,119.699486012458,-1151.0956593239027,13380.446257078214,1970.3952110853447,348.01959814116185,24.731487364283044,1.3850130831637748,-16.421408865300393,161.05030052864092,2878.3322807850063,-11838.991423510031,-1823.985884688674,-268.2854986386903,-16.81724543849939,.1483359875383474,1.913880671464418,-.7960642926861912,35.2322109610459,80.01928065061526,-1424.0212633405113,13235.794061869668,1973.804052543835,337.9908651258184,
23.289159354463873,1.3934255946442087,-21.099669467133474,108.48348407242611,2583.700758091299,-12199.726194855148,-1874.2780658979746,-284.2467154529415,-18.11369784385905,.09849140335716425,1.961570560806461,-.998795456205172,32.56307803611191,36.958364584370486,-1706.075448829146,13043.287458812016,1965.3831106103316,326.43182772364605,22.175018750622293,1.198638339011324,-25.371248002043963,57.53505923036915,2288.41886619975,-12522.674544337233,-1914.8400385312243,-299.26241273417224,-19.37805630698734,
.04912684976946725,1.990369453344394,.0178904535*aa.SQRT2/2.384E-6,.008938074*aa.SQRT2/2.384E-6,.0015673635*aa.SQRT2/2.384E-6,.001228571*aa.SQRT2/2.384E-6,4.856585E-4*aa.SQRT2/2.384E-6,1.09434E-4*aa.SQRT2/2.384E-6,5.0783E-5*aa.SQRT2/2.384E-6,6.914E-6*aa.SQRT2/2.384E-6,12804.797818791945,1945.5515939597317,313.4244966442953,20.801593959731544,1995.1556208053692,9.000838926174497,-29.20218120805369],n=[[2.382191739347913E-13,6.423305872147834E-13,9.400849094049688E-13,1.122435026096556E-12,1.183840321267481E-12,
1.122435026096556E-12,9.40084909404969E-13,6.423305872147839E-13,2.382191739347918E-13,5.456116108943412E-12,4.878985199565852E-12,4.240448995017367E-12,3.559909094758252E-12,2.858043359288075E-12,2.156177623817898E-12,1.475637723558783E-12,8.371015190102974E-13,2.599706096327376E-13,-5.456116108943412E-12,-4.878985199565852E-12,-4.240448995017367E-12,-3.559909094758252E-12,-2.858043359288076E-12,-2.156177623817898E-12,-1.475637723558783E-12,-8.371015190102975E-13,-2.599706096327376E-13,-2.382191739347923E-13,
-6.423305872147843E-13,-9.400849094049696E-13,-1.122435026096556E-12,-1.183840321267481E-12,-1.122435026096556E-12,-9.400849094049694E-13,-6.42330587214784E-13,-2.382191739347918E-13],[2.382191739347913E-13,6.423305872147834E-13,9.400849094049688E-13,1.122435026096556E-12,1.183840321267481E-12,1.122435026096556E-12,9.400849094049688E-13,6.423305872147841E-13,2.382191739347918E-13,5.456116108943413E-12,4.878985199565852E-12,4.240448995017367E-12,3.559909094758253E-12,2.858043359288075E-12,2.156177623817898E-12,
1.475637723558782E-12,8.371015190102975E-13,2.599706096327376E-13,-5.461314069809755E-12,-4.921085770524055E-12,-4.343405037091838E-12,-3.732668368707687E-12,-3.093523840190885E-12,-2.430835727329465E-12,-1.734679010007751E-12,-9.74825365660928E-13,-2.797435120168326E-13,0,0,0,0,0,0,-2.283748241799531E-13,-4.037858874020686E-13,-2.146547464825323E-13],[.1316524975873958,.414213562373095,.7673269879789602,1.091308501069271,1.303225372841206,1.56968557711749,1.920982126971166,2.414213562373094,3.171594802363212,
4.510708503662055,7.595754112725146,22.90376554843115,.984807753012208,.6427876096865394,.3420201433256688,.9396926207859084,-.1736481776669303,-.7660444431189779,.8660254037844387,.5,-.5144957554275265,-.4717319685649723,-.3133774542039019,-.1819131996109812,-.09457419252642064,-.04096558288530405,-.01419856857247115,-.003699974673760037,.8574929257125442,.8817419973177052,.9496286491027329,.9833145924917901,.9955178160675857,.9991605581781475,.999899195244447,.9999931550702802],[0,0,0,0,0,0,2.283748241799531E-13,
4.037858874020686E-13,2.146547464825323E-13,5.461314069809755E-12,4.921085770524055E-12,4.343405037091838E-12,3.732668368707687E-12,3.093523840190885E-12,2.430835727329466E-12,1.734679010007751E-12,9.74825365660928E-13,2.797435120168326E-13,-5.456116108943413E-12,-4.878985199565852E-12,-4.240448995017367E-12,-3.559909094758253E-12,-2.858043359288075E-12,-2.156177623817898E-12,-1.475637723558782E-12,-8.371015190102975E-13,-2.599706096327376E-13,-2.382191739347913E-13,-6.423305872147834E-13,-9.400849094049688E-13,
-1.122435026096556E-12,-1.183840321267481E-12,-1.122435026096556E-12,-9.400849094049688E-13,-6.423305872147841E-13,-2.382191739347918E-13]],w=n[c.SHORT_TYPE],E=n[c.SHORT_TYPE],B=n[c.SHORT_TYPE],G=n[c.SHORT_TYPE],f=[0,1,16,17,8,9,24,25,4,5,20,21,12,13,28,29,2,3,18,19,10,11,26,27,6,7,22,23,14,15,30,31];this.mdct_sub48=function(b,k,a){for(var m=286,v=0;v<b.channels_out;v++){for(var e=0;e<b.mode_gr;e++){for(var l,d=b.l3_side.tt[e][v],g=d.xr,q=0,D=b.sb_sample[v][1-e],p=0,r=0;9>r;r++)for(u(k,m,D[p]),u(k,
m+32,D[p+1]),p+=2,m+=64,l=1;32>l;l+=2)D[p-1][l]*=-1;for(l=0;32>l;l++,q+=18){D=d.block_type;p=b.sb_sample[v][e];var t=b.sb_sample[v][1-e];0!=d.mixed_block_flag&&2>l&&(D=0);if(1E-12>b.amp_filter[l])na.fill(g,q+0,q+18,0);else{if(1>b.amp_filter[l])for(r=0;18>r;r++)t[r][f[l]]*=b.amp_filter[l];if(D==c.SHORT_TYPE){for(r=-3;0>r;r++){var J=n[c.SHORT_TYPE][r+3];g[q+3*r+9]=p[9+r][f[l]]*J-p[8-r][f[l]];g[q+3*r+18]=p[14-r][f[l]]*J+p[15+r][f[l]];g[q+3*r+10]=p[15+r][f[l]]*J-p[14-r][f[l]];g[q+3*r+19]=t[2-r][f[l]]*
J+t[3+r][f[l]];g[q+3*r+11]=t[3+r][f[l]]*J-t[2-r][f[l]];g[q+3*r+20]=t[8-r][f[l]]*J+t[9+r][f[l]]}r=g;p=q;for(J=0;3>J;J++){var h=r[p+6]*n[c.SHORT_TYPE][0]-r[p+15];t=r[p+0]*n[c.SHORT_TYPE][2]-r[p+9];var x=h+t;var y=h-t;h=r[p+15]*n[c.SHORT_TYPE][0]+r[p+6];t=r[p+9]*n[c.SHORT_TYPE][2]+r[p+0];var A=h+t;var N=-h+t;t=2.069978111953089E-11*(r[p+3]*n[c.SHORT_TYPE][1]-r[p+12]);h=2.069978111953089E-11*(r[p+12]*n[c.SHORT_TYPE][1]+r[p+3]);r[p+0]=1.90752519173728E-11*x+t;r[p+15]=1.90752519173728E-11*-A+h;y*=1.6519652744032674E-11;
A=9.537625958686404E-12*A+h;r[p+3]=y-A;r[p+6]=y+A;x=9.537625958686404E-12*x-t;N*=1.6519652744032674E-11;r[p+9]=x+N;r[p+12]=x-N;p++}}else{J=K(18);for(r=-9;0>r;r++)x=n[D][r+27]*t[r+9][f[l]]+n[D][r+36]*t[8-r][f[l]],y=n[D][r+9]*p[r+9][f[l]]-n[D][r+18]*p[8-r][f[l]],J[r+9]=x-y*w[3+r+9],J[r+18]=x*w[3+r+9]+y;r=g;p=q;x=J;var H=x[17]-x[9];var O=x[15]-x[11];var F=x[14]-x[12];N=x[0]+x[8];A=x[1]+x[7];h=x[2]+x[6];y=x[3]+x[5];r[p+17]=N+h-y-(A-x[4]);J=(N+h-y)*E[19]+(A-x[4]);t=(H-O-F)*E[18];r[p+5]=t+J;r[p+6]=t-J;
var C=(x[16]-x[10])*E[18];A=A*E[19]+x[4];t=H*E[12]+C+O*E[13]+F*E[14];J=-N*E[16]+A-h*E[17]+y*E[15];r[p+1]=t+J;r[p+2]=t-J;t=H*E[13]-C-O*E[14]+F*E[12];J=-N*E[17]+A-h*E[15]+y*E[16];r[p+9]=t+J;r[p+10]=t-J;t=H*E[14]-C+O*E[12]-F*E[13];J=N*E[15]-A+h*E[16]-y*E[17];r[p+13]=t+J;r[p+14]=t-J;H=x[8]-x[0];O=x[6]-x[2];F=x[5]-x[3];N=x[17]+x[9];A=x[16]+x[10];h=x[15]+x[11];y=x[14]+x[12];r[p+0]=N+h+y+(A+x[13]);t=(N+h+y)*E[19]-(A+x[13]);J=(H-O+F)*E[18];r[p+11]=t+J;r[p+12]=t-J;C=(x[7]-x[1])*E[18];A=x[13]-A*E[19];t=N*E[15]-
A+h*E[16]+y*E[17];J=H*E[14]+C+O*E[12]+F*E[13];r[p+3]=t+J;r[p+4]=t-J;t=-N*E[17]+A-h*E[15]-y*E[16];J=H*E[13]+C-O*E[14]-F*E[12];r[p+7]=t+J;r[p+8]=t-J;t=-N*E[16]+A-h*E[17]-y*E[15];J=H*E[12]-C+O*E[13]-F*E[14];r[p+15]=t+J;r[p+16]=t-J}}if(D!=c.SHORT_TYPE&&0!=l)for(r=7;0<=r;--r)D=g[q+r]*B[20+r]+g[q+-1-r]*G[28+r],p=g[q+r]*G[28+r]-g[q+-1-r]*B[20+r],g[q+-1-r]=D,g[q+r]=p}}k=a;m=286;if(1==b.mode_gr)for(e=0;18>e;e++)T.arraycopy(b.sb_sample[v][1][e],0,b.sb_sample[v][0][e],0,32)}}}function Xa(){this.thm=new Xb;this.en=
new Xb}function c(){var u=c.FFTOFFSET,k=c.MPG_MD_MS_LR,n=null,w=this.psy=null,E=null,B=null;this.setModules=function(c,b,k,a){n=c;w=this.psy=b;E=a;B=k};var ha=new Fc;this.lame_encode_mp3_frame=function(f,b,v,a,m,z){var e=Ob([2,2]);e[0][0]=new Xa;e[0][1]=new Xa;e[1][0]=new Xa;e[1][1]=new Xa;var l=Ob([2,2]);l[0][0]=new Xa;l[0][1]=new Xa;l[1][0]=new Xa;l[1][1]=new Xa;var d=[null,null],g=f.internal_flags,q=ca([2,4]),D=[.5,.5],p=[[0,0],[0,0]],r=[[0,0],[0,0]];d[0]=b;d[1]=v;if(0==g.lame_encode_frame_init){b=
f.internal_flags;var t,J;if(0==b.lame_encode_frame_init){v=K(2014);var h=K(2014);b.lame_encode_frame_init=1;for(J=t=0;t<286+576*(1+b.mode_gr);++t)t<576*b.mode_gr?(v[t]=0,2==b.channels_out&&(h[t]=0)):(v[t]=d[0][J],2==b.channels_out&&(h[t]=d[1][J]),++J);for(J=0;J<b.mode_gr;J++)for(t=0;t<b.channels_out;t++)b.l3_side.tt[J][t].block_type=c.SHORT_TYPE;ha.mdct_sub48(b,v,h)}}g.padding=0;0>(g.slot_lag-=g.frac_SpF)&&(g.slot_lag+=f.out_samplerate,g.padding=1);if(0!=g.psymodel)for(h=[null,null],t=0,J=X(2),v=
0;v<g.mode_gr;v++){for(b=0;b<g.channels_out;b++)h[b]=d[b],t=576+576*v-c.FFTOFFSET;b=f.VBR==G.vbr_mtrh||f.VBR==G.vbr_mt?w.L3psycho_anal_vbr(f,h,t,v,e,l,p[v],r[v],q[v],J):w.L3psycho_anal_ns(f,h,t,v,e,l,p[v],r[v],q[v],J);if(0!=b)return-4;f.mode==la.JOINT_STEREO&&(D[v]=q[v][2]+q[v][3],0<D[v]&&(D[v]=q[v][3]/D[v]));for(b=0;b<g.channels_out;b++){var x=g.l3_side.tt[v][b];x.block_type=J[b];x.mixed_block_flag=0}}else for(v=0;v<g.mode_gr;v++)for(b=0;b<g.channels_out;b++)g.l3_side.tt[v][b].block_type=c.NORM_TYPE,
g.l3_side.tt[v][b].mixed_block_flag=0,r[v][b]=p[v][b]=700;0==g.ATH.useAdjust?g.ATH.adjust=1:(b=g.loudness_sq[0][0],q=g.loudness_sq[1][0],2==g.channels_out?(b+=g.loudness_sq[0][1],q+=g.loudness_sq[1][1]):(b+=b,q+=q),2==g.mode_gr&&(b=Math.max(b,q)),b=.5*b*g.ATH.aaSensitivityP,.03125<b?(1<=g.ATH.adjust?g.ATH.adjust=1:g.ATH.adjust<g.ATH.adjustLimit&&(g.ATH.adjust=g.ATH.adjustLimit),g.ATH.adjustLimit=1):(q=31.98*b+6.25E-4,g.ATH.adjust>=q?(g.ATH.adjust*=.075*q+.925,g.ATH.adjust<q&&(g.ATH.adjust=q)):g.ATH.adjustLimit>=
q?g.ATH.adjust=q:g.ATH.adjust<g.ATH.adjustLimit&&(g.ATH.adjust=g.ATH.adjustLimit),g.ATH.adjustLimit=q));ha.mdct_sub48(g,d[0],d[1]);g.mode_ext=c.MPG_MD_LR_LR;if(f.force_ms)g.mode_ext=c.MPG_MD_MS_LR;else if(f.mode==la.JOINT_STEREO){for(v=h=q=0;v<g.mode_gr;v++)for(b=0;b<g.channels_out;b++)q+=r[v][b],h+=p[v][b];q<=1*h&&(q=g.l3_side.tt[0],b=g.l3_side.tt[g.mode_gr-1],q[0].block_type==q[1].block_type&&b[0].block_type==b[1].block_type&&(g.mode_ext=c.MPG_MD_MS_LR))}g.mode_ext==k&&(e=l,p=r);if(f.analysis&&
null!=g.pinfo)for(v=0;v<g.mode_gr;v++)for(b=0;b<g.channels_out;b++)g.pinfo.ms_ratio[v]=g.ms_ratio[v],g.pinfo.ms_ener_ratio[v]=D[v],g.pinfo.blocktype[v][b]=g.l3_side.tt[v][b].block_type,g.pinfo.pe[v][b]=p[v][b],T.arraycopy(g.l3_side.tt[v][b].xr,0,g.pinfo.xr[v][b],0,576),g.mode_ext==k&&(g.pinfo.ers[v][b]=g.pinfo.ers[v][b+2],T.arraycopy(g.pinfo.energy[v][b+2],0,g.pinfo.energy[v][b],0,g.pinfo.energy[v][b].length));if(f.VBR==G.vbr_off||f.VBR==G.vbr_abr){for(l=0;18>l;l++)g.nsPsy.pefirbuf[l]=g.nsPsy.pefirbuf[l+
1];for(v=r=0;v<g.mode_gr;v++)for(b=0;b<g.channels_out;b++)r+=p[v][b];g.nsPsy.pefirbuf[18]=r;r=g.nsPsy.pefirbuf[9];for(l=0;9>l;l++)r+=(g.nsPsy.pefirbuf[l]+g.nsPsy.pefirbuf[18-l])*c.fircoef[l];r=3350*g.mode_gr*g.channels_out/r;for(v=0;v<g.mode_gr;v++)for(b=0;b<g.channels_out;b++)p[v][b]*=r}g.iteration_loop.iteration_loop(f,p,D,e);n.format_bitstream(f);a=n.copy_buffer(g,a,m,z,1);f.bWriteVbrTag&&E.addVbrFrame(f);if(f.analysis&&null!=g.pinfo){for(b=0;b<g.channels_out;b++){for(m=0;m<u;m++)g.pinfo.pcmdata[b][m]=
g.pinfo.pcmdata[b][m+f.framesize];for(m=u;1600>m;m++)g.pinfo.pcmdata[b][m]=d[b][m-u]}B.set_frame_pinfo(f,e)}g.bitrate_stereoMode_Hist[g.bitrate_index][4]++;g.bitrate_stereoMode_Hist[15][4]++;2==g.channels_out&&(g.bitrate_stereoMode_Hist[g.bitrate_index][g.mode_ext]++,g.bitrate_stereoMode_Hist[15][g.mode_ext]++);for(f=0;f<g.mode_gr;++f)for(d=0;d<g.channels_out;++d)m=g.l3_side.tt[f][d].block_type|0,0!=g.l3_side.tt[f][d].mixed_block_flag&&(m=4),g.bitrate_blockType_Hist[g.bitrate_index][m]++,g.bitrate_blockType_Hist[g.bitrate_index][5]++,
g.bitrate_blockType_Hist[15][m]++,g.bitrate_blockType_Hist[15][5]++;return a}}function Gc(){this.size=this.pos=this.want=this.seen=this.sum=0;this.bag=null;this.TotalFrameSize=this.nBytesWritten=this.nVbrNumFrames=0}function Hc(){this.tt=[[null,null],[null,null]];this.resvDrain_post=this.resvDrain_pre=this.private_bits=this.main_data_begin=0;this.scfsi=[X(4),X(4)];for(var c=0;2>c;c++)for(var k=0;2>k;k++)this.tt[c][k]=new rb}function Ic(){this.last_en_subshort=ca([4,9]);this.lastAttacks=X(4);this.pefirbuf=
K(19);this.longfact=K(c.SBMAX_l);this.shortfact=K(c.SBMAX_s);this.attackthre_s=this.attackthre=0}function Xb(){this.l=K(c.SBMAX_l);this.s=ca([c.SBMAX_s,3]);var u=this;this.assign=function(k){T.arraycopy(k.l,0,u.l,0,c.SBMAX_l);for(var n=0;n<c.SBMAX_s;n++)for(var w=0;3>w;w++)u.s[n][w]=k.s[n][w]}}function da(){function u(){this.ptr=this.write_timing=0;this.buf=new Int8Array(40)}this.fill_buffer_resample_init=this.iteration_init_init=this.lame_encode_frame_init=this.Class_ID=0;this.mfbuf=ca([2,da.MFSIZE]);
this.full_outer_loop=this.use_best_huffman=this.subblock_gain=this.noise_shaping_stop=this.psymodel=this.substep_shaping=this.noise_shaping_amp=this.noise_shaping=this.highpass2=this.highpass1=this.lowpass2=this.lowpass1=this.mode_ext=this.samplerate_index=this.bitrate_index=this.VBR_max_bitrate=this.VBR_min_bitrate=this.mf_size=this.mf_samples_to_encode=this.resample_ratio=this.channels_out=this.channels_in=this.mode_gr=0;this.l3_side=new Hc;this.ms_ratio=K(2);this.slot_lag=this.frac_SpF=this.padding=
0;this.tag_spec=null;this.nMusicCRC=0;this.OldValue=X(2);this.CurrentStep=X(2);this.masking_lower=0;this.bv_scf=X(576);this.pseudohalf=X(sa.SFBMAX);this.sfb21_extra=!1;this.inbuf_old=Array(2);this.blackfilt=Array(2*da.BPC+1);this.itime=new Float64Array(2);this.sideinfo_len=0;this.sb_sample=ca([2,2,18,c.SBLIMIT]);this.amp_filter=K(32);this.header=Array(da.MAX_HEADER_BUF);this.ResvMax=this.ResvSize=this.ancillary_flag=this.w_ptr=this.h_ptr=0;this.scalefac_band=new za;this.minval_l=K(c.CBANDS);this.minval_s=
K(c.CBANDS);this.nb_1=ca([4,c.CBANDS]);this.nb_2=ca([4,c.CBANDS]);this.nb_s1=ca([4,c.CBANDS]);this.nb_s2=ca([4,c.CBANDS]);this.s3_ll=this.s3_ss=null;this.decay=0;this.thm=Array(4);this.en=Array(4);this.tot_ener=K(4);this.loudness_sq=ca([2,2]);this.loudness_sq_save=K(2);this.mld_l=K(c.SBMAX_l);this.mld_s=K(c.SBMAX_s);this.bm_l=X(c.SBMAX_l);this.bo_l=X(c.SBMAX_l);this.bm_s=X(c.SBMAX_s);this.bo_s=X(c.SBMAX_s);this.npart_s=this.npart_l=0;this.s3ind=Ia([c.CBANDS,2]);this.s3ind_s=Ia([c.CBANDS,2]);this.numlines_s=
X(c.CBANDS);this.numlines_l=X(c.CBANDS);this.rnumlines_l=K(c.CBANDS);this.mld_cb_l=K(c.CBANDS);this.mld_cb_s=K(c.CBANDS);this.numlines_l_num1=this.numlines_s_num1=0;this.pe=K(4);this.ms_ener_ratio_old=this.ms_ratio_l_old=this.ms_ratio_s_old=0;this.blocktype_old=X(2);this.nsPsy=new Ic;this.VBR_seek_table=new Gc;this.PSY=this.ATH=null;this.nogap_current=this.nogap_total=0;this.findPeakSample=this.findReplayGain=this.decode_on_the_fly=!0;this.AudiophileGain=this.RadioGain=this.PeakSample=0;this.rgdata=
null;this.noclipScale=this.noclipGainChange=0;this.bitrate_stereoMode_Hist=Ia([16,5]);this.bitrate_blockType_Hist=Ia([16,6]);this.hip=this.pinfo=null;this.in_buffer_nsamples=0;this.iteration_loop=this.in_buffer_1=this.in_buffer_0=null;for(var k=0;k<this.en.length;k++)this.en[k]=new Xb;for(k=0;k<this.thm.length;k++)this.thm[k]=new Xb;for(k=0;k<this.header.length;k++)this.header[k]=new u}function Jc(){function u(c,k,f){var b=0;f<<=1;var n=k+f;var a=4;do{var m;var u=a>>1;var e=a;var l=a<<1;var d=l+e;
a=l<<1;var g=k;var q=g+u;do{var B=c[g+0]-c[g+e];var p=c[g+0]+c[g+e];var r=c[g+l]-c[g+d];var t=c[g+l]+c[g+d];c[g+l]=p-t;c[g+0]=p+t;c[g+d]=B-r;c[g+e]=B+r;B=c[q+0]-c[q+e];p=c[q+0]+c[q+e];r=aa.SQRT2*c[q+d];t=aa.SQRT2*c[q+l];c[q+l]=p-t;c[q+0]=p+t;c[q+d]=B-r;c[q+e]=B+r;q+=a;g+=a}while(g<n);var E=w[b+0];var h=w[b+1];for(m=1;m<u;m++){var x=1-2*h*h;var y=2*h*E;g=k+m;q=k+e-m;do{var A=y*c[g+e]-x*c[q+e];t=x*c[g+e]+y*c[q+e];B=c[g+0]-t;p=c[g+0]+t;var K=c[q+0]-A;var H=c[q+0]+A;A=y*c[g+d]-x*c[q+d];t=x*c[g+d]+y*c[q+
d];r=c[g+l]-t;t=c[g+l]+t;var O=c[q+l]-A;var F=c[q+l]+A;A=h*t-E*O;t=E*t+h*O;c[g+l]=p-t;c[g+0]=p+t;c[q+d]=K-A;c[q+e]=K+A;A=E*F-h*r;t=h*F+E*r;c[q+l]=H-t;c[q+0]=H+t;c[g+d]=B-A;c[g+e]=B+A;q+=a;g+=a}while(g<n);x=E;E=x*w[b+0]-h*w[b+1];h=x*w[b+1]+h*w[b+0]}b+=2}while(a<f)}var k=K(c.BLKSIZE),n=K(c.BLKSIZE_s/2),w=[.9238795325112867,.3826834323650898,.9951847266721969,.0980171403295606,.9996988186962042,.02454122852291229,.9999811752826011,.006135884649154475],E=[0,128,64,192,32,160,96,224,16,144,80,208,48,176,
112,240,8,136,72,200,40,168,104,232,24,152,88,216,56,184,120,248,4,132,68,196,36,164,100,228,20,148,84,212,52,180,116,244,12,140,76,204,44,172,108,236,28,156,92,220,60,188,124,252,2,130,66,194,34,162,98,226,18,146,82,210,50,178,114,242,10,138,74,202,42,170,106,234,26,154,90,218,58,186,122,250,6,134,70,198,38,166,102,230,22,150,86,214,54,182,118,246,14,142,78,206,46,174,110,238,30,158,94,222,62,190,126,254];this.fft_short=function(k,w,f,b,v){for(k=0;3>k;k++){var a=c.BLKSIZE_s/2,m=65535&192*(k+1),B=
c.BLKSIZE_s/8-1;do{var e=E[B<<2]&255;var l=n[e]*b[f][v+e+m];var d=n[127-e]*b[f][v+e+m+128];var g=l-d;l+=d;var q=n[e+64]*b[f][v+e+m+64];d=n[63-e]*b[f][v+e+m+192];var D=q-d;q+=d;a-=4;w[k][a+0]=l+q;w[k][a+2]=l-q;w[k][a+1]=g+D;w[k][a+3]=g-D;l=n[e+1]*b[f][v+e+m+1];d=n[126-e]*b[f][v+e+m+129];g=l-d;l+=d;q=n[e+65]*b[f][v+e+m+65];d=n[62-e]*b[f][v+e+m+193];D=q-d;q+=d;w[k][a+c.BLKSIZE_s/2+0]=l+q;w[k][a+c.BLKSIZE_s/2+2]=l-q;w[k][a+c.BLKSIZE_s/2+1]=g+D;w[k][a+c.BLKSIZE_s/2+3]=g-D}while(0<=--B);u(w[k],a,c.BLKSIZE_s/
2)}};this.fft_long=function(n,w,f,b,v){n=c.BLKSIZE/8-1;var a=c.BLKSIZE/2;do{var m=E[n]&255;var B=k[m]*b[f][v+m];var e=k[m+512]*b[f][v+m+512];var l=B-e;B+=e;var d=k[m+256]*b[f][v+m+256];e=k[m+768]*b[f][v+m+768];var g=d-e;d+=e;a-=4;w[a+0]=B+d;w[a+2]=B-d;w[a+1]=l+g;w[a+3]=l-g;B=k[m+1]*b[f][v+m+1];e=k[m+513]*b[f][v+m+513];l=B-e;B+=e;d=k[m+257]*b[f][v+m+257];e=k[m+769]*b[f][v+m+769];g=d-e;d+=e;w[a+c.BLKSIZE/2+0]=B+d;w[a+c.BLKSIZE/2+2]=B-d;w[a+c.BLKSIZE/2+1]=l+g;w[a+c.BLKSIZE/2+3]=l-g}while(0<=--n);u(w,
a,c.BLKSIZE/2)};this.init_fft=function(u){for(u=0;u<c.BLKSIZE;u++)k[u]=.42-.5*Math.cos(2*Math.PI*(u+.5)/c.BLKSIZE)+.08*Math.cos(4*Math.PI*(u+.5)/c.BLKSIZE);for(u=0;u<c.BLKSIZE_s/2;u++)n[u]=.5*(1-Math.cos(2*Math.PI*(u+.5)/c.BLKSIZE_s))}}function Pb(){function u(a,d){for(var b=0,h=0;h<c.BLKSIZE/2;++h)b+=a[h]*d.ATH.eql_w[h];return b*=D}function k(a,c,d,b,f,e){if(c>a)if(c<a*r)var g=c/a;else return a+c;else{if(a>=c*r)return a+c;g=a/c}a+=c;if(6>=b+3){if(g>=p)return a;b=0|aa.FAST_LOG10_X(g,16);return a*
x[b]}b=0|aa.FAST_LOG10_X(g,16);c=0!=e?f.ATH.cb_s[d]*f.ATH.adjust:f.ATH.cb_l[d]*f.ATH.adjust;return a<t*c?a>c?(d=1,13>=b&&(d=y[b]),c=aa.FAST_LOG10_X(a/c,10/15),a*((h[b]-d)*c+d)):13<b?a:a*y[b]:a*h[b]}function n(a,c,d){0>a&&(a=0);0>c&&(c=0);if(0>=a)return c;if(0>=c)return a;var b=c>a?c/a:a/c;if(-2<=d&&2>=d){if(b>=p)return a+c;d=0|aa.FAST_LOG10_X(b,16);return(a+c)*A[d]}if(b<r)return a+c;a<c&&(a=c);return a}function w(a,d,b,h,f){var e,g,l=0,k=0;for(e=g=0;e<c.SBMAX_s;++g,++e){var m=a.bo_s[e],y=a.npart_s;
for(m=m<y?m:y;g<m;)l+=d[g],k+=b[g],g++;a.en[h].s[e][f]=l;a.thm[h].s[e][f]=k;if(g>=y){++e;break}k=a.PSY.bo_s_weight[e];y=1-k;l=k*d[g];k*=b[g];a.en[h].s[e][f]+=l;a.thm[h].s[e][f]+=k;l=y*d[g];k=y*b[g]}for(;e<c.SBMAX_s;++e)a.en[h].s[e][f]=0,a.thm[h].s[e][f]=0}function E(a,d,b,h){var f,e,g=0,l=0;for(f=e=0;f<c.SBMAX_l;++e,++f){var k=a.bo_l[f],m=a.npart_l;for(k=k<m?k:m;e<k;)g+=d[e],l+=b[e],e++;a.en[h].l[f]=g;a.thm[h].l[f]=l;if(e>=m){++f;break}l=a.PSY.bo_l_weight[f];m=1-l;g=l*d[e];l*=b[e];a.en[h].l[f]+=g;
a.thm[h].l[f]+=l;g=m*d[e];l=m*b[e]}for(;f<c.SBMAX_l;++f)a.en[h].l[f]=0,a.thm[h].l[f]=0}function B(a,c,d){return 1<=d?a:0>=d?c:0<c?Math.pow(a/c,d)*c:0}function W(a,d){for(var b=309.07,h=0;h<c.SBMAX_s-1;h++)for(var f=0;3>f;f++){var e=a.thm.s[h][f];if(0<e){e*=d;var g=a.en.s[h][f];g>e&&(b=g>1E10*e?b+23.02585092994046*N[h]:b+N[h]*aa.FAST_LOG10(g/e))}}return b}function f(a,d){for(var b=281.0575,h=0;h<c.SBMAX_l-1;h++){var f=a.thm.l[h];if(0<f){f*=d;var e=a.en.l[h];e>f&&(b=e>1E10*f?b+23.02585092994046*H[h]:
b+H[h]*aa.FAST_LOG10(e/f))}}return b}function b(a,c,b,d,h){var f,e;for(f=e=0;f<a.npart_l;++f){var g=0,l=0,k;for(k=0;k<a.numlines_l[f];++k,++e){var m=c[e];g+=m;l<m&&(l=m)}b[f]=g;d[f]=l;h[f]=g*a.rnumlines_l[f]}}function v(a,c,b,d){var h=J.length-1,f=0,e=b[f]+b[f+1];if(0<e){var g=c[f];g<c[f+1]&&(g=c[f+1]);e=20*(2*g-e)/(e*(a.numlines_l[f]+a.numlines_l[f+1]-1));e|=0;e>h&&(e=h);d[f]=e}else d[f]=0;for(f=1;f<a.npart_l-1;f++)e=b[f-1]+b[f]+b[f+1],0<e?(g=c[f-1],g<c[f]&&(g=c[f]),g<c[f+1]&&(g=c[f+1]),e=20*(3*
g-e)/(e*(a.numlines_l[f-1]+a.numlines_l[f]+a.numlines_l[f+1]-1)),e|=0,e>h&&(e=h),d[f]=e):d[f]=0;e=b[f-1]+b[f];0<e?(g=c[f-1],g<c[f]&&(g=c[f]),e=20*(2*g-e)/(e*(a.numlines_l[f-1]+a.numlines_l[f]-1)),e|=0,e>h&&(e=h),d[f]=e):d[f]=0}function a(a,c,b,d,f,h,e){var g=2*h;f=0<h?Math.pow(10,f):1;for(var l,k,m=0;m<e;++m){var y=a[2][m],p=a[3][m],q=c[0][m],n=c[1][m],x=c[2][m],r=c[3][m];q<=1.58*n&&n<=1.58*q?(l=b[m]*y,k=Math.max(x,Math.min(r,b[m]*p)),l=Math.max(r,Math.min(x,l))):(k=x,l=r);0<h&&(r=d[m]*f,q=Math.min(Math.max(q,
r),Math.max(n,r)),x=Math.max(k,r),r=Math.max(l,r),n=x+r,0<n&&q*g<n&&(q=q*g/n,x*=q,r*=q),k=Math.min(x,k),l=Math.min(r,l));k>y&&(k=y);l>p&&(l=p);c[2][m]=k;c[3][m]=l}}function m(a,c){a=0<=a?27*-a:a*c;return-72>=a?0:Math.exp(.2302585093*a)}function z(a){0>a&&(a=0);a*=.001;return 13*Math.atan(.76*a)+3.5*Math.atan(a*a/56.25)}function e(a,b,d,f,h,e,g,l,k,m,y,p){var q=K(c.CBANDS+1),n=l/(15<p?1152:384),x=X(c.HBLKSIZE),r;l/=k;var u=0,C=0;for(r=0;r<c.CBANDS;r++){var t;var A=z(l*u);q[r]=l*u;for(t=u;.34>z(l*t)-
A&&t<=k/2;t++);a[r]=t-u;for(C=r+1;u<t;)x[u++]=r;if(u>k/2){u=k/2;++r;break}}q[r]=l*u;for(u=0;u<p;u++)r=m[u],A=m[u+1],r=0|Math.floor(.5+y*(r-.5)),0>r&&(r=0),t=0|Math.floor(.5+y*(A-.5)),t>k/2&&(t=k/2),d[u]=(x[r]+x[t])/2,b[u]=x[t],g[u]=(n*A-q[b[u]])/(q[b[u]+1]-q[b[u]]),0>g[u]?g[u]=0:1<g[u]&&(g[u]=1),A=z(l*m[u]*y),A=Math.min(A,15.5)/15.5,e[u]=Math.pow(10,1.25*(1-Math.cos(Math.PI*A))-2.5);for(b=u=0;b<C;b++)d=a[b],A=z(l*u),e=z(l*(u+d-1)),f[b]=.5*(A+e),A=z(l*(u-.5)),e=z(l*(u+d-.5)),h[b]=e-A,u+=d;return C}
function l(a,b,d,f,h,e){var g=ca([c.CBANDS,c.CBANDS]),l=0;if(e)for(var k=0;k<b;k++)for(e=0;e<b;e++){var y=d[k]-d[e];y=0<=y?3*y:1.5*y;if(.5<=y&&2.5>=y){var p=y-.5;p=8*(p*p-2*p)}else p=0;y+=.474;y=15.811389+7.5*y-17.5*Math.sqrt(1+y*y);-60>=y?p=0:(y=Math.exp(.2302585093*(p+y)),p=y/.6609193);y=p*f[e];g[k][e]=y*h[k]}else for(e=0;e<b;e++){p=15+Math.min(21/d[e],12);var q;var n;k=p;for(q=0;1E-20<m(q,k);--q);var x=q;for(n=0;1E-12<Math.abs(n-x);)q=(n+x)/2,0<m(q,k)?n=q:x=q;y=x;for(q=0;1E-20<m(q,k);q+=1);x=0;
for(n=q;1E-12<Math.abs(n-x);)q=(n+x)/2,0<m(q,k)?x=q:n=q;x=n;var r=0;for(n=0;1E3>=n;++n)q=y+n*(x-y)/1E3,q=m(q,k),r+=q;q=1001/(r*(x-y));for(k=0;k<b;k++)y=q*m(d[k]-d[e],p)*f[e],g[k][e]=y*h[k]}for(k=0;k<b;k++){for(e=0;e<b&&!(0<g[k][e]);e++);a[k][0]=e;for(e=b-1;0<e&&!(0<g[k][e]);e--);a[k][1]=e;l+=a[k][1]-a[k][0]+1}d=K(l);for(k=f=0;k<b;k++)for(e=a[k][0];e<=a[k][1];e++)d[f++]=g[k][e];return d}function d(a){a=z(a);a=Math.min(a,15.5)/15.5;return Math.pow(10,1.25*(1-Math.cos(Math.PI*a))-2.5)}function g(a,c){-.3>
a&&(a=3410);a=Math.max(.1,a/1E3);return 3.64*Math.pow(a,-.8)-6.8*Math.exp(-.6*Math.pow(a-3.4,2))+6*Math.exp(-.15*Math.pow(a-8.7,2))+.001*(.6+.04*c)*Math.pow(a,4)}var q=new Jc,D=1/217621504/(c.BLKSIZE/2),p,r,t,J=[1,.79433,.63096,.63096,.63096,.63096,.63096,.25119,.11749],h=[3.3246*3.3246,3.23837*3.23837,9.9500500969,9.0247369744,8.1854926609,7.0440875649,2.46209*2.46209,2.284*2.284,4.4892710641,1.96552*1.96552,1.82335*1.82335,1.69146*1.69146,2.4621061921,2.1508568964,1.37074*1.37074,1.31036*1.31036,
1.5691069696,1.4555939904,1.16203*1.16203,1.2715945225,1.09428*1.09428,1.0659*1.0659,1.0779838276,1.0382591025,1],x=[1.7782755904,1.35879*1.35879,1.38454*1.38454,1.39497*1.39497,1.40548*1.40548,1.3537*1.3537,1.6999465924,1.22321*1.22321,1.3169398564,1],y=[5.5396212496,2.29259*2.29259,4.9868695969,2.12675*2.12675,2.02545*2.02545,1.87894*1.87894,1.74303*1.74303,1.61695*1.61695,2.2499700001,1.39148*1.39148,1.29083*1.29083,1.19746*1.19746,1.2339655056,1.0779838276],A=[1.7782755904,1.35879*1.35879,1.38454*
1.38454,1.39497*1.39497,1.40548*1.40548,1.3537*1.3537,1.6999465924,1.22321*1.22321,1.3169398564,1],N=[11.8,13.6,17.2,32,46.5,51.3,57.5,67.1,71.5,84.6,97.6,130],H=[6.8,5.8,5.8,6.4,6.5,9.9,12.1,14.4,15,18.9,21.6,26.9,34.2,40.2,46.8,56.5,60.7,73.9,85.7,93.4,126.1],O=[-1.730326E-17,-.01703172,-1.349528E-17,.0418072,-6.73278E-17,-.0876324,-3.0835E-17,.1863476,-1.104424E-16,-.627638];this.L3psycho_anal_ns=function(a,d,h,e,g,l,m,y,p,n){var x=a.internal_flags,r=ca([2,c.BLKSIZE]),t=ca([2,3,c.BLKSIZE_s]),A=
K(c.CBANDS+1),I=K(c.CBANDS+1),C=K(c.CBANDS+2),Q=X(2),S=X(2),z,D,F,H,N,Z,L,V=ca([2,576]),ma=X(c.CBANDS+2),R=X(c.CBANDS+2);na.fill(R,0);var T=x.channels_out;a.mode==la.JOINT_STEREO&&(T=4);var M=a.VBR==G.vbr_off?0==x.ResvMax?0:x.ResvSize/x.ResvMax*.5:a.VBR==G.vbr_rh||a.VBR==G.vbr_mtrh||a.VBR==G.vbr_mt?.6:1;for(z=0;z<x.channels_out;z++){var Y=d[z],ha=h+576-350-21+192;for(F=0;576>F;F++){var U;var da=Y[ha+F+10];for(H=U=0;9>H;H+=2)da+=O[H]*(Y[ha+F+H]+Y[ha+F+21-H]),U+=O[H+1]*(Y[ha+F+H+1]+Y[ha+F+21-H-1]);
V[z][F]=da+U}g[e][z].en.assign(x.en[z]);g[e][z].thm.assign(x.thm[z]);2<T&&(l[e][z].en.assign(x.en[z+2]),l[e][z].thm.assign(x.thm[z+2]))}for(z=0;z<T;z++){var Qa=K(12),ya=[0,0,0,0],qa=K(12),ia=1,sa=K(c.CBANDS),Fa=K(c.CBANDS),ta=[0,0,0,0],za=K(c.HBLKSIZE),Wb=ca([3,c.HBLKSIZE_s]);for(F=0;3>F;F++)Qa[F]=x.nsPsy.last_en_subshort[z][F+6],qa[F]=Qa[F]/x.nsPsy.last_en_subshort[z][F+4],ya[0]+=Qa[F];if(2==z)for(F=0;576>F;F++){var Ya=V[0][F];var Xa=V[1][F];V[0][F]=Ya+Xa;V[1][F]=Ya-Xa}var Ia=V[z&1],ec=0;for(F=0;9>
F;F++){for(var xa=ec+64,Ga=1;ec<xa;ec++)Ga<Math.abs(Ia[ec])&&(Ga=Math.abs(Ia[ec]));x.nsPsy.last_en_subshort[z][F]=Qa[F+3]=Ga;ya[1+F/3]+=Ga;Ga=Ga>Qa[F+3-2]?Ga/Qa[F+3-2]:Qa[F+3-2]>10*Ga?Qa[F+3-2]/(10*Ga):0;qa[F+3]=Ga}if(a.analysis){var Qb=qa[0];for(F=1;12>F;F++)Qb<qa[F]&&(Qb=qa[F]);x.pinfo.ers[e][z]=x.pinfo.ers_save[z];x.pinfo.ers_save[z]=Qb}var Ma=3==z?x.nsPsy.attackthre_s:x.nsPsy.attackthre;for(F=0;12>F;F++)0==ta[F/3]&&qa[F]>Ma&&(ta[F/3]=F%3+1);for(F=1;4>F;F++)1.7>(ya[F-1]>ya[F]?ya[F-1]/ya[F]:ya[F]/
ya[F-1])&&(ta[F]=0,1==F&&(ta[0]=0));0!=ta[0]&&0!=x.nsPsy.lastAttacks[z]&&(ta[0]=0);if(3==x.nsPsy.lastAttacks[z]||0!=ta[0]+ta[1]+ta[2]+ta[3])ia=0,0!=ta[1]&&0!=ta[0]&&(ta[1]=0),0!=ta[2]&&0!=ta[1]&&(ta[2]=0),0!=ta[3]&&0!=ta[2]&&(ta[3]=0);2>z?S[z]=ia:0==ia&&(S[0]=S[1]=0);p[z]=x.tot_ener[z];var P=a,Ha=za,Gb=Wb,La=r,kb=z&1,Ra=t,Na=z&1,cb=e,Aa=z,va=d,qb=h,Va=P.internal_flags;if(2>Aa)q.fft_long(Va,La[kb],Aa,va,qb),q.fft_short(Va,Ra[Na],Aa,va,qb);else if(2==Aa){for(var ja=c.BLKSIZE-1;0<=ja;--ja){var Hb=La[kb+
0][ja],Ib=La[kb+1][ja];La[kb+0][ja]=(Hb+Ib)*aa.SQRT2*.5;La[kb+1][ja]=(Hb-Ib)*aa.SQRT2*.5}for(var Ba=2;0<=Ba;--Ba)for(ja=c.BLKSIZE_s-1;0<=ja;--ja)Hb=Ra[Na+0][Ba][ja],Ib=Ra[Na+1][Ba][ja],Ra[Na+0][Ba][ja]=(Hb+Ib)*aa.SQRT2*.5,Ra[Na+1][Ba][ja]=(Hb-Ib)*aa.SQRT2*.5}Ha[0]=La[kb+0][0];Ha[0]*=Ha[0];for(ja=c.BLKSIZE/2-1;0<=ja;--ja){var fc=La[kb+0][c.BLKSIZE/2-ja],tb=La[kb+0][c.BLKSIZE/2+ja];Ha[c.BLKSIZE/2-ja]=.5*(fc*fc+tb*tb)}for(Ba=2;0<=Ba;--Ba)for(Gb[Ba][0]=Ra[Na+0][Ba][0],Gb[Ba][0]*=Gb[Ba][0],ja=c.BLKSIZE_s/
2-1;0<=ja;--ja)fc=Ra[Na+0][Ba][c.BLKSIZE_s/2-ja],tb=Ra[Na+0][Ba][c.BLKSIZE_s/2+ja],Gb[Ba][c.BLKSIZE_s/2-ja]=.5*(fc*fc+tb*tb);var oa=0;for(ja=11;ja<c.HBLKSIZE;ja++)oa+=Ha[ja];Va.tot_ener[Aa]=oa;if(P.analysis){for(ja=0;ja<c.HBLKSIZE;ja++)Va.pinfo.energy[cb][Aa][ja]=Va.pinfo.energy_save[Aa][ja],Va.pinfo.energy_save[Aa][ja]=Ha[ja];Va.pinfo.pe[cb][Aa]=Va.pe[Aa]}2==P.athaa_loudapprox&&2>Aa&&(Va.loudness_sq[cb][Aa]=Va.loudness_sq_save[Aa],Va.loudness_sq_save[Aa]=u(Ha,Va));b(x,za,A,sa,Fa);v(x,sa,Fa,ma);for(L=
0;3>L;L++){var ea=void 0,Ab=void 0,Bb=Wb,Sa=I,Za=C,ub=z,zb=L,Ja=a.internal_flags;for(ea=Ab=0;ea<Ja.npart_s;++ea){for(var Rb=0,rb=0,db=Ja.numlines_s[ea],sb=0;sb<db;++sb,++Ab){var Cb=Bb[zb][Ab];Rb+=Cb;rb<Cb&&(rb=Cb)}Sa[ea]=Rb}for(Ab=ea=0;ea<Ja.npart_s;ea++){var Db=Ja.s3ind_s[ea][0],$a=Ja.s3_ss[Ab++]*Sa[Db];for(++Db;Db<=Ja.s3ind_s[ea][1];)$a+=Ja.s3_ss[Ab]*Sa[Db],++Ab,++Db;var vb=2*Ja.nb_s1[ub][ea];Za[ea]=Math.min($a,vb);Ja.blocktype_old[ub&1]==c.SHORT_TYPE&&(vb=16*Ja.nb_s2[ub][ea],Za[ea]=Math.min(vb,
Za[ea]));Ja.nb_s2[ub][ea]=Ja.nb_s1[ub][ea];Ja.nb_s1[ub][ea]=$a}for(;ea<=c.CBANDS;++ea)Sa[ea]=0,Za[ea]=0;w(x,I,C,z,L);for(Z=0;Z<c.SBMAX_s;Z++){var Ta=x.thm[z].s[Z][L];Ta*=.8;if(2<=ta[L]||1==ta[L+1]){var wb=0!=L?L-1:2;Ga=B(x.thm[z].s[Z][wb],Ta,.6*M);Ta=Math.min(Ta,Ga)}if(1==ta[L])wb=0!=L?L-1:2,Ga=B(x.thm[z].s[Z][wb],Ta,.3*M),Ta=Math.min(Ta,Ga);else if(0!=L&&3==ta[L-1]||0==L&&3==x.nsPsy.lastAttacks[z])wb=2!=L?L+1:0,Ga=B(x.thm[z].s[Z][wb],Ta,.3*M),Ta=Math.min(Ta,Ga);var Yb=Qa[3*L+3]+Qa[3*L+4]+Qa[3*L+
5];6*Qa[3*L+5]<Yb&&(Ta*=.5,6*Qa[3*L+4]<Yb&&(Ta*=.5));x.thm[z].s[Z][L]=Ta}}x.nsPsy.lastAttacks[z]=ta[2];for(D=N=0;D<x.npart_l;D++){for(var eb=x.s3ind[D][0],Jb=A[eb]*J[ma[eb]],lb=x.s3_ll[N++]*Jb;++eb<=x.s3ind[D][1];)Jb=A[eb]*J[ma[eb]],lb=k(lb,x.s3_ll[N++]*Jb,eb,eb-D,x,0);lb*=.158489319246111;C[D]=x.blocktype_old[z&1]==c.SHORT_TYPE?lb:B(Math.min(lb,Math.min(2*x.nb_1[z][D],16*x.nb_2[z][D])),lb,M);x.nb_2[z][D]=x.nb_1[z][D];x.nb_1[z][D]=lb}for(;D<=c.CBANDS;++D)A[D]=0,C[D]=0;E(x,A,C,z)}if((a.mode==la.STEREO||
a.mode==la.JOINT_STEREO)&&0<a.interChRatio){var xb=a.interChRatio,fa=a.internal_flags;if(1<fa.channels_out){for(var Ca=0;Ca<c.SBMAX_l;Ca++){var Sb=fa.thm[0].l[Ca],Eb=fa.thm[1].l[Ca];fa.thm[0].l[Ca]+=Eb*xb;fa.thm[1].l[Ca]+=Sb*xb}for(Ca=0;Ca<c.SBMAX_s;Ca++)for(var fb=0;3>fb;fb++)Sb=fa.thm[0].s[Ca][fb],Eb=fa.thm[1].s[Ca][fb],fa.thm[0].s[Ca][fb]+=Eb*xb,fa.thm[1].s[Ca][fb]+=Sb*xb}}if(a.mode==la.JOINT_STEREO){for(var Oa,ka=0;ka<c.SBMAX_l;ka++)if(!(x.thm[0].l[ka]>1.58*x.thm[1].l[ka]||x.thm[1].l[ka]>1.58*
x.thm[0].l[ka])){var Ua=x.mld_l[ka]*x.en[3].l[ka],gb=Math.max(x.thm[2].l[ka],Math.min(x.thm[3].l[ka],Ua));Ua=x.mld_l[ka]*x.en[2].l[ka];var gc=Math.max(x.thm[3].l[ka],Math.min(x.thm[2].l[ka],Ua));x.thm[2].l[ka]=gb;x.thm[3].l[ka]=gc}for(ka=0;ka<c.SBMAX_s;ka++)for(var ua=0;3>ua;ua++)x.thm[0].s[ka][ua]>1.58*x.thm[1].s[ka][ua]||x.thm[1].s[ka][ua]>1.58*x.thm[0].s[ka][ua]||(Ua=x.mld_s[ka]*x.en[3].s[ka][ua],gb=Math.max(x.thm[2].s[ka][ua],Math.min(x.thm[3].s[ka][ua],Ua)),Ua=x.mld_s[ka]*x.en[2].s[ka][ua],gc=
Math.max(x.thm[3].s[ka][ua],Math.min(x.thm[2].s[ka][ua],Ua)),x.thm[2].s[ka][ua]=gb,x.thm[3].s[ka][ua]=gc);Oa=a.msfix;if(0<Math.abs(Oa)){var Kb=Oa,hc=Kb,Zb=Math.pow(10,a.ATHlower*x.ATH.adjust);Kb*=2;hc*=2;for(var wa=0;wa<c.SBMAX_l;wa++){var ba=x.ATH.cb_l[x.bm_l[wa]]*Zb;var Wa=Math.min(Math.max(x.thm[0].l[wa],ba),Math.max(x.thm[1].l[wa],ba));var ab=Math.max(x.thm[2].l[wa],ba);var mb=Math.max(x.thm[3].l[wa],ba);if(Wa*Kb<ab+mb){var hb=Wa*hc/(ab+mb);ab*=hb;mb*=hb}x.thm[2].l[wa]=Math.min(ab,x.thm[2].l[wa]);
x.thm[3].l[wa]=Math.min(mb,x.thm[3].l[wa])}Zb*=c.BLKSIZE_s/c.BLKSIZE;for(wa=0;wa<c.SBMAX_s;wa++)for(var Da=0;3>Da;Da++)ba=x.ATH.cb_s[x.bm_s[wa]]*Zb,Wa=Math.min(Math.max(x.thm[0].s[wa][Da],ba),Math.max(x.thm[1].s[wa][Da],ba)),ab=Math.max(x.thm[2].s[wa][Da],ba),mb=Math.max(x.thm[3].s[wa][Da],ba),Wa*Kb<ab+mb&&(hb=Wa*Kb/(ab+mb),ab*=hb,mb*=hb),x.thm[2].s[wa][Da]=Math.min(x.thm[2].s[wa][Da],ab),x.thm[3].s[wa][Da]=Math.min(x.thm[3].s[wa][Da],mb)}}var ib=a.internal_flags;a.short_blocks!=ra.short_block_coupled||
0!=S[0]&&0!=S[1]||(S[0]=S[1]=0);for(var Ka=0;Ka<ib.channels_out;Ka++)Q[Ka]=c.NORM_TYPE,a.short_blocks==ra.short_block_dispensed&&(S[Ka]=1),a.short_blocks==ra.short_block_forced&&(S[Ka]=0),0!=S[Ka]?ib.blocktype_old[Ka]==c.SHORT_TYPE&&(Q[Ka]=c.STOP_TYPE):(Q[Ka]=c.SHORT_TYPE,ib.blocktype_old[Ka]==c.NORM_TYPE&&(ib.blocktype_old[Ka]=c.START_TYPE),ib.blocktype_old[Ka]==c.STOP_TYPE&&(ib.blocktype_old[Ka]=c.SHORT_TYPE)),n[Ka]=ib.blocktype_old[Ka],ib.blocktype_old[Ka]=Q[Ka];for(z=0;z<T;z++){var Ea=0;if(1<
z){var Lb=y;Ea=-2;var Tb=c.NORM_TYPE;if(n[0]==c.SHORT_TYPE||n[1]==c.SHORT_TYPE)Tb=c.SHORT_TYPE;var Fb=l[e][z-2]}else Lb=m,Ea=0,Tb=n[z],Fb=g[e][z];Lb[Ea+z]=Tb==c.SHORT_TYPE?W(Fb,x.masking_lower):f(Fb,x.masking_lower);a.analysis&&(x.pinfo.pe[e][z]=Lb[Ea+z])}return 0};var F=[-1.730326E-17,-.01703172,-1.349528E-17,.0418072,-6.73278E-17,-.0876324,-3.0835E-17,.1863476,-1.104424E-16,-.627638];this.L3psycho_anal_vbr=function(d,h,e,g,l,k,m,x,y,p){for(var r=d.internal_flags,A,t,I=K(c.HBLKSIZE),C=ca([3,c.HBLKSIZE_s]),
Q=ca([2,c.BLKSIZE]),z=ca([2,3,c.BLKSIZE_s]),S=ca([4,c.CBANDS]),D=ca([4,c.CBANDS]),O=ca([4,3]),L=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],H=X(2),N=d.mode==la.JOINT_STEREO?4:r.channels_out,Z=ca([2,576]),G=d.internal_flags,V=G.channels_out,ma=d.mode==la.JOINT_STEREO?4:V,R=0;R<V;R++){firbuf=h[R];for(var T=e+576-350-21+192,M=0;576>M;M++){var Y;var ha=firbuf[T+M+10];for(var U=Y=0;9>U;U+=2)ha+=F[U]*(firbuf[T+M+U]+firbuf[T+M+21-U]),Y+=F[U+1]*(firbuf[T+M+U+1]+firbuf[T+M+21-U-1]);Z[R][M]=ha+Y}l[g][R].en.assign(G.en[R]);
l[g][R].thm.assign(G.thm[R]);2<ma&&(k[g][R].en.assign(G.en[R+2]),k[g][R].thm.assign(G.thm[R+2]))}for(R=0;R<ma;R++){var da=K(12),ya=K(12),qa=[0,0,0,0],ia=Z[R&1],sa=0,Fa=3==R?G.nsPsy.attackthre_s:G.nsPsy.attackthre,na=1;if(2==R)for(M=0,U=576;0<U;++M,--U){var ta=Z[0][M],za=Z[1][M];Z[0][M]=ta+za;Z[1][M]=ta-za}for(M=0;3>M;M++)ya[M]=G.nsPsy.last_en_subshort[R][M+6],da[M]=ya[M]/G.nsPsy.last_en_subshort[R][M+4],qa[0]+=ya[M];for(M=0;9>M;M++){for(var Xa=sa+64,Ya=1;sa<Xa;sa++)Ya<Math.abs(ia[sa])&&(Ya=Math.abs(ia[sa]));
G.nsPsy.last_en_subshort[R][M]=ya[M+3]=Ya;qa[1+M/3]+=Ya;Ya=Ya>ya[M+3-2]?Ya/ya[M+3-2]:ya[M+3-2]>10*Ya?ya[M+3-2]/(10*Ya):0;da[M+3]=Ya}for(M=0;3>M;++M){var Ia=ya[3*M+3]+ya[3*M+4]+ya[3*M+5],Wb=1;6*ya[3*M+5]<Ia&&(Wb*=.5,6*ya[3*M+4]<Ia&&(Wb*=.5));O[R][M]=Wb}if(d.analysis){var xa=da[0];for(M=1;12>M;M++)xa<da[M]&&(xa=da[M]);G.pinfo.ers[g][R]=G.pinfo.ers_save[R];G.pinfo.ers_save[R]=xa}for(M=0;12>M;M++)0==L[R][M/3]&&da[M]>Fa&&(L[R][M/3]=M%3+1);for(M=1;4>M;M++){var Qb=qa[M-1],Ga=qa[M];4E4>Math.max(Qb,Ga)&&Qb<
1.7*Ga&&Ga<1.7*Qb&&(1==M&&L[R][0]<=L[R][M]&&(L[R][0]=0),L[R][M]=0)}L[R][0]<=G.nsPsy.lastAttacks[R]&&(L[R][0]=0);if(3==G.nsPsy.lastAttacks[R]||0!=L[R][0]+L[R][1]+L[R][2]+L[R][3])na=0,0!=L[R][1]&&0!=L[R][0]&&(L[R][1]=0),0!=L[R][2]&&0!=L[R][1]&&(L[R][2]=0),0!=L[R][3]&&0!=L[R][2]&&(L[R][3]=0);2>R?H[R]=na:0==na&&(H[0]=H[1]=0);y[R]=G.tot_ener[R]}var qb=d.internal_flags;d.short_blocks!=ra.short_block_coupled||0!=H[0]&&0!=H[1]||(H[0]=H[1]=0);for(var Ma=0;Ma<qb.channels_out;Ma++)d.short_blocks==ra.short_block_dispensed&&
(H[Ma]=1),d.short_blocks==ra.short_block_forced&&(H[Ma]=0);for(var P=0;P<N;P++){var Ha=P&1;A=Q;var Gb=d,La=P,kb=g,Ra=I,Na=A,cb=Ha,Aa=Gb.internal_flags;if(2>La)q.fft_long(Aa,Na[cb],La,h,e);else if(2==La)for(var va=c.BLKSIZE-1;0<=va;--va){var rb=Na[cb+0][va],Va=Na[cb+1][va];Na[cb+0][va]=(rb+Va)*aa.SQRT2*.5;Na[cb+1][va]=(rb-Va)*aa.SQRT2*.5}Ra[0]=Na[cb+0][0];Ra[0]*=Ra[0];for(va=c.BLKSIZE/2-1;0<=va;--va){var ja=Na[cb+0][c.BLKSIZE/2-va],Hb=Na[cb+0][c.BLKSIZE/2+va];Ra[c.BLKSIZE/2-va]=.5*(ja*ja+Hb*Hb)}var Ib=
0;for(va=11;va<c.HBLKSIZE;va++)Ib+=Ra[va];Aa.tot_ener[La]=Ib;if(Gb.analysis){for(va=0;va<c.HBLKSIZE;va++)Aa.pinfo.energy[kb][La][va]=Aa.pinfo.energy_save[La][va],Aa.pinfo.energy_save[La][va]=Ra[va];Aa.pinfo.pe[kb][La]=Aa.pe[La]}var Ba=P,zb=I,tb=d.internal_flags;2==d.athaa_loudapprox&&2>Ba&&(tb.loudness_sq[g][Ba]=tb.loudness_sq_save[Ba],tb.loudness_sq_save[Ba]=u(zb,tb));if(0!=H[Ha]){var oa=void 0,ea=r,Ab=I,Bb=S[P],Sa=D[P],Za=P,ub=K(c.CBANDS),sb=K(c.CBANDS),Ja=X(c.CBANDS+2);b(ea,Ab,Bb,ub,sb);v(ea,ub,
sb,Ja);var Rb=0;for(oa=0;oa<ea.npart_l;oa++){var Xb,db=ea.s3ind[oa][0],cc=ea.s3ind[oa][1],Cb=0,Db=0;Cb=Ja[db];Db+=1;var $a=ea.s3_ll[Rb]*Bb[db]*J[Ja[db]];++Rb;for(++db;db<=cc;){Cb+=Ja[db];Db+=1;var vb=ea.s3_ll[Rb]*Bb[db]*J[Ja[db]];$a=Xb=n($a,vb,db-oa);++Rb;++db}Cb=(1+2*Cb)/(2*Db);var Ta=.5*J[Cb];$a*=Ta;if(ea.blocktype_old[Za&1]==c.SHORT_TYPE){var wb=2*ea.nb_1[Za][oa];Sa[oa]=0<wb?Math.min($a,wb):Math.min($a,.3*Bb[oa])}else{var Yb=16*ea.nb_2[Za][oa],eb=2*ea.nb_1[Za][oa];0>=Yb&&(Yb=$a);0>=eb&&(eb=$a);
wb=ea.blocktype_old[Za&1]==c.NORM_TYPE?Math.min(eb,Yb):eb;Sa[oa]=Math.min($a,wb)}ea.nb_2[Za][oa]=ea.nb_1[Za][oa];ea.nb_1[Za][oa]=$a;vb=ub[oa];vb*=ea.minval_l[oa];vb*=Ta;Sa[oa]>vb&&(Sa[oa]=vb);1<ea.masking_lower&&(Sa[oa]*=ea.masking_lower);Sa[oa]>Bb[oa]&&(Sa[oa]=Bb[oa]);1>ea.masking_lower&&(Sa[oa]*=ea.masking_lower)}for(;oa<c.CBANDS;++oa)Bb[oa]=0,Sa[oa]=0}else for(var Jb=r,lb=P,xb=0;xb<Jb.npart_l;xb++)Jb.nb_2[lb][xb]=Jb.nb_1[lb][xb],Jb.nb_1[lb][xb]=0}2==H[0]+H[1]&&d.mode==la.JOINT_STEREO&&a(S,D,r.mld_cb_l,
r.ATH.cb_l,d.ATHlower*r.ATH.adjust,d.msfix,r.npart_l);for(P=0;P<N;P++)Ha=P&1,0!=H[Ha]&&E(r,S[P],D[P],P);for(var fa=0;3>fa;fa++){for(P=0;P<N;++P)if(Ha=P&1,0!=H[Ha]){var Ca=r,Sb=P;if(0==fa)for(var Eb=0;Eb<Ca.npart_s;Eb++)Ca.nb_s2[Sb][Eb]=Ca.nb_s1[Sb][Eb],Ca.nb_s1[Sb][Eb]=0}else{t=z;var fb=P,Oa=fa,ka=C,Ua=t,gb=Ha,gc=d.internal_flags;0==Oa&&2>fb&&q.fft_short(gc,Ua[gb],fb,h,e);if(2==fb)for(var ua=c.BLKSIZE_s-1;0<=ua;--ua){var Kb=Ua[gb+0][Oa][ua],hc=Ua[gb+1][Oa][ua];Ua[gb+0][Oa][ua]=(Kb+hc)*aa.SQRT2*.5;
Ua[gb+1][Oa][ua]=(Kb-hc)*aa.SQRT2*.5}ka[Oa][0]=Ua[gb+0][Oa][0];ka[Oa][0]*=ka[Oa][0];for(ua=c.BLKSIZE_s/2-1;0<=ua;--ua){var Zb=Ua[gb+0][Oa][c.BLKSIZE_s/2-ua],wa=Ua[gb+0][Oa][c.BLKSIZE_s/2+ua];ka[Oa][c.BLKSIZE_s/2-ua]=.5*(Zb*Zb+wa*wa)}var ba=void 0,Wa=void 0,ab=void 0,mb=C,hb=S[P],Da=D[P],ib=P,Ka=fa,Ea=d.internal_flags,Lb=new float[c.CBANDS],Tb=K(c.CBANDS),Fb=new int[c.CBANDS];for(ba=Wa=0;ba<Ea.npart_s;++ba){var Ob=0,Pb=0,dc=Ea.numlines_s[ba];for(ab=0;ab<dc;++ab,++Wa){var nc=mb[Ka][Wa];Ob+=nc;Pb<nc&&
(Pb=nc)}hb[ba]=Ob;Lb[ba]=Pb;Tb[ba]=Ob/dc}for(;ba<c.CBANDS;++ba)Lb[ba]=0,Tb[ba]=0;var Mb=Ea,nb=Lb,Ub=Tb,$b=Fb,ac=J.length-1,pa=0,Pa=Ub[pa]+Ub[pa+1];if(0<Pa){var bb=nb[pa];bb<nb[pa+1]&&(bb=nb[pa+1]);Pa=20*(2*bb-Pa)/(Pa*(Mb.numlines_s[pa]+Mb.numlines_s[pa+1]-1));var ob=0|Pa;ob>ac&&(ob=ac);$b[pa]=ob}else $b[pa]=0;for(pa=1;pa<Mb.npart_s-1;pa++)Pa=Ub[pa-1]+Ub[pa]+Ub[pa+1],0<Pa?(bb=nb[pa-1],bb<nb[pa]&&(bb=nb[pa]),bb<nb[pa+1]&&(bb=nb[pa+1]),Pa=20*(3*bb-Pa)/(Pa*(Mb.numlines_s[pa-1]+Mb.numlines_s[pa]+Mb.numlines_s[pa+
1]-1)),ob=0|Pa,ob>ac&&(ob=ac),$b[pa]=ob):$b[pa]=0;Pa=Ub[pa-1]+Ub[pa];0<Pa?(bb=nb[pa-1],bb<nb[pa]&&(bb=nb[pa]),Pa=20*(2*bb-Pa)/(Pa*(Mb.numlines_s[pa-1]+Mb.numlines_s[pa]-1)),ob=0|Pa,ob>ac&&(ob=ac),$b[pa]=ob):$b[pa]=0;for(Wa=ba=0;ba<Ea.npart_s;ba++){var yb=Ea.s3ind_s[ba][0],mc=Ea.s3ind_s[ba][1];var lc=Fb[yb];var tc=1;var ic=Ea.s3_ss[Wa]*hb[yb]*J[Fb[yb]];++Wa;for(++yb;yb<=mc;){lc+=Fb[yb];tc+=1;var bc=Ea.s3_ss[Wa]*hb[yb]*J[Fb[yb]];ic=n(ic,bc,yb-ba);++Wa;++yb}lc=(1+2*lc)/(2*tc);var uc=.5*J[lc];ic*=uc;
Da[ba]=ic;Ea.nb_s2[ib][ba]=Ea.nb_s1[ib][ba];Ea.nb_s1[ib][ba]=ic;bc=Lb[ba];bc*=Ea.minval_s[ba];bc*=uc;Da[ba]>bc&&(Da[ba]=bc);1<Ea.masking_lower&&(Da[ba]*=Ea.masking_lower);Da[ba]>hb[ba]&&(Da[ba]=hb[ba]);1>Ea.masking_lower&&(Da[ba]*=Ea.masking_lower)}for(;ba<c.CBANDS;++ba)hb[ba]=0,Da[ba]=0}0==H[0]+H[1]&&d.mode==la.JOINT_STEREO&&a(S,D,r.mld_cb_s,r.ATH.cb_s,d.ATHlower*r.ATH.adjust,d.msfix,r.npart_s);for(P=0;P<N;++P)Ha=P&1,0==H[Ha]&&w(r,S[P],D[P],P,fa)}for(P=0;P<N;P++)if(Ha=P&1,0==H[Ha])for(var Vb=0;Vb<
c.SBMAX_s;Vb++){var vc=K(3);for(fa=0;3>fa;fa++){var jb=r.thm[P].s[Vb][fa];jb*=.8;if(2<=L[P][fa]||1==L[P][fa+1]){var jc=0!=fa?fa-1:2,kc=B(r.thm[P].s[Vb][jc],jb,.36);jb=Math.min(jb,kc)}else if(1==L[P][fa])jc=0!=fa?fa-1:2,kc=B(r.thm[P].s[Vb][jc],jb,.18),jb=Math.min(jb,kc);else if(0!=fa&&3==L[P][fa-1]||0==fa&&3==r.nsPsy.lastAttacks[P])jc=2!=fa?fa+1:0,kc=B(r.thm[P].s[Vb][jc],jb,.18),jb=Math.min(jb,kc);jb*=O[P][fa];vc[fa]=jb}for(fa=0;3>fa;fa++)r.thm[P].s[Vb][fa]=vc[fa]}for(P=0;P<N;P++)r.nsPsy.lastAttacks[P]=
L[P][2];for(var Nb=d.internal_flags,pb=0;pb<Nb.channels_out;pb++){var oc=c.NORM_TYPE;0!=H[pb]?Nb.blocktype_old[pb]==c.SHORT_TYPE&&(oc=c.STOP_TYPE):(oc=c.SHORT_TYPE,Nb.blocktype_old[pb]==c.NORM_TYPE&&(Nb.blocktype_old[pb]=c.START_TYPE),Nb.blocktype_old[pb]==c.STOP_TYPE&&(Nb.blocktype_old[pb]=c.SHORT_TYPE));p[pb]=Nb.blocktype_old[pb];Nb.blocktype_old[pb]=oc}for(P=0;P<N;P++){if(1<P){var pc=x;var qc=-2;var rc=c.NORM_TYPE;if(p[0]==c.SHORT_TYPE||p[1]==c.SHORT_TYPE)rc=c.SHORT_TYPE;var sc=k[g][P-2]}else pc=
m,qc=0,rc=p[P],sc=l[g][P];pc[qc+P]=rc==c.SHORT_TYPE?W(sc,r.masking_lower):f(sc,r.masking_lower);d.analysis&&(r.pinfo.pe[g][P]=pc[qc+P])}return 0};this.psymodel_init=function(a){var b=a.internal_flags,f,h=!0,g=13,k=0,m=0,x=-8.25,y=-4.5,n=K(c.CBANDS),u=K(c.CBANDS),A=K(c.CBANDS),w=a.out_samplerate;switch(a.experimentalZ){default:case 0:h=!0;break;case 1:h=a.VBR==G.vbr_mtrh||a.VBR==G.vbr_mt?!1:!0;break;case 2:h=!1;break;case 3:g=8,k=-1.75,m=-.0125,x=-8.25,y=-2.25}b.ms_ener_ratio_old=.25;b.blocktype_old[0]=
b.blocktype_old[1]=c.NORM_TYPE;for(f=0;4>f;++f){for(var v=0;v<c.CBANDS;++v)b.nb_1[f][v]=1E20,b.nb_2[f][v]=1E20,b.nb_s1[f][v]=b.nb_s2[f][v]=1;for(var z=0;z<c.SBMAX_l;z++)b.en[f].l[z]=1E20,b.thm[f].l[z]=1E20;for(v=0;3>v;++v){for(z=0;z<c.SBMAX_s;z++)b.en[f].s[z][v]=1E20,b.thm[f].s[z][v]=1E20;b.nsPsy.lastAttacks[f]=0}for(v=0;9>v;v++)b.nsPsy.last_en_subshort[f][v]=10}b.loudness_sq_save[0]=b.loudness_sq_save[1]=0;b.npart_l=e(b.numlines_l,b.bo_l,b.bm_l,n,u,b.mld_l,b.PSY.bo_l_weight,w,c.BLKSIZE,b.scalefac_band.l,
c.BLKSIZE/1152,c.SBMAX_l);for(f=0;f<b.npart_l;f++)z=k,n[f]>=g&&(z=m*(n[f]-g)/(24-g)+k*(24-n[f])/(24-g)),A[f]=Math.pow(10,z/10),b.rnumlines_l[f]=0<b.numlines_l[f]?1/b.numlines_l[f]:0;b.s3_ll=l(b.s3ind,b.npart_l,n,u,A,h);for(f=v=0;f<b.npart_l;f++){m=Ma.MAX_VALUE;for(z=0;z<b.numlines_l[f];z++,v++)k=w*v/(1E3*c.BLKSIZE),k=this.ATHformula(1E3*k,a)-20,k=Math.pow(10,.1*k),k*=b.numlines_l[f],m>k&&(m=k);b.ATH.cb_l[f]=m;m=-20+20*n[f]/10;6<m&&(m=100);-15>m&&(m=-15);m-=8;b.minval_l[f]=Math.pow(10,m/10)*b.numlines_l[f]}b.npart_s=
e(b.numlines_s,b.bo_s,b.bm_s,n,u,b.mld_s,b.PSY.bo_s_weight,w,c.BLKSIZE_s,b.scalefac_band.s,c.BLKSIZE_s/384,c.SBMAX_s);for(f=v=0;f<b.npart_s;f++){z=x;n[f]>=g&&(z=y*(n[f]-g)/(24-g)+x*(24-n[f])/(24-g));A[f]=Math.pow(10,z/10);m=Ma.MAX_VALUE;for(z=0;z<b.numlines_s[f];z++,v++)k=w*v/(1E3*c.BLKSIZE_s),k=this.ATHformula(1E3*k,a)-20,k=Math.pow(10,.1*k),k*=b.numlines_s[f],m>k&&(m=k);b.ATH.cb_s[f]=m;m=-7+7*n[f]/12;12<n[f]&&(m*=1+3.1*Math.log(1+m));12>n[f]&&(m*=1+2.3*Math.log(1-m));-15>m&&(m=-15);m-=8;b.minval_s[f]=
Math.pow(10,m/10)*b.numlines_s[f]}b.s3_ss=l(b.s3ind_s,b.npart_s,n,u,A,h);p=Math.pow(10,.5625);r=Math.pow(10,1.5);t=Math.pow(10,1.5);q.init_fft(b);b.decay=Math.exp(-2.302585092994046/(.01*w/192));f=3.5;0!=(a.exp_nspsytune&2)&&(f=1);0<Math.abs(a.msfix)&&(f=a.msfix);a.msfix=f;for(h=0;h<b.npart_l;h++)b.s3ind[h][1]>b.npart_l-1&&(b.s3ind[h][1]=b.npart_l-1);b.ATH.decay=Math.pow(10,576*b.mode_gr/w*-1.2);b.ATH.adjust=.01;b.ATH.adjustLimit=1;if(-1!=a.ATHtype){v=a.out_samplerate/c.BLKSIZE;for(f=k=h=0;f<c.BLKSIZE/
2;++f)k+=v,b.ATH.eql_w[f]=1/Math.pow(10,this.ATHformula(k,a)/10),h+=b.ATH.eql_w[f];h=1/h;for(f=c.BLKSIZE/2;0<=--f;)b.ATH.eql_w[f]*=h}for(h=v=0;h<b.npart_s;++h)for(f=0;f<b.numlines_s[h];++f)++v;for(h=v=0;h<b.npart_l;++h)for(f=0;f<b.numlines_l[h];++f)++v;for(f=v=0;f<b.npart_l;f++)k=w*(v+b.numlines_l[f]/2)/(1*c.BLKSIZE),b.mld_cb_l[f]=d(k),v+=b.numlines_l[f];for(;f<c.CBANDS;++f)b.mld_cb_l[f]=1;for(f=v=0;f<b.npart_s;f++)k=w*(v+b.numlines_s[f]/2)/(1*c.BLKSIZE_s),b.mld_cb_s[f]=d(k),v+=b.numlines_s[f];for(;f<
c.CBANDS;++f)b.mld_cb_s[f]=1;return 0};this.ATHformula=function(a,b){switch(b.ATHtype){case 0:a=g(a,9);break;case 1:a=g(a,-1);break;case 2:a=g(a,0);break;case 3:a=g(a,1)+6;break;case 4:a=g(a,b.ATHcurve);break;default:a=g(a,0)}return a}}function W(){function u(){this.mask_adjust_short=this.mask_adjust=0;this.bo_l_weight=K(c.SBMAX_l);this.bo_s_weight=K(c.SBMAX_s)}function k(){this.lowerlimit=0}function n(a,b){this.lowpass=b}function V(a){return 1<a?0:0>=a?1:Math.cos(Math.PI/2*a)}function E(a,b){switch(a){case 44100:return b.version=
1,0;case 48E3:return b.version=1;case 32E3:return b.version=1,2;case 22050:return b.version=0;case 24E3:return b.version=0,1;case 16E3:return b.version=0,2;case 11025:return b.version=0;case 12E3:return b.version=0,1;case 8E3:return b.version=0,2;default:return b.version=0,-1}}function B(a,b,d){16E3>d&&(b=2);d=w.bitrate_table[b][1];for(var c=2;14>=c;c++)0<w.bitrate_table[b][c]&&Math.abs(w.bitrate_table[b][c]-a)<Math.abs(d-a)&&(d=w.bitrate_table[b][c]);return d}function U(a,b,d){16E3>d&&(b=2);for(d=
0;14>=d;d++)if(0<w.bitrate_table[b][d]&&w.bitrate_table[b][d]==a)return d;return-1}function f(a,b){var d=[new n(8,2E3),new n(16,3700),new n(24,3900),new n(32,5500),new n(40,7E3),new n(48,7500),new n(56,1E4),new n(64,11E3),new n(80,13500),new n(96,15100),new n(112,15600),new n(128,17E3),new n(160,17500),new n(192,18600),new n(224,19400),new n(256,19700),new n(320,20500)];b=e.nearestBitrateFullIndex(b);a.lowerlimit=d[b].lowpass}function b(a){var b=c.BLKSIZE+a.framesize-c.FFTOFFSET;return b=Math.max(b,
512+a.framesize-32)}function v(f,g,k,p,q,n,r){var h=f.internal_flags,x=0,y=[null,null],u=[null,null];if(4294479419!=h.Class_ID)return-3;if(0==p)return 0;var t=d.copy_buffer(h,q,n,r,0);if(0>t)return t;n+=t;x+=t;u[0]=g;u[1]=k;if(qa.NEQ(f.scale,0)&&qa.NEQ(f.scale,1))for(t=0;t<p;++t)u[0][t]*=f.scale,2==h.channels_out&&(u[1][t]*=f.scale);if(qa.NEQ(f.scale_left,0)&&qa.NEQ(f.scale_left,1))for(t=0;t<p;++t)u[0][t]*=f.scale_left;if(qa.NEQ(f.scale_right,0)&&qa.NEQ(f.scale_right,1))for(t=0;t<p;++t)u[1][t]*=f.scale_right;
if(2==f.num_channels&&1==h.channels_out)for(t=0;t<p;++t)u[0][t]=.5*(u[0][t]+u[1][t]),u[1][t]=0;g=b(f);y[0]=h.mfbuf[0];y[1]=h.mfbuf[1];for(k=0;0<p;){var v=[null,null];v[0]=u[0];v[1]=u[1];t=new a;var A=f;var w=y;var B=k,E=p,D=t,H=A.internal_flags;if(.9999>H.resample_ratio||1.0001<H.resample_ratio)for(var O=0;O<H.channels_out;O++){var G=new m,J=D,N,V=w[O],T=H.mf_size,U=A.framesize,W=v[O],X=B,aa=E,ha=G,la=O,ca=A.internal_flags,ia=0,sa=A.out_samplerate/z(A.out_samplerate,A.in_samplerate);sa>da.BPC&&(sa=
da.BPC);var ra=1E-4>Math.abs(ca.resample_ratio-Math.floor(.5+ca.resample_ratio))?1:0;var R=1/ca.resample_ratio;1<R&&(R=1);var na=31;0==na%2&&--na;na+=ra;ra=na+1;if(0==ca.fill_buffer_resample_init){ca.inbuf_old[0]=K(ra);ca.inbuf_old[1]=K(ra);for(N=0;N<=2*sa;++N)ca.blackfilt[N]=K(ra);ca.itime[0]=0;for(ia=ca.itime[1]=0;ia<=2*sa;ia++){var M=0,za=(ia-sa)/(2*sa);for(N=0;N<=na;N++){var Fa=ca.blackfilt[ia],Ia=N,xa=N-za,Qa=Math.PI*R;xa/=na;0>xa&&(xa=0);1<xa&&(xa=1);var Ma=xa-.5;xa=.42-.5*Math.cos(2*xa*Math.PI)+
.08*Math.cos(4*xa*Math.PI);M+=Fa[Ia]=1E-9>Math.abs(Ma)?Qa/Math.PI:xa*Math.sin(na*Qa*Ma)/(Math.PI*na*Ma)}for(N=0;N<=na;N++)ca.blackfilt[ia][N]/=M}ca.fill_buffer_resample_init=1}M=ca.inbuf_old[la];for(R=0;R<U;R++){N=R*ca.resample_ratio;ia=0|Math.floor(N-ca.itime[la]);if(na+ia-na/2>=aa)break;za=N-ca.itime[la]-(ia+na%2*.5);za=0|Math.floor(2*za*sa+sa+.5);for(N=Fa=0;N<=na;++N)Ia=0|N+ia-na/2,Fa+=(0>Ia?M[ra+Ia]:W[X+Ia])*ca.blackfilt[za][N];V[T+R]=Fa}ha.num_used=Math.min(aa,na+ia-na/2);ca.itime[la]+=ha.num_used-
R*ca.resample_ratio;if(ha.num_used>=ra)for(N=0;N<ra;N++)M[N]=W[X+ha.num_used+N-ra];else{V=ra-ha.num_used;for(N=0;N<V;++N)M[N]=M[N+ha.num_used];for(ia=0;N<ra;++N,++ia)M[N]=W[X+ia]}J.n_out=R;D.n_in=G.num_used}else for(D.n_out=Math.min(A.framesize,E),D.n_in=D.n_out,A=0;A<D.n_out;++A)w[0][H.mf_size+A]=v[0][B+A],2==H.channels_out&&(w[1][H.mf_size+A]=v[1][B+A]);w=t.n_in;t=t.n_out;if(h.findReplayGain&&!h.decode_on_the_fly&&l.AnalyzeSamples(h.rgdata,y[0],h.mf_size,y[1],h.mf_size,t,h.channels_out)==Y.GAIN_ANALYSIS_ERROR)return-6;
p-=w;k+=w;h.mf_size+=t;1>h.mf_samples_to_encode&&(h.mf_samples_to_encode=c.ENCDELAY+c.POSTDELAY);h.mf_samples_to_encode+=t;if(h.mf_size>=g){w=r-x;0==r&&(w=0);t=f;w=e.enc.lame_encode_mp3_frame(t,y[0],y[1],q,n,w);t.frameNum++;t=w;if(0>t)return t;n+=t;x+=t;h.mf_size-=f.framesize;h.mf_samples_to_encode-=f.framesize;for(w=0;w<h.channels_out;w++)for(t=0;t<h.mf_size;t++)y[w][t]=y[w][t+f.framesize]}}return x}function a(){this.n_out=this.n_in=0}function m(){this.num_used=0}function z(a,b){return 0!=b?z(b,
a%b):a}var e=this;W.V9=410;W.V8=420;W.V7=430;W.V6=440;W.V5=450;W.V4=460;W.V3=470;W.V2=480;W.V1=490;W.V0=500;W.R3MIX=1E3;W.STANDARD=1001;W.EXTREME=1002;W.INSANE=1003;W.STANDARD_FAST=1004;W.EXTREME_FAST=1005;W.MEDIUM=1006;W.MEDIUM_FAST=1007;W.LAME_MAXMP3BUFFER=147456;var l,d,g,q,D,p=new Pb,r,t,J;this.enc=new c;this.setModules=function(a,b,c,f,e,k,m,n,u){l=a;d=b;g=c;q=f;D=e;r=k;t=n;J=u;this.enc.setModules(d,p,q,r)};this.lame_init=function(){var a=new zc;a.class_id=4294479419;var b=a.internal_flags=new da;
a.mode=la.NOT_SET;a.original=1;a.in_samplerate=44100;a.num_channels=2;a.num_samples=-1;a.bWriteVbrTag=!0;a.quality=-1;a.short_blocks=null;b.subblock_gain=-1;a.lowpassfreq=0;a.highpassfreq=0;a.lowpasswidth=-1;a.highpasswidth=-1;a.VBR=G.vbr_off;a.VBR_q=4;a.ATHcurve=-1;a.VBR_mean_bitrate_kbps=128;a.VBR_min_bitrate_kbps=0;a.VBR_max_bitrate_kbps=0;a.VBR_hard_min=0;b.VBR_min_bitrate=1;b.VBR_max_bitrate=13;a.quant_comp=-1;a.quant_comp_short=-1;a.msfix=-1;b.resample_ratio=1;b.OldValue[0]=180;b.OldValue[1]=
180;b.CurrentStep[0]=4;b.CurrentStep[1]=4;b.masking_lower=1;b.nsPsy.attackthre=-1;b.nsPsy.attackthre_s=-1;a.scale=-1;a.athaa_type=-1;a.ATHtype=-1;a.athaa_loudapprox=-1;a.athaa_sensitivity=0;a.useTemporal=null;a.interChRatio=-1;b.mf_samples_to_encode=c.ENCDELAY+c.POSTDELAY;a.encoder_padding=0;b.mf_size=c.ENCDELAY-c.MDCTDELAY;a.findReplayGain=!1;a.decode_on_the_fly=!1;b.decode_on_the_fly=!1;b.findReplayGain=!1;b.findPeakSample=!1;b.RadioGain=0;b.AudiophileGain=0;b.noclipGainChange=0;b.noclipScale=-1;
a.preset=0;a.write_id3tag_automatic=!0;a.lame_allocated_gfp=1;return a};this.nearestBitrateFullIndex=function(a){var b=[8,16,24,32,40,48,56,64,80,96,112,128,160,192,224,256,320];var d=b[16];var c=16;var f=b[16];var e=16;for(var h=0;16>h;h++)if(Math.max(a,b[h+1])!=a){d=b[h+1];c=h+1;f=b[h];e=h;break}return d-a>a-f?e:c};this.lame_init_params=function(a){var b=a.internal_flags;b.Class_ID=0;null==b.ATH&&(b.ATH=new Cc);null==b.PSY&&(b.PSY=new u);null==b.rgdata&&(b.rgdata=new Ac);b.channels_in=a.num_channels;
1==b.channels_in&&(a.mode=la.MONO);b.channels_out=a.mode==la.MONO?1:2;b.mode_ext=c.MPG_MD_MS_LR;a.mode==la.MONO&&(a.force_ms=!1);a.VBR==G.vbr_off&&128!=a.VBR_mean_bitrate_kbps&&0==a.brate&&(a.brate=a.VBR_mean_bitrate_kbps);a.VBR!=G.vbr_off&&a.VBR!=G.vbr_mtrh&&a.VBR!=G.vbr_mt&&(a.free_format=!1);a.VBR==G.vbr_off&&0==a.brate&&qa.EQ(a.compression_ratio,0)&&(a.compression_ratio=11.025);a.VBR==G.vbr_off&&0<a.compression_ratio&&(0==a.out_samplerate&&(a.out_samplerate=map2MP3Frequency(int(.97*a.in_samplerate))),
a.brate=0|16*a.out_samplerate*b.channels_out/(1E3*a.compression_ratio),b.samplerate_index=E(a.out_samplerate,a),a.free_format||(a.brate=B(a.brate,a.version,a.out_samplerate)));0!=a.out_samplerate&&(16E3>a.out_samplerate?(a.VBR_mean_bitrate_kbps=Math.max(a.VBR_mean_bitrate_kbps,8),a.VBR_mean_bitrate_kbps=Math.min(a.VBR_mean_bitrate_kbps,64)):32E3>a.out_samplerate?(a.VBR_mean_bitrate_kbps=Math.max(a.VBR_mean_bitrate_kbps,8),a.VBR_mean_bitrate_kbps=Math.min(a.VBR_mean_bitrate_kbps,160)):(a.VBR_mean_bitrate_kbps=
Math.max(a.VBR_mean_bitrate_kbps,32),a.VBR_mean_bitrate_kbps=Math.min(a.VBR_mean_bitrate_kbps,320)));if(0==a.lowpassfreq){switch(a.VBR){case G.vbr_off:var e=new k;f(e,a.brate);e=e.lowerlimit;break;case G.vbr_abr:e=new k;f(e,a.VBR_mean_bitrate_kbps);e=e.lowerlimit;break;case G.vbr_rh:var h=[19500,19E3,18600,18E3,17500,16E3,15600,14900,12500,1E4,3950];if(0<=a.VBR_q&&9>=a.VBR_q){e=h[a.VBR_q];h=h[a.VBR_q+1];var m=a.VBR_q_frac;e=linear_int(e,h,m)}else e=19500;break;default:h=[19500,19E3,18500,18E3,17500,
16500,15500,14500,12500,9500,3950],0<=a.VBR_q&&9>=a.VBR_q?(e=h[a.VBR_q],h=h[a.VBR_q+1],m=a.VBR_q_frac,e=linear_int(e,h,m)):e=19500}a.mode!=la.MONO||a.VBR!=G.vbr_off&&a.VBR!=G.vbr_abr||(e*=1.5);a.lowpassfreq=e|0}0==a.out_samplerate&&(2*a.lowpassfreq>a.in_samplerate&&(a.lowpassfreq=a.in_samplerate/2),e=a.lowpassfreq|0,h=a.in_samplerate,m=44100,48E3<=h?m=48E3:44100<=h?m=44100:32E3<=h?m=32E3:24E3<=h?m=24E3:22050<=h?m=22050:16E3<=h?m=16E3:12E3<=h?m=12E3:11025<=h?m=11025:8E3<=h&&(m=8E3),-1==e?e=m:(15960>=
e&&(m=44100),15250>=e&&(m=32E3),11220>=e&&(m=24E3),9970>=e&&(m=22050),7230>=e&&(m=16E3),5420>=e&&(m=12E3),4510>=e&&(m=11025),3970>=e&&(m=8E3),e=h<m?44100<h?48E3:32E3<h?44100:24E3<h?32E3:22050<h?24E3:16E3<h?22050:12E3<h?16E3:11025<h?12E3:8E3<h?11025:8E3:m),a.out_samplerate=e);a.lowpassfreq=Math.min(20500,a.lowpassfreq);a.lowpassfreq=Math.min(a.out_samplerate/2,a.lowpassfreq);a.VBR==G.vbr_off&&(a.compression_ratio=16*a.out_samplerate*b.channels_out/(1E3*a.brate));a.VBR==G.vbr_abr&&(a.compression_ratio=
16*a.out_samplerate*b.channels_out/(1E3*a.VBR_mean_bitrate_kbps));a.bWriteVbrTag||(a.findReplayGain=!1,a.decode_on_the_fly=!1,b.findPeakSample=!1);b.findReplayGain=a.findReplayGain;b.decode_on_the_fly=a.decode_on_the_fly;b.decode_on_the_fly&&(b.findPeakSample=!0);if(b.findReplayGain&&l.InitGainAnalysis(b.rgdata,a.out_samplerate)==Y.INIT_GAIN_ANALYSIS_ERROR)return a.internal_flags=null,-6;b.decode_on_the_fly&&!a.decode_only&&(null!=b.hip&&J.hip_decode_exit(b.hip),b.hip=J.hip_decode_init());b.mode_gr=
24E3>=a.out_samplerate?1:2;a.framesize=576*b.mode_gr;a.encoder_delay=c.ENCDELAY;b.resample_ratio=a.in_samplerate/a.out_samplerate;switch(a.VBR){case G.vbr_mt:case G.vbr_rh:case G.vbr_mtrh:a.compression_ratio=[5.7,6.5,7.3,8.2,10,11.9,13,14,15,16.5][a.VBR_q];break;case G.vbr_abr:a.compression_ratio=16*a.out_samplerate*b.channels_out/(1E3*a.VBR_mean_bitrate_kbps);break;default:a.compression_ratio=16*a.out_samplerate*b.channels_out/(1E3*a.brate)}a.mode==la.NOT_SET&&(a.mode=la.JOINT_STEREO);0<a.highpassfreq?
(b.highpass1=2*a.highpassfreq,b.highpass2=0<=a.highpasswidth?2*(a.highpassfreq+a.highpasswidth):2*a.highpassfreq,b.highpass1/=a.out_samplerate,b.highpass2/=a.out_samplerate):(b.highpass1=0,b.highpass2=0);0<a.lowpassfreq?(b.lowpass2=2*a.lowpassfreq,0<=a.lowpasswidth?(b.lowpass1=2*(a.lowpassfreq-a.lowpasswidth),0>b.lowpass1&&(b.lowpass1=0)):b.lowpass1=2*a.lowpassfreq,b.lowpass1/=a.out_samplerate,b.lowpass2/=a.out_samplerate):(b.lowpass1=0,b.lowpass2=0);e=a.internal_flags;var n=32,v=-1;if(0<e.lowpass1){var z=
999;for(h=0;31>=h;h++)m=h/31,m>=e.lowpass2&&(n=Math.min(n,h)),e.lowpass1<m&&m<e.lowpass2&&(z=Math.min(z,h));e.lowpass1=999==z?(n-.75)/31:(z-.75)/31;e.lowpass2=n/31}0<e.highpass2&&e.highpass2<.75/31*.9&&(e.highpass1=0,e.highpass2=0,T.err.println("Warning: highpass filter disabled.  highpass frequency too small\n"));if(0<e.highpass2){n=-1;for(h=0;31>=h;h++)m=h/31,m<=e.highpass1&&(v=Math.max(v,h)),e.highpass1<m&&m<e.highpass2&&(n=Math.max(n,h));e.highpass1=v/31;e.highpass2=-1==n?(v+.75)/31:(n+.75)/31}for(h=
0;32>h;h++)m=h/31,v=e.highpass2>e.highpass1?V((e.highpass2-m)/(e.highpass2-e.highpass1+1E-20)):1,m=e.lowpass2>e.lowpass1?V((m-e.lowpass1)/(e.lowpass2-e.lowpass1+1E-20)):1,e.amp_filter[h]=v*m;b.samplerate_index=E(a.out_samplerate,a);if(0>b.samplerate_index)return a.internal_flags=null,-1;if(a.VBR==G.vbr_off)if(a.free_format)b.bitrate_index=0;else{if(a.brate=B(a.brate,a.version,a.out_samplerate),b.bitrate_index=U(a.brate,a.version,a.out_samplerate),0>=b.bitrate_index)return a.internal_flags=null,-1}else b.bitrate_index=
1;a.analysis&&(a.bWriteVbrTag=!1);null!=b.pinfo&&(a.bWriteVbrTag=!1);d.init_bit_stream_w(b);e=b.samplerate_index+3*a.version+6*(16E3>a.out_samplerate?1:0);for(h=0;h<c.SBMAX_l+1;h++)b.scalefac_band.l[h]=q.sfBandIndex[e].l[h];for(h=0;h<c.PSFB21+1;h++)m=(b.scalefac_band.l[22]-b.scalefac_band.l[21])/c.PSFB21,m=b.scalefac_band.l[21]+h*m,b.scalefac_band.psfb21[h]=m;b.scalefac_band.psfb21[c.PSFB21]=576;for(h=0;h<c.SBMAX_s+1;h++)b.scalefac_band.s[h]=q.sfBandIndex[e].s[h];for(h=0;h<c.PSFB12+1;h++)m=(b.scalefac_band.s[13]-
b.scalefac_band.s[12])/c.PSFB12,m=b.scalefac_band.s[12]+h*m,b.scalefac_band.psfb12[h]=m;b.scalefac_band.psfb12[c.PSFB12]=192;b.sideinfo_len=1==a.version?1==b.channels_out?21:36:1==b.channels_out?13:21;a.error_protection&&(b.sideinfo_len+=2);e=a.internal_flags;a.frameNum=0;a.write_id3tag_automatic&&t.id3tag_write_v2(a);e.bitrate_stereoMode_Hist=Ia([16,5]);e.bitrate_blockType_Hist=Ia([16,6]);e.PeakSample=0;a.bWriteVbrTag&&r.InitVbrTag(a);b.Class_ID=4294479419;for(e=0;19>e;e++)b.nsPsy.pefirbuf[e]=700*
b.mode_gr*b.channels_out;-1==a.ATHtype&&(a.ATHtype=4);switch(a.VBR){case G.vbr_mt:a.VBR=G.vbr_mtrh;case G.vbr_mtrh:null==a.useTemporal&&(a.useTemporal=!1);g.apply_preset(a,500-10*a.VBR_q,0);0>a.quality&&(a.quality=LAME_DEFAULT_QUALITY);5>a.quality&&(a.quality=0);5<a.quality&&(a.quality=5);b.PSY.mask_adjust=a.maskingadjust;b.PSY.mask_adjust_short=a.maskingadjust_short;b.sfb21_extra=a.experimentalY?!1:44E3<a.out_samplerate;b.iteration_loop=new VBRNewIterationLoop(D);break;case G.vbr_rh:g.apply_preset(a,
500-10*a.VBR_q,0);b.PSY.mask_adjust=a.maskingadjust;b.PSY.mask_adjust_short=a.maskingadjust_short;b.sfb21_extra=a.experimentalY?!1:44E3<a.out_samplerate;6<a.quality&&(a.quality=6);0>a.quality&&(a.quality=LAME_DEFAULT_QUALITY);b.iteration_loop=new VBROldIterationLoop(D);break;default:b.sfb21_extra=!1,0>a.quality&&(a.quality=LAME_DEFAULT_QUALITY),e=a.VBR,e==G.vbr_off&&(a.VBR_mean_bitrate_kbps=a.brate),g.apply_preset(a,a.VBR_mean_bitrate_kbps,0),a.VBR=e,b.PSY.mask_adjust=a.maskingadjust,b.PSY.mask_adjust_short=
a.maskingadjust_short,b.iteration_loop=e==G.vbr_off?new Bc(D):new ABRIterationLoop(D)}if(a.VBR!=G.vbr_off){b.VBR_min_bitrate=1;b.VBR_max_bitrate=14;16E3>a.out_samplerate&&(b.VBR_max_bitrate=8);if(0!=a.VBR_min_bitrate_kbps&&(a.VBR_min_bitrate_kbps=B(a.VBR_min_bitrate_kbps,a.version,a.out_samplerate),b.VBR_min_bitrate=U(a.VBR_min_bitrate_kbps,a.version,a.out_samplerate),0>b.VBR_min_bitrate)||0!=a.VBR_max_bitrate_kbps&&(a.VBR_max_bitrate_kbps=B(a.VBR_max_bitrate_kbps,a.version,a.out_samplerate),b.VBR_max_bitrate=
U(a.VBR_max_bitrate_kbps,a.version,a.out_samplerate),0>b.VBR_max_bitrate))return-1;a.VBR_min_bitrate_kbps=w.bitrate_table[a.version][b.VBR_min_bitrate];a.VBR_max_bitrate_kbps=w.bitrate_table[a.version][b.VBR_max_bitrate];a.VBR_mean_bitrate_kbps=Math.min(w.bitrate_table[a.version][b.VBR_max_bitrate],a.VBR_mean_bitrate_kbps);a.VBR_mean_bitrate_kbps=Math.max(w.bitrate_table[a.version][b.VBR_min_bitrate],a.VBR_mean_bitrate_kbps)}a.tune&&(b.PSY.mask_adjust+=a.tune_value_a,b.PSY.mask_adjust_short+=a.tune_value_a);
e=a.internal_flags;switch(a.quality){default:case 9:e.psymodel=0;e.noise_shaping=0;e.noise_shaping_amp=0;e.noise_shaping_stop=0;e.use_best_huffman=0;e.full_outer_loop=0;break;case 8:a.quality=7;case 7:e.psymodel=1;e.noise_shaping=0;e.noise_shaping_amp=0;e.noise_shaping_stop=0;e.use_best_huffman=0;e.full_outer_loop=0;break;case 6:e.psymodel=1;0==e.noise_shaping&&(e.noise_shaping=1);e.noise_shaping_amp=0;e.noise_shaping_stop=0;-1==e.subblock_gain&&(e.subblock_gain=1);e.use_best_huffman=0;e.full_outer_loop=
0;break;case 5:e.psymodel=1;0==e.noise_shaping&&(e.noise_shaping=1);e.noise_shaping_amp=0;e.noise_shaping_stop=0;-1==e.subblock_gain&&(e.subblock_gain=1);e.use_best_huffman=0;e.full_outer_loop=0;break;case 4:e.psymodel=1;0==e.noise_shaping&&(e.noise_shaping=1);e.noise_shaping_amp=0;e.noise_shaping_stop=0;-1==e.subblock_gain&&(e.subblock_gain=1);e.use_best_huffman=1;e.full_outer_loop=0;break;case 3:e.psymodel=1;0==e.noise_shaping&&(e.noise_shaping=1);e.noise_shaping_amp=1;e.noise_shaping_stop=1;-1==
e.subblock_gain&&(e.subblock_gain=1);e.use_best_huffman=1;e.full_outer_loop=0;break;case 2:e.psymodel=1;0==e.noise_shaping&&(e.noise_shaping=1);0==e.substep_shaping&&(e.substep_shaping=2);e.noise_shaping_amp=1;e.noise_shaping_stop=1;-1==e.subblock_gain&&(e.subblock_gain=1);e.use_best_huffman=1;e.full_outer_loop=0;break;case 1:e.psymodel=1;0==e.noise_shaping&&(e.noise_shaping=1);0==e.substep_shaping&&(e.substep_shaping=2);e.noise_shaping_amp=2;e.noise_shaping_stop=1;-1==e.subblock_gain&&(e.subblock_gain=
1);e.use_best_huffman=1;e.full_outer_loop=0;break;case 0:e.psymodel=1,0==e.noise_shaping&&(e.noise_shaping=1),0==e.substep_shaping&&(e.substep_shaping=2),e.noise_shaping_amp=2,e.noise_shaping_stop=1,-1==e.subblock_gain&&(e.subblock_gain=1),e.use_best_huffman=1,e.full_outer_loop=0}b.ATH.useAdjust=0>a.athaa_type?3:a.athaa_type;b.ATH.aaSensitivityP=Math.pow(10,a.athaa_sensitivity/-10);null==a.short_blocks&&(a.short_blocks=ra.short_block_allowed);a.short_blocks!=ra.short_block_allowed||a.mode!=la.JOINT_STEREO&&
a.mode!=la.STEREO||(a.short_blocks=ra.short_block_coupled);0>a.quant_comp&&(a.quant_comp=1);0>a.quant_comp_short&&(a.quant_comp_short=0);0>a.msfix&&(a.msfix=0);a.exp_nspsytune|=1;0>a.internal_flags.nsPsy.attackthre&&(a.internal_flags.nsPsy.attackthre=Pb.NSATTACKTHRE);0>a.internal_flags.nsPsy.attackthre_s&&(a.internal_flags.nsPsy.attackthre_s=Pb.NSATTACKTHRE_S);0>a.scale&&(a.scale=1);0>a.ATHtype&&(a.ATHtype=4);0>a.ATHcurve&&(a.ATHcurve=4);0>a.athaa_loudapprox&&(a.athaa_loudapprox=2);0>a.interChRatio&&
(a.interChRatio=0);null==a.useTemporal&&(a.useTemporal=!0);b.slot_lag=b.frac_SpF=0;a.VBR==G.vbr_off&&(b.slot_lag=b.frac_SpF=72E3*(a.version+1)*a.brate%a.out_samplerate|0);q.iteration_init(a);p.psymodel_init(a);return 0};this.lame_encode_flush=function(a,e,f,g){var k=a.internal_flags,l=dc([2,1152]),h=0,m=k.mf_samples_to_encode-c.POSTDELAY,p=b(a);if(1>k.mf_samples_to_encode)return 0;var n=0;a.in_samplerate!=a.out_samplerate&&(m+=16*a.out_samplerate/a.in_samplerate);var q=a.framesize-m%a.framesize;576>
q&&(q+=a.framesize);a.encoder_padding=q;for(q=(m+q)/a.framesize;0<q&&0<=h;){var r=p-k.mf_size;m=a.frameNum;r*=a.in_samplerate;r/=a.out_samplerate;1152<r&&(r=1152);1>r&&(r=1);h=g-n;0==g&&(h=0);h=this.lame_encode_buffer(a,l[0],l[1],r,e,f,h);f+=h;n+=h;q-=m!=a.frameNum?1:0}k.mf_samples_to_encode=0;if(0>h)return h;h=g-n;0==g&&(h=0);d.flush_bitstream(a);h=d.copy_buffer(k,e,f,h,1);if(0>h)return h;f+=h;n+=h;h=g-n;0==g&&(h=0);if(a.write_id3tag_automatic){t.id3tag_write_v1(a);h=d.copy_buffer(k,e,f,h,0);if(0>
h)return h;n+=h}return n};this.lame_encode_buffer=function(a,b,d,c,e,f,g){var h=a.internal_flags,k=[null,null];if(4294479419!=h.Class_ID)return-3;if(0==c)return 0;if(null==h.in_buffer_0||h.in_buffer_nsamples<c)h.in_buffer_0=K(c),h.in_buffer_1=K(c),h.in_buffer_nsamples=c;k[0]=h.in_buffer_0;k[1]=h.in_buffer_1;for(var l=0;l<c;l++)k[0][l]=b[l],1<h.channels_in&&(k[1][l]=d[l]);return v(a,k[0],k[1],c,e,f,g)}}function Kc(){this.setModules=function(c,k){}}function Lc(){this.setModules=function(c,k,n){}}function Mc(){}
function Nc(){this.setModules=function(c,k){}}function Fa(){this.sampleRate=this.channels=this.dataLen=this.dataOffset=0}function cc(c){return c.charCodeAt(0)<<24|c.charCodeAt(1)<<16|c.charCodeAt(2)<<8|c.charCodeAt(3)}var na={fill:function(c,k,n,w){if(2==arguments.length)for(var u=0;u<c.length;u++)c[u]=arguments[1];else for(u=k;u<n;u++)c[u]=w}},T={arraycopy:function(c,k,n,w,E){for(E=k+E;k<E;)n[w++]=c[k++]}},aa={SQRT2:1.4142135623730951,FAST_LOG10:function(c){return Math.log10(c)},FAST_LOG10_X:function(c,
k){return Math.log10(c)*k}};ra.short_block_allowed=new ra(0);ra.short_block_coupled=new ra(1);ra.short_block_dispensed=new ra(2);ra.short_block_forced=new ra(3);var Ma={MAX_VALUE:3.4028235E38};G.vbr_off=new G(0);G.vbr_mt=new G(1);G.vbr_rh=new G(2);G.vbr_abr=new G(3);G.vbr_mtrh=new G(4);G.vbr_default=G.vbr_mtrh;la.STEREO=new la(0);la.JOINT_STEREO=new la(1);la.DUAL_CHANNEL=new la(2);la.MONO=new la(3);la.NOT_SET=new la(4);Y.STEPS_per_dB=100;Y.MAX_dB=120;Y.GAIN_NOT_ENOUGH_SAMPLES=-24601;Y.GAIN_ANALYSIS_ERROR=
0;Y.GAIN_ANALYSIS_OK=1;Y.INIT_GAIN_ANALYSIS_ERROR=0;Y.INIT_GAIN_ANALYSIS_OK=1;Y.YULE_ORDER=10;Y.MAX_ORDER=Y.YULE_ORDER;Y.MAX_SAMP_FREQ=48E3;Y.RMS_WINDOW_TIME_NUMERATOR=1;Y.RMS_WINDOW_TIME_DENOMINATOR=20;Y.MAX_SAMPLES_PER_WINDOW=Y.MAX_SAMP_FREQ*Y.RMS_WINDOW_TIME_NUMERATOR/Y.RMS_WINDOW_TIME_DENOMINATOR+1;qa.EQ=function(c,k){return Math.abs(c)>Math.abs(k)?Math.abs(c-k)<=1E-6*Math.abs(c):Math.abs(c-k)<=1E-6*Math.abs(k)};qa.NEQ=function(c,k){return!qa.EQ(c,k)};zb.NUMTOCENTRIES=100;zb.MAXFRAMESIZE=2880;
var w={t1HB:[1,1,1,0],t2HB:[1,2,1,3,1,1,3,2,0],t3HB:[3,2,1,1,1,1,3,2,0],t5HB:[1,2,6,5,3,1,4,4,7,5,7,1,6,1,1,0],t6HB:[7,3,5,1,6,2,3,2,5,4,4,1,3,3,2,0],t7HB:[1,2,10,19,16,10,3,3,7,10,5,3,11,4,13,17,8,4,12,11,18,15,11,2,7,6,9,14,3,1,6,4,5,3,2,0],t8HB:[3,4,6,18,12,5,5,1,2,16,9,3,7,3,5,14,7,3,19,17,15,13,10,4,13,5,8,11,5,1,12,4,4,1,1,0],t9HB:[7,5,9,14,15,7,6,4,5,5,6,7,7,6,8,8,8,5,15,6,9,10,5,1,11,7,9,6,4,1,14,4,6,2,6,0],t10HB:[1,2,10,23,35,30,12,17,3,3,8,12,18,21,12,7,11,9,15,21,32,40,19,6,14,13,22,34,
46,23,18,7,20,19,33,47,27,22,9,3,31,22,41,26,21,20,5,3,14,13,10,11,16,6,5,1,9,8,7,8,4,4,2,0],t11HB:[3,4,10,24,34,33,21,15,5,3,4,10,32,17,11,10,11,7,13,18,30,31,20,5,25,11,19,59,27,18,12,5,35,33,31,58,30,16,7,5,28,26,32,19,17,15,8,14,14,12,9,13,14,9,4,1,11,4,6,6,6,3,2,0],t12HB:[9,6,16,33,41,39,38,26,7,5,6,9,23,16,26,11,17,7,11,14,21,30,10,7,17,10,15,12,18,28,14,5,32,13,22,19,18,16,9,5,40,17,31,29,17,13,4,2,27,12,11,15,10,7,4,1,27,12,8,12,6,3,1,0],t13HB:[1,5,14,21,34,51,46,71,42,52,68,52,67,44,43,19,
3,4,12,19,31,26,44,33,31,24,32,24,31,35,22,14,15,13,23,36,59,49,77,65,29,40,30,40,27,33,42,16,22,20,37,61,56,79,73,64,43,76,56,37,26,31,25,14,35,16,60,57,97,75,114,91,54,73,55,41,48,53,23,24,58,27,50,96,76,70,93,84,77,58,79,29,74,49,41,17,47,45,78,74,115,94,90,79,69,83,71,50,59,38,36,15,72,34,56,95,92,85,91,90,86,73,77,65,51,44,43,42,43,20,30,44,55,78,72,87,78,61,46,54,37,30,20,16,53,25,41,37,44,59,54,81,66,76,57,54,37,18,39,11,35,33,31,57,42,82,72,80,47,58,55,21,22,26,38,22,53,25,23,38,70,60,51,
36,55,26,34,23,27,14,9,7,34,32,28,39,49,75,30,52,48,40,52,28,18,17,9,5,45,21,34,64,56,50,49,45,31,19,12,15,10,7,6,3,48,23,20,39,36,35,53,21,16,23,13,10,6,1,4,2,16,15,17,27,25,20,29,11,17,12,16,8,1,1,0,1],t15HB:[7,12,18,53,47,76,124,108,89,123,108,119,107,81,122,63,13,5,16,27,46,36,61,51,42,70,52,83,65,41,59,36,19,17,15,24,41,34,59,48,40,64,50,78,62,80,56,33,29,28,25,43,39,63,55,93,76,59,93,72,54,75,50,29,52,22,42,40,67,57,95,79,72,57,89,69,49,66,46,27,77,37,35,66,58,52,91,74,62,48,79,63,90,62,40,
38,125,32,60,56,50,92,78,65,55,87,71,51,73,51,70,30,109,53,49,94,88,75,66,122,91,73,56,42,64,44,21,25,90,43,41,77,73,63,56,92,77,66,47,67,48,53,36,20,71,34,67,60,58,49,88,76,67,106,71,54,38,39,23,15,109,53,51,47,90,82,58,57,48,72,57,41,23,27,62,9,86,42,40,37,70,64,52,43,70,55,42,25,29,18,11,11,118,68,30,55,50,46,74,65,49,39,24,16,22,13,14,7,91,44,39,38,34,63,52,45,31,52,28,19,14,8,9,3,123,60,58,53,47,43,32,22,37,24,17,12,15,10,2,1,71,37,34,30,28,20,17,26,21,16,10,6,8,6,2,0],t16HB:[1,5,14,44,74,63,
110,93,172,149,138,242,225,195,376,17,3,4,12,20,35,62,53,47,83,75,68,119,201,107,207,9,15,13,23,38,67,58,103,90,161,72,127,117,110,209,206,16,45,21,39,69,64,114,99,87,158,140,252,212,199,387,365,26,75,36,68,65,115,101,179,164,155,264,246,226,395,382,362,9,66,30,59,56,102,185,173,265,142,253,232,400,388,378,445,16,111,54,52,100,184,178,160,133,257,244,228,217,385,366,715,10,98,48,91,88,165,157,148,261,248,407,397,372,380,889,884,8,85,84,81,159,156,143,260,249,427,401,392,383,727,713,708,7,154,76,73,
141,131,256,245,426,406,394,384,735,359,710,352,11,139,129,67,125,247,233,229,219,393,743,737,720,885,882,439,4,243,120,118,115,227,223,396,746,742,736,721,712,706,223,436,6,202,224,222,218,216,389,386,381,364,888,443,707,440,437,1728,4,747,211,210,208,370,379,734,723,714,1735,883,877,876,3459,865,2,377,369,102,187,726,722,358,711,709,866,1734,871,3458,870,434,0,12,10,7,11,10,17,11,9,13,12,10,7,5,3,1,3],t24HB:[15,13,46,80,146,262,248,434,426,669,653,649,621,517,1032,88,14,12,21,38,71,130,122,216,
209,198,327,345,319,297,279,42,47,22,41,74,68,128,120,221,207,194,182,340,315,295,541,18,81,39,75,70,134,125,116,220,204,190,178,325,311,293,271,16,147,72,69,135,127,118,112,210,200,188,352,323,306,285,540,14,263,66,129,126,119,114,214,202,192,180,341,317,301,281,262,12,249,123,121,117,113,215,206,195,185,347,330,308,291,272,520,10,435,115,111,109,211,203,196,187,353,332,313,298,283,531,381,17,427,212,208,205,201,193,186,177,169,320,303,286,268,514,377,16,335,199,197,191,189,181,174,333,321,305,289,
275,521,379,371,11,668,184,183,179,175,344,331,314,304,290,277,530,383,373,366,10,652,346,171,168,164,318,309,299,287,276,263,513,375,368,362,6,648,322,316,312,307,302,292,284,269,261,512,376,370,364,359,4,620,300,296,294,288,282,273,266,515,380,374,369,365,361,357,2,1033,280,278,274,267,264,259,382,378,372,367,363,360,358,356,0,43,20,19,17,15,13,11,9,7,6,4,7,5,3,1,3],t32HB:[1,10,8,20,12,20,16,32,14,12,24,0,28,16,24,16],t33HB:[15,28,26,48,22,40,36,64,14,24,20,32,12,16,8,0],t1l:[1,4,3,5],t2l:[1,4,
7,4,5,7,6,7,8],t3l:[2,3,7,4,4,7,6,7,8],t5l:[1,4,7,8,4,5,8,9,7,8,9,10,8,8,9,10],t6l:[3,4,6,8,4,4,6,7,5,6,7,8,7,7,8,9],t7l:[1,4,7,9,9,10,4,6,8,9,9,10,7,7,9,10,10,11,8,9,10,11,11,11,8,9,10,11,11,12,9,10,11,12,12,12],t8l:[2,4,7,9,9,10,4,4,6,10,10,10,7,6,8,10,10,11,9,10,10,11,11,12,9,9,10,11,12,12,10,10,11,11,13,13],t9l:[3,4,6,7,9,10,4,5,6,7,8,10,5,6,7,8,9,10,7,7,8,9,9,10,8,8,9,9,10,11,9,9,10,10,11,11],t10l:[1,4,7,9,10,10,10,11,4,6,8,9,10,11,10,10,7,8,9,10,11,12,11,11,8,9,10,11,12,12,11,12,9,10,11,12,
12,12,12,12,10,11,12,12,13,13,12,13,9,10,11,12,12,12,13,13,10,10,11,12,12,13,13,13],t11l:[2,4,6,8,9,10,9,10,4,5,6,8,10,10,9,10,6,7,8,9,10,11,10,10,8,8,9,11,10,12,10,11,9,10,10,11,11,12,11,12,9,10,11,12,12,13,12,13,9,9,9,10,11,12,12,12,9,9,10,11,12,12,12,12],t12l:[4,4,6,8,9,10,10,10,4,5,6,7,9,9,10,10,6,6,7,8,9,10,9,10,7,7,8,8,9,10,10,10,8,8,9,9,10,10,10,11,9,9,10,10,10,11,10,11,9,9,9,10,10,11,11,12,10,10,10,11,11,11,11,12],t13l:[1,5,7,8,9,10,10,11,10,11,12,12,13,13,14,14,4,6,8,9,10,10,11,11,11,11,
12,12,13,14,14,14,7,8,9,10,11,11,12,12,11,12,12,13,13,14,15,15,8,9,10,11,11,12,12,12,12,13,13,13,13,14,15,15,9,9,11,11,12,12,13,13,12,13,13,14,14,15,15,16,10,10,11,12,12,12,13,13,13,13,14,13,15,15,16,16,10,11,12,12,13,13,13,13,13,14,14,14,15,15,16,16,11,11,12,13,13,13,14,14,14,14,15,15,15,16,18,18,10,10,11,12,12,13,13,14,14,14,14,15,15,16,17,17,11,11,12,12,13,13,13,15,14,15,15,16,16,16,18,17,11,12,12,13,13,14,14,15,14,15,16,15,16,17,18,19,12,12,12,13,14,14,14,14,15,15,15,16,17,17,17,18,12,13,13,14,
14,15,14,15,16,16,17,17,17,18,18,18,13,13,14,15,15,15,16,16,16,16,16,17,18,17,18,18,14,14,14,15,15,15,17,16,16,19,17,17,17,19,18,18,13,14,15,16,16,16,17,16,17,17,18,18,21,20,21,18],t15l:[3,5,6,8,8,9,10,10,10,11,11,12,12,12,13,14,5,5,7,8,9,9,10,10,10,11,11,12,12,12,13,13,6,7,7,8,9,9,10,10,10,11,11,12,12,13,13,13,7,8,8,9,9,10,10,11,11,11,12,12,12,13,13,13,8,8,9,9,10,10,11,11,11,11,12,12,12,13,13,13,9,9,9,10,10,10,11,11,11,11,12,12,13,13,13,14,10,9,10,10,10,11,11,11,11,12,12,12,13,13,14,14,10,10,10,
11,11,11,11,12,12,12,12,12,13,13,13,14,10,10,10,11,11,11,11,12,12,12,12,13,13,14,14,14,10,10,11,11,11,11,12,12,12,13,13,13,13,14,14,14,11,11,11,11,12,12,12,12,12,13,13,13,13,14,15,14,11,11,11,11,12,12,12,12,13,13,13,13,14,14,14,15,12,12,11,12,12,12,13,13,13,13,13,13,14,14,15,15,12,12,12,12,12,13,13,13,13,14,14,14,14,14,15,15,13,13,13,13,13,13,13,13,14,14,14,14,15,15,14,15,13,13,13,13,13,13,13,14,14,14,14,14,15,15,15,15],t16_5l:[1,5,7,9,10,10,11,11,12,12,12,13,13,13,14,11,4,6,8,9,10,11,11,11,12,12,
12,13,14,13,14,11,7,8,9,10,11,11,12,12,13,12,13,13,13,14,14,12,9,9,10,11,11,12,12,12,13,13,14,14,14,15,15,13,10,10,11,11,12,12,13,13,13,14,14,14,15,15,15,12,10,10,11,11,12,13,13,14,13,14,14,15,15,15,16,13,11,11,11,12,13,13,13,13,14,14,14,14,15,15,16,13,11,11,12,12,13,13,13,14,14,15,15,15,15,17,17,13,11,12,12,13,13,13,14,14,15,15,15,15,16,16,16,13,12,12,12,13,13,14,14,15,15,15,15,16,15,16,15,14,12,13,12,13,14,14,14,14,15,16,16,16,17,17,16,13,13,13,13,13,14,14,15,16,16,16,16,16,16,15,16,14,13,14,14,
14,14,15,15,15,15,17,16,16,16,16,18,14,15,14,14,14,15,15,16,16,16,18,17,17,17,19,17,14,14,15,13,14,16,16,15,16,16,17,18,17,19,17,16,14,11,11,11,12,12,13,13,13,14,14,14,14,14,14,14,12],t16l:[1,5,7,9,10,10,11,11,12,12,12,13,13,13,14,10,4,6,8,9,10,11,11,11,12,12,12,13,14,13,14,10,7,8,9,10,11,11,12,12,13,12,13,13,13,14,14,11,9,9,10,11,11,12,12,12,13,13,14,14,14,15,15,12,10,10,11,11,12,12,13,13,13,14,14,14,15,15,15,11,10,10,11,11,12,13,13,14,13,14,14,15,15,15,16,12,11,11,11,12,13,13,13,13,14,14,14,14,
15,15,16,12,11,11,12,12,13,13,13,14,14,15,15,15,15,17,17,12,11,12,12,13,13,13,14,14,15,15,15,15,16,16,16,12,12,12,12,13,13,14,14,15,15,15,15,16,15,16,15,13,12,13,12,13,14,14,14,14,15,16,16,16,17,17,16,12,13,13,13,13,14,14,15,16,16,16,16,16,16,15,16,13,13,14,14,14,14,15,15,15,15,17,16,16,16,16,18,13,15,14,14,14,15,15,16,16,16,18,17,17,17,19,17,13,14,15,13,14,16,16,15,16,16,17,18,17,19,17,16,13,10,10,10,11,11,12,12,12,13,13,13,13,13,13,13,10],t24l:[4,5,7,8,9,10,10,11,11,12,12,12,12,12,13,10,5,6,7,8,
9,10,10,11,11,11,12,12,12,12,12,10,7,7,8,9,9,10,10,11,11,11,11,12,12,12,13,9,8,8,9,9,10,10,10,11,11,11,11,12,12,12,12,9,9,9,9,10,10,10,10,11,11,11,12,12,12,12,13,9,10,9,10,10,10,10,11,11,11,11,12,12,12,12,12,9,10,10,10,10,10,11,11,11,11,12,12,12,12,12,13,9,11,10,10,10,11,11,11,11,12,12,12,12,12,13,13,10,11,11,11,11,11,11,11,11,11,12,12,12,12,13,13,10,11,11,11,11,11,11,11,12,12,12,12,12,13,13,13,10,12,11,11,11,11,12,12,12,12,12,12,13,13,13,13,10,12,12,11,11,11,12,12,12,12,12,12,13,13,13,13,10,12,12,
12,12,12,12,12,12,12,12,13,13,13,13,13,10,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,10,13,12,12,12,12,12,12,13,13,13,13,13,13,13,13,10,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,6],t32l:[1,5,5,7,5,8,7,9,5,7,7,9,7,9,9,10],t33l:[4,5,5,6,5,6,6,7,5,6,6,7,6,7,7,8]};w.ht=[new U(0,0,null,null),new U(2,0,w.t1HB,w.t1l),new U(3,0,w.t2HB,w.t2l),new U(3,0,w.t3HB,w.t3l),new U(0,0,null,null),new U(4,0,w.t5HB,w.t5l),new U(4,0,w.t6HB,w.t6l),new U(6,0,w.t7HB,w.t7l),new U(6,0,w.t8HB,w.t8l),new U(6,0,w.t9HB,w.t9l),new U(8,
0,w.t10HB,w.t10l),new U(8,0,w.t11HB,w.t11l),new U(8,0,w.t12HB,w.t12l),new U(16,0,w.t13HB,w.t13l),new U(0,0,null,w.t16_5l),new U(16,0,w.t15HB,w.t15l),new U(1,1,w.t16HB,w.t16l),new U(2,3,w.t16HB,w.t16l),new U(3,7,w.t16HB,w.t16l),new U(4,15,w.t16HB,w.t16l),new U(6,63,w.t16HB,w.t16l),new U(8,255,w.t16HB,w.t16l),new U(10,1023,w.t16HB,w.t16l),new U(13,8191,w.t16HB,w.t16l),new U(4,15,w.t24HB,w.t24l),new U(5,31,w.t24HB,w.t24l),new U(6,63,w.t24HB,w.t24l),new U(7,127,w.t24HB,w.t24l),new U(8,255,w.t24HB,w.t24l),
new U(9,511,w.t24HB,w.t24l),new U(11,2047,w.t24HB,w.t24l),new U(13,8191,w.t24HB,w.t24l),new U(0,0,w.t32HB,w.t32l),new U(0,0,w.t33HB,w.t33l)];w.largetbl=[65540,327685,458759,589832,655369,655370,720906,720907,786443,786444,786444,851980,851980,851980,917517,655370,262149,393222,524295,589832,655369,720906,720906,720907,786443,786443,786444,851980,917516,851980,917516,655370,458759,524295,589832,655369,720905,720906,786442,786443,851979,786443,851979,851980,851980,917516,917517,720905,589832,589832,
655369,720905,720906,786442,786442,786443,851979,851979,917515,917516,917516,983052,983052,786441,655369,655369,720905,720906,786442,786442,851978,851979,851979,917515,917516,917516,983052,983052,983053,720905,655370,655369,720906,720906,786442,851978,851979,917515,851979,917515,917516,983052,983052,983052,1048588,786441,720906,720906,720906,786442,851978,851979,851979,851979,917515,917516,917516,917516,983052,983052,1048589,786441,720907,720906,786442,786442,851979,851979,851979,917515,917516,983052,
983052,983052,983052,1114125,1114125,786442,720907,786443,786443,851979,851979,851979,917515,917515,983051,983052,983052,983052,1048588,1048589,1048589,786442,786443,786443,786443,851979,851979,917515,917515,983052,983052,983052,983052,1048588,983053,1048589,983053,851978,786444,851979,786443,851979,917515,917516,917516,917516,983052,1048588,1048588,1048589,1114125,1114125,1048589,786442,851980,851980,851979,851979,917515,917516,983052,1048588,1048588,1048588,1048588,1048589,1048589,983053,1048589,
851978,851980,917516,917516,917516,917516,983052,983052,983052,983052,1114124,1048589,1048589,1048589,1048589,1179661,851978,983052,917516,917516,917516,983052,983052,1048588,1048588,1048589,1179661,1114125,1114125,1114125,1245197,1114125,851978,917517,983052,851980,917516,1048588,1048588,983052,1048589,1048589,1114125,1179661,1114125,1245197,1114125,1048589,851978,655369,655369,655369,720905,720905,786441,786441,786441,851977,851977,851977,851978,851978,851978,851978,655366];w.table23=[65538,262147,
458759,262148,327684,458759,393222,458759,524296];w.table56=[65539,262148,458758,524296,262148,327684,524294,589831,458757,524294,589831,655368,524295,524295,589832,655369];w.bitrate_table=[[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160,-1],[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320,-1],[0,8,16,24,32,40,48,56,64,-1,-1,-1,-1,-1,-1,-1]];w.samplerate_table=[[22050,24E3,16E3,-1],[44100,48E3,32E3,-1],[11025,12E3,8E3,-1]];w.scfsi_band=[0,6,11,16,21];ia.Q_MAX=257;ia.Q_MAX2=116;ia.LARGE_BITS=1E5;
ia.IXMAX_VAL=8206;var sa={};sa.SFBMAX=3*c.SBMAX_s;c.ENCDELAY=576;c.POSTDELAY=1152;c.MDCTDELAY=48;c.FFTOFFSET=224+c.MDCTDELAY;c.DECDELAY=528;c.SBLIMIT=32;c.CBANDS=64;c.SBPSY_l=21;c.SBPSY_s=12;c.SBMAX_l=22;c.SBMAX_s=13;c.PSFB21=6;c.PSFB12=6;c.BLKSIZE=1024;c.HBLKSIZE=c.BLKSIZE/2+1;c.BLKSIZE_s=256;c.HBLKSIZE_s=c.BLKSIZE_s/2+1;c.NORM_TYPE=0;c.START_TYPE=1;c.SHORT_TYPE=2;c.STOP_TYPE=3;c.MPG_MD_LR_LR=0;c.MPG_MD_LR_I=1;c.MPG_MD_MS_LR=2;c.MPG_MD_MS_I=3;c.fircoef=[-.1039435,-.1892065,-.0432472*5,-.155915,3.898045E-17,
.0467745*5,.50455,.756825,.187098*5];da.MFSIZE=3456+c.ENCDELAY-c.MDCTDELAY;da.MAX_HEADER_BUF=256;da.MAX_BITS_PER_CHANNEL=4095;da.MAX_BITS_PER_GRANULE=7680;da.BPC=320;Fa.RIFF=cc("RIFF");Fa.WAVE=cc("WAVE");Fa.fmt_=cc("fmt ");Fa.data=cc("data");Fa.readHeader=function(c){var k=new Fa,n=c.getUint32(0,!1);if(Fa.RIFF==n&&(c.getUint32(4,!0),Fa.WAVE==c.getUint32(8,!1)&&Fa.fmt_==c.getUint32(12,!1))){var u=c.getUint32(16,!0),w=20;switch(u){case 16:case 18:k.channels=c.getUint16(w+2,!0);k.sampleRate=c.getUint32(w+
4,!0);break;default:throw"extended fmt chunk not implemented";}w+=u;u=Fa.data;for(var B=0;u!=n;){n=c.getUint32(w,!1);B=c.getUint32(w+4,!0);if(u==n)break;w+=B+8}k.dataLen=B;k.dataOffset=w+8;return k}};sa.SFBMAX=3*c.SBMAX_s;lamejs.Mp3Encoder=function(c,k,n){3!=arguments.length&&(console.error("WARN: Mp3Encoder(channels, samplerate, kbps) not specified"),c=1,k=44100,n=128);var u=new W,w=new Kc,B=new Y,G=new qa,f=new wc,b=new ia,v=new Ec,a=new zb,m=new mc,z=new Nc,e=new xc,l=new qb,d=new Lc,g=new Mc;
u.setModules(B,G,f,b,v,a,m,z,g);G.setModules(B,g,m,a);z.setModules(G,m);f.setModules(u);v.setModules(G,e,b,l);b.setModules(l,e,u.enc.psy);e.setModules(G);l.setModules(b);a.setModules(u,G,m);w.setModules(d,g);d.setModules(m,z,f);var q=u.lame_init();q.num_channels=c;q.in_samplerate=k;q.brate=n;q.mode=la.STEREO;q.quality=3;q.bWriteVbrTag=!1;q.disable_reservoir=!0;q.write_id3tag_automatic=!1;u.lame_init_params(q);var D=1152,p=0|1.25*D+7200,r=new Int8Array(p);this.encodeBuffer=function(a,b){1==c&&(b=a);
a.length>D&&(D=a.length,p=0|1.25*D+7200,r=new Int8Array(p));a=u.lame_encode_buffer(q,a,b,a.length,r,0,p);return new Int8Array(r.subarray(0,a))};this.flush=function(){var a=u.lame_encode_flush(q,r,0,p);return new Int8Array(r.subarray(0,a))}};lamejs.WavHeader=Fa}lamejs();


;


var Module = Module || {};
var FLAC_MEM_B64 = "AAcOCRwbEhU4PzYxJCMqLXB3fnlsa2JlSE9GQVRTWl3g5+7p/Pvy9djf1tHEw8rNkJeemYyLgoWor6ahtLO6vcfAyc7b3NXS//jx9uPk7eq3sLm+q6yloo+IgYaTlJ2aJyApLjs8NTIfGBEWAwQNCldQWV5LTEVCb2hhZnN0fXqJjoeAlZKbnLG2v7itqqOk+f738OXi6+zBxs/I3drT1GluZ2B1cnt8UVZfWE1KQ0QZHhcQBQILDCEmLyg9OjM0TklAR1JVXFt2cXh/am1kYz45MDciJSwrBgEIDxodFBOuqaCnsrW8u5aRmJ+KjYSD3tnQ18LFzMvm4ejv+v308wAABYAPgAoAG4AeABQAEYAzgDYAPAA5gCgALYAngCIAY4BmAGwAaYB4AH2Ad4ByAFAAVYBfgFoAS4BOAEQAQYDDgMYAzADJgNgA3YDXgNIA8AD1gP+A+gDrgO4A5ADhgKAApYCvgKoAu4C+ALQAsYCTgJYAnACZgIgAjYCHgIIAg4GGAYwBiYGYAZ2Bl4GSAbABtYG/gboBq4GuAaQBoYHgAeWB74HqAfuB/gH0AfGB04HWAdwB2YHIAc2Bx4HCAUABRYFPgUoBW4FeAVQBUYFzgXYBfAF5gWgBbYFngWIBI4EmASwBKYE4AT2BN4EyARABFYEfgRoBC4EOAQQBAYEDgwYDDAMJgxgDHYMXgxIDMAM1gz+DOgMrgy4DJAMhg2ADZYNvg2oDe4N+A3QDcYNTg1YDXANZg0gDTYNHg0IDwAPFg8+DygPbg94D1APRg/OD9gP8A/mD6APtg+eD4gOjg6YDrAOpg7gDvYO3g7IDkAOVg5+DmgOLg44DhAOBg4AChYKPgooCm4KeApQCkYKzgrYCvAK5gqgCrYKngqIC44LmAuwC6YL4Av2C94LyAtAC1YLfgtoCy4LOAsQCwYJDgkYCTAJJglgCXYJXglICcAJ1gn+CegJrgm4CZAJhgiACJYIvgioCO4I+AjQCMYITghYCHAIZgggCDYIHggICAAADhgOMAAoDmAAeABQDkgOwADYAPAO6ACgDrgOkACID4ABmAGwD6gB4A/4D9AByAFAD1gPcAFoDyABOAEQDwgNAAMYAzANKANgDXgNUANIA8AN2A3wA+gNoAO4A5ANiAKADJgMsAKoDOAC+ALQDMgMQAJYAnAMaAIgDDgMEAIIGgAUGBQwGigUYBp4GlAUSBTAGtga8BToGqAUuBSQGogVgBuYG7AVqBvgFfgV0BvIG0AVWBVwG2gVIBs4GxAVCBcAGRgZMBcoGWAXeBdQGUgZwBfYF/AZ6BegGbgZkBeIGIAWmBawGKgW4Bj4GNAWyBZAGFgYcBZoGCAWOBYQGAgmACgYKDAmKChgJngmUChIKMAm2CbwKOgmoCi4KJAmiCmAJ5gnsCmoJ+Ap+CnQJ8gnQClYKXAnaCkgJzgnECkIKwAlGCUwKyglYCt4K1AlSCXAK9gr8CXoK6AluCWQK4gkgCqYKrAkqCrgJPgk0CrIKkAkWCRwKmgkICo4KhAkCDwAMhgyMDwoMmA8eDxQMkgywDzYPPAy6DygMrgykDyIM4A9mD2wM6g94DP4M9A9yD1AM1gzcD1oMyA9OD0QMwgxAD8YPzAxKD9gMXgxUD9IP8Ax2DHwP+gxoD+4P5AxiD6AMJgwsD6oMOA++D7QMMgwQD5YPnAwaD4gMDgwED4IAABeAK4A8AFOARAB4AG+Ao4C0AIgAn4DwAOeA24DMAEOBVAFoAX+BEAEHgTuBLAHgAfeBy4HcAbOBpAGYAY+Bg4KUAqgCv4LQAseC+4LsAiACN4ILghwCc4JkAlgCT4LAA9eD64P8A5ODhAO4A6+DY4N0A0gDX4MwAyeDG4MMAwOFFAUoBT+FUAVHhXuFbAWgBbeFi4WcBfOF5AXYBc+FQARXhGuEfAQThAQEOAQvhOOE9ATIBN+EsASnhJuEjASAB5eHq4e8B9OHxAf4B++HI4c0BwgHH4dwB2eHW4dMB8OG1AboBv+GkAaHhruGrAZgBneGS4ZcBjOGJAYYBg+GA4oUCigKP4pQCkeKe4psCqAKt4qLipwK84rkCtgKz4pAC1eLa4t8CxOLBAs4Cy+L44v0C8gL34uwC6eLm4uMC4AIl4iriLwI04jECPgI74gjiDQICAgfiHAIZ4hbiEwIw4nUCegJ/4mQCYeJu4msCWAJd4lLiVwJM4kkCRgJD4kADxePK488D1OPRA94D2+Po4+0D4gPn4/wD+eP24/MD0OOVA5oDn+OEA4HjjuOLA7gDveOy47cDrOOpA6YDo+Og42UDagNv43QDceN+43sDSANN40LjRwNc41kDVgNT43ADNeM64z8DJOMhAy4DK+MY4x0DEgMX4wwDCeMG4wMDAAAA5QDqAA8A9AARAB4A+wDIAC0AIgDHADwA2QDWADMBkAF1AXoBnwFkAYEBjgFrAVgBvQGyAVcBrAFJAUYBowMgA8UDygMvA9QDMQM+A9sD6AMNAwID5wMcA/kD9gMTArACVQJaAr8CRAKhAq4CSwJ4Ap0CkgJ3AowCaQJmAoMHYAeFB4oHbweUB3EHfgebB6gHTQdCB6cHXAe5B7YHUwbwBhUGGgb/BgQG4QbuBgsGOAbdBtIGNwbMBikGJgbDBEAEpQSqBE8EtARRBF4EuwSIBG0EYgSHBHwEmQSWBHMF0AU1BToF3wUkBcEFzgUrBRgF/QXyBRcF7AUJBQYF4w/gDwUPCg/vDxQP8Q/+DxsPKA/ND8IPJw/cDzkPNg/TDnAOlQ6aDn8OhA5hDm4Oiw64Dl0OUg63DkwOqQ6mDkMMwAwlDCoMzww0DNEM3gw7DAgM7QziDAcM/AwZDBYM8w1QDbUNug1fDaQNQQ1ODasNmA19DXINlw1sDYkNhg1jCIAIZQhqCI8IdAiRCJ4IewhICK0IoghHCLwIWQhWCLMJEAn1CfoJHwnkCQEJDgnrCdgJPQkyCdcJLAnJCcYJIwugC0ULSguvC1QLsQu+C1sLaAuNC4ILZwucC3kLdguTCjAK1QraCj8KxAohCi4Kywr4Ch0KEgr3CgwK6QrmCgMAAB7gPOAiADjgZgBEAFrgcODuAMwA0uDIAJbgtOCqAKDh/gHcAcLh2AGG4aThugGQAQ7hLOEyASjhdgFUAUrhQOPeA/wD4uP4A6bjhOOaA7ADLuMM4xIDCONWA3QDauNgAj7iHOICAhjiRgJkAnriUOLOAuwC8uLoArbilOKKAoDnnge8B6LnuAfm58Tn2gfwB27nTOdSB0jnFgc0ByrnIAZ+5lzmQgZY5gYGJAY65hDmjgasBrLmqAb25tTmygbABF7kfORiBHjkJgQEBBrkMOSuBIwEkuSIBNbk9OTqBODlvgWcBYLlmAXG5eTl+gXQBU7lbOVyBWjlNgUUBQrlAO8eDzwPIu84D2bvRO9aD3AP7u/M79IPyO+WD7QPqu+gDv7u3O7CDtjuhg6kDrrukO4ODiwOMu4oDnbuVO5KDkAM3uz87OIM+OymDIQMmuyw7C4MDAwS7AgMVux07GoMYO0+DRwNAu0YDUbtZO16DVANzu3s7fIN6O22DZQNiu2ACJ7ovOiiCLjo5gjECNro8OhuCEwIUuhICBboNOgqCCDpfglcCULpWAkG6STpOgkQCY7prOmyCajp9gnUCcrpwOteC3wLYut4CybrBOsaCzALruuM65ILiOvWC/QL6uvgCr7qnOqCCpjqxgrkCvrq0OpOCmwKcupoCjbqFOoKCgAAAP4A3AAiAbgBRgFkAZoCUAKuAowCcgPoAxYDNAPKBKAEXgR8BIIFGAXmBcQFOgbwBg4GLAbSB0gHtgeUB2oIYAieCLwIQgnYCSYJBAn6CjAKzgrsChILiAt2C1QLqgzADD4MHAziDXgNhg2kDVoOkA5uDkwOsg8oD9YP9A8KEeARHhE8EcIQWBCmEIQQehOwE04TbBOSEggS9hLUEioVQBW+FZwVYhT4FAYUJBTaFxAX7hfMFzIWqBZWFnQWihmAGX4ZXBmiGDgYxhjkGBob0BsuGwwb8hpoGpYatBpKHSAd3h38HQIcmBxmHEQcuh9wH44frB9SHsgeNh4UHuoi4CIeIjwiwiNYI6YjhCN6ILAgTiBsIJIhCCH2IdQhKiZAJr4mnCZiJ/gnBickJ9okECTuJMwkMiWoJVYldCWKKoAqfipcKqIrOCvGK+QrGijQKC4oDCjyKWgplim0KUouIC7eLvwuAi+YL2YvRC+6LHAsjiysLFItyC02LRQt6jMAM/4z3DMiMrgyRjJkMpoxUDGuMYwxcjDoMBYwNDDKN6A3Xjd8N4I2GDbmNsQ2OjXwNQ41LDXSNEg0tjSUNGo7YDueO7w7QjrYOiY6BDr6OTA5zjnsORI4iDh2OFQ4qj/APz4/HD/iPng+hj6kPlo9kD1uPUw9sjwoPNY89DwKAAAE4EjgjADQ4RQBWAGc4eDiJAJoAqzi8AM043jjvAPA5EQECATM5JAFVOUY5dwFoAZk5ijm7Aaw53QHOAf854DohAjICAzoUAmU6djpHAlgCqTq6OosCnDrtAv4CzzrQAzE7IjsTAwQ7dQNmA1c7SDu5A6oDmzuMA/077jvfA8A8QQRSBGM8dAQFPBY8JwQ4BMk82jzrBPw8jQSeBK88sAVRPUI9cwVkPRUFBgU3PSg92QXKBfs97AWdPY49vwWgBmE+cj5DBlQ+JQY2Bgc+GD7pBvoGyz7cBq0+vj6PBpA/cQdiB1M/RAc1PyY/FwcIB/k/6j/bB8w/vQeuB58/gDCBCJIIozC0CMUw1jDnCPgICTAaMCsIPDBNCF4IbzBwCZExgjGzCaQx1QnGCfcx6DEZCQoJOzEsCV0xTjF/CWAKoTKyMoMKlDLlCvYKxzLYMikKOgoLMhwKbTJ+Mk8KUDOxC6ILkzOEC/Uz5jPXC8gLOTMqMxsLDDN9C24LXzNADME00jTjDPQ0hQyWDKc0uDRJDFoMazR8DA00HjQvDDA10Q3CDfM15A2VNYY1tw2oDVk1SjV7DWw1HQ0ODT81IDbhDvIOwzbUDqU2tjaHDpgOaTZ6NksOXDYtDj4ODzYQD/E34jfTD8Q3tQ+mD5c3iDd5D2oPWzdMDz03LjcfDwAAAGEAwgCjAYQB5QFGAScDCANpA8oDqwKMAu0CTgIvBlgGOQaaBvsH3Ae9Bx4HfwVQBTEFkgXzBNQEtQQWBHcM+AyZDDoMWw18DR0Nvg3fD/APkQ8yD1MOdA4VDrYO1wqgCsEKYgoDCyQLRQvmC4cJqAnJCWoJCwgsCE0I7giPCbgZ2Rl6GRsYPBhdGP4YnxqwGtEachoTGzQbVRv2G5cf4B+BHyIfQx5kHgUeph7HHOgciRwqHEsdbB0NHa4dzxVAFSEVghXjFMQUpRQGFGcWSBYpFooW6xfMF60XDhdvExgTeRPaE7sSnBL9El4SPxAQEHEQ0hCzEZQR9RFWETcTODNZM/ozmzK8Mt0yfjIfMDAwUTDyMJMxtDHVMXYxFzVgNQE1ojXDNOQ0hTQmNEc2aDYJNqo2yzfsN403LjdPP8A/oT8CP2M+RD4lPoY+5zzIPKk8CjxrPUw9LT2OPe85mDn5OVo5OzgcOH043ji/OpA68TpSOjM7FDt1O9Y7tzqAKuEqQiojKwQrZSvGK6cpiCnpKUopKygMKG0oziivLNgsuSwaLHstXC09LZ4t/y/QL7EvEi9zLlQuNS6WLvcmeCYZJrom2yf8J50nPidfJXAlESWyJdMk9CSVJDYkVyAgIEEg4iCDIaQhxSFmIQcjKCNJI+ojiyKsIs0ibiIPJyZWZlcmVuY2UgbGliRkxBQyAxLjMuNCAyMDIyMDIyMABmTGFDAAAAQ2FMZiAAAAAQAAAAEAAAABgAAAAYAAAAFAAAAAMAAAAFAAAAJAAAACAAAABAAAAAQAAAABAAAABAAAAACAAAABgAAABAAAAACAAAAGAAAAABAAAAAQAAAG4AAAAIAAAAAAQAAEAAAAABAAAAFwgAAAgAAAAgAAAAIAAAACAAAAAgAAAAIAAAACAAAAAgAAAAIAAAAAEAAAAHAAAAGAAAAP4/AAAOAAAAAQAAAAEAAAAEAAAABAAAAAQAAAADAAAAAQAAAAgAAAAQAAAAAgAAAAQAAAAEAAAABQAAAAUAAAAPAAAAHwAAAAQAAAAFAAAAAQAAAAYAAAABAAAAAAAAAAIAAAAQAAAAQAAAAENELURBIGN1ZSBzaGVldCBtdXN0IGhhdmUgYSBsZWFkLWluIGxlbmd0aCBvZiBhdCBsZWFzdCAyIHNlY29uZHMAQ0QtREEgY3VlIHNoZWV0IGxlYWQtaW4gbGVuZ3RoIG11c3QgYmUgZXZlbmx5IGRpdmlzaWJsZSBieSA1ODggc2FtcGxlcwBjdWUgc2hlZXQgbXVzdCBoYXZlIGF0IGxlYXN0IG9uZSB0cmFjayAodGhlIGxlYWQtb3V0KQBDRC1EQSBjdWUgc2hlZXQgbXVzdCBoYXZlIGEgbGVhZC1vdXQgdHJhY2sgbnVtYmVyIDE3MCAoMHhBQSkAY3VlIHNoZWV0IG1heSBub3QgaGF2ZSBhIHRyYWNrIG51bWJlciAwAENELURBIGN1ZSBzaGVldCB0cmFjayBudW1iZXIgbXVzdCBiZSAxLTk5IG9yIDE3MABDRC1EQSBjdWUgc2hlZXQgbGVhZC1vdXQgb2Zmc2V0IG11c3QgYmUgZXZlbmx5IGRpdmlzaWJsZSBieSA1ODggc2FtcGxlcwBDRC1EQSBjdWUgc2hlZXQgdHJhY2sgb2Zmc2V0IG11c3QgYmUgZXZlbmx5IGRpdmlzaWJsZSBieSA1ODggc2FtcGxlcwBjdWUgc2hlZXQgdHJhY2sgbXVzdCBoYXZlIGF0IGxlYXN0IG9uZSBpbmRleCBwb2ludABjdWUgc2hlZXQgdHJhY2sncyBmaXJzdCBpbmRleCBudW1iZXIgbXVzdCBiZSAwIG9yIDEAQ0QtREEgY3VlIHNoZWV0IHRyYWNrIGluZGV4IG9mZnNldCBtdXN0IGJlIGV2ZW5seSBkaXZpc2libGUgYnkgNTg4IHNhbXBsZXMAY3VlIHNoZWV0IHRyYWNrIGluZGV4IG51bWJlcnMgbXVzdCBpbmNyZWFzZSBieSAxAE1JTUUgdHlwZSBzdHJpbmcgbXVzdCBjb250YWluIG9ubHkgcHJpbnRhYmxlIEFTQ0lJIGNoYXJhY3RlcnMgKDB4MjAtMHg3ZSkAZGVzY3JpcHRpb24gc3RyaW5nIG11c3QgYmUgdmFsaWQgVVRGLTgAAAAAAAAAAAAAAAC3HcEEbjuCCdkmQw3cdgQTa2vFF7JNhhoFUEceuO0IJg/wySLW1oovYctLK2SbDDXThs0xCqCOPL29Tzhw2xFMx8bQSB7gk0Wp/VJBrK0VXxuw1FvClpdWdYtWUsg2GWp/K9hupg2bYxEQWmcUQB15o13cfXp7n3DNZl504LYjmFer4pyOjaGROZBglTzAJ4uL3eaPUvulguXmZIZYWyu+70bqujZgqbeBfWizhC0vrTMw7qnqFq2kXQtsoJBtMtQncPPQ/law3UlLcdlMGzbH+wb3wyIgtM6VPXXKKIA68p+d+/ZGu7j78aZ5//T2PuFD6//lms286C3Qfex3cIY0wG1HMBlLBD2uVsU5qwaCJxwbQyPFPQAuciDBKs+djhJ4gE8WoaYMGxa7zR8T64oBpPZLBX3QCAjKzckMB6uXeLC2VnxpkBVx3o3Uddvdk2tswFJvteYRYgL70Ga/Rp9eCFteWtF9HVdmYNxTYzCbTdQtWkkNCxlEuhbYQJfGpawg22So+f0npU7g5qFLsKG//K1guyWLI7aSluKyLyutipg2bI5BEC+D9g3uh/NdqZlEQGidnWYrkCp76pTnHbTgUAB15IkmNuk+O/ftO2uw84x2cfdVUDL64k3z/l/wvMbo7X3CMcs+z4bW/8uDhrjVNJt50e29OtxaoPvY7uAMaVn9zW2A245gN8ZPZDKWCHqFi8l+XK2Kc+uwS3dWDQRP4RDFSzg2hkaPK0dCinsAXD1mwVjkQIJVU11DUZ47HSUpJtwh8ACfLEcdXihCTRk29VDYMix2mz+ba1o7JtYVA5HL1AdI7ZcK//BWDvqgERBNvdAUlJuTGSOGUh0OVi/xuUvu9WBtrfjXcGz80iAr4mU96ua8G6nrCwZo77a7J9cBpubT2ICl3m+dZNpqzSPE3dDiwAT2oc2z62DJfo0+vcmQ/7kQtry0p6t9sKL7Oq4V5vuqzMC4p3vdeaPGYDabcX33n6hbtJIfRnWWGhYyiK0L84x0LbCBwzBxhZmQil0ujUtZ96sIVEC2yVBF5o5O8vtPSivdDEecwM1DIX2Ce5ZgQ39PRgBy+FvBdv0LhmhKFkdskzAEYSQtxWXpS5sRXlZaFYdwGRgwbdgcNT2fAoIgXgZbBh0L7BvcD1Gmkzfmu1IzP50RPoiA0DqN0JckOs1WIOPrFS1U9tQpeSapxc47aMEXHSvMoADqyKVQrdYSTWzSy2sv33x27tvBy6HjdtZg56/wI+oY7eLuHb2l8KqgZPRzhif5xJvm/Qn9uIm+4HmNZ8Y6gNDb+4TVi7yaYpZ9nruwPpMMrf+XsRCwrwYNcavfKzKmaDbzom1mtLzae3W4A102tbRA97F/RkxBQwAAABAAAACIKgAASUQzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAUAAAAYKwAAAAAAAAAAAAAAAAAAAwAAAAQAAAAEAAAABgAAAIP5ogBETm4A/CkVANFXJwDdNPUAYtvAADyZlQBBkEMAY1H+ALveqwC3YcUAOm4kANJNQgBJBuAACeouAByS0QDrHf4AKbEcAOg+pwD1NYIARLsuAJzphAC0JnAAQX5fANaROQBTgzkAnPQ5AItfhAAo+b0A+B87AN7/lwAPmAUAES/vAApaiwBtH20Az342AAnLJwBGT7cAnmY/AC3qXwC6J3UA5evHAD178QD3OQcAklKKAPtr6gAfsV8ACF2NADADVgB7/EYA8KtrACC8zwA29JoA46kdAF5hkQAIG+YAhZllAKAUXwCNQGgAgNj/ACdzTQAGBjEAylYVAMmocwB74mAAa4zAABnERwDNZ8MACejcAFmDKgCLdsQAphyWAESv3QAZV9EApT4FAAUH/wAzfj8AwjLoAJhP3gC7fTIAJj3DAB5r7wCf+F4ANR86AH/yygDxhx0AfJAhAGokfADVbvoAMC13ABU7QwC1FMYAwxmdAK3EwgAsTUEADABdAIZ9RgDjcS0Am8aaADNiAAC00nwAtKeXADdV1QDXPvYAoxAYAE12/ABknSoAcNerAGN8+AB6sFcAFxXnAMBJVgA71tkAp4Q4ACQjywDWincAWlQjAAAfuQDxChsAGc7fAJ8x/wBmHmoAmVdhAKz7RwB+f9gAImW3ADLoiQDmv2AA78TNAGw2CQBdP9QAFt7XAFg73gDem5IA0iIoACiG6ADiWE0AxsoyAAjjFgDgfcsAF8BQAPMdpwAY4FsALhM0AIMSYgCDSAEA9Y5bAK2wfwAe6fIASEpDABBn0wCq3dgArl9CAGphzgAKKKQA05m0AAam8gBcd38Ao8KDAGE8iACKc3gAr4xaAG/XvQAtpmMA9L/LAI2B7wAmwWcAVcpFAMrZNgAoqNIAwmGNABLJdwAEJhQAEkabAMRZxADIxUQATbKRAAAX8wDUQ60AKUnlAP3VEAAAvvwAHpTMAHDO7gATPvUA7PGAALPnwwDH+CgAkwWUAMFxPgAuCbMAC0XzAIgSnACrIHsALrWfAEeSwgB7Mi8ADFVtAHKnkABr5x8AMcuWAHkWSgBBeeIA9N+JAOiUlwDi5oQAmTGXAIjtawBfXzYAu/0OAEiatABnpGwAcXJCAI1dMgCfFbgAvOUJAI0xJQD3dDkAMAUcAA0MAQBLCGgALO5YAEeqkAB05wIAvdYkAPd9pgBuSHIAnxbvAI6UpgC0kfYA0VNRAM8K8gAgmDMA9Ut+ALJjaADdPl8AQF0DAIWJfwBVUikAN2TAAG3YEAAySDIAW0x1AE5x1ABFVG4ACwnBACr1aQAUZtUAJwedAF0EUAC0O9sA6nbFAIf5FwBJa30AHSe6AJZpKQDGzKwArRRUAJDiagCI2YkALHJQAASkvgB3B5QA8zBwAAD8JwDqcagAZsJJAGTgPQCX3YMAoz+XAEOU/QANhowAMUHeAJI5nQDdcIwAF7fnAAjfOwAVNysAXICgAFqAkwAQEZIAD+jYAGyArwDb/0sAOJAPAFkYdgBipRUAYcu7AMeJuQAQQL0A0vIEAEl1JwDrtvYA2yK7AAoUqgCJJi8AZIN2AAk7MwAOlBoAUTqqAB2jwgCv7a4AXCYSAG3CTQAtepwAwFaXAAM/gwAJ8PYAK0CMAG0xmQA5tAcADCAVANjDWwD1ksQAxq1LAE7KpQCnN80A5qk2AKuSlADdQmgAGWPeAHaM7wBoi1IA/Ns3AK6hqwDfFTEAAK6hAAz72gBkTWYA7QW3ACllMABXVr8AR/86AGr5uQB1vvMAKJPfAKuAMABmjPYABMsVAPoiBgDZ5B0APbOkAFcbjwA2zQkATkLpABO+pAAzI7UA8KoaAE9lqADSwaUACz8PAFt4zQAj+XYAe4sEAIkXcgDGplMAb27iAO/rAACbSlgAxNq3AKpmugB2z88A0QIdALHxLQCMmcEAw613AIZI2gD3XaAAxoD0AKzwLwDd7JoAP1y8ANDebQCQxx8AKtu2AKMlOgAAr5oArVOTALZXBAApLbQAS4B+ANoHpwB2qg4Ae1mhABYSKgDcty0A+uX9AInb/gCJvv0A5HZsAAap/AA+gHAAhW4VAP2H/wAoPgcAYWczACoYhgBNveoAs+evAI9tbgCVZzkAMb9bAITXSAAw3xYAxy1DACVhNQDJcM4AMMu4AL9s/QCkAKIABWzkAFrdoAAhb0cAYhLSALlchABwYUkAa1bgAJlSAQBQVTcAHtW3ADPxxAATbl8AXTDkAIUuqQAdssMAoTI2AAi3pADqsdQAFvchAI9p5AAn/3cADAOAAI1ALQBPzaAAIKWZALOi0wAvXQoAtPlCABHaywB9vtAAm9vBAKsXvQDKooEACGpcAC5VFwAnAFUAfxTwAOEHhgAUC2QAlkGNAIe+3gDa/SoAayW2AHuJNAAF8/4Aub+eAGhqTwBKKqgAT8RaAC34vADXWpgA9MeVAA1NjQAgOqYApFdfABQ/sQCAOJUAzCABAHHdhgDJ3rYAv2D1AE1lEQABB2sAjLCsALLA0ABRVUgAHvsOAJVywwCjBjsAwEA1AAbcewDgRcwATin6ANbKyADo80EAfGTeAJtk2ADZvjEApJfDAHdY1ABp48UA8NoTALo6PABGGEYAVXVfANK99QBuksYArC5dAA5E7QAcPkIAYcSHACn96QDn1vMAInzKAG+RNQAI4MUA/9eNAG5q4gCw/cYAkwjBAHxddABrrbIAzW6dAD5yewDGEWoA98+pAClz3wC1yboAtwBRAOKyDQB0uiQA5X1gAHTYigANFSwAgRgMAH5mlAABKRYAn3p2AP39vgBWRe8A2X42AOzZEwCLurkAxJf8ADGoJwDxbsMAlMU2ANioVgC0qLUAz8wOABKJLQBvVzQALFaJAJnO4wDWILkAa16qAD4qnAARX8wA/QtKAOH0+wCOO20A4oYsAOnUhAD8tKkA7+7RAC41yQAvOWEAOCFEABvZyACB/AoA+0pqAC8c2ABTtIQATpmMAFQizAAqVdwAwMbWAAsZlgAacLgAaZVkACZaYAA/Uu4AfxEPAPS1EQD8y/UANLwtADS87gDoXcwA3V5gAGeOmwCSM+8AyRe4AGFYmwDhV7wAUYPGANg+EADdcUgALRzdAK8YoQAhLEYAWfPXANl6mACeVMAAT4b6AFYG/ADlea4AiSI2ADitIgBnk9wAVeiqAIImOADK55sAUQ2kAJkzsQCp1w4AaQVIAGWy8AB/iKcAiEyXAPnRNgAhkrMAe4JKAJjPIQBAn9wA3EdVAOF0OgBn60IA/p3fAF7UXwB7Z6QAuqx6AFX2ogAriCMAQbpVAFluCAAhKoYAOUeDAInj5gDlntQASftAAP9W6QAcD8oAxVmKAJT6KwDTwcUAD8XPANtargBHxYYAhUNiACGGOwAseZQAEGGHACpMewCALBoAQ78SAIgmkAB4PIkAqMTkAOXbewDEOsIAJvTqAPdnigANkr8AZaMrAD2TsQC9fAsApFHcACfdYwBp4d0AmpQZAKgplQBozigACe20AESfIABOmMoAcIJjAH58IwAPuTIAp/WOABRW5wAh8QgAtZ0qAG9+TQClGVEAtfmrAILf1gCW3WEAFjYCAMQ6nwCDoqEAcu1tADmNegCCuKkAazJcAEYnWwAANO0A0gB3APz0VQABWU0A4HGAAAAAAAAAAAAAAAAAQPsh+T8AAAAALUR0PgAAAICYRvg8AAAAYFHMeDsAAACAgxvwOQAAAEAgJXo4AAAAgCKC4zYAAAAAHfNpNQAAAAAAAOA/AAAAAAAA4L8BAAAAAgAAAAQAAAAFAAAABgAAAGluZmluaXR5AG5hbgAAAAAAAAAAAAAAAAAAAADRdJ4AV529KoBwUg///z4nCgAAAGQAAADoAwAAECcAAKCGAQBAQg8AgJaYAADh9QUYAAAANQAAAHEAAABr////zvv//5K///9iYXJ0bGV0dABiYXJ0bGV0dF9oYW5uAGJsYWNrbWFuAGJsYWNrbWFuX2hhcnJpc180dGVybV85MmRiAGNvbm5lcwBmbGF0dG9wAGdhdXNzKABoYW1taW5nAGhhbm4Aa2Fpc2VyX2Jlc3NlbABudXR0YWxsAHJlY3RhbmdsZQB0cmlhbmdsZQB0dWtleSgAcGFydGlhbF90dWtleSgAcHVuY2hvdXRfdHVrZXkoAHdlbGNoAGltYWdlL3BuZwAtLT4AdHVrZXkoNWUtMSkAdHVrZXkoNWUtMSk7cGFydGlhbF90dWtleSgyKQB0dWtleSg1ZS0xKTtwYXJ0aWFsX3R1a2V5KDIpO3B1bmNob3V0X3R1a2V5KDMpAAAAAAAAAAAAAAAAAAAAAAAVAABxHQAACQAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAQAAABILwAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAACQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgAAAAsAAABYMwAAAAQAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAACv////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGCsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAGSoAAAEAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAZKgAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAABkqAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAGSoAAAEAAAABAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAZKgAAAQAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAABkqAAABAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAJSoAAAEAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAlKgAAAQAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAEIq";
Module.locateFile = function(path, scriptDirectory) {
  if (path.indexOf('.mem') !== -1) {
    return 'data:application/octet-stream;base64,' + FLAC_MEM_B64;
  }
  return scriptDirectory + path;
};
Module.readAsync = function(url, onload, onerror) {
  if (url.indexOf('data:') === 0) {
    fetch(url).then(function(r){return r.arrayBuffer();}).then(onload).catch(onerror);
  } else {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.responseType = 'arraybuffer';
    xhr.onload = function(){ if(xhr.status===200||xhr.status===0) onload(xhr.response); else onerror(); };
    xhr.onerror = onerror;
    xhr.send(null);
  }
};
// 预加载 .mem 文件，绕过 readAsync，彻底解决 memory initializer 报错
(function(){
  try {
    var binary = atob(FLAC_MEM_B64);
    var bytes = new Uint8Array(binary.length);
    for(var i=0;i<binary.length;i++) bytes[i] = binary.charCodeAt(i);
    Module.memoryInitializerRequest = { response: bytes.buffer, status: 200 };
  } catch(e) { console.warn('FLAC mem preload failed:', e); }
})();


;

var Module=typeof Module!=="undefined"?Module:{};(function(root,factory){if(typeof define==="function"&&define.amd){define(["module","require"],factory.bind(null,root))}else if(typeof module==="object"&&module.exports){var env=typeof process!=="undefined"&&process&&process.env?process.env:root;factory(env,module,module.require)}else{root.Flac=factory(root)}})(typeof self!=="undefined"?self:typeof window!=="undefined"?window:this,function(global,expLib,require){null;var Module=Module||{};var _flac_ready=false;Module["onRuntimeInitialized"]=function(){_flac_ready=true;if(!_exported){setTimeout(function(){do_fire_event("ready",[{type:"ready",target:_exported}],true)},0)}else{do_fire_event("ready",[{type:"ready",target:_exported}],true)}};if(global&&global.FLAC_SCRIPT_LOCATION){Module["locateFile"]=function(fileName){var path=global.FLAC_SCRIPT_LOCATION||"";if(path[fileName]){return path[fileName]}path+=path&&!/\/$/.test(path)?"/":"";return path+fileName};var readBinary=function(filePath){if(ENVIRONMENT_IS_NODE){var ret=read_(filePath,true);if(!ret.buffer){ret=new Uint8Array(ret)}assert(ret.buffer);return ret}return new Promise(function(resolve,reject){var xhr=new XMLHttpRequest;xhr.responseType="arraybuffer";xhr.addEventListener("load",function(evt){resolve(xhr.response)});xhr.addEventListener("error",function(err){reject(err)});xhr.open("GET",filePath);xhr.send()})}}if(global&&typeof global.fetch==="function"){var _fetch=global.fetch;global.fetch=function(url){return _fetch.apply(null,arguments).catch(function(err){try{var result=readBinary(url);if(result&&result.catch){result.catch(function(_err){throw err})}return result}catch(_err){throw err}})}}var moduleOverrides={};var key;for(key in Module){if(Module.hasOwnProperty(key)){moduleOverrides[key]=Module[key]}}var arguments_=[];var thisProgram="./this.program";var quit_=function(status,toThrow){throw toThrow};var ENVIRONMENT_IS_WEB=false;var ENVIRONMENT_IS_WORKER=false;var ENVIRONMENT_IS_NODE=false;var ENVIRONMENT_IS_SHELL=false;ENVIRONMENT_IS_WEB=typeof window==="object";ENVIRONMENT_IS_WORKER=typeof importScripts==="function";ENVIRONMENT_IS_NODE=typeof process==="object"&&typeof process.versions==="object"&&typeof process.versions.node==="string";ENVIRONMENT_IS_SHELL=!ENVIRONMENT_IS_WEB&&!ENVIRONMENT_IS_NODE&&!ENVIRONMENT_IS_WORKER;var scriptDirectory="";function locateFile(path){if(Module["locateFile"]){return Module["locateFile"](path,scriptDirectory)}return scriptDirectory+path}var read_,readAsync,readBinary,setWindowTitle;var nodeFS;var nodePath;if(ENVIRONMENT_IS_NODE){if(ENVIRONMENT_IS_WORKER){scriptDirectory=require("path").dirname(scriptDirectory)+"/"}else{scriptDirectory=__dirname+"/"}read_=function shell_read(filename,binary){if(!nodeFS)nodeFS=require("fs");if(!nodePath)nodePath=require("path");filename=nodePath["normalize"](filename);return nodeFS["readFileSync"](filename,binary?null:"utf8")};readBinary=function readBinary(filename){var ret=read_(filename,true);if(!ret.buffer){ret=new Uint8Array(ret)}assert(ret.buffer);return ret};if(process["argv"].length>1){thisProgram=process["argv"][1].replace(/\\/g,"/")}arguments_=process["argv"].slice(2);if(typeof module!=="undefined"){module["exports"]=Module}quit_=function(status){process["exit"](status)};Module["inspect"]=function(){return"[Emscripten Module object]"}}else if(ENVIRONMENT_IS_SHELL){if(typeof read!="undefined"){read_=function shell_read(f){return read(f)}}readBinary=function readBinary(f){var data;if(typeof readbuffer==="function"){return new Uint8Array(readbuffer(f))}data=read(f,"binary");assert(typeof data==="object");return data};if(typeof scriptArgs!="undefined"){arguments_=scriptArgs}else if(typeof arguments!="undefined"){arguments_=arguments}if(typeof quit==="function"){quit_=function(status){quit(status)}}if(typeof print!=="undefined"){if(typeof console==="undefined")console={};console.log=print;console.warn=console.error=typeof printErr!=="undefined"?printErr:print}}else if(ENVIRONMENT_IS_WEB||ENVIRONMENT_IS_WORKER){if(ENVIRONMENT_IS_WORKER){scriptDirectory=self.location.href}else if(document.currentScript){scriptDirectory=document.currentScript.src}if(scriptDirectory.indexOf("blob:")!==0){scriptDirectory=scriptDirectory.substr(0,scriptDirectory.lastIndexOf("/")+1)}else{scriptDirectory=""}{read_=function shell_read(url){var xhr=new XMLHttpRequest;xhr.open("GET",url,false);xhr.send(null);return xhr.responseText};if(ENVIRONMENT_IS_WORKER){readBinary=function readBinary(url){var xhr=new XMLHttpRequest;xhr.open("GET",url,false);xhr.responseType="arraybuffer";xhr.send(null);return new Uint8Array(xhr.response)}}readAsync=function readAsync(url,onload,onerror){if(typeof url==="string"&&url.indexOf("data:")===0){fetch(url).then(function(r){return r.arrayBuffer()}).then(onload).catch(onerror);return}var resolved=locateFile(url);if(typeof resolved==="string"&&resolved.indexOf("data:")===0){fetch(resolved).then(function(r){return r.arrayBuffer()}).then(onload).catch(onerror);return}var xhr=new XMLHttpRequest;xhr.open("GET",resolved,true);xhr.responseType="arraybuffer";xhr.onload=function xhr_onload(){if(xhr.status==200||xhr.status==0&&xhr.response){onload(xhr.response);return}onerror()};xhr.onerror=onerror;xhr.send(null)}}setWindowTitle=function(title){document.title=title}}else{}var out=Module["print"]||console.log.bind(console);var err=Module["printErr"]||console.warn.bind(console);for(key in moduleOverrides){if(moduleOverrides.hasOwnProperty(key)){Module[key]=moduleOverrides[key]}}moduleOverrides=null;if(Module["arguments"])arguments_=Module["arguments"];if(Module["thisProgram"])thisProgram=Module["thisProgram"];if(Module["quit"])quit_=Module["quit"];function convertJsFunctionToWasm(func,sig){return func}var freeTableIndexes=[];var functionsInTableMap;function addFunctionWasm(func,sig){var table=wasmTable;if(!functionsInTableMap){functionsInTableMap=new WeakMap;for(var i=0;i<table.length;i++){var item=table.get(i);if(item){functionsInTableMap.set(item,i)}}}if(functionsInTableMap.has(func)){return functionsInTableMap.get(func)}var ret;if(freeTableIndexes.length){ret=freeTableIndexes.pop()}else{ret=table.length;try{table.grow(1)}catch(err){if(!(err instanceof RangeError)){throw err}throw"Unable to grow wasm table. Set ALLOW_TABLE_GROWTH."}}try{table.set(ret,func)}catch(err){if(!(err instanceof TypeError)){throw err}var wrapped=convertJsFunctionToWasm(func,sig);table.set(ret,wrapped)}functionsInTableMap.set(func,ret);return ret}function addFunction(func,sig){return addFunctionWasm(func,sig)}var GLOBAL_BASE=1024;var wasmBinary;if(Module["wasmBinary"])wasmBinary=Module["wasmBinary"];var noExitRuntime;if(Module["noExitRuntime"])noExitRuntime=Module["noExitRuntime"];var WebAssembly={Memory:function(opts){this.buffer=new ArrayBuffer(opts["initial"]*65536);this.grow=function(amount){var ret=__growWasmMemory(amount);return ret}},Table:function(opts){var ret=new Array(opts["initial"]);ret.grow=function(by){if(ret.length>=22+5){abort("Unable to grow wasm table. Use a higher value for RESERVED_FUNCTION_POINTERS or set ALLOW_TABLE_GROWTH.")}ret.push(null)};ret.set=function(i,func){ret[i]=func};ret.get=function(i){return ret[i]};return ret},Module:function(binary){},Instance:function(module,info){this.exports=(
// EMSCRIPTEN_START_ASM
function a(asmLibraryArg,wasmMemory,wasmTable){var scratchBuffer=new ArrayBuffer(8);var b=new Int32Array(scratchBuffer);var c=new Float32Array(scratchBuffer);var d=new Float64Array(scratchBuffer);function e(index){return b[index]}function f(index,value){b[index]=value}function g(){return d[0]}function h(value){d[0]=value}function i(value){c[0]=value}function j(){return c[0]}function k(global,env,buffer){var l=env.memory;var m=wasmTable;var n=new global.Int8Array(buffer);var o=new global.Int16Array(buffer);var p=new global.Int32Array(buffer);var q=new global.Uint8Array(buffer);var r=new global.Uint16Array(buffer);var s=new global.Uint32Array(buffer);var t=new global.Float32Array(buffer);var u=new global.Float64Array(buffer);var v=global.Math.imul;var w=global.Math.fround;var x=global.Math.abs;var y=global.Math.clz32;var z=global.Math.min;var A=global.Math.max;var B=global.Math.floor;var C=global.Math.ceil;var D=global.Math.sqrt;var E=env.abort;var F=global.NaN;var G=global.Infinity;var H=env.fd_write;var I=env.round;var J=env.fd_seek;var K=env.emscripten_resize_heap;var L=env.emscripten_memcpy_big;var M=env.fd_read;var N=env.fd_close;var O=5257216;var P=0;var Q=0;var R=0;
// EMSCRIPTEN_START_FUNCS
function Zd(a,b,c,d,e,f){a=a|0;b=b|0;c=c|0;d=d|0;e=e|0;f=f|0;var g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0,q=0,r=0,s=0,t=0,u=0,v=0,w=0,x=0,y=0,z=0,A=0,B=0,C=0,D=0,E=0,F=0,G=0,H=0,I=0,J=0,K=0,L=0,M=0,N=0,O=0,P=0,Q=0,S=0,T=0,U=0,V=0,W=0;a:{if(d>>>0>=13){if((b|0)<1){break a}n=e;m=d+ -13|0;while(1){e=0;d=0;b:{switch(m|0){case 19:d=p[((j<<2)+f|0)+ -128>>2];e=d;h=d>>31;d=p[c+124>>2];e=Fe(e,h,d,d>>31);d=R;case 18:h=p[((j<<2)+f|0)+ -124>>2];g=h;i=h>>31;h=p[c+120>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 17:h=p[((j<<2)+f|0)+ -120>>2];g=h;i=h>>31;h=p[c+116>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 16:h=p[((j<<2)+f|0)+ -116>>2];g=h;i=h>>31;h=p[c+112>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 15:h=p[((j<<2)+f|0)+ -112>>2];g=h;i=h>>31;h=p[c+108>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 14:h=p[((j<<2)+f|0)+ -108>>2];g=h;i=h>>31;h=p[c+104>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 13:h=p[((j<<2)+f|0)+ -104>>2];g=h;i=h>>31;h=p[c+100>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 12:h=p[((j<<2)+f|0)+ -100>>2];g=h;i=h>>31;h=p[c+96>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 11:h=p[((j<<2)+f|0)+ -96>>2];g=h;i=h>>31;h=p[c+92>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 10:h=p[((j<<2)+f|0)+ -92>>2];g=h;i=h>>31;h=p[c+88>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 9:h=p[((j<<2)+f|0)+ -88>>2];g=h;i=h>>31;h=p[c+84>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 8:h=p[((j<<2)+f|0)+ -84>>2];g=h;i=h>>31;h=p[c+80>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 7:h=p[((j<<2)+f|0)+ -80>>2];g=h;i=h>>31;h=p[c+76>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 6:h=p[((j<<2)+f|0)+ -76>>2];g=h;i=h>>31;h=p[c+72>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 5:h=p[((j<<2)+f|0)+ -72>>2];g=h;i=h>>31;h=p[c+68>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 4:h=p[((j<<2)+f|0)+ -68>>2];g=h;i=h>>31;h=p[c+64>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 3:h=p[((j<<2)+f|0)+ -64>>2];g=h;i=h>>31;h=p[c+60>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 2:h=p[((j<<2)+f|0)+ -60>>2];g=h;i=h>>31;h=p[c+56>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 1:h=p[((j<<2)+f|0)+ -56>>2];g=h;i=h>>31;h=p[c+52>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 0:h=(j<<2)+f|0;i=p[h+ -52>>2];g=i;k=i>>31;i=p[c+48>>2];i=Fe(g,k,i,i>>31)+e|0;g=d+R|0;g=i>>>0<e>>>0?g+1|0:g;d=p[h+ -48>>2];e=d;k=d>>31;d=p[c+44>>2];e=Fe(e,k,d,d>>31);d=e+i|0;g=R+g|0;g=d>>>0<e>>>0?g+1|0:g;i=d;d=p[h+ -44>>2];e=d;k=d>>31;d=p[c+40>>2];e=Fe(e,k,d,d>>31);d=i+e|0;g=R+g|0;g=d>>>0<e>>>0?g+1|0:g;i=d;d=p[h+ -40>>2];e=d;k=d>>31;d=p[c+36>>2];e=Fe(e,k,d,d>>31);d=i+e|0;g=R+g|0;g=d>>>0<e>>>0?g+1|0:g;i=d;d=p[h+ -36>>2];e=d;k=d>>31;d=p[c+32>>2];e=Fe(e,k,d,d>>31);d=i+e|0;g=R+g|0;g=d>>>0<e>>>0?g+1|0:g;i=d;d=p[h+ -32>>2];e=d;k=d>>31;d=p[c+28>>2];e=Fe(e,k,d,d>>31);d=i+e|0;g=R+g|0;g=d>>>0<e>>>0?g+1|0:g;i=d;d=p[h+ -28>>2];e=d;k=d>>31;d=p[c+24>>2];e=Fe(e,k,d,d>>31);d=i+e|0;g=R+g|0;g=d>>>0<e>>>0?g+1|0:g;i=d;d=p[h+ -24>>2];e=d;k=d>>31;d=p[c+20>>2];e=Fe(e,k,d,d>>31);d=i+e|0;g=R+g|0;g=d>>>0<e>>>0?g+1|0:g;i=d;d=p[h+ -20>>2];e=d;k=d>>31;d=p[c+16>>2];e=Fe(e,k,d,d>>31);d=i+e|0;g=R+g|0;g=d>>>0<e>>>0?g+1|0:g;i=d;d=p[h+ -16>>2];e=d;k=d>>31;d=p[c+12>>2];e=Fe(e,k,d,d>>31);d=i+e|0;g=R+g|0;g=d>>>0<e>>>0?g+1|0:g;i=d;d=p[h+ -12>>2];e=d;k=d>>31;d=p[c+8>>2];e=Fe(e,k,d,d>>31);d=i+e|0;g=R+g|0;g=d>>>0<e>>>0?g+1|0:g;i=d;d=p[h+ -8>>2];e=d;k=d>>31;d=p[c+4>>2];e=Fe(e,k,d,d>>31);d=i+e|0;g=R+g|0;g=d>>>0<e>>>0?g+1|0:g;i=d;d=p[h+ -4>>2];e=d;h=d>>31;d=p[c>>2];e=Fe(e,h,d,d>>31);d=i+e|0;g=R+g|0;g=d>>>0<e>>>0?g+1|0:g;e=d;d=g;break;default:break b}}h=j<<2;k=h+f|0;g=p[a+h>>2];i=e;e=n;h=e&31;p[k>>2]=g+(32<=(e&63)>>>0?d>>h:((1<<h)-1&d)<<32-h|i>>>h);j=j+1|0;if((j|0)!=(b|0)){continue}break}break a}if(d>>>0>=9){if(d>>>0>=11){if((d|0)!=12){if((b|0)<1){break a}j=p[f+ -4>>2];d=p[f+ -8>>2];n=p[f+ -12>>2];h=p[f+ -16>>2];i=p[f+ -20>>2];m=p[f+ -24>>2];k=p[f+ -28>>2];l=p[f+ -32>>2];o=p[f+ -36>>2];r=p[f+ -40>>2];q=p[f+ -44>>2];g=p[c>>2];s=g;A=g>>31;g=p[c+4>>2];B=g;C=g>>31;g=p[c+8>>2];z=g;E=g>>31;g=p[c+12>>2];F=g;x=g>>31;g=p[c+16>>2];G=g;H=g>>31;g=p[c+20>>2];D=g;J=g>>31;g=p[c+24>>2];K=g;w=g>>31;g=p[c+28>>2];L=g;M=g>>31;g=p[c+32>>2];I=g;O=g>>31;g=p[c+36>>2];P=g;v=g>>31;c=p[c+40>>2];Q=c;S=c>>31;c=0;while(1){g=c<<2;N=g+f|0;T=p[a+g>>2];t=r;g=Fe(r,r>>31,P,v);U=R;r=o;u=Fe(q,q>>31,Q,S);q=u+g|0;g=R+U|0;g=q>>>0<u>>>0?g+1|0:g;u=q;q=Fe(o,o>>31,I,O);o=u+q|0;g=R+g|0;g=o>>>0<q>>>0?g+1|0:g;q=o;o=l;u=q;q=Fe(l,l>>31,L,M);l=u+q|0;g=R+g|0;g=l>>>0<q>>>0?g+1|0:g;q=l;l=k;k=q;q=Fe(l,l>>31,K,w);k=k+q|0;g=R+g|0;g=k>>>0<q>>>0?g+1|0:g;q=k;k=m;u=q;q=Fe(m,m>>31,D,J);m=u+q|0;g=R+g|0;g=m>>>0<q>>>0?g+1|0:g;q=m;m=i;u=q;q=Fe(i,i>>31,G,H);i=u+q|0;g=R+g|0;g=i>>>0<q>>>0?g+1|0:g;q=i;i=h;u=q;q=Fe(h,h>>31,F,x);h=u+q|0;g=R+g|0;g=h>>>0<q>>>0?g+1|0:g;u=h;h=n;q=Fe(h,h>>31,z,E);n=u+q|0;g=R+g|0;g=n>>>0<q>>>0?g+1|0:g;q=n;n=d;y=N;u=q;q=Fe(d,d>>31,B,C);d=u+q|0;g=R+g|0;g=d>>>0<q>>>0?g+1|0:g;u=d;d=j;q=Fe(d,d>>31,s,A);j=u+q|0;g=R+g|0;g=j>>>0<q>>>0?g+1|0:g;N=j;j=e;q=j&31;j=(32<=(j&63)>>>0?g>>q:((1<<q)-1&g)<<32-q|N>>>q)+T|0;p[y>>2]=j;q=t;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}j=p[f+ -4>>2];d=p[f+ -8>>2];n=p[f+ -12>>2];h=p[f+ -16>>2];i=p[f+ -20>>2];m=p[f+ -24>>2];k=p[f+ -28>>2];l=p[f+ -32>>2];o=p[f+ -36>>2];r=p[f+ -40>>2];q=p[f+ -44>>2];g=p[f+ -48>>2];t=p[c>>2];A=t;B=t>>31;t=p[c+4>>2];C=t;z=t>>31;t=p[c+8>>2];E=t;F=t>>31;t=p[c+12>>2];x=t;G=t>>31;t=p[c+16>>2];H=t;D=t>>31;t=p[c+20>>2];J=t;K=t>>31;t=p[c+24>>2];w=t;L=t>>31;t=p[c+28>>2];M=t;I=t>>31;t=p[c+32>>2];O=t;P=t>>31;t=p[c+36>>2];v=t;Q=t>>31;t=p[c+40>>2];S=t;N=t>>31;c=p[c+44>>2];T=c;U=c>>31;c=0;while(1){t=c<<2;u=t+f|0;W=p[a+t>>2];t=q;s=Fe(q,q>>31,S,N);y=R;q=r;V=Fe(g,g>>31,T,U);s=V+s|0;g=R+y|0;g=s>>>0<V>>>0?g+1|0:g;y=s;s=Fe(r,r>>31,v,Q);r=y+s|0;g=R+g|0;g=r>>>0<s>>>0?g+1|0:g;s=r;r=o;y=s;s=Fe(o,o>>31,O,P);o=y+s|0;g=R+g|0;g=o>>>0<s>>>0?g+1|0:g;s=o;o=l;y=s;s=Fe(l,l>>31,M,I);l=y+s|0;g=R+g|0;g=l>>>0<s>>>0?g+1|0:g;s=l;l=k;k=s;s=Fe(l,l>>31,w,L);k=k+s|0;g=R+g|0;g=k>>>0<s>>>0?g+1|0:g;s=k;k=m;y=s;s=Fe(m,m>>31,J,K);m=y+s|0;g=R+g|0;g=m>>>0<s>>>0?g+1|0:g;s=m;m=i;y=s;s=Fe(i,i>>31,H,D);i=y+s|0;g=R+g|0;g=i>>>0<s>>>0?g+1|0:g;s=i;i=h;y=s;s=Fe(h,h>>31,x,G);h=y+s|0;g=R+g|0;g=h>>>0<s>>>0?g+1|0:g;y=h;h=n;s=Fe(h,h>>31,E,F);n=y+s|0;g=R+g|0;g=n>>>0<s>>>0?g+1|0:g;s=n;n=d;y=u;u=s;s=Fe(d,d>>31,C,z);d=u+s|0;g=R+g|0;g=d>>>0<s>>>0?g+1|0:g;u=d;d=j;s=Fe(d,d>>31,A,B);j=u+s|0;g=R+g|0;g=j>>>0<s>>>0?g+1|0:g;u=j;j=e;s=j&31;j=(32<=(j&63)>>>0?g>>s:((1<<s)-1&g)<<32-s|u>>>s)+W|0;p[y>>2]=j;g=t;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((d|0)!=10){if((b|0)<1){break a}j=p[f+ -4>>2];d=p[f+ -8>>2];n=p[f+ -12>>2];h=p[f+ -16>>2];i=p[f+ -20>>2];m=p[f+ -24>>2];k=p[f+ -28>>2];l=p[f+ -32>>2];o=p[f+ -36>>2];g=p[c>>2];q=g;t=g>>31;g=p[c+4>>2];s=g;A=g>>31;g=p[c+8>>2];B=g;C=g>>31;g=p[c+12>>2];z=g;E=g>>31;g=p[c+16>>2];F=g;x=g>>31;g=p[c+20>>2];G=g;H=g>>31;g=p[c+24>>2];D=g;J=g>>31;g=p[c+28>>2];K=g;w=g>>31;c=p[c+32>>2];L=c;M=c>>31;c=0;while(1){g=c<<2;I=g+f|0;O=p[a+g>>2];r=l;g=Fe(l,l>>31,K,w);P=R;l=k;v=Fe(o,o>>31,L,M);o=v+g|0;g=R+P|0;g=o>>>0<v>>>0?g+1|0:g;k=o;o=Fe(l,l>>31,D,J);k=k+o|0;g=R+g|0;g=k>>>0<o>>>0?g+1|0:g;o=k;k=m;v=o;o=Fe(m,m>>31,G,H);m=v+o|0;g=R+g|0;g=m>>>0<o>>>0?g+1|0:g;o=m;m=i;v=o;o=Fe(i,i>>31,F,x);i=v+o|0;g=R+g|0;g=i>>>0<o>>>0?g+1|0:g;o=i;i=h;v=o;o=Fe(h,h>>31,z,E);h=v+o|0;g=R+g|0;g=h>>>0<o>>>0?g+1|0:g;v=h;h=n;o=Fe(h,h>>31,B,C);n=v+o|0;g=R+g|0;g=n>>>0<o>>>0?g+1|0:g;o=n;n=d;u=I;v=o;o=Fe(d,d>>31,s,A);d=v+o|0;g=R+g|0;g=d>>>0<o>>>0?g+1|0:g;v=d;d=j;o=Fe(d,d>>31,q,t);j=v+o|0;g=R+g|0;g=j>>>0<o>>>0?g+1|0:g;I=j;j=e;o=j&31;j=(32<=(j&63)>>>0?g>>o:((1<<o)-1&g)<<32-o|I>>>o)+O|0;p[u>>2]=j;o=r;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}j=p[f+ -4>>2];d=p[f+ -8>>2];n=p[f+ -12>>2];h=p[f+ -16>>2];i=p[f+ -20>>2];m=p[f+ -24>>2];k=p[f+ -28>>2];l=p[f+ -32>>2];o=p[f+ -36>>2];r=p[f+ -40>>2];g=p[c>>2];t=g;s=g>>31;g=p[c+4>>2];A=g;B=g>>31;g=p[c+8>>2];C=g;z=g>>31;g=p[c+12>>2];E=g;F=g>>31;g=p[c+16>>2];x=g;G=g>>31;g=p[c+20>>2];H=g;D=g>>31;g=p[c+24>>2];J=g;K=g>>31;g=p[c+28>>2];w=g;L=g>>31;g=p[c+32>>2];M=g;I=g>>31;c=p[c+36>>2];O=c;P=c>>31;c=0;while(1){g=c<<2;v=g+f|0;Q=p[a+g>>2];q=o;g=Fe(o,o>>31,M,I);S=R;o=l;N=Fe(r,r>>31,O,P);r=N+g|0;g=R+S|0;g=r>>>0<N>>>0?g+1|0:g;u=r;r=Fe(l,l>>31,w,L);l=u+r|0;g=R+g|0;g=l>>>0<r>>>0?g+1|0:g;r=l;l=k;k=r;r=Fe(l,l>>31,J,K);k=k+r|0;g=R+g|0;g=k>>>0<r>>>0?g+1|0:g;r=k;k=m;u=r;r=Fe(m,m>>31,H,D);m=u+r|0;g=R+g|0;g=m>>>0<r>>>0?g+1|0:g;r=m;m=i;u=r;r=Fe(i,i>>31,x,G);i=u+r|0;g=R+g|0;g=i>>>0<r>>>0?g+1|0:g;r=i;i=h;u=r;r=Fe(h,h>>31,E,F);h=u+r|0;g=R+g|0;g=h>>>0<r>>>0?g+1|0:g;u=h;h=n;r=Fe(h,h>>31,C,z);n=u+r|0;g=R+g|0;g=n>>>0<r>>>0?g+1|0:g;r=n;n=d;u=v;v=r;r=Fe(d,d>>31,A,B);d=v+r|0;g=R+g|0;g=d>>>0<r>>>0?g+1|0:g;v=d;d=j;r=Fe(d,d>>31,t,s);j=v+r|0;g=R+g|0;g=j>>>0<r>>>0?g+1|0:g;v=j;j=e;r=j&31;j=(32<=(j&63)>>>0?g>>r:((1<<r)-1&g)<<32-r|v>>>r)+Q|0;p[u>>2]=j;r=q;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if(d>>>0>=5){if(d>>>0>=7){if((d|0)!=8){if((b|0)<1){break a}j=p[f+ -4>>2];d=p[f+ -8>>2];n=p[f+ -12>>2];h=p[f+ -16>>2];i=p[f+ -20>>2];m=p[f+ -24>>2];k=p[f+ -28>>2];l=p[c>>2];o=l;r=l>>31;l=p[c+4>>2];q=l;t=l>>31;l=p[c+8>>2];s=l;A=l>>31;l=p[c+12>>2];B=l;C=l>>31;l=p[c+16>>2];z=l;E=l>>31;l=p[c+20>>2];F=l;x=l>>31;c=p[c+24>>2];G=c;H=c>>31;c=0;while(1){l=c<<2;D=l+f|0;J=p[a+l>>2];l=m;g=Fe(l,l>>31,F,x);K=R;m=i;w=Fe(k,k>>31,G,H);k=w+g|0;g=R+K|0;g=k>>>0<w>>>0?g+1|0:g;w=k;k=Fe(i,i>>31,z,E);i=w+k|0;g=R+g|0;g=i>>>0<k>>>0?g+1|0:g;k=i;i=h;w=k;k=Fe(h,h>>31,B,C);h=w+k|0;g=R+g|0;g=h>>>0<k>>>0?g+1|0:g;w=h;h=n;k=Fe(h,h>>31,s,A);n=w+k|0;g=R+g|0;g=n>>>0<k>>>0?g+1|0:g;k=n;n=d;v=D;w=k;k=Fe(d,d>>31,q,t);d=w+k|0;g=R+g|0;g=d>>>0<k>>>0?g+1|0:g;w=d;d=j;k=Fe(d,d>>31,o,r);j=w+k|0;g=R+g|0;g=j>>>0<k>>>0?g+1|0:g;D=j;j=e;k=j&31;j=(32<=(j&63)>>>0?g>>k:((1<<k)-1&g)<<32-k|D>>>k)+J|0;p[v>>2]=j;k=l;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}j=p[f+ -4>>2];d=p[f+ -8>>2];n=p[f+ -12>>2];h=p[f+ -16>>2];i=p[f+ -20>>2];m=p[f+ -24>>2];k=p[f+ -28>>2];l=p[f+ -32>>2];g=p[c>>2];r=g;q=g>>31;g=p[c+4>>2];t=g;s=g>>31;g=p[c+8>>2];A=g;B=g>>31;g=p[c+12>>2];C=g;z=g>>31;g=p[c+16>>2];E=g;F=g>>31;g=p[c+20>>2];x=g;G=g>>31;g=p[c+24>>2];H=g;D=g>>31;c=p[c+28>>2];J=c;K=c>>31;c=0;while(1){g=c<<2;w=g+f|0;L=p[a+g>>2];o=k;g=Fe(k,k>>31,H,D);M=R;k=m;I=Fe(l,l>>31,J,K);l=I+g|0;g=R+M|0;g=l>>>0<I>>>0?g+1|0:g;v=l;l=Fe(m,m>>31,x,G);m=v+l|0;g=R+g|0;g=m>>>0<l>>>0?g+1|0:g;l=m;m=i;v=l;l=Fe(i,i>>31,E,F);i=v+l|0;g=R+g|0;g=i>>>0<l>>>0?g+1|0:g;l=i;i=h;v=l;l=Fe(h,h>>31,C,z);h=v+l|0;g=R+g|0;g=h>>>0<l>>>0?g+1|0:g;v=h;h=n;l=Fe(h,h>>31,A,B);n=v+l|0;g=R+g|0;g=n>>>0<l>>>0?g+1|0:g;l=n;n=d;v=w;w=l;l=Fe(d,d>>31,t,s);d=w+l|0;g=R+g|0;g=d>>>0<l>>>0?g+1|0:g;w=d;d=j;l=Fe(d,d>>31,r,q);j=w+l|0;g=R+g|0;g=j>>>0<l>>>0?g+1|0:g;w=j;j=e;l=j&31;j=(32<=(j&63)>>>0?g>>l:((1<<l)-1&g)<<32-l|w>>>l)+L|0;p[v>>2]=j;l=o;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((d|0)!=6){if((b|0)<1){break a}j=p[f+ -4>>2];d=p[f+ -8>>2];n=p[f+ -12>>2];h=p[f+ -16>>2];i=p[f+ -20>>2];m=p[c>>2];k=m;l=m>>31;m=p[c+4>>2];o=m;r=m>>31;m=p[c+8>>2];q=m;t=m>>31;m=p[c+12>>2];s=m;A=m>>31;c=p[c+16>>2];B=c;C=c>>31;c=0;while(1){m=c<<2;z=m+f|0;E=p[a+m>>2];m=h;g=Fe(h,h>>31,s,A);F=R;h=n;x=Fe(i,i>>31,B,C);i=x+g|0;g=R+F|0;g=i>>>0<x>>>0?g+1|0:g;n=i;i=Fe(h,h>>31,q,t);n=n+i|0;g=R+g|0;g=n>>>0<i>>>0?g+1|0:g;i=n;n=d;x=i;i=Fe(d,d>>31,o,r);d=x+i|0;g=R+g|0;g=d>>>0<i>>>0?g+1|0:g;i=d;d=j;j=Fe(d,d>>31,k,l);i=i+j|0;g=R+g|0;g=i>>>0<j>>>0?g+1|0:g;j=e&31;j=(32<=(e&63)>>>0?g>>j:((1<<j)-1&g)<<32-j|i>>>j)+E|0;p[z>>2]=j;i=m;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}j=p[f+ -4>>2];d=p[f+ -8>>2];n=p[f+ -12>>2];h=p[f+ -16>>2];i=p[f+ -20>>2];m=p[f+ -24>>2];k=p[c>>2];l=k;o=l>>31;k=p[c+4>>2];r=k;q=k>>31;k=p[c+8>>2];t=k;s=k>>31;k=p[c+12>>2];A=k;B=k>>31;k=p[c+16>>2];C=k;z=k>>31;c=p[c+20>>2];E=c;F=c>>31;c=0;while(1){k=c<<2;x=k+f|0;G=p[a+k>>2];k=i;g=Fe(i,i>>31,C,z);H=R;i=h;D=Fe(m,m>>31,E,F);m=D+g|0;g=R+H|0;g=m>>>0<D>>>0?g+1|0:g;w=m;m=Fe(h,h>>31,A,B);h=w+m|0;g=R+g|0;g=h>>>0<m>>>0?g+1|0:g;w=h;h=n;m=Fe(h,h>>31,t,s);n=w+m|0;g=R+g|0;g=n>>>0<m>>>0?g+1|0:g;m=n;n=d;w=x;x=m;m=Fe(d,d>>31,r,q);d=x+m|0;g=R+g|0;g=d>>>0<m>>>0?g+1|0:g;m=d;d=j;j=Fe(d,d>>31,l,o);m=m+j|0;g=R+g|0;g=m>>>0<j>>>0?g+1|0:g;j=e&31;j=(32<=(e&63)>>>0?g>>j:((1<<j)-1&g)<<32-j|m>>>j)+G|0;p[w>>2]=j;m=k;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if(d>>>0>=3){if((d|0)!=4){if((b|0)<1){break a}j=p[f+ -4>>2];d=p[f+ -8>>2];n=p[f+ -12>>2];h=p[c>>2];m=h;k=h>>31;h=p[c+4>>2];l=h;o=h>>31;c=p[c+8>>2];r=c;q=c>>31;c=0;while(1){h=c<<2;i=h+f|0;t=p[a+h>>2];h=d;d=Fe(h,h>>31,l,o);g=R;s=i;n=Fe(n,n>>31,r,q);d=n+d|0;g=R+g|0;g=d>>>0<n>>>0?g+1|0:g;i=d;d=j;j=Fe(d,d>>31,m,k);n=i+j|0;g=R+g|0;g=n>>>0<j>>>0?g+1|0:g;j=n;i=e&31;j=(32<=(e&63)>>>0?g>>i:((1<<i)-1&g)<<32-i|j>>>i)+t|0;p[s>>2]=j;n=h;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}j=p[f+ -4>>2];d=p[f+ -8>>2];n=p[f+ -12>>2];h=p[f+ -16>>2];i=p[c>>2];k=i;l=i>>31;i=p[c+4>>2];o=i;r=i>>31;i=p[c+8>>2];q=i;t=i>>31;c=p[c+12>>2];s=c;A=c>>31;c=0;while(1){i=c<<2;m=i+f|0;B=p[a+i>>2];i=n;g=Fe(i,i>>31,q,t);C=R;n=d;x=m;z=Fe(h,h>>31,s,A);h=z+g|0;g=R+C|0;g=h>>>0<z>>>0?g+1|0:g;m=h;h=Fe(d,d>>31,o,r);d=m+h|0;g=R+g|0;g=d>>>0<h>>>0?g+1|0:g;h=d;d=j;j=Fe(d,d>>31,k,l);h=h+j|0;g=R+g|0;g=h>>>0<j>>>0?g+1|0:g;j=h;h=e;m=h&31;j=(32<=(h&63)>>>0?g>>m:((1<<m)-1&g)<<32-m|j>>>m)+B|0;p[x>>2]=j;h=i;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((d|0)!=2){if((b|0)<1){break a}j=p[f+ -4>>2];c=p[c>>2];i=c;m=c>>31;c=0;while(1){d=c<<2;k=d+f|0;g=p[a+d>>2];j=Fe(j,j>>31,i,m);h=R;d=e;n=d&31;j=g+(32<=(d&63)>>>0?h>>n:((1<<n)-1&h)<<32-n|j>>>n)|0;p[k>>2]=j;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}j=p[f+ -4>>2];d=p[f+ -8>>2];n=p[c>>2];i=n;m=i>>31;c=p[c+4>>2];k=c;l=c>>31;c=0;while(1){n=c<<2;h=n+f|0;o=p[a+n>>2];n=j;j=Fe(j,j>>31,i,m);g=R;q=h;h=j;j=Fe(d,d>>31,k,l);d=h+j|0;g=R+g|0;g=d>>>0<j>>>0?g+1|0:g;j=d;d=e;h=d&31;j=(32<=(d&63)>>>0?g>>h:((1<<h)-1&g)<<32-h|j>>>h)+o|0;p[q>>2]=j;d=n;c=c+1|0;if((c|0)!=(b|0)){continue}break}}}function ae(a,b,c,d,e,f){a=a|0;b=b|0;c=c|0;d=d|0;e=e|0;f=f|0;var g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0,q=0,r=0,s=0,t=0,u=0,v=0,w=0,x=0,y=0,z=0,A=0,B=0,C=0,D=0,E=0,F=0,G=0,H=0,I=0,J=0,K=0,L=0,M=0,N=0,O=0,P=0,Q=0,S=0,T=0,U=0,V=0;a:{if(d>>>0>=13){if((b|0)<1){break a}s=e;m=d+ -13|0;while(1){e=0;d=0;b:{switch(m|0){case 19:d=p[((n<<2)+a|0)+ -128>>2];e=d;h=d>>31;d=p[c+124>>2];e=Fe(e,h,d,d>>31);d=R;case 18:h=p[((n<<2)+a|0)+ -124>>2];g=h;i=h>>31;h=p[c+120>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 17:h=p[((n<<2)+a|0)+ -120>>2];g=h;i=h>>31;h=p[c+116>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 16:h=p[((n<<2)+a|0)+ -116>>2];g=h;i=h>>31;h=p[c+112>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 15:h=p[((n<<2)+a|0)+ -112>>2];g=h;i=h>>31;h=p[c+108>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 14:h=p[((n<<2)+a|0)+ -108>>2];g=h;i=h>>31;h=p[c+104>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 13:h=p[((n<<2)+a|0)+ -104>>2];g=h;i=h>>31;h=p[c+100>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 12:h=p[((n<<2)+a|0)+ -100>>2];g=h;i=h>>31;h=p[c+96>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 11:h=p[((n<<2)+a|0)+ -96>>2];g=h;i=h>>31;h=p[c+92>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 10:h=p[((n<<2)+a|0)+ -92>>2];g=h;i=h>>31;h=p[c+88>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 9:h=p[((n<<2)+a|0)+ -88>>2];g=h;i=h>>31;h=p[c+84>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 8:h=p[((n<<2)+a|0)+ -84>>2];g=h;i=h>>31;h=p[c+80>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 7:h=p[((n<<2)+a|0)+ -80>>2];g=h;i=h>>31;h=p[c+76>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 6:h=p[((n<<2)+a|0)+ -76>>2];g=h;i=h>>31;h=p[c+72>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 5:h=p[((n<<2)+a|0)+ -72>>2];g=h;i=h>>31;h=p[c+68>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 4:h=p[((n<<2)+a|0)+ -68>>2];g=h;i=h>>31;h=p[c+64>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 3:h=p[((n<<2)+a|0)+ -64>>2];g=h;i=h>>31;h=p[c+60>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 2:h=p[((n<<2)+a|0)+ -60>>2];g=h;i=h>>31;h=p[c+56>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 1:h=p[((n<<2)+a|0)+ -56>>2];g=h;i=h>>31;h=p[c+52>>2];h=Fe(g,i,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;e=h;d=g;case 0:i=(n<<2)+a|0;h=p[i+ -52>>2];g=h;j=h>>31;h=p[c+48>>2];h=Fe(g,j,h,h>>31)+e|0;g=d+R|0;g=h>>>0<e>>>0?g+1|0:g;d=p[i+ -48>>2];e=d;j=d>>31;d=p[c+44>>2];d=Fe(e,j,d,d>>31);e=d+h|0;g=R+g|0;g=e>>>0<d>>>0?g+1|0:g;d=p[i+ -44>>2];h=d;j=d>>31;d=p[c+40>>2];d=Fe(h,j,d,d>>31);e=d+e|0;g=R+g|0;g=e>>>0<d>>>0?g+1|0:g;d=p[i+ -40>>2];h=d;j=d>>31;d=p[c+36>>2];d=Fe(h,j,d,d>>31);e=d+e|0;g=R+g|0;g=e>>>0<d>>>0?g+1|0:g;d=p[i+ -36>>2];h=d;j=d>>31;d=p[c+32>>2];d=Fe(h,j,d,d>>31);e=d+e|0;g=R+g|0;g=e>>>0<d>>>0?g+1|0:g;d=p[i+ -32>>2];h=d;j=d>>31;d=p[c+28>>2];d=Fe(h,j,d,d>>31);e=d+e|0;g=R+g|0;g=e>>>0<d>>>0?g+1|0:g;d=p[i+ -28>>2];h=d;j=d>>31;d=p[c+24>>2];d=Fe(h,j,d,d>>31);e=d+e|0;g=R+g|0;g=e>>>0<d>>>0?g+1|0:g;d=p[i+ -24>>2];h=d;j=d>>31;d=p[c+20>>2];d=Fe(h,j,d,d>>31);e=d+e|0;g=R+g|0;g=e>>>0<d>>>0?g+1|0:g;d=p[i+ -20>>2];h=d;j=d>>31;d=p[c+16>>2];d=Fe(h,j,d,d>>31);e=d+e|0;g=R+g|0;g=e>>>0<d>>>0?g+1|0:g;d=p[i+ -16>>2];h=d;j=d>>31;d=p[c+12>>2];d=Fe(h,j,d,d>>31);e=d+e|0;g=R+g|0;g=e>>>0<d>>>0?g+1|0:g;d=p[i+ -12>>2];h=d;j=d>>31;d=p[c+8>>2];d=Fe(h,j,d,d>>31);e=d+e|0;g=R+g|0;g=e>>>0<d>>>0?g+1|0:g;d=p[i+ -8>>2];h=d;j=d>>31;d=p[c+4>>2];d=Fe(h,j,d,d>>31);e=d+e|0;g=R+g|0;g=e>>>0<d>>>0?g+1|0:g;d=p[i+ -4>>2];h=d;i=d>>31;d=p[c>>2];d=Fe(h,i,d,d>>31);e=d+e|0;g=R+g|0;g=e>>>0<d>>>0?g+1|0:g;d=g;break;default:break b}}h=n<<2;g=h+f|0;j=p[a+h>>2];h=d;d=s;i=d&31;p[g>>2]=j-(32<=(d&63)>>>0?h>>i:((1<<i)-1&h)<<32-i|e>>>i);n=n+1|0;if((n|0)!=(b|0)){continue}break}break a}if(d>>>0>=9){if(d>>>0>=11){if((d|0)!=12){if((b|0)<1){break a}k=p[a+ -4>>2];n=p[a+ -8>>2];d=p[a+ -12>>2];s=p[a+ -16>>2];h=p[a+ -20>>2];m=p[a+ -24>>2];i=p[a+ -28>>2];j=p[a+ -32>>2];l=p[a+ -36>>2];r=p[a+ -40>>2];t=p[a+ -44>>2];g=p[c>>2];P=g;Q=g>>31;g=p[c+4>>2];S=g;M=g>>31;g=p[c+8>>2];N=g;O=g>>31;g=p[c+12>>2];J=g;K=g>>31;g=p[c+16>>2];L=g;G=g>>31;g=p[c+20>>2];H=g;I=g>>31;g=p[c+24>>2];E=g;F=g>>31;g=p[c+28>>2];B=g;C=g>>31;g=p[c+32>>2];D=g;y=g>>31;g=p[c+36>>2];z=g;A=g>>31;c=p[c+40>>2];w=c;x=c>>31;c=0;while(1){q=r;r=l;l=j;j=i;i=m;m=h;h=s;s=d;d=n;n=k;g=c<<2;v=g+f|0;k=p[a+g>>2];o=Fe(q,q>>31,z,A);g=R;u=o;o=Fe(t,t>>31,w,x);t=u+o|0;g=R+g|0;g=t>>>0<o>>>0?g+1|0:g;o=Fe(r,r>>31,D,y);t=o+t|0;g=R+g|0;g=t>>>0<o>>>0?g+1|0:g;o=Fe(l,l>>31,B,C);t=o+t|0;g=R+g|0;g=t>>>0<o>>>0?g+1|0:g;o=Fe(j,j>>31,E,F);t=o+t|0;g=R+g|0;g=t>>>0<o>>>0?g+1|0:g;o=Fe(i,i>>31,H,I);t=o+t|0;g=R+g|0;g=t>>>0<o>>>0?g+1|0:g;o=Fe(m,m>>31,L,G);t=o+t|0;g=R+g|0;g=t>>>0<o>>>0?g+1|0:g;o=Fe(h,h>>31,J,K);t=o+t|0;g=R+g|0;g=t>>>0<o>>>0?g+1|0:g;o=Fe(s,s>>31,N,O);t=o+t|0;g=R+g|0;g=t>>>0<o>>>0?g+1|0:g;o=Fe(d,d>>31,S,M);t=o+t|0;g=R+g|0;g=t>>>0<o>>>0?g+1|0:g;o=Fe(n,n>>31,P,Q);t=o+t|0;g=R+g|0;g=t>>>0<o>>>0?g+1|0:g;o=g;g=e;u=g&31;p[v>>2]=k-(32<=(g&63)>>>0?o>>u:((1<<u)-1&o)<<32-u|t>>>u);t=q;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}t=p[a+ -4>>2];n=p[a+ -8>>2];d=p[a+ -12>>2];s=p[a+ -16>>2];h=p[a+ -20>>2];m=p[a+ -24>>2];i=p[a+ -28>>2];j=p[a+ -32>>2];l=p[a+ -36>>2];r=p[a+ -40>>2];q=p[a+ -44>>2];k=p[a+ -48>>2];g=p[c>>2];T=g;U=g>>31;g=p[c+4>>2];V=g;P=g>>31;g=p[c+8>>2];Q=g;S=g>>31;g=p[c+12>>2];M=g;N=g>>31;g=p[c+16>>2];O=g;J=g>>31;g=p[c+20>>2];K=g;L=g>>31;g=p[c+24>>2];G=g;H=g>>31;g=p[c+28>>2];I=g;E=g>>31;g=p[c+32>>2];F=g;B=g>>31;g=p[c+36>>2];C=g;D=g>>31;g=p[c+40>>2];y=g;z=g>>31;c=p[c+44>>2];A=c;w=c>>31;c=0;while(1){o=q;q=r;r=l;l=j;j=i;i=m;m=h;h=s;s=d;d=n;n=t;g=c<<2;x=g+f|0;t=p[a+g>>2];u=Fe(o,o>>31,y,z);g=R;k=Fe(k,k>>31,A,w);u=k+u|0;g=R+g|0;g=u>>>0<k>>>0?g+1|0:g;k=Fe(q,q>>31,C,D);u=k+u|0;g=R+g|0;g=u>>>0<k>>>0?g+1|0:g;k=Fe(r,r>>31,F,B);u=k+u|0;g=R+g|0;g=u>>>0<k>>>0?g+1|0:g;k=Fe(l,l>>31,I,E);u=k+u|0;g=R+g|0;g=u>>>0<k>>>0?g+1|0:g;k=Fe(j,j>>31,G,H);u=k+u|0;g=R+g|0;g=u>>>0<k>>>0?g+1|0:g;k=Fe(i,i>>31,K,L);u=k+u|0;g=R+g|0;g=u>>>0<k>>>0?g+1|0:g;k=Fe(m,m>>31,O,J);u=k+u|0;g=R+g|0;g=u>>>0<k>>>0?g+1|0:g;k=Fe(h,h>>31,M,N);u=k+u|0;g=R+g|0;g=u>>>0<k>>>0?g+1|0:g;k=Fe(s,s>>31,Q,S);u=k+u|0;g=R+g|0;g=u>>>0<k>>>0?g+1|0:g;k=Fe(d,d>>31,V,P);u=k+u|0;g=R+g|0;g=u>>>0<k>>>0?g+1|0:g;k=Fe(n,n>>31,T,U);u=k+u|0;g=R+g|0;g=u>>>0<k>>>0?g+1|0:g;k=g;g=e;v=g&31;p[x>>2]=t-(32<=(g&63)>>>0?k>>v:((1<<v)-1&k)<<32-v|u>>>v);k=o;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((d|0)!=10){if((b|0)<1){break a}r=p[a+ -4>>2];n=p[a+ -8>>2];d=p[a+ -12>>2];s=p[a+ -16>>2];h=p[a+ -20>>2];m=p[a+ -24>>2];i=p[a+ -28>>2];j=p[a+ -32>>2];q=p[a+ -36>>2];l=p[c>>2];J=l;K=l>>31;l=p[c+4>>2];L=l;G=l>>31;l=p[c+8>>2];H=l;I=l>>31;l=p[c+12>>2];E=l;F=l>>31;l=p[c+16>>2];B=l;C=l>>31;l=p[c+20>>2];D=l;y=l>>31;l=p[c+24>>2];z=l;A=l>>31;l=p[c+28>>2];w=l;x=l>>31;c=p[c+32>>2];v=c;u=c>>31;c=0;while(1){l=j;j=i;i=m;m=h;h=s;s=d;d=n;n=r;g=c<<2;t=g+f|0;r=p[a+g>>2];k=Fe(l,l>>31,w,x);g=R;q=Fe(q,q>>31,v,u);k=q+k|0;g=R+g|0;g=k>>>0<q>>>0?g+1|0:g;q=Fe(j,j>>31,z,A);k=q+k|0;g=R+g|0;g=k>>>0<q>>>0?g+1|0:g;q=Fe(i,i>>31,D,y);k=q+k|0;g=R+g|0;g=k>>>0<q>>>0?g+1|0:g;q=Fe(m,m>>31,B,C);k=q+k|0;g=R+g|0;g=k>>>0<q>>>0?g+1|0:g;q=Fe(h,h>>31,E,F);k=q+k|0;g=R+g|0;g=k>>>0<q>>>0?g+1|0:g;q=Fe(s,s>>31,H,I);k=q+k|0;g=R+g|0;g=k>>>0<q>>>0?g+1|0:g;q=Fe(d,d>>31,L,G);k=q+k|0;g=R+g|0;g=k>>>0<q>>>0?g+1|0:g;q=Fe(n,n>>31,J,K);k=q+k|0;g=R+g|0;g=k>>>0<q>>>0?g+1|0:g;q=g;g=e;o=g&31;p[t>>2]=r-(32<=(g&63)>>>0?q>>o:((1<<o)-1&q)<<32-o|k>>>o);q=l;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}q=p[a+ -4>>2];n=p[a+ -8>>2];d=p[a+ -12>>2];s=p[a+ -16>>2];h=p[a+ -20>>2];m=p[a+ -24>>2];i=p[a+ -28>>2];j=p[a+ -32>>2];l=p[a+ -36>>2];k=p[a+ -40>>2];g=p[c>>2];M=g;N=g>>31;g=p[c+4>>2];O=g;J=g>>31;g=p[c+8>>2];K=g;L=g>>31;g=p[c+12>>2];G=g;H=g>>31;g=p[c+16>>2];I=g;E=g>>31;g=p[c+20>>2];F=g;B=g>>31;g=p[c+24>>2];C=g;D=g>>31;g=p[c+28>>2];y=g;z=g>>31;g=p[c+32>>2];A=g;w=g>>31;c=p[c+36>>2];x=c;v=c>>31;c=0;while(1){r=l;l=j;j=i;i=m;m=h;h=s;s=d;d=n;n=q;g=c<<2;u=g+f|0;q=p[a+g>>2];o=Fe(r,r>>31,A,w);g=R;k=Fe(k,k>>31,x,v);o=k+o|0;g=R+g|0;g=o>>>0<k>>>0?g+1|0:g;k=Fe(l,l>>31,y,z);o=k+o|0;g=R+g|0;g=o>>>0<k>>>0?g+1|0:g;k=Fe(j,j>>31,C,D);o=k+o|0;g=R+g|0;g=o>>>0<k>>>0?g+1|0:g;k=Fe(i,i>>31,F,B);o=k+o|0;g=R+g|0;g=o>>>0<k>>>0?g+1|0:g;k=Fe(m,m>>31,I,E);o=k+o|0;g=R+g|0;g=o>>>0<k>>>0?g+1|0:g;k=Fe(h,h>>31,G,H);o=k+o|0;g=R+g|0;g=o>>>0<k>>>0?g+1|0:g;k=Fe(s,s>>31,K,L);o=k+o|0;g=R+g|0;g=o>>>0<k>>>0?g+1|0:g;k=Fe(d,d>>31,O,J);o=k+o|0;g=R+g|0;g=o>>>0<k>>>0?g+1|0:g;k=Fe(n,n>>31,M,N);o=k+o|0;g=R+g|0;g=o>>>0<k>>>0?g+1|0:g;k=g;g=e;t=g&31;p[u>>2]=q-(32<=(g&63)>>>0?k>>t:((1<<t)-1&k)<<32-t|o>>>t);k=r;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if(d>>>0>=5){if(d>>>0>=7){if((d|0)!=8){if((b|0)<1){break a}j=p[a+ -4>>2];n=p[a+ -8>>2];d=p[a+ -12>>2];s=p[a+ -16>>2];h=p[a+ -20>>2];m=p[a+ -24>>2];l=p[a+ -28>>2];i=p[c>>2];E=i;F=i>>31;i=p[c+4>>2];B=i;C=i>>31;i=p[c+8>>2];D=i;y=i>>31;i=p[c+12>>2];z=i;A=i>>31;i=p[c+16>>2];w=i;x=i>>31;i=p[c+20>>2];v=i;u=i>>31;c=p[c+24>>2];t=c;o=c>>31;c=0;while(1){i=m;m=h;h=s;s=d;d=n;n=j;j=c<<2;k=j+f|0;j=p[a+j>>2];r=Fe(i,i>>31,v,u);g=R;l=Fe(l,l>>31,t,o);r=l+r|0;g=R+g|0;g=r>>>0<l>>>0?g+1|0:g;l=Fe(m,m>>31,w,x);r=l+r|0;g=R+g|0;g=r>>>0<l>>>0?g+1|0:g;l=Fe(h,h>>31,z,A);r=l+r|0;g=R+g|0;g=r>>>0<l>>>0?g+1|0:g;l=Fe(s,s>>31,D,y);r=l+r|0;g=R+g|0;g=r>>>0<l>>>0?g+1|0:g;l=Fe(d,d>>31,B,C);r=l+r|0;g=R+g|0;g=r>>>0<l>>>0?g+1|0:g;l=Fe(n,n>>31,E,F);r=l+r|0;g=R+g|0;g=r>>>0<l>>>0?g+1|0:g;q=e&31;p[k>>2]=j-(32<=(e&63)>>>0?g>>q:((1<<q)-1&g)<<32-q|r>>>q);l=i;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}l=p[a+ -4>>2];n=p[a+ -8>>2];d=p[a+ -12>>2];s=p[a+ -16>>2];h=p[a+ -20>>2];m=p[a+ -24>>2];i=p[a+ -28>>2];r=p[a+ -32>>2];j=p[c>>2];G=j;H=j>>31;j=p[c+4>>2];I=j;E=j>>31;j=p[c+8>>2];F=j;B=j>>31;j=p[c+12>>2];C=j;D=j>>31;j=p[c+16>>2];y=j;z=j>>31;j=p[c+20>>2];A=j;w=j>>31;j=p[c+24>>2];x=j;v=j>>31;c=p[c+28>>2];u=c;t=c>>31;c=0;while(1){j=i;i=m;m=h;h=s;s=d;d=n;n=l;l=c<<2;o=l+f|0;l=p[a+l>>2];q=Fe(j,j>>31,x,v);g=R;r=Fe(r,r>>31,u,t);q=r+q|0;g=R+g|0;g=q>>>0<r>>>0?g+1|0:g;r=Fe(i,i>>31,A,w);q=r+q|0;g=R+g|0;g=q>>>0<r>>>0?g+1|0:g;r=Fe(m,m>>31,y,z);q=r+q|0;g=R+g|0;g=q>>>0<r>>>0?g+1|0:g;r=Fe(h,h>>31,C,D);q=r+q|0;g=R+g|0;g=q>>>0<r>>>0?g+1|0:g;r=Fe(s,s>>31,F,B);q=r+q|0;g=R+g|0;g=q>>>0<r>>>0?g+1|0:g;r=Fe(d,d>>31,I,E);q=r+q|0;g=R+g|0;g=q>>>0<r>>>0?g+1|0:g;r=Fe(n,n>>31,G,H);q=r+q|0;g=R+g|0;g=q>>>0<r>>>0?g+1|0:g;r=g;g=e;k=g&31;p[o>>2]=l-(32<=(g&63)>>>0?r>>k:((1<<k)-1&r)<<32-k|q>>>k);r=j;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((d|0)!=6){if((b|0)<1){break a}m=p[a+ -4>>2];n=p[a+ -8>>2];d=p[a+ -12>>2];s=p[a+ -16>>2];i=p[a+ -20>>2];h=p[c>>2];y=h;z=h>>31;h=p[c+4>>2];A=h;w=h>>31;h=p[c+8>>2];x=h;v=h>>31;h=p[c+12>>2];u=h;t=h>>31;c=p[c+16>>2];o=c;k=c>>31;c=0;while(1){h=s;s=d;d=n;n=m;m=c<<2;q=m+f|0;m=p[a+m>>2];l=Fe(h,h>>31,u,t);j=R;i=Fe(i,i>>31,o,k);l=i+l|0;g=R+j|0;g=l>>>0<i>>>0?g+1|0:g;i=Fe(s,s>>31,x,v);j=i+l|0;g=R+g|0;g=j>>>0<i>>>0?g+1|0:g;i=Fe(d,d>>31,A,w);j=i+j|0;g=R+g|0;g=j>>>0<i>>>0?g+1|0:g;i=Fe(n,n>>31,y,z);j=i+j|0;g=R+g|0;g=j>>>0<i>>>0?g+1|0:g;l=e&31;p[q>>2]=m-(32<=(e&63)>>>0?g>>l:((1<<l)-1&g)<<32-l|j>>>l);i=h;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}i=p[a+ -4>>2];n=p[a+ -8>>2];d=p[a+ -12>>2];s=p[a+ -16>>2];h=p[a+ -20>>2];j=p[a+ -24>>2];m=p[c>>2];C=m;D=m>>31;m=p[c+4>>2];y=m;z=m>>31;m=p[c+8>>2];A=m;w=m>>31;m=p[c+12>>2];x=m;v=m>>31;m=p[c+16>>2];u=m;t=m>>31;c=p[c+20>>2];o=c;k=c>>31;c=0;while(1){m=h;h=s;s=d;d=n;n=i;i=c<<2;q=i+f|0;i=p[a+i>>2];g=Fe(m,m>>31,u,t);l=R;j=Fe(j,j>>31,o,k);B=j+g|0;g=R+l|0;g=B>>>0<j>>>0?g+1|0:g;j=Fe(h,h>>31,x,v);l=j+B|0;g=R+g|0;g=l>>>0<j>>>0?g+1|0:g;j=Fe(s,s>>31,A,w);l=j+l|0;g=R+g|0;g=l>>>0<j>>>0?g+1|0:g;j=Fe(d,d>>31,y,z);l=j+l|0;g=R+g|0;g=l>>>0<j>>>0?g+1|0:g;j=Fe(n,n>>31,C,D);l=j+l|0;g=R+g|0;g=l>>>0<j>>>0?g+1|0:g;r=e&31;p[q>>2]=i-(32<=(e&63)>>>0?g>>r:((1<<r)-1&g)<<32-r|l>>>r);j=m;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if(d>>>0>=3){if((d|0)!=4){if((b|0)<1){break a}s=p[a+ -4>>2];n=p[a+ -8>>2];h=p[a+ -12>>2];d=p[c>>2];u=d;t=d>>31;d=p[c+4>>2];o=d;k=d>>31;c=p[c+8>>2];q=c;r=c>>31;c=0;while(1){d=n;n=s;s=c<<2;l=s+f|0;s=p[a+s>>2];j=s;i=Fe(d,d>>31,o,k);m=R;h=Fe(h,h>>31,q,r);i=h+i|0;g=R+m|0;g=i>>>0<h>>>0?g+1|0:g;h=Fe(n,n>>31,u,t);m=h+i|0;g=R+g|0;g=m>>>0<h>>>0?g+1|0:g;h=e;i=h&31;p[l>>2]=j-(32<=(h&63)>>>0?g>>i:((1<<i)-1&g)<<32-i|m>>>i);h=d;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}h=p[a+ -4>>2];n=p[a+ -8>>2];d=p[a+ -12>>2];m=p[a+ -16>>2];s=p[c>>2];w=s;x=s>>31;s=p[c+4>>2];v=s;u=s>>31;s=p[c+8>>2];t=s;o=s>>31;c=p[c+12>>2];k=c;q=c>>31;c=0;while(1){s=d;d=n;n=h;h=c<<2;r=h+f|0;h=p[a+h>>2];j=Fe(s,s>>31,t,o);i=R;m=Fe(m,m>>31,k,q);j=m+j|0;g=R+i|0;g=j>>>0<m>>>0?g+1|0:g;m=Fe(d,d>>31,v,u);i=m+j|0;g=R+g|0;g=i>>>0<m>>>0?g+1|0:g;m=Fe(n,n>>31,w,x);i=m+i|0;g=R+g|0;g=i>>>0<m>>>0?g+1|0:g;j=e&31;p[r>>2]=h-(32<=(e&63)>>>0?g>>j:((1<<j)-1&g)<<32-j|i>>>j);m=s;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((d|0)!=2){if((b|0)<1){break a}n=p[a+ -4>>2];c=p[c>>2];j=c;i=c>>31;c=0;while(1){d=c<<2;g=d+f|0;s=p[a+d>>2];n=Fe(n,n>>31,j,i);h=R;d=e;m=d&31;p[g>>2]=s-(32<=(d&63)>>>0?h>>m:((1<<m)-1&h)<<32-m|n>>>m);n=s;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}d=p[a+ -4>>2];s=p[a+ -8>>2];n=p[c>>2];k=n;q=k>>31;c=p[c+4>>2];r=c;l=c>>31;c=0;while(1){n=d;d=c<<2;j=d+f|0;d=p[a+d>>2];m=Fe(n,n>>31,k,q);h=R;s=Fe(s,s>>31,r,l);m=s+m|0;g=R+h|0;g=m>>>0<s>>>0?g+1|0:g;h=m;m=e&31;p[j>>2]=d-(32<=(e&63)>>>0?g>>m:((1<<m)-1&g)<<32-m|h>>>m);s=n;c=c+1|0;if((c|0)!=(b|0)){continue}break}}}function qb(a,b){var c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,o=0,t=0,u=0,w=0,x=0,z=0,A=0,B=0,C=0,D=0,E=0,F=0;f=O+ -64|0;O=f;p[b>>2]=0;c=p[a+4>>2];d=p[c+56>>2];e=q[c+3589|0];c=r[(q[c+3588|0]<<1)+1280>>1];p[d+24>>2]=r[((e^c>>>8)<<1)+1280>>1]^c<<8&65280;c=p[d+20>>2];p[d+28>>2]=p[d+16>>2];p[d+32>>2]=c;d=p[a+4>>2];n[f+32|0]=q[d+3588|0];c=q[d+3589|0];p[f+12>>2]=2;n[f+33|0]=c;a:{if(!Z(p[d+56>>2],f+28|0,8)){break a}b:{c:{d:{e:{d=p[f+28>>2];if((d|0)==255){break e}n[f+34|0]=d;p[f+12>>2]=3;if(!Z(p[p[a+4>>2]+56>>2],f+28|0,8)){break c}d=p[f+28>>2];if((d|0)==255){break e}c=c>>>1&1;j=p[f+12>>2];n[j+(f+32|0)|0]=d;d=1;p[f+12>>2]=j+1;j=q[f+34|0];g=j>>>4|0;p[f+28>>2]=g;f:{g:{h:{i:{switch(g-1|0){case 7:case 8:case 9:case 10:case 11:case 12:case 13:case 14:p[p[a+4>>2]+1136>>2]=256<<g+ -8;break h;case 1:case 2:case 3:case 4:p[p[a+4>>2]+1136>>2]=576<<g+ -2;break h;case 5:case 6:break g;case 0:break i;default:break f}}p[p[a+4>>2]+1136>>2]=192}g=0}d=c}e=j&15;p[f+28>>2]=e;j:{k:{l:{switch(e-1|0){default:e=0;c=p[a+4>>2];if(p[c+248>>2]){break k}d=1;break j;case 0:p[p[a+4>>2]+1140>>2]=88200;e=0;break j;case 1:p[p[a+4>>2]+1140>>2]=176400;e=0;break j;case 2:p[p[a+4>>2]+1140>>2]=192e3;e=0;break j;case 3:p[p[a+4>>2]+1140>>2]=8e3;e=0;break j;case 4:p[p[a+4>>2]+1140>>2]=16e3;e=0;break j;case 5:p[p[a+4>>2]+1140>>2]=22050;e=0;break j;case 6:p[p[a+4>>2]+1140>>2]=24e3;e=0;break j;case 7:p[p[a+4>>2]+1140>>2]=32e3;e=0;break j;case 8:p[p[a+4>>2]+1140>>2]=44100;e=0;break j;case 9:p[p[a+4>>2]+1140>>2]=48e3;e=0;break j;case 10:p[p[a+4>>2]+1140>>2]=96e3;e=0;break j;case 11:case 12:case 13:break j;case 14:break l}}d=p[a+4>>2];if(!p[d+3632>>2]){m[p[d+32>>2]](a,1,p[d+48>>2])}c=p[a>>2];p[c>>2]=2;break d}p[c+1140>>2]=p[c+288>>2]}i=q[f+35|0];h=i>>>4|0;p[f+28>>2]=h;m:{n:{if(h&8){c=p[a+4>>2];p[c+1144>>2]=2;j=1;o:{switch(h&7){case 1:j=2;break n;case 0:break n;case 2:break o;default:break m}}j=3;break n}c=p[a+4>>2];p[c+1144>>2]=h+1;j=0}p[c+1148>>2]=j;j=d}d=1;h=i>>>1&7;p[f+28>>2]=h;p:{q:{r:{switch(h-1|0){default:if(!p[c+248>>2]){break p}p[c+1152>>2]=p[c+296>>2];break q;case 0:p[c+1152>>2]=8;break q;case 1:p[c+1152>>2]=12;break q;case 3:p[c+1152>>2]=16;break q;case 4:p[c+1152>>2]=20;break q;case 2:case 6:break p;case 5:break r}}p[c+1152>>2]=24}d=j}d=p[c+1152>>2]==32?p[c+1148>>2]?1:d:d;s:{if(!(!p[c+248>>2]|p[c+272>>2]==p[c+276>>2]?!(n[f+33|0]&1):0)){if(!we(p[c+56>>2],f+16|0,f+32|0,f+12|0)){break c}c=p[f+20>>2];j=c;h=p[f+16>>2];if((h|0)==-1&(c|0)==-1){c=q[(p[f+12>>2]+f|0)+31|0];d=p[a+4>>2];p[d+3520>>2]=1;n[d+3590|0]=c;if(!p[d+3632>>2]){m[p[d+32>>2]](a,1,p[d+48>>2])}c=p[a>>2];p[c>>2]=2;break d}c=p[a+4>>2];l=c+1160|0;p[l>>2]=h;p[l+4>>2]=j;p[c+1156>>2]=1;break s}if(!xe(p[c+56>>2],f+28|0,f+32|0,f+12|0)){break c}c=p[f+28>>2];if((c|0)==-1){c=q[(p[f+12>>2]+f|0)+31|0];d=p[a+4>>2];p[d+3520>>2]=1;n[d+3590|0]=c;if(!p[d+3632>>2]){m[p[d+32>>2]](a,1,p[d+48>>2])}c=p[a>>2];p[c>>2]=2;break d}j=p[a+4>>2];p[j+1160>>2]=c;p[j+1156>>2]=0}c=p[a+4>>2];if(g){if(!Z(p[c+56>>2],f+28|0,8)){break c}c=p[f+12>>2];j=p[f+28>>2];n[c+(f+32|0)|0]=j;p[f+12>>2]=c+1;if((g|0)==7){if(!Z(p[p[a+4>>2]+56>>2],f+8|0,8)){break c}c=p[f+12>>2];j=p[f+8>>2];n[c+(f+32|0)|0]=j;p[f+12>>2]=c+1;j=j|p[f+28>>2]<<8;p[f+28>>2]=j}c=p[a+4>>2];p[c+1136>>2]=j+1}if(e){if(!Z(p[c+56>>2],f+28|0,8)){break c}c=p[f+12>>2];j=p[f+28>>2];n[c+(f+32|0)|0]=j;p[f+12>>2]=c+1;t:{if((e|0)!=12){if(!Z(p[p[a+4>>2]+56>>2],f+8|0,8)){break c}c=p[f+12>>2];j=p[f+8>>2];n[c+(f+32|0)|0]=j;p[f+12>>2]=c+1;g=j|p[f+28>>2]<<8;p[f+28>>2]=g;if((e|0)==13){break t}g=v(g,10);break t}g=v(j,1e3)}c=p[a+4>>2];p[c+1140>>2]=g}if(!Z(p[c+56>>2],f+28|0,8)){break c}j=q[f+28|0];e=Wb(f+32|0,p[f+12>>2]);c=p[a+4>>2];if((e|0)!=(j|0)){if(!p[c+3632>>2]){m[p[c+32>>2]](a,1,p[c+48>>2])}c=p[a>>2];p[c>>2]=2;break d}p[c+232>>2]=0;u:{v:{if(p[c+1156>>2]){break v}e=c+1160|0;j=p[e>>2];p[f+28>>2]=j;p[c+1156>>2]=1;g=p[c+228>>2];if(g){E=e,F=Fe(g,0,j,0),p[E>>2]=F;p[e+4>>2]=R;break v}if(p[c+248>>2]){e=p[c+272>>2];if((e|0)!=p[c+276>>2]){break u}c=c+1160|0;E=c,F=Fe(e,0,j,0),p[E>>2]=F;p[c+4>>2]=R;c=p[a+4>>2];p[c+232>>2]=p[c+276>>2];break v}if(!j){c=c+1160|0;p[c>>2]=0;p[c+4>>2]=0;c=p[a+4>>2];p[c+232>>2]=p[c+1136>>2];break v}e=c+1160|0;E=e,F=Fe(p[c+1136>>2],0,j,0),p[E>>2]=F;p[e+4>>2]=R}if(!(d|i&1)){c=p[a>>2];break d}c=p[a+4>>2]}w:{if(!p[c+3632>>2]){m[p[c+32>>2]](a,3,p[c+48>>2]);break w}p[c+6152>>2]=p[c+6152>>2]+1}c=p[a>>2];p[c>>2]=2;break d}d=p[a+4>>2];p[d+3520>>2]=1;n[d+3590|0]=255;if(!p[d+3632>>2]){m[p[d+32>>2]](a,1,p[d+48>>2])}c=p[a>>2];p[c>>2]=2}j=1;if(p[c>>2]==2){break a}c=p[a+4>>2];e=p[c+1144>>2];h=p[c+1136>>2];if(!(s[c+224>>2]>=e>>>0?s[c+220>>2]>=h>>>0:0)){d=p[c+60>>2];if(d){Y(d+ -16|0);p[p[a+4>>2]+60>>2]=0;c=p[a+4>>2]}d=p[c+3592>>2];if(d){Y(d);p[p[a+4>>2]+92>>2]=0;p[p[a+4>>2]+3592>>2]=0;c=p[a+4>>2]}d=p[c- -64>>2];if(d){Y(d+ -16|0);p[p[a+4>>2]- -64>>2]=0;c=p[a+4>>2]}d=p[c+3596>>2];if(d){Y(d);p[p[a+4>>2]+96>>2]=0;p[p[a+4>>2]+3596>>2]=0;c=p[a+4>>2]}d=p[c+68>>2];if(d){Y(d+ -16|0);p[p[a+4>>2]+68>>2]=0;c=p[a+4>>2]}d=p[c+3600>>2];if(d){Y(d);p[p[a+4>>2]+100>>2]=0;p[p[a+4>>2]+3600>>2]=0;c=p[a+4>>2]}d=p[c+72>>2];if(d){Y(d+ -16|0);p[p[a+4>>2]+72>>2]=0;c=p[a+4>>2]}d=p[c+3604>>2];if(d){Y(d);p[p[a+4>>2]+104>>2]=0;p[p[a+4>>2]+3604>>2]=0;c=p[a+4>>2]}d=p[c+76>>2];if(d){Y(d+ -16|0);p[p[a+4>>2]+76>>2]=0;c=p[a+4>>2]}d=p[c+3608>>2];if(d){Y(d);p[p[a+4>>2]+108>>2]=0;p[p[a+4>>2]+3608>>2]=0;c=p[a+4>>2]}d=p[c+80>>2];if(d){Y(d+ -16|0);p[p[a+4>>2]+80>>2]=0;c=p[a+4>>2]}d=p[c+3612>>2];if(d){Y(d);p[p[a+4>>2]+112>>2]=0;p[p[a+4>>2]+3612>>2]=0;c=p[a+4>>2]}d=p[c+84>>2];if(d){Y(d+ -16|0);p[p[a+4>>2]+84>>2]=0;c=p[a+4>>2]}d=p[c+3616>>2];if(d){Y(d);p[p[a+4>>2]+116>>2]=0;p[p[a+4>>2]+3616>>2]=0;c=p[a+4>>2]}d=p[c+88>>2];if(d){Y(d+ -16|0);p[p[a+4>>2]+88>>2]=0;c=p[a+4>>2]}d=p[c+3620>>2];if(d){Y(d);p[p[a+4>>2]+120>>2]=0;p[p[a+4>>2]+3620>>2]=0}x:{if(!e){break x}if(h>>>0>4294967291){break b}d=h+4|0;if((d&1073741823)!=(d|0)){break b}c=d<<2;g=0;while(1){d=ea(c);if(!d){break b}p[d>>2]=0;p[d+4>>2]=0;p[d+8>>2]=0;p[d+12>>2]=0;i=g<<2;p[(i+p[a+4>>2]|0)+60>>2]=d+16;d=i+p[a+4>>2]|0;if(ua(h,d+3592|0,d+92|0)){g=g+1|0;if((e|0)==(g|0)){break x}continue}break}p[p[a>>2]>>2]=8;break c}c=p[a+4>>2];p[c+224>>2]=e;p[c+220>>2]=h;e=p[c+1144>>2]}y:{if(e){z=p[1412];C=-1<<z^-1;w=p[1406];A=p[1405];D=p[1413];d=0;while(1){g=p[c+1152>>2];z:{A:{switch(p[c+1148>>2]+ -1|0){case 0:g=((d|0)==1)+g|0;break z;case 1:g=!d+g|0;break z;case 2:break A;default:break z}}g=((d|0)==1)+g|0}if(!Z(p[c+56>>2],f+28|0,8)){break c}c=p[f+28>>2];p[f+28>>2]=c&254;o=c&1;B:{if(o){if(!gb(p[p[a+4>>2]+56>>2],f+32|0)){break c}c=p[a+4>>2];e=p[f+32>>2]+1|0;p[(c+v(d,292)|0)+1464>>2]=e;if(g>>>0<=e>>>0){break c}g=g-e|0;break B}c=p[a+4>>2];p[(c+v(d,292)|0)+1464>>2]=0}e=p[f+28>>2];C:{if(e&128){if(!p[c+3632>>2]){m[p[c+32>>2]](a,0,p[c+48>>2])}p[p[a>>2]>>2]=2;break C}D:{E:{F:{switch(e|0){case 0:e=p[((d<<2)+c|0)+60>>2];h=v(d,292)+c|0;p[h+1176>>2]=0;if(!Aa(p[c+56>>2],f+32|0,g)){break c}p[h+1180>>2]=p[f+32>>2];c=0;g=p[a+4>>2];if(!p[g+1136>>2]){break E}while(1){p[e+(c<<2)>>2]=p[f+32>>2];c=c+1|0;if(c>>>0<s[g+1136>>2]){continue}break}break E;case 2:e=(c+1136|0)+v(d,292)|0;h=e;i=d<<2;l=p[(i+c|0)+92>>2];p[e+44>>2]=l;p[e+40>>2]=1;e=0;if(p[c+1136>>2]){while(1){if(!Aa(p[c+56>>2],f+32|0,g)){break c}p[l+(e<<2)>>2]=p[f+32>>2];e=e+1|0;c=p[a+4>>2];k=p[c+1136>>2];if(e>>>0<k>>>0){continue}break}e=k<<2}da(p[(c+i|0)+60>>2],p[h+44>>2],e);break E;default:break F}}if(e>>>0<=15){G:{if(!p[c+3632>>2]){m[p[c+32>>2]](a,3,p[c+48>>2]);break G}p[c+6152>>2]=p[c+6152>>2]+1}p[p[a>>2]>>2]=2;break C}if(e>>>0<=24){if(s[c+1152>>2]>=25){H:{if(!p[c+3632>>2]){m[p[c+32>>2]](a,3,p[c+48>>2]);break H}p[c+6152>>2]=p[c+6152>>2]+1}p[p[a>>2]>>2]=2;break C}h=e>>>1&7;if(s[c+1136>>2]<=h>>>0){if(!p[c+3632>>2]){m[p[c+32>>2]](a,0,p[c+48>>2])}p[p[a>>2]>>2]=2;break C}i=v(d,292)+c|0;p[i+1176>>2]=2;l=d<<2;e=p[(l+c|0)+92>>2];p[i+1192>>2]=h;p[i+1212>>2]=e;e=p[c+56>>2];if(h){k=i+1196|0;c=0;while(1){if(!Aa(e,f+32|0,g)){break c}p[k+(c<<2)>>2]=p[f+32>>2];e=p[p[a+4>>2]+56>>2];c=c+1|0;if((h|0)!=(c|0)){continue}break}}if(!Z(e,f+16|0,A)){break c}g=i+1180|0;e=p[f+16>>2];p[g>>2]=e;c=p[a+4>>2];I:{J:{if(e>>>0<=1){if(!Z(p[c+56>>2],f+16|0,w)){break c}c=p[a+4>>2];k=p[c+1136>>2];e=p[f+16>>2];if(k&(-1<<e^-1)?0:k>>>e>>>0>=h>>>0){break J}if(!p[c+3632>>2]){m[p[c+32>>2]](a,0,p[c+48>>2])}p[p[a>>2]>>2]=2;break I}K:{if(!p[c+3632>>2]){m[p[c+32>>2]](a,3,p[c+48>>2]);break K}p[c+6152>>2]=p[c+6152>>2]+1}p[p[a>>2]>>2]=2;break I}p[i+1184>>2]=e;c=v(d,12);p[i+1188>>2]=(c+p[a+4>>2]|0)+124;g=p[g>>2];if(g>>>0<2){k=c;c=p[a+4>>2];if(!pb(a,h,e,(k+c|0)+124|0,p[(c+l|0)+92>>2],(g|0)==1)){break c}}c=h<<2;da(p[(l+p[a+4>>2]|0)+60>>2],i+1196|0,c);e=p[a+4>>2];g=e+l|0;me(p[g+92>>2],p[e+1136>>2]-h|0,h,c+p[g+60>>2]|0)}if(p[p[a>>2]>>2]==2){break C}if(o){break D}break C}if(e>>>0<=63){L:{if(!p[c+3632>>2]){m[p[c+32>>2]](a,3,p[c+48>>2]);break L}p[c+6152>>2]=p[c+6152>>2]+1}p[p[a>>2]>>2]=2;break C}k=e>>>1&31;i=k+1|0;if(s[c+1136>>2]<=i>>>0){if(!p[c+3632>>2]){m[p[c+32>>2]](a,0,p[c+48>>2])}p[p[a>>2]>>2]=2;break C}h=v(d,292)+c|0;p[h+1176>>2]=3;l=d<<2;e=p[(l+c|0)+92>>2];p[h+1192>>2]=i;p[h+1460>>2]=e;e=p[c+56>>2];c=0;while(1){if(!Aa(e,f+32|0,g)){break c}p[(h+(c<<2)|0)+1332>>2]=p[f+32>>2];t=(c|0)!=(k|0);e=p[p[a+4>>2]+56>>2];c=c+1|0;if(t){continue}break}if(!Z(e,f+16|0,z)){break c}c=p[f+16>>2];M:{if((c|0)==(C|0)){c=p[a+4>>2];if(!p[c+3632>>2]){m[p[c+32>>2]](a,0,p[c+48>>2])}p[p[a>>2]>>2]=2;break M}x=h+1196|0;p[x>>2]=c+1;if(!Aa(p[p[a+4>>2]+56>>2],f+32|0,D)){break c}c=p[f+32>>2];if((c|0)<=-1){c=p[a+4>>2];if(!p[c+3632>>2]){m[p[c+32>>2]](a,0,p[c+48>>2])}p[p[a>>2]>>2]=2;break M}t=h+1200|0;p[t>>2]=c;e=p[p[a+4>>2]+56>>2];c=0;while(1){if(!Aa(e,f+32|0,p[x>>2])){break c}p[(h+(c<<2)|0)+1204>>2]=p[f+32>>2];u=(c|0)!=(k|0);e=p[p[a+4>>2]+56>>2];c=c+1|0;if(u){continue}break}if(!Z(e,f+16|0,A)){break c}u=h+1180|0;e=p[f+16>>2];p[u>>2]=e;c=p[a+4>>2];N:{if(e>>>0<=1){if(!Z(p[c+56>>2],f+16|0,w)){break c}c=p[a+4>>2];B=p[c+1136>>2];e=p[f+16>>2];if((-1<<e^-1)&B?0:B>>>e>>>0>k>>>0){break N}if(!p[c+3632>>2]){m[p[c+32>>2]](a,0,p[c+48>>2])}p[p[a>>2]>>2]=2;break M}O:{if(!p[c+3632>>2]){m[p[c+32>>2]](a,3,p[c+48>>2]);break O}p[c+6152>>2]=p[c+6152>>2]+1}p[p[a>>2]>>2]=2;break M}p[h+1184>>2]=e;c=v(d,12);p[h+1188>>2]=(c+p[a+4>>2]|0)+124;k=p[u>>2];if(k>>>0<2){u=c;c=p[a+4>>2];if(!pb(a,i,e,(u+c|0)+124|0,p[(c+l|0)+92>>2],(k|0)==1)){break c}}e=i<<2;da(p[(l+p[a+4>>2]|0)+60>>2],h+1332|0,e);P:{k=p[x>>2];if(k+((y(i)^31)+g|0)>>>0<=32){c=p[a+4>>2];if(g>>>0>16|k>>>0>16){break P}g=c+l|0;m[p[c+44>>2]](p[g+92>>2],p[c+1136>>2]-i|0,h+1204|0,i,p[t>>2],e+p[g+60>>2]|0);break M}c=p[a+4>>2];g=c+l|0;m[p[c+40>>2]](p[g+92>>2],p[c+1136>>2]-i|0,h+1204|0,i,p[t>>2],e+p[g+60>>2]|0);break M}g=c+l|0;m[p[c+36>>2]](p[g+92>>2],p[c+1136>>2]-i|0,h+1204|0,i,p[t>>2],e+p[g+60>>2]|0)}if(!o|p[p[a>>2]>>2]==2){break C}break D}if(!o){break C}}e=p[a+4>>2];c=p[(e+v(d,292)|0)+1464>>2];p[f+28>>2]=c;if(!p[e+1136>>2]){break C}g=p[(e+(d<<2)|0)+60>>2];p[g>>2]=p[g>>2]<<c;c=1;if(s[e+1136>>2]<2){break C}while(1){h=g+(c<<2)|0;p[h>>2]=p[h>>2]<<p[f+28>>2];c=c+1|0;if(c>>>0<s[e+1136>>2]){continue}break}}if(p[p[a>>2]>>2]==2){break y}d=d+1|0;c=p[a+4>>2];if(d>>>0<s[c+1144>>2]){continue}break}}Q:{if(!(q[p[c+56>>2]+20|0]&7)){break Q}p[f+32>>2]=0;d=p[p[a+4>>2]+56>>2];if(!Z(d,f+32|0,8-(p[d+20>>2]&7)|0)){break c}if(!p[f+32>>2]){break Q}d=p[a+4>>2];if(!p[d+3632>>2]){m[p[d+32>>2]](a,0,p[d+48>>2])}p[p[a>>2]>>2]=2}if(p[p[a>>2]>>2]==2){break a}d=Ae(p[p[a+4>>2]+56>>2]);j=0;if(!Z(p[p[a+4>>2]+56>>2],f+16|0,p[1404])){break a}R:{if((d|0)==p[f+16>>2]){S:{T:{U:{d=p[a+4>>2];switch(p[d+1148>>2]+ -1|0){case 2:break S;case 0:break T;case 1:break U;default:break R}}if(!p[d+1136>>2]){break R}c=p[d- -64>>2];e=p[d+60>>2];g=0;while(1){h=g<<2;i=h+e|0;p[i>>2]=p[i>>2]+p[c+h>>2];g=g+1|0;if(g>>>0<s[d+1136>>2]){continue}break}break R}if(!p[d+1136>>2]){break R}c=p[d- -64>>2];e=p[d+60>>2];g=0;while(1){h=g<<2;i=h+c|0;p[i>>2]=p[e+h>>2]-p[i>>2];g=g+1|0;if(g>>>0<s[d+1136>>2]){continue}break}break R}if(!p[d+1136>>2]){break R}i=p[d- -64>>2];l=p[d+60>>2];g=0;while(1){e=g<<2;c=e+l|0;o=e+i|0;e=p[o>>2];h=e&1|p[c>>2]<<1;p[c>>2]=e+h>>1;p[o>>2]=h-e>>1;g=g+1|0;if(g>>>0<s[d+1136>>2]){continue}break}break R}d=p[a+4>>2];if(!p[d+3632>>2]){m[p[d+32>>2]](a,2,p[d+48>>2])}c=p[a+4>>2];if(!p[c+1144>>2]){break R}g=0;while(1){ga(p[((g<<2)+c|0)+60>>2],p[c+1136>>2]<<2);g=g+1|0;c=p[a+4>>2];if(g>>>0<s[c+1144>>2]){continue}break}}p[b>>2]=1;c=p[a+4>>2];b=p[c+232>>2];if(b){p[c+228>>2]=b}b=p[a>>2];l=p[c+1144>>2];p[b+8>>2]=l;p[b+12>>2]=p[c+1148>>2];i=p[c+1152>>2];p[b+16>>2]=i;p[b+20>>2]=p[c+1140>>2];e=p[c+1136>>2];p[b+24>>2]=e;b=c+1160|0;d=p[b>>2];o=p[b+4>>2];b=o;k=d+e|0;if(k>>>0<e>>>0){b=b+1|0}w=k;p[c+240>>2]=k;h=b;p[c+244>>2]=h;k=c+60|0;t=c+1136|0;V:{W:{X:{if(p[c+3632>>2]){p[c+6156>>2]=1;b=p[c+6144>>2];i=p[c+6148>>2];da(c+3752|0,t,2384);if((i|0)==(o|0)&b>>>0<d>>>0|i>>>0<o>>>0|((h|0)==(i|0)&b>>>0>=w>>>0|i>>>0>h>>>0)){break V}g=0;h=p[a+4>>2];p[h+3632>>2]=0;b=b-d|0;d=b;if(d){if(l){while(1){e=g<<2;p[e+(f+32|0)>>2]=p[(c+e|0)+60>>2]+(d<<2);g=g+1|0;if((l|0)!=(g|0)){continue}break}}p[h+3752>>2]=p[h+3752>>2]-d;c=h+3776|0;e=c;h=c;d=p[c+4>>2];c=b+p[c>>2]|0;if(c>>>0<b>>>0){d=d+1|0}p[h>>2]=c;p[e+4>>2]=d;b=p[a+4>>2];b=m[p[b+24>>2]](a,b+3752|0,f+32|0,p[b+48>>2])|0;break X}b=m[p[h+24>>2]](a,t,k,p[h+48>>2])|0;break X}Y:{if(!p[c+248>>2]){p[c+3624>>2]=0;break Y}if(!p[c+3624>>2]){break Y}if(!$b(c+3636|0,k,l,e,i+7>>>3|0)){break W}c=p[a+4>>2]}b=m[p[c+24>>2]](a,t,k,p[c+48>>2])|0}if(!b){break V}}p[p[a>>2]>>2]=7;break a}p[p[a>>2]>>2]=2}j=1;break a}j=0;break a}p[p[a>>2]>>2]=8;j=0}O=f- -64|0;return j}function ea(a){a=a|0;var b=0,c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0;l=O-16|0;O=l;a:{b:{c:{d:{e:{f:{g:{h:{i:{j:{k:{if(a>>>0<=244){f=p[2897];g=a>>>0<11?16:a+11&-8;a=g>>>3|0;b=f>>>a|0;if(b&3){c=a+((b^-1)&1)|0;e=c<<3;b=p[e+11636>>2];a=b+8|0;d=p[b+8>>2];e=e+11628|0;l:{if((d|0)==(e|0)){m=11588,n=Ie(-2,c)&f,p[m>>2]=n;break l}p[d+12>>2]=e;p[e+8>>2]=d}c=c<<3;p[b+4>>2]=c|3;b=b+c|0;p[b+4>>2]=p[b+4>>2]|1;break a}i=p[2899];if(g>>>0<=i>>>0){break k}if(b){c=2<<a;a=(0-c|c)&b<<a;a=(0-a&a)+ -1|0;b=a>>>12&16;c=b;a=a>>>b|0;b=a>>>5&8;c=c|b;a=a>>>b|0;b=a>>>2&4;c=c|b;a=a>>>b|0;b=a>>>1&2;c=c|b;a=a>>>b|0;b=a>>>1&1;c=(c|b)+(a>>>b|0)|0;d=c<<3;b=p[d+11636>>2];a=p[b+8>>2];d=d+11628|0;m:{if((a|0)==(d|0)){f=Ie(-2,c)&f;p[2897]=f;break m}p[a+12>>2]=d;p[d+8>>2]=a}a=b+8|0;p[b+4>>2]=g|3;h=b+g|0;c=c<<3;e=c-g|0;p[h+4>>2]=e|1;p[b+c>>2]=e;if(i){c=i>>>3|0;b=(c<<3)+11628|0;d=p[2902];c=1<<c;n:{if(!(c&f)){p[2897]=c|f;c=b;break n}c=p[b+8>>2]}p[b+8>>2]=d;p[c+12>>2]=d;p[d+12>>2]=b;p[d+8>>2]=c}p[2902]=h;p[2899]=e;break a}k=p[2898];if(!k){break k}a=(k&0-k)+ -1|0;b=a>>>12&16;c=b;a=a>>>b|0;b=a>>>5&8;c=c|b;a=a>>>b|0;b=a>>>2&4;c=c|b;a=a>>>b|0;b=a>>>1&2;c=c|b;a=a>>>b|0;b=a>>>1&1;b=p[((c|b)+(a>>>b|0)<<2)+11892>>2];d=(p[b+4>>2]&-8)-g|0;c=b;while(1){o:{a=p[c+16>>2];if(!a){a=p[c+20>>2];if(!a){break o}}e=(p[a+4>>2]&-8)-g|0;c=e>>>0<d>>>0;d=c?e:d;b=c?a:b;c=a;continue}break}j=p[b+24>>2];e=p[b+12>>2];if((e|0)!=(b|0)){a=p[b+8>>2];p[a+12>>2]=e;p[e+8>>2]=a;break b}c=b+20|0;a=p[c>>2];if(!a){a=p[b+16>>2];if(!a){break j}c=b+16|0}while(1){h=c;e=a;c=a+20|0;a=p[c>>2];if(a){continue}c=e+16|0;a=p[e+16>>2];if(a){continue}break}p[h>>2]=0;break b}g=-1;if(a>>>0>4294967231){break k}b=a+11|0;g=b&-8;i=p[2898];if(!i){break k}c=0-g|0;b=b>>>8|0;f=0;p:{if(!b){break p}f=31;if(g>>>0>16777215){break p}d=b+1048320>>>16&8;b=b<<d;a=b+520192>>>16&4;f=b<<a;b=f+245760>>>16&2;a=(f<<b>>>15|0)-(b|(a|d))|0;f=(a<<1|g>>>a+21&1)+28|0}d=p[(f<<2)+11892>>2];q:{r:{s:{if(!d){a=0;break s}b=g<<((f|0)==31?0:25-(f>>>1|0)|0);a=0;while(1){t:{h=(p[d+4>>2]&-8)-g|0;if(h>>>0>=c>>>0){break t}e=d;c=h;if(c){break t}c=0;a=d;break r}h=p[d+20>>2];d=p[((b>>>29&4)+d|0)+16>>2];a=h?(h|0)==(d|0)?a:h:a;b=b<<((d|0)!=0);if(d){continue}break}}if(!(a|e)){a=2<<f;a=(0-a|a)&i;if(!a){break k}a=(a&0-a)+ -1|0;b=a>>>12&16;d=b;a=a>>>b|0;b=a>>>5&8;d=d|b;a=a>>>b|0;b=a>>>2&4;d=d|b;a=a>>>b|0;b=a>>>1&2;d=d|b;a=a>>>b|0;b=a>>>1&1;a=p[((d|b)+(a>>>b|0)<<2)+11892>>2]}if(!a){break q}}while(1){d=(p[a+4>>2]&-8)-g|0;b=d>>>0<c>>>0;c=b?d:c;e=b?a:e;b=p[a+16>>2];if(b){a=b}else{a=p[a+20>>2]}if(a){continue}break}}if(!e|c>>>0>=p[2899]-g>>>0){break k}h=p[e+24>>2];b=p[e+12>>2];if((e|0)!=(b|0)){a=p[e+8>>2];p[a+12>>2]=b;p[b+8>>2]=a;break c}d=e+20|0;a=p[d>>2];if(!a){a=p[e+16>>2];if(!a){break i}d=e+16|0}while(1){f=d;b=a;d=a+20|0;a=p[d>>2];if(a){continue}d=b+16|0;a=p[b+16>>2];if(a){continue}break}p[f>>2]=0;break c}b=p[2899];if(b>>>0>=g>>>0){a=p[2902];c=b-g|0;u:{if(c>>>0>=16){p[2899]=c;d=a+g|0;p[2902]=d;p[d+4>>2]=c|1;p[a+b>>2]=c;p[a+4>>2]=g|3;break u}p[2902]=0;p[2899]=0;p[a+4>>2]=b|3;b=a+b|0;p[b+4>>2]=p[b+4>>2]|1}a=a+8|0;break a}d=p[2900];if(d>>>0>g>>>0){b=d-g|0;p[2900]=b;a=p[2903];c=a+g|0;p[2903]=c;p[c+4>>2]=b|1;p[a+4>>2]=g|3;a=a+8|0;break a}a=0;e=g+47|0;c=e;if(p[3015]){b=p[3017]}else{p[3018]=-1;p[3019]=-1;p[3016]=4096;p[3017]=4096;p[3015]=l+12&-16^1431655768;p[3020]=0;p[3008]=0;b=4096}f=c+b|0;h=0-b|0;c=f&h;if(c>>>0<=g>>>0){break a}b=p[3007];if(b){i=p[3005];j=i+c|0;if(j>>>0<=i>>>0|j>>>0>b>>>0){break a}}if(q[12032]&4){break f}v:{w:{b=p[2903];if(b){a=12036;while(1){i=p[a>>2];if(i+p[a+4>>2]>>>0>b>>>0?i>>>0<=b>>>0:0){break w}a=p[a+8>>2];if(a){continue}break}}b=ya(0);if((b|0)==-1){break g}f=c;a=p[3016];d=a+ -1|0;if(d&b){f=(c-b|0)+(b+d&0-a)|0}if(f>>>0<=g>>>0|f>>>0>2147483646){break g}a=p[3007];if(a){d=p[3005];h=d+f|0;if(h>>>0<=d>>>0|h>>>0>a>>>0){break g}}a=ya(f);if((b|0)!=(a|0)){break v}break e}f=h&f-d;if(f>>>0>2147483646){break g}b=ya(f);if((b|0)==(p[a>>2]+p[a+4>>2]|0)){break h}a=b}if(!((a|0)==-1|g+48>>>0<=f>>>0)){b=p[3017];b=b+(e-f|0)&0-b;if(b>>>0>2147483646){b=a;break e}if((ya(b)|0)!=-1){f=b+f|0;b=a;break e}ya(0-f|0);break g}b=a;if((a|0)!=-1){break e}break g}e=0;break b}b=0;break c}if((b|0)!=-1){break e}}p[3008]=p[3008]|4}if(c>>>0>2147483646){break d}b=ya(c);a=ya(0);if(b>>>0>=a>>>0|(b|0)==-1|(a|0)==-1){break d}f=a-b|0;if(f>>>0<=g+40>>>0){break d}}a=p[3005]+f|0;p[3005]=a;if(a>>>0>s[3006]){p[3006]=a}x:{y:{z:{c=p[2903];if(c){a=12036;while(1){d=p[a>>2];e=p[a+4>>2];if((d+e|0)==(b|0)){break z}a=p[a+8>>2];if(a){continue}break}break y}a=p[2901];if(!(b>>>0>=a>>>0?a:0)){p[2901]=b}a=0;p[3010]=f;p[3009]=b;p[2905]=-1;p[2906]=p[3015];p[3012]=0;while(1){c=a<<3;d=c+11628|0;p[c+11636>>2]=d;p[c+11640>>2]=d;a=a+1|0;if((a|0)!=32){continue}break}a=f+ -40|0;c=b+8&7?-8-b&7:0;d=a-c|0;p[2900]=d;c=b+c|0;p[2903]=c;p[c+4>>2]=d|1;p[(a+b|0)+4>>2]=40;p[2904]=p[3019];break x}if(q[a+12|0]&8|b>>>0<=c>>>0|d>>>0>c>>>0){break y}p[a+4>>2]=e+f;a=c+8&7?-8-c&7:0;b=a+c|0;p[2903]=b;d=p[2900]+f|0;a=d-a|0;p[2900]=a;p[b+4>>2]=a|1;p[(c+d|0)+4>>2]=40;p[2904]=p[3019];break x}e=p[2901];if(b>>>0<e>>>0){p[2901]=b;e=0}d=b+f|0;a=12036;A:{B:{C:{D:{E:{F:{while(1){if((d|0)!=p[a>>2]){a=p[a+8>>2];if(a){continue}break F}break}if(!(q[a+12|0]&8)){break E}}a=12036;while(1){d=p[a>>2];if(d>>>0<=c>>>0){e=d+p[a+4>>2]|0;if(e>>>0>c>>>0){break D}}a=p[a+8>>2];continue}}p[a>>2]=b;p[a+4>>2]=p[a+4>>2]+f;j=(b+8&7?-8-b&7:0)+b|0;p[j+4>>2]=g|3;b=d+(d+8&7?-8-d&7:0)|0;a=(b-j|0)-g|0;h=g+j|0;if((b|0)==(c|0)){p[2903]=h;a=p[2900]+a|0;p[2900]=a;p[h+4>>2]=a|1;break B}if(p[2902]==(b|0)){p[2902]=h;a=p[2899]+a|0;p[2899]=a;p[h+4>>2]=a|1;p[a+h>>2]=a;break B}c=p[b+4>>2];if((c&3)==1){k=c&-8;G:{if(c>>>0<=255){e=c>>>3|0;c=p[b+8>>2];d=p[b+12>>2];if((d|0)==(c|0)){m=11588,n=p[2897]&Ie(-2,e),p[m>>2]=n;break G}p[c+12>>2]=d;p[d+8>>2]=c;break G}i=p[b+24>>2];f=p[b+12>>2];H:{if((f|0)!=(b|0)){c=p[b+8>>2];p[c+12>>2]=f;p[f+8>>2]=c;break H}I:{d=b+20|0;g=p[d>>2];if(g){break I}d=b+16|0;g=p[d>>2];if(g){break I}f=0;break H}while(1){c=d;f=g;d=g+20|0;g=p[d>>2];if(g){continue}d=f+16|0;g=p[f+16>>2];if(g){continue}break}p[c>>2]=0}if(!i){break G}c=p[b+28>>2];d=(c<<2)+11892|0;J:{if(p[d>>2]==(b|0)){p[d>>2]=f;if(f){break J}m=11592,n=p[2898]&Ie(-2,c),p[m>>2]=n;break G}p[i+(p[i+16>>2]==(b|0)?16:20)>>2]=f;if(!f){break G}}p[f+24>>2]=i;c=p[b+16>>2];if(c){p[f+16>>2]=c;p[c+24>>2]=f}c=p[b+20>>2];if(!c){break G}p[f+20>>2]=c;p[c+24>>2]=f}b=b+k|0;a=a+k|0}p[b+4>>2]=p[b+4>>2]&-2;p[h+4>>2]=a|1;p[a+h>>2]=a;if(a>>>0<=255){b=a>>>3|0;a=(b<<3)+11628|0;c=p[2897];b=1<<b;K:{if(!(c&b)){p[2897]=b|c;b=a;break K}b=p[a+8>>2]}p[a+8>>2]=h;p[b+12>>2]=h;p[h+12>>2]=a;p[h+8>>2]=b;break B}c=h;d=a>>>8|0;b=0;L:{if(!d){break L}b=31;if(a>>>0>16777215){break L}e=d+1048320>>>16&8;d=d<<e;b=d+520192>>>16&4;g=d<<b;d=g+245760>>>16&2;b=(g<<d>>>15|0)-(d|(b|e))|0;b=(b<<1|a>>>b+21&1)+28|0}p[c+28>>2]=b;p[h+16>>2]=0;p[h+20>>2]=0;c=(b<<2)+11892|0;d=p[2898];e=1<<b;M:{if(!(d&e)){p[2898]=d|e;p[c>>2]=h;break M}d=a<<((b|0)==31?0:25-(b>>>1|0)|0);b=p[c>>2];while(1){c=b;if((p[b+4>>2]&-8)==(a|0)){break C}b=d>>>29|0;d=d<<1;e=(b&4)+c|0;b=p[e+16>>2];if(b){continue}break}p[e+16>>2]=h}p[h+24>>2]=c;p[h+12>>2]=h;p[h+8>>2]=h;break B}a=f+ -40|0;d=b+8&7?-8-b&7:0;h=a-d|0;p[2900]=h;d=b+d|0;p[2903]=d;p[d+4>>2]=h|1;p[(a+b|0)+4>>2]=40;p[2904]=p[3019];a=(e+(e+ -39&7?39-e&7:0)|0)+ -47|0;d=a>>>0<c+16>>>0?c:a;p[d+4>>2]=27;a=p[3012];p[d+16>>2]=p[3011];p[d+20>>2]=a;a=p[3010];p[d+8>>2]=p[3009];p[d+12>>2]=a;p[3011]=d+8;p[3010]=f;p[3009]=b;p[3012]=0;a=d+24|0;while(1){p[a+4>>2]=7;b=a+8|0;a=a+4|0;if(e>>>0>b>>>0){continue}break}if((c|0)==(d|0)){break x}p[d+4>>2]=p[d+4>>2]&-2;e=d-c|0;p[c+4>>2]=e|1;p[d>>2]=e;if(e>>>0<=255){b=e>>>3|0;a=(b<<3)+11628|0;d=p[2897];b=1<<b;N:{if(!(d&b)){p[2897]=b|d;b=a;break N}b=p[a+8>>2]}p[a+8>>2]=c;p[b+12>>2]=c;p[c+12>>2]=a;p[c+8>>2]=b;break x}p[c+16>>2]=0;p[c+20>>2]=0;b=c;d=e>>>8|0;a=0;O:{if(!d){break O}a=31;if(e>>>0>16777215){break O}f=d+1048320>>>16&8;d=d<<f;a=d+520192>>>16&4;h=d<<a;d=h+245760>>>16&2;a=(h<<d>>>15|0)-(d|(a|f))|0;a=(a<<1|e>>>a+21&1)+28|0}p[b+28>>2]=a;b=(a<<2)+11892|0;d=p[2898];f=1<<a;P:{if(!(d&f)){p[2898]=d|f;p[b>>2]=c;p[c+24>>2]=b;break P}a=e<<((a|0)==31?0:25-(a>>>1|0)|0);b=p[b>>2];while(1){d=b;if((e|0)==(p[b+4>>2]&-8)){break A}b=a>>>29|0;a=a<<1;f=d+(b&4)|0;b=p[f+16>>2];if(b){continue}break}p[f+16>>2]=c;p[c+24>>2]=d}p[c+12>>2]=c;p[c+8>>2]=c;break x}a=p[c+8>>2];p[a+12>>2]=h;p[c+8>>2]=h;p[h+24>>2]=0;p[h+12>>2]=c;p[h+8>>2]=a}a=j+8|0;break a}a=p[d+8>>2];p[a+12>>2]=c;p[d+8>>2]=c;p[c+24>>2]=0;p[c+12>>2]=d;p[c+8>>2]=a}a=p[2900];if(a>>>0<=g>>>0){break d}b=a-g|0;p[2900]=b;a=p[2903];c=a+g|0;p[2903]=c;p[c+4>>2]=b|1;p[a+4>>2]=g|3;a=a+8|0;break a}p[2896]=48;a=0;break a}Q:{if(!h){break Q}a=p[e+28>>2];d=(a<<2)+11892|0;R:{if(p[d>>2]==(e|0)){p[d>>2]=b;if(b){break R}i=Ie(-2,a)&i;p[2898]=i;break Q}p[h+(p[h+16>>2]==(e|0)?16:20)>>2]=b;if(!b){break Q}}p[b+24>>2]=h;a=p[e+16>>2];if(a){p[b+16>>2]=a;p[a+24>>2]=b}a=p[e+20>>2];if(!a){break Q}p[b+20>>2]=a;p[a+24>>2]=b}S:{if(c>>>0<=15){a=c+g|0;p[e+4>>2]=a|3;a=a+e|0;p[a+4>>2]=p[a+4>>2]|1;break S}p[e+4>>2]=g|3;d=e+g|0;p[d+4>>2]=c|1;p[c+d>>2]=c;if(c>>>0<=255){b=c>>>3|0;a=(b<<3)+11628|0;c=p[2897];b=1<<b;T:{if(!(c&b)){p[2897]=b|c;b=a;break T}b=p[a+8>>2]}p[a+8>>2]=d;p[b+12>>2]=d;p[d+12>>2]=a;p[d+8>>2]=b;break S}b=d;g=c>>>8|0;a=0;U:{if(!g){break U}a=31;if(c>>>0>16777215){break U}f=g+1048320>>>16&8;g=g<<f;a=g+520192>>>16&4;h=g<<a;g=h+245760>>>16&2;a=(h<<g>>>15|0)-(g|(a|f))|0;a=(a<<1|c>>>a+21&1)+28|0}p[b+28>>2]=a;p[d+16>>2]=0;p[d+20>>2]=0;b=(a<<2)+11892|0;V:{g=1<<a;W:{if(!(g&i)){p[2898]=g|i;p[b>>2]=d;break W}a=c<<((a|0)==31?0:25-(a>>>1|0)|0);g=p[b>>2];while(1){b=g;if((p[b+4>>2]&-8)==(c|0)){break V}g=a>>>29|0;a=a<<1;f=(g&4)+b|0;g=p[f+16>>2];if(g){continue}break}p[f+16>>2]=d}p[d+24>>2]=b;p[d+12>>2]=d;p[d+8>>2]=d;break S}a=p[b+8>>2];p[a+12>>2]=d;p[b+8>>2]=d;p[d+24>>2]=0;p[d+12>>2]=b;p[d+8>>2]=a}a=e+8|0;break a}X:{if(!j){break X}a=p[b+28>>2];c=(a<<2)+11892|0;Y:{if(p[c>>2]==(b|0)){p[c>>2]=e;if(e){break Y}m=11592,n=Ie(-2,a)&k,p[m>>2]=n;break X}p[j+(p[j+16>>2]==(b|0)?16:20)>>2]=e;if(!e){break X}}p[e+24>>2]=j;a=p[b+16>>2];if(a){p[e+16>>2]=a;p[a+24>>2]=e}a=p[b+20>>2];if(!a){break X}p[e+20>>2]=a;p[a+24>>2]=e}Z:{if(d>>>0<=15){a=d+g|0;p[b+4>>2]=a|3;a=a+b|0;p[a+4>>2]=p[a+4>>2]|1;break Z}p[b+4>>2]=g|3;g=b+g|0;p[g+4>>2]=d|1;p[d+g>>2]=d;if(i){c=i>>>3|0;a=(c<<3)+11628|0;e=p[2902];c=1<<c;_:{if(!(c&f)){p[2897]=c|f;c=a;break _}c=p[a+8>>2]}p[a+8>>2]=e;p[c+12>>2]=e;p[e+12>>2]=a;p[e+8>>2]=c}p[2902]=g;p[2899]=d}a=b+8|0}O=l+16|0;return a|0}function xb(a,b,c,d,e,f,g,h){var i=0,j=0,k=0,l=0,n=0,o=0,q=0,r=0,u=0,v=0,w=0;r=O-176|0;O=r;i=13;j=p[a>>2];a:{if(p[j>>2]!=1){break a}i=3;if(!c|(e?0:d)){break a}i=4;l=p[j+24>>2];if(l+ -1>>>0>7){break a}b:{c:{if((l|0)!=2){p[j+16>>2]=0;break c}if(p[j+16>>2]){break b}}p[j+20>>2]=0}l=p[j+28>>2];if(l>>>0>=32){p[j+16>>2]=0;i=5;break a}i=5;if(l+ -4>>>0>20){break a}if(p[j+32>>2]+ -1>>>0>=655350){i=6;break a}j=p[a>>2];k=p[j+36>>2];d:{if(!k){k=p[j+556>>2]?4096:1152;p[j+36>>2]=k;break d}i=7;if(k+ -16>>>0>65519){break a}}i=8;l=p[j+556>>2];if(l>>>0>32){break a}i=10;if(k>>>0<l>>>0){break a}l=p[j+560>>2];e:{if(!l){l=j;n=p[j+28>>2];f:{if(n>>>0<=15){n=n>>>0>5?(n>>>1|0)+2|0:5;break f}if((n|0)==16){n=7;if(k>>>0<193){break f}n=8;if(k>>>0<385){break f}n=9;if(k>>>0<577){break f}n=10;if(k>>>0<1153){break f}n=11;if(k>>>0<2305){break f}n=k>>>0<4609?12:13;break f}n=13;if(k>>>0<385){break f}n=k>>>0<1153?14:15}p[l+560>>2]=n;break e}i=9;if(l+ -5>>>0>10){break a}}g:{if(!p[j+8>>2]){k=p[j+580>>2];break g}i=11;if(!((k>>>0<4609|s[j+32>>2]>48e3)&k>>>0<16385)){break a}if(!he(p[p[a>>2]+32>>2])){break a}j=p[a>>2];if(Ie(p[j+28>>2]+ -8|0,30)>>>0>4){break a}k=p[j+580>>2];if(k>>>0>8){break a}if(s[j+32>>2]>48e3){break g}if(s[j+36>>2]>4608|s[j+556>>2]>12){break a}}l=1<<p[1406];if(k>>>0>=l>>>0){k=l+ -1|0;p[j+580>>2]=k}if(s[j+576>>2]>=k>>>0){p[j+576>>2]=k}h:{if(!h){break h}k=p[j+600>>2];if(!k){break h}n=p[j+604>>2];if(n>>>0<2){break h}i=1;while(1){l=p[(i<<2)+k>>2];if(!(!l|p[l>>2]!=4)){while(1){j=(i<<2)+k|0;i=i+ -1|0;p[j>>2]=p[(i<<2)+k>>2];k=p[p[a>>2]+600>>2];if(i){continue}break}p[k>>2]=l;j=p[a>>2];break h}i=i+1|0;if((n|0)!=(i|0)){continue}break}}l=p[j+604>>2];i:{j:{k=p[j+600>>2];if(k){n=0;if(!l){break i}while(1){j=p[(n<<2)+k>>2];if(!(!j|p[j>>2]!=3)){p[p[a+4>>2]+7048>>2]=j+16;break j}n=n+1|0;if((l|0)!=(n|0)){continue}break}break j}i=12;if(l){break a}n=0;break i}j=0;n=0;l=0;while(1){i=12;k:{l:{m:{n:{o:{k=p[(q<<2)+k>>2];switch(p[k>>2]){case 0:break a;case 6:break l;case 5:break m;case 4:break n;case 3:break o;default:break k}}if(v){break a}v=1;n=o;l=j;if(ge(k+16|0)){break k}break a}n=1;l=j;if(!o){break k}break a}n=o;l=j;if(le(k+16|0,p[k+160>>2])){break k}break a}if(!ie(k+16|0)){break a}n=o;l=j;p:{switch(p[k+16>>2]+ -1|0){case 0:if(w){break a}l=p[k+20>>2];if(kb(l,10763)){if(kb(l,10773)){break a}}if(p[k+28>>2]!=32){break a}w=1;l=j;if(p[k+32>>2]==32){break k}break a;case 1:break p;default:break k}}l=1;if(j){break a}}q=q+1|0;j=p[a>>2];if(q>>>0>=s[j+604>>2]){break i}k=p[j+600>>2];j=l;o=n;continue}}k=0;q=p[a+4>>2];p[q>>2]=0;if(p[j+24>>2]){while(1){j=k<<2;p[(j+q|0)+4>>2]=0;p[(j+p[a+4>>2]|0)+7328>>2]=0;p[(j+p[a+4>>2]|0)+44>>2]=0;p[(j+p[a+4>>2]|0)+7368>>2]=0;q=p[a+4>>2];k=k+1|0;if(k>>>0<s[p[a>>2]+24>>2]){continue}break}}j=0;p[q+36>>2]=0;p[p[a+4>>2]+7360>>2]=0;p[p[a+4>>2]+76>>2]=0;p[p[a+4>>2]+7400>>2]=0;p[p[a+4>>2]+40>>2]=0;p[p[a+4>>2]+7364>>2]=0;p[p[a+4>>2]+80>>2]=0;p[p[a+4>>2]+7404>>2]=0;i=p[a+4>>2];k=p[a>>2];if(p[k+40>>2]){while(1){l=j<<2;p[(l+i|0)+84>>2]=0;p[(l+p[a+4>>2]|0)+7408>>2]=0;i=p[a+4>>2];j=j+1|0;k=p[a>>2];if(j>>>0<s[k+40>>2]){continue}break}}j=0;p[i+7536>>2]=0;p[i+212>>2]=0;if(p[k+24>>2]){while(1){l=j<<3;p[(l+i|0)+256>>2]=0;p[(l+p[a+4>>2]|0)+7540>>2]=0;p[(l+p[a+4>>2]|0)+260>>2]=0;p[(l+p[a+4>>2]|0)+7544>>2]=0;i=p[a+4>>2];p[(i+(j<<2)|0)+6768>>2]=0;j=j+1|0;if(j>>>0<s[p[a>>2]+24>>2]){continue}break}}p[i+320>>2]=0;p[p[a+4>>2]+7604>>2]=0;p[p[a+4>>2]+324>>2]=0;p[p[a+4>>2]+7608>>2]=0;j=p[a+4>>2];p[j+6800>>2]=0;p[j+328>>2]=0;p[p[a+4>>2]+7612>>2]=0;p[p[a+4>>2]+332>>2]=0;p[p[a+4>>2]+7616>>2]=0;j=p[a+4>>2];p[j+7620>>2]=0;p[j+7624>>2]=0;p[j+6848>>2]=0;p[j+6852>>2]=0;p[j+6804>>2]=0;l=p[a>>2];o=p[l+36>>2];i=p[l+32>>2];p[j+7052>>2]=0;p[j+7056>>2]=0;p[j+6864>>2]=0;l=j;u=+(i>>>0)*.4/+(o>>>0)+.5;q:{if(u<4294967296&u>=0){o=~~u>>>0;break q}o=0}p[l+6860>>2]=o?o:1;Yb(j+7156|0);i=p[a+4>>2];p[i+7244>>2]=12;p[i+7240>>2]=13;p[i+7236>>2]=12;p[i+7228>>2]=14;p[i+7224>>2]=15;p[i+7220>>2]=16;p[i+7232>>2]=17;k=p[a>>2];p[k>>2]=0;p[i+7260>>2]=h;r:{s:{t:{if(h){if(!Sd(k+632|0)){break t}k=p[a>>2];i=p[a+4>>2]}p[i+7276>>2]=c;p[i+7264>>2]=b;p[i+7288>>2]=g;p[i+7280>>2]=f;p[i+7272>>2]=e;p[i+7268>>2]=d;b=p[k+36>>2];if(s[i>>2]<b>>>0){d=b+5|0;u:{v:{w:{if(p[k+24>>2]){c=0;while(1){f=c<<2;e=f+p[a+4>>2]|0;g=ua(d,e+7328|0,e+4|0);e=p[(f+p[a+4>>2]|0)+4>>2];p[e>>2]=0;p[e+4>>2]=0;p[e+8>>2]=0;p[e+12>>2]=0;e=f+p[a+4>>2]|0;p[e+4>>2]=p[e+4>>2]+16;if(!g){break w}c=c+1|0;if(c>>>0<s[p[a>>2]+24>>2]){continue}break}}c=p[a+4>>2];c=ua(d,c+7360|0,c+36|0);e=p[p[a+4>>2]+36>>2];p[e>>2]=0;p[e+4>>2]=0;p[e+8>>2]=0;p[e+12>>2]=0;e=p[a+4>>2];p[e+36>>2]=p[e+36>>2]+16;if(c){c=p[a+4>>2];c=ua(d,c+7364|0,c+40|0);d=p[p[a+4>>2]+40>>2];p[d>>2]=0;p[d+4>>2]=0;p[d+8>>2]=0;p[d+12>>2]=0;d=p[a+4>>2];p[d+40>>2]=p[d+40>>2]+16}if(!c){break w}d=p[a>>2];if(p[d+556>>2]){c=p[a+4>>2];if(p[d+40>>2]){i=0;while(1){c=(i<<2)+c|0;if(!ua(b,c+7408|0,c+84|0)){break w}c=p[a+4>>2];i=i+1|0;if(i>>>0<s[p[a>>2]+40>>2]){continue}break}}if(!ua(b,c+7536|0,c+212|0)){break w}}g=0;k=1;f=0;while(1){if(f>>>0<s[p[a>>2]+24>>2]){i=0;c=1;d=0;while(1){if(i&1){break w}h=c;c=(p[a+4>>2]+(f<<3)|0)+(d<<2)|0;e=ua(b,c+7540|0,c+256|0);h=h&(e|0)!=0;i=!e;d=1;c=0;if(h){continue}break}f=f+1|0;if(e){continue}break w}break}h=1;while(1){i=0;c=1;d=0;if(!h){break w}while(1){if(i&1){break w}f=c;c=(p[a+4>>2]+(g<<3)|0)+(d<<2)|0;e=ua(b,c+7604|0,c+320|0);f=f&(e|0)!=0;i=!e;d=1;c=0;if(f){continue}break}h=(e|0)!=0;c=k&h;g=1;k=0;if(c){continue}break}if(!e){break w}d=b<<1;c=p[a+4>>2];c=Xd(d,c+7620|0,c+6848|0);i=p[a>>2];e=p[i+572>>2];if(!e|!c){break v}c=p[a+4>>2];if(ua(d,c+7624|0,c+6852|0)){break u}}i=p[a>>2];break r}if(e|!c){break r}}i=p[a+4>>2];x:{if((b|0)==p[i>>2]){break x}c=p[a>>2];if(!p[c+556>>2]|!p[c+40>>2]){break x}i=0;while(1){y:{z:{A:{B:{C:{D:{E:{F:{G:{H:{I:{J:{K:{L:{M:{N:{O:{P:{Q:{c=(i<<4)+c|0;switch(p[c+44>>2]){case 16:break A;case 15:break B;case 14:break C;case 13:break D;case 12:break E;case 11:break F;case 10:break G;case 9:break H;case 8:break I;case 7:break J;case 6:break K;case 5:break L;case 4:break M;case 3:break N;case 2:break O;case 1:break P;case 0:break Q;default:break z}}jd(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b);break y}id(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b);break y}hd(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b);break y}gd(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b);break y}fd(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b);break y}ed(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b);break y}dd(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b,t[c+48>>2]);break y}cd(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b);break y}Mb(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b);break y}bd(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b);break y}ad(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b);break y}Zc(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b);break y}Yc(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b);break y}Xc(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b,t[c+48>>2]);break y}$c(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b,t[c+48>>2],t[c+52>>2],t[c+56>>2]);break y}_c(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b,t[c+48>>2],t[c+52>>2],t[c+56>>2]);break y}Wc(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b);break y}Mb(p[(p[a+4>>2]+(i<<2)|0)+84>>2],b)}i=i+1|0;c=p[a>>2];if(i>>>0<s[c+40>>2]){continue}break}i=p[a+4>>2]}p[i>>2]=b}b=p[i+6856>>2];p[b+16>>2]=0;p[b+8>>2]=8192;p[b+12>>2]=0;c=b;b=ea(32768);p[c>>2]=b;d=p[a>>2];if(!b){p[d>>2]=8;i=1;break a}if(p[d+4>>2]){i=1;c=p[a+4>>2];b=p[d+36>>2]+1|0;p[c+11796>>2]=b;R:{if(!p[d+24>>2]){break R}b=Qa(4,b);p[p[a+4>>2]+11764>>2]=b;d=p[a>>2];if(b){while(1){c=p[a+4>>2];if(i>>>0>=s[d+24>>2]){break R}b=Qa(4,p[c+11796>>2]);p[(p[a+4>>2]+(i<<2)|0)+11764>>2]=b;i=i+1|0;d=p[a>>2];if(b){continue}break}}p[d>>2]=8;i=1;break a}p[c+11800>>2]=0;S:{c=p[c+11752>>2];if(c){break S}c=Qb();p[p[a+4>>2]+11752>>2]=c;if(c){break S}p[p[a>>2]>>2]=3;i=1;break a}b=Rb(c,18,0,0,0,0,19,20,21,a);d=p[a>>2];if(b){break s}c=!p[d+4>>2]}else{c=1}b=p[a+4>>2];p[b+7312>>2]=0;p[b+7316>>2]=0;p[b+7292>>2]=0;e=b+11816|0;p[e>>2]=0;p[e+4>>2]=0;e=b+11824|0;p[e>>2]=0;p[e+4>>2]=0;e=b+11832|0;p[e>>2]=0;p[e+4>>2]=0;p[b+11840>>2]=0;p[d+624>>2]=0;p[d+628>>2]=0;p[d+616>>2]=0;p[d+620>>2]=0;p[d+608>>2]=0;p[d+612>>2]=0;if(!c){p[b+11756>>2]=0}if(!$(p[b+6856>>2],p[1354],p[1355])){p[p[a>>2]>>2]=7;i=1;break a}i=1;if(!Ha(a,0,0)){break a}b=p[a+4>>2];c=p[a>>2];if(p[c+4>>2]){p[b+11756>>2]=1}p[b+6872>>2]=0;p[b+6876>>2]=0;p[b+6880>>2]=34;p[b+6888>>2]=p[c+36>>2];p[p[a+4>>2]+6892>>2]=p[p[a>>2]+36>>2];p[p[a+4>>2]+6896>>2]=0;p[p[a+4>>2]+6900>>2]=0;p[p[a+4>>2]+6904>>2]=p[p[a>>2]+32>>2];p[p[a+4>>2]+6908>>2]=p[p[a>>2]+24>>2];p[p[a+4>>2]+6912>>2]=p[p[a>>2]+28>>2];c=p[a>>2];d=p[c+596>>2];b=p[a+4>>2]+6920|0;p[b>>2]=p[c+592>>2];p[b+4>>2]=d;b=p[a+4>>2];c=b+6936|0;p[c>>2]=0;p[c+4>>2]=0;b=b+6928|0;p[b>>2]=0;p[b+4>>2]=0;if(p[p[a>>2]+12>>2]){b=p[a+4>>2]+7060|0;p[b+80>>2]=0;p[b+84>>2]=0;p[b+64>>2]=1732584193;p[b+68>>2]=-271733879;p[b+72>>2]=-1732584194;p[b+76>>2]=271733878;p[b+88>>2]=0;p[b+92>>2]=0}b=p[a+4>>2];if(!jb(b+6872|0,p[b+6856>>2])){p[p[a>>2]>>2]=7;break a}if(!Ha(a,0,0)){break a}p[p[a+4>>2]+6896>>2]=-1<<p[1358]^-1;b=p[a+4>>2]+6920|0;p[b>>2]=0;p[b+4>>2]=0;if(!n){p[r>>2]=4;c=p[p[a>>2]+604>>2];b=r;p[b+24>>2]=0;p[b+28>>2]=0;p[b+16>>2]=0;p[b+20>>2]=0;p[b+8>>2]=8;p[b+4>>2]=!c;if(!jb(b,p[p[a+4>>2]+6856>>2])){p[p[a>>2]>>2]=7;break a}if(!Ha(a,0,0)){break a}}T:{d=p[a>>2];e=p[d+604>>2];if(!e){break T}c=0;while(1){b=p[p[d+600>>2]+(c<<2)>>2];p[b+4>>2]=(e+ -1|0)==(c|0);if(!jb(b,p[p[a+4>>2]+6856>>2])){p[p[a>>2]>>2]=7;break a}if(Ha(a,0,0)){c=c+1|0;d=p[a>>2];e=p[d+604>>2];if(c>>>0>=e>>>0){break T}continue}break}break a}U:{b=p[a+4>>2];c=p[b+7272>>2];if(!c){break U}b=m[c](a,d+624|0,p[b+7288>>2])|0;d=p[a>>2];if((b|0)!=1){break U}p[d>>2]=5;break a}i=0;if(!p[d+4>>2]){break a}p[p[a+4>>2]+11756>>2]=2;break a}p[p[a>>2]>>2]=2;i=1;break a}p[d>>2]=3;i=1;break a}p[i>>2]=8;i=1}O=r+176|0;return i}function Lb(a,b,c,d,e,f,g,h,i){var j=0,k=0,l=0,m=0,n=0,o=0,q=0,r=0,s=0,t=0,u=0,v=0,w=0,x=0,z=0,A=0,B=0,C=0,D=0,E=0,F=0,G=0,H=0,I=0,J=0,K=0,L=0,M=0,N=0,P=0,Q=0,S=0,T=0;n=O-192|0;O=n;F=h;H=i&65535;r=d;o=e&65535;D=(e^i)&-2147483648;l=i>>>16&32767;a:{s=e>>>16&32767;b:{c:{if(l+ -1>>>0<32766?s+ -1>>>0<=32765:0){break c}m=e&2147483647;k=m;j=d;if(!(!j&(k|0)==2147418112?!(b|c):(k|0)==2147418112&j>>>0<0|k>>>0<2147418112)){K=d;D=e|32768;break b}m=i&2147483647;e=m;d=h;if(!(!d&(e|0)==2147418112?!(f|g):(e|0)==2147418112&d>>>0<0|e>>>0<2147418112)){K=h;D=i|32768;b=f;c=g;break b}if(!(b|j|(k^2147418112|c))){if(!(d|f|(e^2147418112|g))){b=0;c=0;D=2147450880;break b}D=D|2147418112;b=0;c=0;break b}if(!(d|f|(e^2147418112|g))){b=0;c=0;break b}if(!(b|j|(c|k))){break a}if(!(d|f|(e|g))){D=D|2147418112;b=0;c=0;break b}if((k|0)==65535|k>>>0<65535){i=b;d=!(o|r);h=d<<6;j=y(d?b:r)+32|0;b=y(d?c:o);b=h+((b|0)==32?j:b)|0;ja(n+176|0,i,c,r,o,b+ -15|0);I=16-b|0;r=p[n+184>>2];o=p[n+188>>2];c=p[n+180>>2];b=p[n+176>>2]}if(e>>>0>65535){break c}d=!(F|H);e=d<<6;h=y(d?f:F)+32|0;d=y(d?g:H);d=e+((d|0)==32?h:d)|0;ja(n+160|0,f,g,F,H,d+ -15|0);I=(d+I|0)+ -16|0;F=p[n+168>>2];H=p[n+172>>2];f=p[n+160>>2];g=p[n+164>>2]}e=H|65536;J=e;L=F;d=F;k=e<<15|d>>>17;d=d<<15|g>>>17;h=-102865788-d|0;e=k;i=1963258675-(k+(4192101508<d>>>0)|0)|0;sa(n+144|0,d,k,h,i);j=p[n+152>>2];sa(n+128|0,0-j|0,0-(p[n+156>>2]+(0<j>>>0)|0)|0,h,i);h=p[n+136>>2];i=h<<1|p[n+132>>2]>>>31;h=p[n+140>>2]<<1|h>>>31;sa(n+112|0,i,h,d,k);j=h;h=p[n+120>>2];sa(n+96|0,i,j,0-h|0,0-(p[n+124>>2]+(0<h>>>0)|0)|0);h=p[n+104>>2];i=h<<1|p[n+100>>2]>>>31;h=p[n+108>>2]<<1|h>>>31;sa(n+80|0,i,h,d,k);j=h;h=p[n+88>>2];sa(n- -64|0,i,j,0-h|0,0-(p[n+92>>2]+(0<h>>>0)|0)|0);h=p[n+72>>2];i=h<<1|p[n+68>>2]>>>31;h=p[n+76>>2]<<1|h>>>31;sa(n+48|0,i,h,d,k);j=h;h=p[n+56>>2];sa(n+32|0,i,j,0-h|0,0-(p[n+60>>2]+(0<h>>>0)|0)|0);h=p[n+40>>2];i=h<<1|p[n+36>>2]>>>31;h=p[n+44>>2]<<1|h>>>31;sa(n+16|0,i,h,d,k);j=h;h=p[n+24>>2];sa(n,i,j,0-h|0,0-(p[n+28>>2]+(0<h>>>0)|0)|0);I=(s-l|0)+I|0;h=p[n+8>>2];j=p[n+12>>2]<<1|h>>>31;i=h<<1;k=j+ -1|0;i=(p[n+4>>2]>>>31|i)+ -1|0;if((i|0)!=-1){k=k+1|0}h=i;j=0;x=j;t=e;l=0;m=Fe(h,j,e,l);e=R;w=e;u=k;s=0;j=d;h=Fe(k,s,j,0);d=h+m|0;k=R+e|0;k=d>>>0<h>>>0?k+1|0:k;h=d;d=k;q=Fe(i,x,j,q);e=0+q|0;k=h;j=k+R|0;j=e>>>0<q>>>0?j+1|0:j;q=e;e=j;j=(k|0)==(j|0)&q>>>0<A>>>0|j>>>0<k>>>0;k=(d|0)==(w|0)&k>>>0<m>>>0|d>>>0<w>>>0;h=d;d=Fe(u,s,t,l)+d|0;l=k+R|0;l=d>>>0<h>>>0?l+1|0:l;h=d;d=j+d|0;j=l;B=d;h=d>>>0<h>>>0?j+1|0:j;d=g;z=(d&131071)<<15|f>>>17;t=Fe(i,x,z,0);d=R;A=d;k=f;v=k<<15&-32768;m=Fe(u,s,v,0);j=m+t|0;k=R+d|0;k=j>>>0<m>>>0?k+1|0:k;d=k;C=Fe(i,x,v,C);v=0+C|0;k=j+R|0;k=v>>>0<C>>>0?k+1|0:k;k=(j|0)==(k|0)&v>>>0<E>>>0|k>>>0<j>>>0;j=(d|0)==(A|0)&j>>>0<t>>>0|d>>>0<A>>>0;m=d;d=Fe(u,s,z,G)+d|0;l=j+R|0;l=d>>>0<m>>>0?l+1|0:l;j=d;d=k+j|0;m=d>>>0<j>>>0?l+1|0:l;k=d;d=q+d|0;j=m+e|0;j=d>>>0<k>>>0?j+1|0:j;w=d;k=h;t=j;d=(e|0)==(j|0)&d>>>0<q>>>0|j>>>0<e>>>0;e=d+B|0;if(e>>>0<d>>>0){k=k+1|0}j=k;d=(w|0)!=0|(t|0)!=0;e=e+d|0;if(e>>>0<d>>>0){j=j+1|0}k=e;e=0-k|0;q=0;h=Fe(e,q,i,x);d=R;A=d;v=Fe(u,s,e,q);e=R;B=e;z=0-((0<k>>>0)+j|0)|0;j=0;q=Fe(i,x,z,j);l=q+v|0;k=R+e|0;k=l>>>0<q>>>0?k+1|0:k;e=l;q=0+h|0;l=d+e|0;l=q>>>0<G>>>0?l+1|0:l;m=q;d=l;l=(A|0)==(d|0)&m>>>0<h>>>0|d>>>0<A>>>0;m=(k|0)==(B|0)&e>>>0<v>>>0|k>>>0<B>>>0;e=Fe(u,s,z,j)+k|0;j=m+R|0;j=e>>>0<k>>>0?j+1|0:j;h=e;e=l+e|0;if(e>>>0<h>>>0){j=j+1|0}z=e;h=j;l=q;e=0-w|0;G=0-((0<w>>>0)+t|0)|0;w=0;B=Fe(G,w,i,x);v=R;t=e;C=0;j=Fe(e,C,u,s);e=j+B|0;k=R+v|0;m=e;e=e>>>0<j>>>0?k+1|0:k;t=Fe(i,x,t,C);i=0+t|0;j=m;k=j+R|0;k=i>>>0<t>>>0?k+1|0:k;k=(j|0)==(k|0)&i>>>0<E>>>0|k>>>0<j>>>0;j=(e|0)==(v|0)&j>>>0<B>>>0|e>>>0<v>>>0;i=e;e=Fe(u,s,G,w)+e|0;m=j+R|0;m=e>>>0<i>>>0?m+1|0:m;i=e;e=k+e|0;j=m;j=e>>>0<i>>>0?j+1|0:j;i=e;e=e+l|0;j=j+d|0;j=e>>>0<i>>>0?j+1|0:j;i=e;k=h;e=j;d=(d|0)==(j|0)&i>>>0<l>>>0|j>>>0<d>>>0;h=d+z|0;if(h>>>0<d>>>0){k=k+1|0}d=h;j=k;m=d;l=e+ -1|0;d=i+ -2|0;if(d>>>0<4294967294){l=l+1|0}h=d;k=d;d=l;e=(e|0)==(d|0)&k>>>0<i>>>0|d>>>0<e>>>0;i=m+e|0;if(i>>>0<e>>>0){j=j+1|0}e=i+ -1|0;k=j+ -1|0;k=(e|0)!=-1?k+1|0:k;i=0;u=i;s=e;j=r;v=j<<2|c>>>30;z=0;q=Fe(e,i,v,z);i=R;m=i;i=c;G=(i&1073741823)<<2|b>>>30;C=k;i=0;j=Fe(G,0,k,i);e=j+q|0;l=R+m|0;l=e>>>0<j>>>0?l+1|0:l;j=e;t=l;A=(m|0)==(l|0)&j>>>0<q>>>0|l>>>0<m>>>0;m=l;l=0;q=l;k=0;B=d;E=((o&1073741823)<<2|r>>>30)&-262145|262144;e=Fe(d,l,E,0);d=e+j|0;m=R+m|0;m=d>>>0<e>>>0?m+1|0:m;r=d;e=m;d=(t|0)==(e|0)&d>>>0<j>>>0|e>>>0<t>>>0;j=d+A|0;if(j>>>0<d>>>0){k=1}m=Fe(C,i,E,M);d=m+j|0;j=R+k|0;k=d>>>0<m>>>0?j+1|0:j;l=Fe(s,u,E,M);j=R;c=d;o=Fe(v,z,C,i);d=o+l|0;m=R+j|0;m=d>>>0<o>>>0?m+1|0:m;o=d;d=m;m=(j|0)==(d|0)&o>>>0<l>>>0|d>>>0<j>>>0;l=c+d|0;k=k+m|0;j=l;m=j>>>0<d>>>0?k+1|0:k;c=j;l=e+o|0;k=0;d=k+r|0;if(d>>>0<k>>>0){l=l+1|0}o=d;j=d;d=l;e=(e|0)==(d|0)&j>>>0<r>>>0|d>>>0<e>>>0;j=c+e|0;if(j>>>0<e>>>0){m=m+1|0}N=j;e=o;k=d;r=Fe(G,w,B,q);l=R;t=h;A=Fe(h,0,v,z);h=A+r|0;j=R+l|0;j=h>>>0<A>>>0?j+1|0:j;x=h;h=j;r=(l|0)==(j|0)&x>>>0<r>>>0|j>>>0<l>>>0;Q=e;j=0;S=r;c=b<<2&-4;r=Fe(s,u,c,0);e=r+x|0;l=R+h|0;l=e>>>0<r>>>0?l+1|0:l;A=e;r=e;e=l;h=(h|0)==(e|0)&r>>>0<x>>>0|e>>>0<h>>>0;l=S+h|0;if(l>>>0<h>>>0){j=1}h=Q+l|0;k=j+k|0;k=h>>>0<l>>>0?k+1|0:k;r=h;l=m;h=k;d=(d|0)==(k|0)&r>>>0<o>>>0|k>>>0<d>>>0;j=d+N|0;if(j>>>0<d>>>0){l=l+1|0}Q=j;o=r;x=h;N=Fe(C,i,c,T);C=R;i=Fe(E,M,t,P);d=i+N|0;m=R+C|0;m=d>>>0<i>>>0?m+1|0:m;E=d;j=Fe(v,z,B,q);d=d+j|0;i=m;k=i+R|0;k=d>>>0<j>>>0?k+1|0:k;v=d;m=Fe(s,u,G,w);d=d+m|0;j=R+k|0;s=d;j=d>>>0<m>>>0?j+1|0:j;u=0;m=l;d=j;j=(j|0)==(k|0)&s>>>0<v>>>0|j>>>0<k>>>0;l=(i|0)==(C|0)&E>>>0<N>>>0|i>>>0<C>>>0;i=(i|0)==(k|0)&v>>>0<E>>>0|k>>>0<i>>>0;k=l+i|0;k>>>0<i>>>0;i=j+k|0;k=i;j=d|0;i=j+o|0;k=(k|u)+x|0;k=i>>>0<j>>>0?k+1|0:k;x=i;o=k;h=(h|0)==(k|0)&i>>>0<r>>>0|k>>>0<h>>>0;i=h+Q|0;if(i>>>0<h>>>0){m=m+1|0}z=i;i=m;m=x;r=o;u=A;B=Fe(B,q,c,T);q=R;j=Fe(G,w,t,P);h=j+B|0;l=R+q|0;l=h>>>0<j>>>0?l+1|0:l;k=l;w=k;l=0;j=(k|0)==(q|0)&h>>>0<B>>>0|k>>>0<q>>>0;h=k+u|0;k=(j|l)+e|0;k=h>>>0<w>>>0?k+1|0:k;w=h;j=h;h=k;j=(e|0)==(k|0)&j>>>0<u>>>0|k>>>0<e>>>0;c=m;e=j;j=k+s|0;m=0;d=m+w|0;if(d>>>0<m>>>0){j=j+1|0}d=(h|0)==(j|0)&d>>>0<w>>>0|j>>>0<h>>>0;e=e+d|0;if(e>>>0<d>>>0){l=1}d=c+e|0;m=l+r|0;h=d;j=i;m=d>>>0<e>>>0?m+1|0:m;i=m;d=(o|0)==(i|0)&d>>>0<x>>>0|i>>>0<o>>>0;e=d+z|0;if(e>>>0<d>>>0){j=j+1|0}d=e;e=j;d:{if((j|0)==131071|j>>>0<131071){u=0;o=f;v=0;k=Fe(h,u,o,v);l=R;j=b<<17;b=0;c=(k|0)!=0|(l|0)!=0;r=b-c|0;E=j-(b>>>0<c>>>0)|0;w=0-k|0;q=0-((0<k>>>0)+l|0)|0;c=0;z=Fe(i,c,o,v);b=R;G=b;s=0;k=Fe(h,u,g,s);j=k+z|0;l=R+b|0;l=j>>>0<k>>>0?l+1|0:l;b=j;k=j;t=0;j=t;A=k;j=(k|0)==(q|0)&w>>>0<j>>>0|q>>>0<k>>>0;x=r-j|0;r=E-(r>>>0<j>>>0)|0;j=Fe(d,0,o,v);k=R;o=Fe(h,u,F,0);j=o+j|0;m=R+k|0;m=j>>>0<o>>>0?m+1|0:m;o=Fe(g,s,i,c);j=o+j|0;k=R+m|0;k=j>>>0<o>>>0?k+1|0:k;m=k;k=(l|0)==(G|0)&b>>>0<z>>>0|l>>>0<G>>>0;b=l+j|0;k=k+m|0;m=b;b=m>>>0<l>>>0?k+1|0:k;j=Fe(h,i,J,0);l=R;o=m;m=Fe(f,g,e,0);k=m+j|0;j=R+l|0;j=k>>>0<m>>>0?j+1|0:j;l=Fe(d,e,g,s);m=l+k|0;j=Fe(i,c,F,H);c=j+m|0;j=c;k=0;c=o+k|0;j=b+j|0;b=c;F=x-b|0;H=r-((x>>>0<b>>>0)+(b>>>0<k>>>0?j+1|0:j)|0)|0;I=I+ -1|0;c=w-t|0;b=q-((w>>>0<t>>>0)+A|0)|0;break d}q=i>>>1|0;l=0;r=b<<16;k=d<<31;h=(i&1)<<31|h>>>1;i=i>>>1|k;z=0;c=f;m=0;b=Fe(h,z,c,m);j=R;k=j;o=0;j=(b|0)!=0|(j|0)!=0;t=o-j|0;E=r-(o>>>0<j>>>0)|0;A=0-b|0;x=0-((0<b>>>0)+k|0)|0;o=x;r=0;w=Fe(h,z,g,r);b=R;C=b;k=e<<31|d>>>1;q=q|d<<31;M=k|l;k=q;u=Fe(k,0,c,m);l=u+w|0;j=R+b|0;j=l>>>0<u>>>0?j+1|0:j;b=j;j=l;v=j;u=0;j=(j|0)==(o|0)&A>>>0<u>>>0|o>>>0<j>>>0;B=t-j|0;t=E-(t>>>0<j>>>0)|0;E=Fe(g,r,k,P);P=R;j=c;k=m;c=e>>>1|0;o=(e&1)<<31|d>>>1;m=Fe(j,k,o,0);j=m+E|0;k=R+P|0;k=j>>>0<m>>>0?k+1|0:k;s=Fe(h,z,F,0);m=s+j|0;j=R+k|0;k=m;m=k>>>0<s>>>0?j+1|0:j;j=(b|0)==(C|0)&l>>>0<w>>>0|b>>>0<C>>>0;s=b;b=b+k|0;l=j+m|0;m=b;b=m>>>0<s>>>0?l+1|0:l;j=Fe(h,i,J,0);k=R;e=Fe(f,g,e>>>1|0,0);d=e+j|0;j=R+k|0;j=d>>>0<e>>>0?j+1|0:j;e=Fe(o,c,g,r);d=e+d|0;j=R+j|0;e=Fe(q,M,F,H);d=e+d|0;j=d;e=0;d=e+m|0;k=b+j|0;F=B-d|0;H=t-((B>>>0<d>>>0)+(d>>>0<e>>>0?k+1|0:k)|0)|0;d=o;e=c;c=A-u|0;b=x-((A>>>0<u>>>0)+v|0)|0}if((I|0)>=16384){D=D|2147418112;b=0;c=0;break b}l=I+16383|0;if((I|0)<=-16383){e:{if(l){break e}l=i;m=b<<1|c>>>31;j=c<<1;g=(g|0)==(m|0)&j>>>0>f>>>0|m>>>0>g>>>0;j=e&65535;f=F;m=H<<1|f>>>31;c=f<<1|b>>>31;e=c;b=(e|0)==(L|0)&(m|0)==(J|0)?g:(J|0)==(m|0)&e>>>0>L>>>0|m>>>0>J>>>0;c=b+h|0;if(c>>>0<b>>>0){l=l+1|0}b=c;e=b;c=l;e=d+((i|0)==(l|0)&e>>>0<h>>>0|l>>>0<i>>>0)|0;if(e>>>0<d>>>0){j=j+1|0}d=j;if(!(j&65536)){break e}K=e|K;D=d|D;break b}b=0;c=0;break b}k=i;e=e&65535;j=b<<1|c>>>31;o=c<<1;g=(g|0)==(j|0)&o>>>0>=f>>>0|j>>>0>g>>>0;f=F;j=H<<1|f>>>31;c=f<<1|b>>>31;b=(c|0)==(L|0)&(j|0)==(J|0)?g:(J|0)==(j|0)&c>>>0>=L>>>0|j>>>0>J>>>0;c=b+h|0;if(c>>>0<b>>>0){k=k+1|0}b=c;c=k;f=d;d=((i|0)==(k|0)&b>>>0<h>>>0|k>>>0<i>>>0)+d|0;k=l<<16|e;K=d|K;D=D|(d>>>0<f>>>0?k+1|0:k)}p[a>>2]=b;p[a+4>>2]=c;p[a+8>>2]=K;p[a+12>>2]=D;O=n+192|0;return}p[a>>2]=0;p[a+4>>2]=0;b=!(d|f|(e|g));p[a+8>>2]=b?0:K;p[a+12>>2]=b?2147450880:D;O=n+192|0}function Dc(a,b,c,d,e,f){var g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0,r=0,t=0,u=0,w=0,x=0,y=0,z=0,A=0,B=0,C=0,D=0,E=0,F=0,G=0,H=0;g=O-8976|0;O=g;y=d+e|0;E=0-y|0;a:{b:{while(1){c:{if((c|0)!=48){if((c|0)!=46){break a}c=p[b+4>>2];if(c>>>0>=s[b+104>>2]){break c}p[b+4>>2]=c+1;c=q[c|0];break b}c=p[b+4>>2];if(c>>>0<s[b+104>>2]){i=1;p[b+4>>2]=c+1;c=q[c|0]}else{i=1;c=ha(b)}continue}break}c=ha(b)}k=1;if((c|0)!=48){break a}while(1){c=p[b+4>>2];d:{if(c>>>0<s[b+104>>2]){p[b+4>>2]=c+1;c=q[c|0];break d}c=ha(b)}h=h+ -1|0;n=j+ -1|0;if((n|0)!=-1){h=h+1|0}j=n;if((c|0)==48){continue}break}i=1}p[g+784>>2]=0;e:{f:{o=(c|0)==46;n=c+ -48|0;g:{h:{i:{if(o|n>>>0<=9){while(1){j:{if(o&1){if(!k){j=m;h=l;k=1;break j}i=!i;break i}m=m+1|0;if(m>>>0<1){l=l+1|0}if((r|0)<=2044){x=(c|0)==48?x:m;i=(g+784|0)+(r<<2)|0;o=i;if(t){n=(v(p[i>>2],10)+c|0)+ -48|0}p[o>>2]=n;i=1;n=t+1|0;c=(n|0)==9;t=c?0:n;r=c+r|0;break j}if((c|0)==48){break j}p[g+8960>>2]=p[g+8960>>2]|1;x=18396}c=p[b+4>>2];k:{if(c>>>0<s[b+104>>2]){p[b+4>>2]=c+1;c=q[c|0];break k}c=ha(b)}o=(c|0)==46;n=c+ -48|0;if(o|n>>>0<10){continue}break}}j=k?j:m;h=k?h:l;if(!(!i|(c&-33)!=69)){k=nb(b);c=R;o=c;l:{if(k|(c|0)!=-2147483648){break l}k=0;o=0;if(!p[b+104>>2]){break l}p[b+4>>2]=p[b+4>>2]+ -1}if(!i){break g}h=h+o|0;b=j+k|0;if(b>>>0<k>>>0){h=h+1|0}j=b;break f}i=!i;if((c|0)<0){break h}}if(!p[b+104>>2]){break h}p[b+4>>2]=p[b+4>>2]+ -1}if(!i){break f}}p[2896]=28;m=0;l=0;p[b+112>>2]=0;p[b+116>>2]=0;c=p[b+8>>2];d=c-p[b+4>>2]|0;p[b+120>>2]=d;p[b+124>>2]=d>>31;p[b+104>>2]=c;c=0;b=0;break e}b=p[g+784>>2];if(!b){ta(g,+(f|0)*0);m=p[g>>2];l=p[g+4>>2];c=p[g+12>>2];b=p[g+8>>2];break e}if(!((j|0)!=(m|0)|(h|0)!=(l|0)|((l|0)>0?1:(l|0)>=0?m>>>0<=9?0:1:0)|(b>>>d|0?(d|0)<=30:0))){la(g+48|0,f);Da(g+32|0,b);aa(g+16|0,p[g+48>>2],p[g+52>>2],p[g+56>>2],p[g+60>>2],p[g+32>>2],p[g+36>>2],p[g+40>>2],p[g+44>>2]);m=p[g+16>>2];l=p[g+20>>2];c=p[g+28>>2];b=p[g+24>>2];break e}if((h|0)>0?1:(h|0)>=0?j>>>0<=(e|0)/-2>>>0?0:1:0){p[2896]=68;la(g+96|0,f);aa(g+80|0,p[g+96>>2],p[g+100>>2],p[g+104>>2],p[g+108>>2],-1,-1,-1,2147418111);aa(g- -64|0,p[g+80>>2],p[g+84>>2],p[g+88>>2],p[g+92>>2],-1,-1,-1,2147418111);m=p[g+64>>2];l=p[g+68>>2];c=p[g+76>>2];b=p[g+72>>2];break e}b=e+ -226|0;c=j>>>0>=b>>>0?0:1;b=b>>31;if((h|0)<(b|0)?1:(h|0)<=(b|0)?c:0){p[2896]=68;la(g+144|0,f);aa(g+128|0,p[g+144>>2],p[g+148>>2],p[g+152>>2],p[g+156>>2],0,0,0,65536);aa(g+112|0,p[g+128>>2],p[g+132>>2],p[g+136>>2],p[g+140>>2],0,0,0,65536);m=p[g+112>>2];l=p[g+116>>2];c=p[g+124>>2];b=p[g+120>>2];break e}if(t){if((t|0)<=8){c=(g+784|0)+(r<<2)|0;b=p[c>>2];while(1){b=v(b,10);t=t+1|0;if((t|0)!=9){continue}break}p[c>>2]=b}r=r+1|0}m:{k=j;if((x|0)>(k|0)|(x|0)>=9|(k|0)>17){break m}if((k|0)==9){la(g+192|0,f);Da(g+176|0,p[g+784>>2]);aa(g+160|0,p[g+192>>2],p[g+196>>2],p[g+200>>2],p[g+204>>2],p[g+176>>2],p[g+180>>2],p[g+184>>2],p[g+188>>2]);m=p[g+160>>2];l=p[g+164>>2];c=p[g+172>>2];b=p[g+168>>2];break e}if((k|0)<=8){la(g+272|0,f);Da(g+256|0,p[g+784>>2]);aa(g+240|0,p[g+272>>2],p[g+276>>2],p[g+280>>2],p[g+284>>2],p[g+256>>2],p[g+260>>2],p[g+264>>2],p[g+268>>2]);la(g+224|0,p[(0-k<<2)+10560>>2]);Lb(g+208|0,p[g+240>>2],p[g+244>>2],p[g+248>>2],p[g+252>>2],p[g+224>>2],p[g+228>>2],p[g+232>>2],p[g+236>>2]);m=p[g+208>>2];l=p[g+212>>2];c=p[g+220>>2];b=p[g+216>>2];break e}b=(v(k,-3)+d|0)+27|0;c=p[g+784>>2];if(c>>>b|0?(b|0)<=30:0){break m}la(g+352|0,f);Da(g+336|0,c);aa(g+320|0,p[g+352>>2],p[g+356>>2],p[g+360>>2],p[g+364>>2],p[g+336>>2],p[g+340>>2],p[g+344>>2],p[g+348>>2]);la(g+304|0,p[(k<<2)+10488>>2]);aa(g+288|0,p[g+320>>2],p[g+324>>2],p[g+328>>2],p[g+332>>2],p[g+304>>2],p[g+308>>2],p[g+312>>2],p[g+316>>2]);m=p[g+288>>2];l=p[g+292>>2];c=p[g+300>>2];b=p[g+296>>2];break e}while(1){c=r;r=c+ -1|0;if(!p[(g+784|0)+(r<<2)>>2]){continue}break}t=0;b=(k|0)%9|0;n:{if(!b){i=0;break n}n=(k|0)>-1?b:b+9|0;o:{if(!c){i=0;c=0;break o}h=p[(0-n<<2)+10560>>2];l=1e9/(h|0)|0;o=0;b=0;i=0;while(1){j=o;m=(g+784|0)+(b<<2)|0;o=p[m>>2];r=(o>>>0)/(h>>>0)|0;j=j+r|0;p[m>>2]=j;j=!j&(b|0)==(i|0);i=j?i+1&2047:i;k=j?k+ -9|0:k;o=v(l,o-v(h,r)|0);b=b+1|0;if((c|0)!=(b|0)){continue}break}if(!o){break o}p[(g+784|0)+(c<<2)>>2]=o;c=c+1|0}k=(k-n|0)+9|0}while(1){m=(g+784|0)+(i<<2)|0;p:{while(1){if((k|0)!=36|s[m>>2]>=10384593?(k|0)>=36:0){break p}r=c+2047|0;o=0;n=c;while(1){c=n;l=r&2047;r=(g+784|0)+(l<<2)|0;b=p[r>>2];h=b>>>3|0;n=b<<29;b=n+o|0;if(b>>>0<n>>>0){h=h+1|0}j=b;n=0;q:{if(!h&b>>>0<1000000001|h>>>0<0){break q}n=Ge(b,h,1e9);j=j-Fe(n,R,1e9,0)|0}o=n;p[r>>2]=j;n=(l|0)!=(c+ -1&2047)?c:(l|0)==(i|0)?c:j?c:l;r=l+ -1|0;if((l|0)!=(i|0)){continue}break}t=t+ -29|0;if(!o){continue}break}i=i+ -1&2047;if((n|0)==(i|0)){b=(g+784|0)+((n+2046&2047)<<2)|0;c=n+ -1&2047;p[b>>2]=p[b>>2]|p[(g+784|0)+(c<<2)>>2]}k=k+9|0;p[(g+784|0)+(i<<2)>>2]=o;continue}break}r:{s:while(1){h=c+1&2047;l=(g+784|0)+((c+ -1&2047)<<2)|0;while(1){j=(k|0)>45?9:1;t:{while(1){n=i;b=0;u:{while(1){v:{i=b+n&2047;if((i|0)==(c|0)){break v}i=p[(g+784|0)+(i<<2)>>2];m=p[(b<<2)+10512>>2];if(i>>>0<m>>>0){break v}if(i>>>0>m>>>0){break u}b=b+1|0;if((b|0)!=4){continue}}break}if((k|0)!=36){break u}j=0;h=0;b=0;m=0;l=0;while(1){i=b+n&2047;if((i|0)==(c|0)){c=c+1&2047;p[((c<<2)+g|0)+780>>2]=0}aa(g+768|0,j,h,m,l,0,0,1342177280,1075633366);Da(g+752|0,p[(g+784|0)+(i<<2)>>2]);ka(g+736|0,p[g+768>>2],p[g+772>>2],p[g+776>>2],p[g+780>>2],p[g+752>>2],p[g+756>>2],p[g+760>>2],p[g+764>>2]);m=p[g+744>>2];l=p[g+748>>2];j=p[g+736>>2];h=p[g+740>>2];b=b+1|0;if((b|0)!=4){continue}break}la(g+720|0,f);aa(g+704|0,j,h,m,l,p[g+720>>2],p[g+724>>2],p[g+728>>2],p[g+732>>2]);m=p[g+712>>2];l=p[g+716>>2];j=0;h=0;k=p[g+704>>2];o=p[g+708>>2];r=t+113|0;e=r-e|0;i=(e|0)<(d|0);d=i?(e|0)>0?e:0:d;if((d|0)<=112){break t}break r}t=j+t|0;i=c;if((c|0)==(n|0)){continue}break}m=1e9>>>j|0;o=-1<<j^-1;b=0;i=n;while(1){r=(g+784|0)+(n<<2)|0;x=p[r>>2];b=(x>>>j|0)+b|0;p[r>>2]=b;b=!b&(i|0)==(n|0);i=b?i+1&2047:i;k=b?k+ -9|0:k;b=v(m,o&x);n=n+1&2047;if((n|0)!=(c|0)){continue}break}if(!b){continue}if((h|0)!=(i|0)){p[(g+784|0)+(c<<2)>>2]=b;c=h;continue s}p[l>>2]=p[l>>2]|1;i=h;continue}break}break}ta(g+656|0,va(1,225-d|0));Hb(g+688|0,p[g+656>>2],p[g+660>>2],p[g+664>>2],p[g+668>>2],k,o,m,l);z=p[g+696>>2];A=p[g+700>>2];B=p[g+688>>2];C=p[g+692>>2];ta(g+640|0,va(1,113-d|0));Bb(g+672|0,k,o,m,l,p[g+640>>2],p[g+644>>2],p[g+648>>2],p[g+652>>2]);j=p[g+672>>2];h=p[g+676>>2];u=p[g+680>>2];w=p[g+684>>2];_a(g+624|0,k,o,m,l,j,h,u,w);ka(g+608|0,B,C,z,A,p[g+624>>2],p[g+628>>2],p[g+632>>2],p[g+636>>2]);m=p[g+616>>2];l=p[g+620>>2];k=p[g+608>>2];o=p[g+612>>2]}b=n+4&2047;w:{if((b|0)==(c|0)){break w}b=p[(g+784|0)+(b<<2)>>2];x:{if(b>>>0<=499999999){if((n+5&2047)==(c|0)?!b:0){break x}ta(g+496|0,+(f|0)*.25);ka(g+480|0,j,h,u,w,p[g+496>>2],p[g+500>>2],p[g+504>>2],p[g+508>>2]);u=p[g+488>>2];w=p[g+492>>2];j=p[g+480>>2];h=p[g+484>>2];break x}if((b|0)!=5e8){ta(g+592|0,+(f|0)*.75);ka(g+576|0,j,h,u,w,p[g+592>>2],p[g+596>>2],p[g+600>>2],p[g+604>>2]);u=p[g+584>>2];w=p[g+588>>2];j=p[g+576>>2];h=p[g+580>>2];break x}D=+(f|0);if((n+5&2047)==(c|0)){ta(g+528|0,D*.5);ka(g+512|0,j,h,u,w,p[g+528>>2],p[g+532>>2],p[g+536>>2],p[g+540>>2]);u=p[g+520>>2];w=p[g+524>>2];j=p[g+512>>2];h=p[g+516>>2];break x}ta(g+560|0,D*.75);ka(g+544|0,j,h,u,w,p[g+560>>2],p[g+564>>2],p[g+568>>2],p[g+572>>2]);u=p[g+552>>2];w=p[g+556>>2];j=p[g+544>>2];h=p[g+548>>2]}if((d|0)>111){break w}Bb(g+464|0,j,h,u,w,0,0,0,1073676288);if(za(p[g+464>>2],p[g+468>>2],p[g+472>>2],p[g+476>>2],0,0,0,0)){break w}ka(g+448|0,j,h,u,w,0,0,0,1073676288);u=p[g+456>>2];w=p[g+460>>2];j=p[g+448>>2];h=p[g+452>>2]}ka(g+432|0,k,o,m,l,j,h,u,w);_a(g+416|0,p[g+432>>2],p[g+436>>2],p[g+440>>2],p[g+444>>2],B,C,z,A);m=p[g+424>>2];l=p[g+428>>2];k=p[g+416>>2];o=p[g+420>>2];y:{if((r&2147483647)<=(-2-y|0)){break y}p[g+408>>2]=m;p[g+412>>2]=l&2147483647;p[g+400>>2]=k;p[g+404>>2]=o;aa(g+384|0,k,o,m,l,0,0,0,1073610752);c=Kb(p[g+400>>2],p[g+404>>2],p[g+408>>2],p[g+412>>2],1081081856);b=(c|0)<0;m=b?m:p[g+392>>2];l=b?l:p[g+396>>2];k=b?k:p[g+384>>2];o=b?o:p[g+388>>2];t=((c|0)>-1)+t|0;if(F=!(i&(b|(d|0)!=(e|0))&(za(j,h,u,w,0,0,0,0)|0)!=0),G=0,H=(t+110|0)<=(E|0),H?F:G){break y}p[2896]=68}ob(g+368|0,k,o,m,l,t);m=p[g+368>>2];l=p[g+372>>2];c=p[g+380>>2];b=p[g+376>>2]}p[a>>2]=m;p[a+4>>2]=l;p[a+8>>2]=b;p[a+12>>2]=c;O=g+8976|0}function Wa(a){var b=0,c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,o=0,r=0,t=0,u=0,w=0,x=0,y=0;g=O-192|0;O=g;a:{b:{if(!Z(p[p[a+4>>2]+56>>2],g+184|0,p[1391])){break b}t=p[g+184>>2];if(!Z(p[p[a+4>>2]+56>>2],g+180|0,p[1392])){break a}if(!Z(p[p[a+4>>2]+56>>2],g+176|0,p[1393])){break a}f=(t|0)!=0;c:{d:{e:{f:{g:{c=p[g+180>>2];switch(c|0){case 3:break f;case 0:break g;default:break e}}b=p[g+176>>2];c=0;d=p[a+4>>2];p[d+256>>2]=0;p[d+264>>2]=b;p[d+260>>2]=f;e=p[d+56>>2];d=p[1356];if(!Z(e,g,d)){break a}p[p[a+4>>2]+272>>2]=p[g>>2];e=p[1357];if(!Z(p[p[a+4>>2]+56>>2],g,e)){break a}p[p[a+4>>2]+276>>2]=p[g>>2];f=p[1358];if(!Z(p[p[a+4>>2]+56>>2],g,f)){break a}p[p[a+4>>2]+280>>2]=p[g>>2];h=p[1359];if(!Z(p[p[a+4>>2]+56>>2],g,h)){break a}p[p[a+4>>2]+284>>2]=p[g>>2];j=p[1360];if(!Z(p[p[a+4>>2]+56>>2],g,j)){break a}p[p[a+4>>2]+288>>2]=p[g>>2];i=p[1361];if(!Z(p[p[a+4>>2]+56>>2],g,i)){break a}p[p[a+4>>2]+292>>2]=p[g>>2]+1;k=p[1362];if(!Z(p[p[a+4>>2]+56>>2],g,k)){break a}p[p[a+4>>2]+296>>2]=p[g>>2]+1;l=p[a+4>>2];o=p[l+56>>2];r=l+304|0;l=p[1363];if(!xa(o,r,l)){break a}o=p[a+4>>2];if(!oa(p[o+56>>2],o+312|0,16)){break a}d=(l+(k+(i+(j+(h+(f+(d+e|0)|0)|0)|0)|0)|0)|0)+128>>>3|0;if(b>>>0<d>>>0){break a}if(!Ga(p[p[a+4>>2]+56>>2],b-d|0)){break b}b=p[a+4>>2];p[b+248>>2]=1;if(!Sa(b+312|0,7555,16)){p[b+3624>>2]=0}if(p[b+3632>>2]|!p[b+608>>2]){break d}c=p[b+28>>2];if(!c){break d}m[c](a,b+256|0,p[b+48>>2]);break d}b=p[a+4>>2];p[b+252>>2]=0;e=p[g+176>>2];p[b+448>>2]=(e>>>0)/18;p[b+440>>2]=e;p[b+436>>2]=f;p[b+432>>2]=3;b=p[a+4>>2];c=p[b+452>>2];d=p[b+448>>2];h:{if(d){Fe(d,0,24,0);if(!R){b=fa(c,v(d,24));if(b){p[p[a+4>>2]+452>>2]=b;break h}Y(c);b=p[a+4>>2]}p[b+452>>2]=0;break c}b=fa(c,0);p[p[a+4>>2]+452>>2]=b;if(!b){break c}}c=p[a+4>>2];b=0;i:{if(!p[c+448>>2]){break i}f=p[1367];h=p[1366];j=p[1365];d=0;while(1){if(!xa(p[c+56>>2],g,j)){break b}k=p[g+4>>2];b=v(d,24);c=p[a+4>>2];i=b+p[c+452>>2]|0;p[i>>2]=p[g>>2];p[i+4>>2]=k;if(!xa(p[c+56>>2],g,h)){break b}k=p[g+4>>2];c=p[a+4>>2];i=b+p[c+452>>2]|0;p[i+8>>2]=p[g>>2];p[i+12>>2]=k;if(!Z(p[c+56>>2],g+188|0,f)){break b}c=p[a+4>>2];p[(b+p[c+452>>2]|0)+16>>2]=p[g+188>>2];d=d+1|0;b=p[c+448>>2];if(d>>>0<b>>>0){continue}break}b=v(b,-18)}b=b+e|0;if(b){if(!Ga(p[c+56>>2],b)){break b}c=p[a+4>>2]}p[c+252>>2]=1;if(p[c+3632>>2]|!p[c+620>>2]){break d}b=p[c+28>>2];if(!b){break d}m[b](a,c+432|0,p[c+48>>2]);break d}d=p[a+4>>2];h=p[(d+(c<<2)|0)+608>>2];e=p[g+176>>2];b=ga(g,176);p[b+8>>2]=e;p[b>>2]=c;p[b+4>>2]=f;j=!h;j:{if((c|0)!=2){break j}i=b+16|0;f=p[1364]>>>3|0;if(!oa(p[d+56>>2],i,f)){break b}if(e>>>0<f>>>0){p[p[a>>2]>>2]=8;c=0;break a}e=e-f|0;d=p[a+4>>2];k=p[d+1124>>2];if(!k){break j}l=p[d+1120>>2];c=0;while(1){if(Sa(l+v(c,f)|0,i,f)){c=c+1|0;if((k|0)!=(c|0)){continue}break j}break}j=(h|0)!=0}if(j){if(!Ga(p[d+56>>2],e)){break b}break d}k:{l:{m:{n:{o:{p:{q:{switch(p[b+180>>2]){case 1:if(Ga(p[d+56>>2],e)){break o}f=0;break k;case 2:if(!e){break p}c=ea(e);p[b+20>>2]=c;if(!c){p[p[a>>2]>>2]=8;f=0;break k}if(oa(p[d+56>>2],c,e)){break o}f=0;break k;case 4:r:{if(e>>>0<8){break r}f=0;if(!hb(p[d+56>>2],b+16|0)){break k}e=e+ -8|0;c=p[b+16>>2];s:{if(c){if(e>>>0<c>>>0){p[b+16>>2]=0;p[b+20>>2]=0;break r}t:{u:{if((c|0)==-1){p[b+20>>2]=0;break u}d=ea(c+1|0);p[b+20>>2]=d;if(d){break t}}p[p[a>>2]>>2]=8;break k}if(!oa(p[p[a+4>>2]+56>>2],d,c)){break k}e=e-c|0;n[p[b+20>>2]+p[b+16>>2]|0]=0;break s}p[b+20>>2]=0}if(!hb(p[p[a+4>>2]+56>>2],b+24|0)){break k}c=p[b+24>>2];if(c>>>0>=100001){p[b+24>>2]=0;break k}if(!c){break r}d=Qa(c,8);p[b+28>>2]=d;if(!d){break m}if(!p[b+24>>2]){break r}p[d>>2]=0;p[d+4>>2]=0;c=0;v:{if(e>>>0<4){break v}while(1){if(!hb(p[p[a+4>>2]+56>>2],d)){break l}e=e+ -4|0;h=p[b+28>>2];j=c<<3;d=h+j|0;f=p[d>>2];w:{if(f){if(e>>>0<f>>>0){break v}x:{y:{if((f|0)==-1){p[(h+(c<<3)|0)+4>>2]=0;break y}h=ea(f+1|0);p[d+4>>2]=h;if(h){break x}}p[p[a>>2]>>2]=8;break l}e=e-f|0;ga(h,p[d>>2]);f=oa(p[p[a+4>>2]+56>>2],p[d+4>>2],p[d>>2]);h=j+p[b+28>>2]|0;d=p[h+4>>2];if(!f){Y(d);p[(p[b+28>>2]+(c<<3)|0)+4>>2]=0;break v}n[d+p[h>>2]|0]=0;break w}p[d+4>>2]=0}c=c+1|0;if(c>>>0>=s[b+24>>2]){break r}d=p[b+28>>2]+(c<<3)|0;p[d>>2]=0;p[d+4>>2]=0;if(e>>>0>=4){continue}break}}p[b+24>>2]=c}if(!e){break o}if(!p[b+24>>2]){Y(p[b+28>>2]);p[b+28>>2]=0}if(Ga(p[p[a+4>>2]+56>>2],e)){break o}f=0;break k;case 5:f=0;c=ga(b+16|0,160);if(!oa(p[d+56>>2],c,p[1378]>>>3|0)){break k}if(!xa(p[p[a+4>>2]+56>>2],b+152|0,p[1379])){break k}if(!Z(p[p[a+4>>2]+56>>2],b+188|0,p[1380])){break k}p[b+160>>2]=p[b+188>>2]!=0;if(!fb(p[p[a+4>>2]+56>>2],p[1381])){break k}if(!Z(p[p[a+4>>2]+56>>2],b+188|0,p[1382])){break k}c=p[b+188>>2];p[b+164>>2]=c;if(!c){break o}c=ra(c,32);p[b+168>>2]=c;if(!c){break n}i=p[1371];if(!xa(p[p[a+4>>2]+56>>2],c,i)){break k}k=p[1373]>>>3|0;l=p[1370];o=p[1369];j=p[1368];r=p[1377];u=p[1376];w=p[1375];x=p[1374];y=p[1372];e=0;while(1){if(!Z(p[p[a+4>>2]+56>>2],b+188|0,y)){break k}h=(e<<5)+c|0;n[h+8|0]=p[b+188>>2];if(!oa(p[p[a+4>>2]+56>>2],h+9|0,k)){break k}if(!Z(p[p[a+4>>2]+56>>2],b+188|0,x)){break k}n[h+22|0]=q[h+22|0]&254|n[b+188|0]&1;if(!Z(p[p[a+4>>2]+56>>2],b+188|0,w)){break k}n[h+22|0]=q[b+188|0]<<1&2|q[h+22|0]&253;if(!fb(p[p[a+4>>2]+56>>2],u)){break k}if(!Z(p[p[a+4>>2]+56>>2],b+188|0,r)){break k}c=p[b+188>>2];n[h+23|0]=c;z:{c=c&255;if(!c){break z}d=ra(c,16);p[h+24>>2]=d;A:{if(d){if(!q[h+23|0]){break z}if(!xa(p[p[a+4>>2]+56>>2],d,j)){break k}c=0;break A}p[p[a>>2]>>2]=8;break k}while(1){if(!Z(p[p[a+4>>2]+56>>2],b+188|0,o)){break k}n[((c<<4)+d|0)+8|0]=p[b+188>>2];if(!fb(p[p[a+4>>2]+56>>2],l)){break k}c=c+1|0;if(c>>>0>=q[h+23|0]){break z}d=p[h+24>>2];if(xa(p[p[a+4>>2]+56>>2],d+(c<<4)|0,j)){continue}break}break k}e=e+1|0;if(e>>>0>=s[b+164>>2]){break o}c=p[b+168>>2];if(xa(p[p[a+4>>2]+56>>2],c+(e<<5)|0,i)){continue}break}break k;case 6:B:{if(!Z(p[d+56>>2],b+188|0,p[1383])){break B}p[b+16>>2]=p[b+188>>2];if(!Z(p[p[a+4>>2]+56>>2],b+188|0,p[1384])){break B}C:{c=p[b+188>>2];D:{if((c|0)==-1){p[b+20>>2]=0;break D}d=ea(c+1|0);p[b+20>>2]=d;if(d){break C}}p[p[a>>2]>>2]=8;f=0;break k}if(c){if(!oa(p[p[a+4>>2]+56>>2],d,c)){break B}d=p[b+20>>2];c=p[b+188>>2]}else{c=0}n[c+d|0]=0;if(!Z(p[p[a+4>>2]+56>>2],b+188|0,p[1385])){break B}E:{c=p[b+188>>2];F:{if((c|0)==-1){p[b+24>>2]=0;break F}d=ea(c+1|0);p[b+24>>2]=d;if(d){break E}}p[p[a>>2]>>2]=8;f=0;break k}if(c){if(!oa(p[p[a+4>>2]+56>>2],d,c)){break B}d=p[b+24>>2];c=p[b+188>>2]}else{c=0}n[c+d|0]=0;if(!Z(p[p[a+4>>2]+56>>2],b+28|0,p[1386])){break B}if(!Z(p[p[a+4>>2]+56>>2],b+32|0,p[1387])){break B}if(!Z(p[p[a+4>>2]+56>>2],b+36|0,p[1388])){break B}if(!Z(p[p[a+4>>2]+56>>2],b+40|0,p[1389])){break B}if(!Z(p[p[a+4>>2]+56>>2],b+44|0,p[1390])){break B}c=p[b+44>>2];d=ea(c?c:1);p[b+48>>2]=d;if(!d){p[p[a>>2]>>2]=8;f=0;break k}if(!c){break o}if(oa(p[p[a+4>>2]+56>>2],d,c)){break o}}f=0;break k;case 0:case 3:break o;default:break q}}G:{if(e){c=ea(e);p[b+16>>2]=c;if(c){break G}p[p[a>>2]>>2]=8;f=0;break k}p[b+16>>2]=0;break o}if(oa(p[d+56>>2],c,e)){break o}f=0;break k}p[b+20>>2]=0}f=1;c=p[a+4>>2];if(p[c+3632>>2]){break k}d=p[c+28>>2];if(!d){break k}m[d](a,b,p[c+48>>2]);break k}p[p[a>>2]>>2]=8;break k}p[b+24>>2]=0;p[p[a>>2]>>2]=8;break k}p[b+24>>2]=c;f=0}H:{I:{switch(p[b+180>>2]+ -1|0){case 1:b=p[b+20>>2];if(!b){break H}Y(b);break H;case 3:c=p[b+20>>2];if(c){Y(c)}d=p[b+24>>2];if(d){c=0;while(1){e=p[(p[b+28>>2]+(c<<3)|0)+4>>2];if(e){Y(e);d=p[b+24>>2]}c=c+1|0;if(c>>>0<d>>>0){continue}break}}b=p[b+28>>2];if(!b){break H}Y(b);break H;case 4:d=p[b+164>>2];if(d){c=0;while(1){e=p[(p[b+168>>2]+(c<<5)|0)+24>>2];if(e){Y(e);d=p[b+164>>2]}c=c+1|0;if(c>>>0<d>>>0){continue}break}}b=p[b+168>>2];if(!b){break H}Y(b);break H;case 5:c=p[b+20>>2];if(c){Y(c)}c=p[b+24>>2];if(c){Y(c)}b=p[b+48>>2];if(!b){break H}Y(b);break H;case 0:break H;default:break I}}b=p[b+16>>2];if(!b){break H}Y(b)}if(!f){break b}}c=1;if(!t){break a}J:{K:{d=p[a+4>>2];if(p[d>>2]){break K}e=p[d+12>>2];if(!e){break K}b=d+6136|0;if(m[e](a,b,p[d+48>>2])|q[p[p[a+4>>2]+56>>2]+20|0]&7){break K}e=p[b>>2];d=p[p[a+4>>2]+56>>2];d=((p[d+8>>2]-p[d+16>>2]<<5)+(p[d+12>>2]<<3)|0)-p[d+20>>2]>>>3|0;f=p[b+4>>2]-(e>>>0<d>>>0)|0;p[b>>2]=e-d;p[b+4>>2]=f;break J}b=p[a+4>>2];p[b+6136>>2]=0;p[b+6140>>2]=0}p[p[a>>2]>>2]=2;break a}p[p[a>>2]>>2]=8}c=0}O=g+192|0;return c}function Nb(a){a=a|0;var b=0,c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,t=0,u=0,w=0,x=0;f=O-32|0;O=f;a:{if(!a){break a}b:{c:{d=p[a>>2];c=p[d>>2];switch(c|0){case 1:break a;case 0:break c;default:break b}}b=p[a+4>>2];if(p[b+11848>>2]){break b}b=p[b+7052>>2];if(!b){break b}e=p[d+36>>2];p[d+36>>2]=b;i=!Ra(a,(b|0)!=(e|0),1);d=p[a>>2]}if(p[d+12>>2]){b=p[a+4>>2];_b(b+6928|0,b+7060|0)}c=p[a+4>>2];d:{if(p[c+11848>>2]){e=i;break d}d=p[a>>2];e:{if(p[d>>2]){break e}t=p[c+7268>>2];if(t){f:{if(p[c+7260>>2]){k=p[c+6900>>2];u=p[c+6896>>2];b=c+6920|0;h=p[b>>2];b=p[b+4>>2];if((m[t](a,0,0,p[c+7288>>2])|0)==2){break f}p[f>>2]=0;p[f+4>>2]=0;p[f+8>>2]=0;p[f+12>>2]=0;e=p[a>>2];d=p[e+608>>2];w=p[e+612>>2];e=p[a+4>>2];g:{if(!mb(a,d,w,f,p[e+7268>>2],p[e+7264>>2],p[e+7288>>2])){break g}t=p[1357]+p[1356]|0;l=p[1362]+(p[1361]+(p[1360]+(p[1359]+(t+p[1358]|0)|0)|0)|0)|0;e=l+p[1363]>>>3|0;if(e+33>>>0>s[f+12>>2]){p[p[a>>2]>>2]=2;Ba(f);break f}g=c+6936|0;j=q[g+4|0]|q[g+5|0]<<8|(q[g+6|0]<<16|q[g+7|0]<<24);e=e+p[f+8>>2]|0;d=e;g=q[g|0]|q[g+1|0]<<8|(q[g+2|0]<<16|q[g+3|0]<<24);n[d+25|0]=g;n[d+26|0]=g>>>8;n[d+27|0]=g>>>16;n[d+28|0]=g>>>24;n[d+29|0]=j;n[d+30|0]=j>>>8;n[d+31|0]=j>>>16;n[d+32|0]=j>>>24;d=c+6928|0;g=q[d+4|0]|q[d+5|0]<<8|(q[d+6|0]<<16|q[d+7|0]<<24);d=q[d|0]|q[d+1|0]<<8|(q[d+2|0]<<16|q[d+3|0]<<24);n[e+17|0]=d;n[e+18|0]=d>>>8;n[e+19|0]=d>>>16;n[e+20|0]=d>>>24;n[e+21|0]=g;n[e+22|0]=g>>>8;n[e+23|0]=g>>>16;n[e+24|0]=g>>>24;e=l+ -4>>>3|0;if(e+22>>>0>s[f+12>>2]){p[p[a>>2]>>2]=2;Ba(f);break f}g=e+p[f+8>>2]|0;n[g+21|0]=h;d=h;n[g+20|0]=(b&255)<<24|d>>>8;n[g+19|0]=(b&65535)<<16|d>>>16;n[g+18|0]=(b&16777215)<<8|d>>>24;n[g+17|0]=q[g+17|0]&240|b&15;b=t>>>3|0;if(b+23>>>0>s[f+12>>2]){p[p[a>>2]>>2]=2;Ba(f);break f}b=b+p[f+8>>2]|0;n[b+22|0]=k;n[b+21|0]=k>>>8;n[b+20|0]=k>>>16;n[b+19|0]=u;n[b+18|0]=u>>>8;n[b+17|0]=u>>>16;b=p[a>>2];e=p[b+608>>2];d=p[b+612>>2];b=p[a+4>>2];b=lb(a,e,d,f,p[b+7268>>2],p[b+7276>>2],p[b+7288>>2]);Ba(f);if(!b){break f}b=p[p[a+4>>2]+7048>>2];if(!b|!p[b>>2]){break f}e=p[a>>2];if(!(p[e+616>>2]|p[e+620>>2])){break f}Vb(b);p[f>>2]=0;p[f+4>>2]=0;p[f+8>>2]=0;p[f+12>>2]=0;b=p[a>>2];e=p[b+616>>2];d=p[b+620>>2];b=p[a+4>>2];if(!mb(a,e,d,f,p[b+7268>>2],p[b+7264>>2],p[b+7288>>2])){break g}e=p[a+4>>2];b=p[e+7048>>2];h=p[b>>2];if(p[f+12>>2]!=(v(h,18)+4|0)){p[p[a>>2]>>2]=2;Ba(f);break f}if(h){c=p[f+8>>2]+4|0;d=0;while(1){h=p[b+4>>2]+v(d,24)|0;g=p[h>>2];b=p[h+4>>2];j=p[h+8>>2];e=p[h+12>>2];h=p[h+16>>2];n[c+17|0]=h;n[c+15|0]=j;n[c+7|0]=g;n[c+16|0]=h>>>8;n[c+14|0]=(e&255)<<24|j>>>8;n[c+13|0]=(e&65535)<<16|j>>>16;n[c+12|0]=(e&16777215)<<8|j>>>24;n[c+11|0]=e;n[c+10|0]=e>>>8;n[c+9|0]=e>>>16;n[c+8|0]=e>>>24;n[c+6|0]=(b&255)<<24|g>>>8;n[c+5|0]=(b&65535)<<16|g>>>16;n[c+4|0]=(b&16777215)<<8|g>>>24;n[c+3|0]=b;n[c+2|0]=b>>>8;n[c+1|0]=b>>>16;n[c|0]=b>>>24;c=c+18|0;d=d+1|0;e=p[a+4>>2];b=p[e+7048>>2];if(d>>>0<s[b>>2]){continue}break}}b=p[a>>2];lb(a,p[b+616>>2],p[b+620>>2],f,p[e+7268>>2],p[e+7276>>2],p[e+7288>>2])}Ba(f);break f}u=p[c+6912>>2];j=p[c+6900>>2];k=p[c+6896>>2];b=c+6920|0;e=p[b>>2];b=p[b+4>>2];h:{i:{w=a;g=p[d+612>>2];l=p[1357]+p[1356]|0;x=p[1362]+(p[1361]+(p[1360]+(p[1359]+(l+p[1358]|0)|0)|0)|0)|0;h=(x+p[1363]>>>3|0)+4|0;d=h+p[d+608>>2]|0;if(d>>>0<h>>>0){g=g+1|0}switch(m[t](w,d,g,p[c+7288>>2])|0){case 0:break h;case 1:break i;default:break f}}p[p[a>>2]>>2]=5;break f}h=p[a+4>>2];if(m[p[h+7276>>2]](a,c+6928|0,16,0,0,p[h+7288>>2])){p[p[a>>2]>>2]=5;break f}n[f+4|0]=e;n[f+3|0]=(b&255)<<24|e>>>8;n[f+2|0]=(b&65535)<<16|e>>>16;n[f+1|0]=(b&16777215)<<8|e>>>24;n[f|0]=(b&15|u<<4)+240;e=p[a+4>>2];j:{k:{d=(x+ -4>>>3|0)+4|0;b=p[a>>2];h=d+p[b+608>>2]|0;b=p[b+612>>2];switch(m[p[e+7268>>2]](a,h,h>>>0<d>>>0?b+1|0:b,p[e+7288>>2])|0){case 0:break j;case 1:break k;default:break f}}p[p[a>>2]>>2]=5;break f}b=p[a+4>>2];if(m[p[b+7276>>2]](a,f,5,0,0,p[b+7288>>2])){p[p[a>>2]>>2]=5;break f}n[f+5|0]=j;n[f+4|0]=j>>>8;n[f+3|0]=j>>>16;n[f+2|0]=k;n[f+1|0]=k>>>8;n[f|0]=k>>>16;b=p[a+4>>2];l:{m:{d=(l>>>3|0)+4|0;h=p[a>>2];e=d+p[h+608>>2]|0;k=p[h+612>>2];switch(m[p[b+7268>>2]](a,e,e>>>0<d>>>0?k+1|0:k,p[b+7288>>2])|0){case 0:break l;case 1:break m;default:break f}}p[p[a>>2]>>2]=5;break f}b=p[a+4>>2];if(m[p[b+7276>>2]](a,f,6,0,0,p[b+7288>>2])){p[p[a>>2]>>2]=5;break f}b=p[p[a+4>>2]+7048>>2];if(!b|!p[b>>2]){break f}e=p[a>>2];if(!(p[e+616>>2]|p[e+620>>2])){break f}Vb(b);b=p[a+4>>2];n:{o:{p:{h=p[a>>2];e=p[h+616>>2]+4|0;g=p[h+620>>2];switch(m[p[b+7268>>2]](a,e,e>>>0<4?g+1|0:g,p[b+7288>>2])|0){case 1:break o;case 0:break p;default:break f}}d=p[a+4>>2];c=p[d+7048>>2];if(!p[c>>2]){break f}e=0;break n}p[p[a>>2]>>2]=5;break f}while(1){q:{t=0;u=v(e,24);g=u+p[c+4>>2]|0;b=p[g+4>>2];j=p[g>>2];l=j<<24|j<<8&16711680;k=b<<24|j>>>8;g=b<<8|j>>>24;l=k&65280|g&255|l;p[f>>2]=((b&255)<<24|j>>>8)&-16777216|((b&16777215)<<8|j>>>24)&16711680|(b>>>8&65280|b>>>24)|t;p[f+4>>2]=l;g=u+p[c+4>>2]|0;b=p[g+12>>2];j=p[g+8>>2];l=j<<24|j<<8&16711680;k=b<<24|j>>>8;g=b<<8|j>>>24;l=k&65280|g&255|l;p[f+8>>2]=((b&255)<<24|j>>>8)&-16777216|((b&16777215)<<8|j>>>24)&16711680|(b>>>8&65280|b>>>24)|t;p[f+12>>2]=l;b=r[(u+p[c+4>>2]|0)+16>>1];o[f+16>>1]=(b<<24|b<<8&16711680)>>>16;if(m[p[d+7276>>2]](a,f,18,0,0,p[d+7288>>2])){break q}e=e+1|0;d=p[a+4>>2];c=p[d+7048>>2];if(e>>>0<s[c>>2]){continue}break f}break}p[p[a>>2]>>2]=5}c=p[a+4>>2];d=p[a>>2];i=p[d>>2]?1:i}b=p[c+7280>>2];if(!b){break e}m[b](a,c+6872|0,p[c+7288>>2]);d=p[a>>2]}if(!p[d+4>>2]){e=i;break d}b=p[p[a+4>>2]+11752>>2];if(!b){e=i;break d}if(bb(b)){e=i;break d}e=1;if(i){break d}p[p[a>>2]>>2]=4}c=p[a+4>>2];b=p[c+7296>>2];if(b){if((b|0)!=p[1896]){Eb(b);c=p[a+4>>2]}p[c+7296>>2]=0}if(p[c+7260>>2]){ub(p[a>>2]+640|0)}c=p[a>>2];b=p[c+600>>2];if(b){Y(b);c=p[a>>2];b=c;p[b+600>>2]=0;p[b+604>>2]=0}if(p[c+24>>2]){i=0;while(1){b=p[a+4>>2];h=i<<2;d=p[(b+h|0)+7328>>2];if(d){Y(d);p[(h+p[a+4>>2]|0)+7328>>2]=0;b=p[a+4>>2]}b=p[(b+h|0)+7368>>2];if(b){Y(b);p[(h+p[a+4>>2]|0)+7368>>2]=0}i=i+1|0;if(i>>>0<s[p[a>>2]+24>>2]){continue}break}}c=p[a+4>>2];b=p[c+7360>>2];if(b){Y(b);p[p[a+4>>2]+7360>>2]=0;c=p[a+4>>2]}b=p[c+7400>>2];if(b){Y(b);p[p[a+4>>2]+7400>>2]=0;c=p[a+4>>2]}b=p[c+7364>>2];if(b){Y(b);p[p[a+4>>2]+7364>>2]=0;c=p[a+4>>2]}b=p[c+7404>>2];if(b){Y(b);p[p[a+4>>2]+7404>>2]=0;c=p[a+4>>2]}d=p[a>>2];if(p[d+40>>2]){i=0;while(1){b=i<<2;h=p[(b+c|0)+7408>>2];if(h){Y(h);p[(b+p[a+4>>2]|0)+7408>>2]=0;c=p[a+4>>2];d=p[a>>2]}i=i+1|0;if(i>>>0<s[d+40>>2]){continue}break}}b=p[c+7536>>2];if(b){Y(b);c=p[a+4>>2];p[c+7536>>2]=0;d=p[a>>2]}if(p[d+24>>2]){d=0;while(1){b=d<<3;i=p[(b+c|0)+7540>>2];if(i){Y(i);p[(b+p[a+4>>2]|0)+7540>>2]=0;c=p[a+4>>2]}i=p[(b+c|0)+7544>>2];if(i){Y(i);p[(b+p[a+4>>2]|0)+7544>>2]=0;c=p[a+4>>2]}d=d+1|0;if(d>>>0<s[p[a>>2]+24>>2]){continue}break}}b=p[c+7604>>2];if(b){Y(b);p[p[a+4>>2]+7604>>2]=0;c=p[a+4>>2]}b=p[c+7608>>2];if(b){Y(b);p[p[a+4>>2]+7608>>2]=0;c=p[a+4>>2]}b=p[c+7612>>2];if(b){Y(b);p[p[a+4>>2]+7612>>2]=0;c=p[a+4>>2]}b=p[c+7616>>2];if(b){Y(b);p[p[a+4>>2]+7616>>2]=0;c=p[a+4>>2]}b=p[c+7620>>2];if(b){Y(b);c=p[a+4>>2];p[c+7620>>2]=0}b=p[c+7624>>2];if(b){Y(b);c=p[a+4>>2];p[c+7624>>2]=0}i=p[a>>2];if(!(!p[i+4>>2]|!p[i+24>>2])){d=0;while(1){b=d<<2;h=p[(b+c|0)+11764>>2];if(h){Y(h);p[(b+p[a+4>>2]|0)+11764>>2]=0;c=p[a+4>>2];i=p[a>>2]}d=d+1|0;if(d>>>0<s[i+24>>2]){continue}break}}ve(p[c+6856>>2]);b=p[a>>2];p[b+44>>2]=13;p[b+48>>2]=1056964608;p[b+36>>2]=0;p[b+40>>2]=1;p[b+28>>2]=16;p[b+32>>2]=44100;p[b+20>>2]=0;p[b+24>>2]=2;p[b+12>>2]=1;p[b+16>>2]=0;p[b+4>>2]=0;p[b+8>>2]=1;h=p[a>>2];b=h;p[b+592>>2]=0;p[b+596>>2]=0;p[b+556>>2]=0;p[b+560>>2]=0;p[b+564>>2]=0;p[b+568>>2]=0;p[b+572>>2]=0;p[b+576>>2]=0;p[b+580>>2]=0;p[b+584>>2]=0;p[b+600>>2]=0;p[b+604>>2]=0;b=p[a+4>>2];p[b+7248>>2]=0;p[b+7252>>2]=0;p[b+7048>>2]=0;i=b+7256|0;p[i>>2]=0;p[i+4>>2]=0;i=b+7264|0;p[i>>2]=0;p[i+4>>2]=0;i=b+7272|0;p[i>>2]=0;p[i+4>>2]=0;i=b+7280|0;p[i>>2]=0;p[i+4>>2]=0;p[b+7288>>2]=0;p[h+632>>2]=0;p[h+636>>2]=0;c=p[a>>2];r:{if(p[c>>2]!=1){break r}p[c+16>>2]=1;p[c+20>>2]=0;ab(a,10777);c=p[a>>2];if(p[c>>2]!=1){break r}p[c+576>>2]=0;p[c+580>>2]=5;p[c+564>>2]=0;p[c+568>>2]=0;p[c+556>>2]=8;p[c+560>>2]=0}if(!e){p[c>>2]=1}c=!e}O=f+32|0;return c|0}function $b(a,b,c,d,e){var f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,r=0;Fe(e,0,c,0);a:{if(R){break a}h=v(c,e);Fe(d,0,h,0);if(R){break a}g=p[a+88>>2];l=v(d,h);b:{if(s[a+92>>2]>=l>>>0){f=g;break b}f=fa(g,l);c:{if(!f){Y(g);f=ea(l);p[a+88>>2]=f;if(f){break c}p[a+92>>2]=0;return 0}p[a+88>>2]=f}p[a+92>>2]=l}d:{e:{f:{g:{h:{i:{j:{k:{l:{m:{n:{o:{g=v(e,100)+c|0;if((g|0)<=300){p:{switch(g+ -101|0){case 3:break h;case 5:break i;case 7:break j;case 2:case 4:case 6:break e;case 0:break f;case 1:break g;default:break p}}switch(g+ -201|0){case 0:break k;case 1:break l;case 3:break m;case 5:break n;case 7:break o;default:break e}}q:{r:{s:{switch(g+ -401|0){default:switch(g+ -301|0){case 0:break q;case 1:break r;default:break e};case 7:if(!d){break d}r=p[b+28>>2];i=p[b+24>>2];m=p[b+20>>2];h=p[b+16>>2];k=p[b+12>>2];g=p[b+8>>2];e=p[b+4>>2];b=p[b>>2];c=0;while(1){j=c<<2;p[f>>2]=p[j+b>>2];p[f+4>>2]=p[e+j>>2];p[f+8>>2]=p[g+j>>2];p[f+12>>2]=p[k+j>>2];p[f+16>>2]=p[h+j>>2];p[f+20>>2]=p[j+m>>2];p[f+24>>2]=p[i+j>>2];p[f+28>>2]=p[j+r>>2];f=f+32|0;c=c+1|0;if((d|0)!=(c|0)){continue}break}break d;case 5:if(!d){break d}m=p[b+20>>2];h=p[b+16>>2];k=p[b+12>>2];g=p[b+8>>2];e=p[b+4>>2];b=p[b>>2];c=0;while(1){i=c<<2;p[f>>2]=p[i+b>>2];p[f+4>>2]=p[e+i>>2];p[f+8>>2]=p[g+i>>2];p[f+12>>2]=p[i+k>>2];p[f+16>>2]=p[h+i>>2];p[f+20>>2]=p[i+m>>2];f=f+24|0;c=c+1|0;if((d|0)!=(c|0)){continue}break}break d;case 3:if(!d){break d}k=p[b+12>>2];g=p[b+8>>2];e=p[b+4>>2];b=p[b>>2];c=0;while(1){h=c<<2;p[f>>2]=p[h+b>>2];p[f+4>>2]=p[e+h>>2];p[f+8>>2]=p[g+h>>2];p[f+12>>2]=p[h+k>>2];f=f+16|0;c=c+1|0;if((d|0)!=(c|0)){continue}break}break d;case 1:if(!d){break d}g=p[b+4>>2];e=p[b>>2];b=0;while(1){c=b<<2;p[f>>2]=p[c+e>>2];p[f+4>>2]=p[c+g>>2];f=f+8|0;b=b+1|0;if((d|0)!=(b|0)){continue}break}break d;case 0:break s;case 2:case 4:case 6:break e}}if(!d){break d}c=p[b>>2];b=0;while(1){p[f>>2]=p[c+(b<<2)>>2];f=f+4|0;b=b+1|0;if((d|0)!=(b|0)){continue}break}break d}if(!d){break d}c=0;while(1){e=c<<2;g=p[e+p[b>>2]>>2];n[f|0]=g;n[f+2|0]=g>>>16;n[f+1|0]=g>>>8;e=p[e+p[b+4>>2]>>2];n[f+3|0]=e;n[f+5|0]=e>>>16;n[f+4|0]=e>>>8;f=f+6|0;c=c+1|0;if((d|0)!=(c|0)){continue}break}break d}if(!d){break d}c=0;while(1){e=p[p[b>>2]+(c<<2)>>2];n[f|0]=e;n[f+2|0]=e>>>16;n[f+1|0]=e>>>8;f=f+3|0;c=c+1|0;if((d|0)!=(c|0)){continue}break}break d}if(!d){break d}r=p[b+28>>2];i=p[b+24>>2];m=p[b+20>>2];h=p[b+16>>2];k=p[b+12>>2];g=p[b+8>>2];e=p[b+4>>2];b=p[b>>2];c=0;while(1){j=c<<2;o[f>>1]=p[j+b>>2];o[f+2>>1]=p[e+j>>2];o[f+4>>1]=p[g+j>>2];o[f+6>>1]=p[k+j>>2];o[f+8>>1]=p[h+j>>2];o[f+10>>1]=p[j+m>>2];o[f+12>>1]=p[i+j>>2];o[f+14>>1]=p[j+r>>2];f=f+16|0;c=c+1|0;if((d|0)!=(c|0)){continue}break}break d}if(!d){break d}m=p[b+20>>2];h=p[b+16>>2];k=p[b+12>>2];g=p[b+8>>2];e=p[b+4>>2];b=p[b>>2];c=0;while(1){i=c<<2;o[f>>1]=p[i+b>>2];o[f+2>>1]=p[e+i>>2];o[f+4>>1]=p[g+i>>2];o[f+6>>1]=p[i+k>>2];o[f+8>>1]=p[h+i>>2];o[f+10>>1]=p[i+m>>2];f=f+12|0;c=c+1|0;if((d|0)!=(c|0)){continue}break}break d}if(!d){break d}k=p[b+12>>2];g=p[b+8>>2];e=p[b+4>>2];b=p[b>>2];c=0;while(1){h=c<<2;o[f>>1]=p[h+b>>2];o[f+2>>1]=p[e+h>>2];o[f+4>>1]=p[g+h>>2];o[f+6>>1]=p[h+k>>2];f=f+8|0;c=c+1|0;if((d|0)!=(c|0)){continue}break}break d}if(!d){break d}g=p[b+4>>2];e=p[b>>2];b=0;while(1){c=b<<2;o[f>>1]=p[c+e>>2];o[f+2>>1]=p[c+g>>2];f=f+4|0;b=b+1|0;if((d|0)!=(b|0)){continue}break}break d}if(!d){break d}c=p[b>>2];b=0;while(1){o[f>>1]=p[c+(b<<2)>>2];f=f+2|0;b=b+1|0;if((d|0)!=(b|0)){continue}break}break d}if(!d){break d}e=0;while(1){c=e<<2;n[f|0]=p[c+p[b>>2]>>2];n[f+1|0]=p[c+p[b+4>>2]>>2];n[f+2|0]=p[c+p[b+8>>2]>>2];n[f+3|0]=p[c+p[b+12>>2]>>2];n[f+4|0]=p[c+p[b+16>>2]>>2];n[f+5|0]=p[c+p[b+20>>2]>>2];n[f+6|0]=p[c+p[b+24>>2]>>2];n[f+7|0]=p[c+p[b+28>>2]>>2];f=f+8|0;e=e+1|0;if((e|0)!=(d|0)){continue}break}break d}if(!d){break d}e=0;while(1){c=e<<2;n[f|0]=p[c+p[b>>2]>>2];n[f+1|0]=p[c+p[b+4>>2]>>2];n[f+2|0]=p[c+p[b+8>>2]>>2];n[f+3|0]=p[c+p[b+12>>2]>>2];n[f+4|0]=p[c+p[b+16>>2]>>2];n[f+5|0]=p[c+p[b+20>>2]>>2];f=f+6|0;e=e+1|0;if((e|0)!=(d|0)){continue}break}break d}if(!d){break d}e=0;while(1){c=e<<2;n[f|0]=p[c+p[b>>2]>>2];n[f+1|0]=p[c+p[b+4>>2]>>2];n[f+2|0]=p[c+p[b+8>>2]>>2];n[f+3|0]=p[c+p[b+12>>2]>>2];f=f+4|0;e=e+1|0;if((e|0)!=(d|0)){continue}break}break d}if(!d){break d}c=0;while(1){e=c<<2;n[f|0]=p[e+p[b>>2]>>2];n[f+1|0]=p[e+p[b+4>>2]>>2];f=f+2|0;c=c+1|0;if((d|0)!=(c|0)){continue}break}break d}if(!d){break d}c=0;while(1){n[f|0]=p[p[b>>2]+(c<<2)>>2];f=f+1|0;c=c+1|0;if((d|0)!=(c|0)){continue}break}break d}t:{switch(e+ -1|0){case 3:if(!c|!d){break d}g=0;while(1){e=0;while(1){p[f>>2]=p[p[(e<<2)+b>>2]+(g<<2)>>2];f=f+4|0;e=e+1|0;if((e|0)!=(c|0)){continue}break}g=g+1|0;if((g|0)!=(d|0)){continue}break}break d;case 2:if(!c|!d){break d}while(1){e=0;while(1){g=p[p[(e<<2)+b>>2]+(k<<2)>>2];n[f|0]=g;n[f+2|0]=g>>>16;n[f+1|0]=g>>>8;f=f+3|0;e=e+1|0;if((e|0)!=(c|0)){continue}break}k=k+1|0;if((k|0)!=(d|0)){continue}break}break d;case 1:if(!c|!d){break d}g=0;while(1){e=0;while(1){o[f>>1]=p[p[(e<<2)+b>>2]+(g<<2)>>2];f=f+2|0;e=e+1|0;if((e|0)!=(c|0)){continue}break}g=g+1|0;if((g|0)!=(d|0)){continue}break}break d;case 0:break t;default:break d}}if(!c|!d){break d}g=0;while(1){e=0;while(1){n[f|0]=p[p[(e<<2)+b>>2]+(g<<2)>>2];f=f+1|0;e=e+1|0;if((e|0)!=(c|0)){continue}break}g=g+1|0;if((g|0)!=(d|0)){continue}break}}c=p[a+80>>2];b=c+l|0;p[a+80>>2]=b;d=p[a+88>>2];if(b>>>0<c>>>0){p[a+84>>2]=p[a+84>>2]+1}e=64-(c&63)|0;b=(a-e|0)- -64|0;u:{if(l>>>0<e>>>0){da(b,d,l);break u}da(b,d,e);c=a- -64|0;Ua(c,a);f=d+e|0;b=l-e|0;if(b>>>0>=64){while(1){e=q[f+4|0]|q[f+5|0]<<8|(q[f+6|0]<<16|q[f+7|0]<<24);d=q[f|0]|q[f+1|0]<<8|(q[f+2|0]<<16|q[f+3|0]<<24);n[a|0]=d;n[a+1|0]=d>>>8;n[a+2|0]=d>>>16;n[a+3|0]=d>>>24;n[a+4|0]=e;n[a+5|0]=e>>>8;n[a+6|0]=e>>>16;n[a+7|0]=e>>>24;e=q[f+60|0]|q[f+61|0]<<8|(q[f+62|0]<<16|q[f+63|0]<<24);d=q[f+56|0]|q[f+57|0]<<8|(q[f+58|0]<<16|q[f+59|0]<<24);n[a+56|0]=d;n[a+57|0]=d>>>8;n[a+58|0]=d>>>16;n[a+59|0]=d>>>24;n[a+60|0]=e;n[a+61|0]=e>>>8;n[a+62|0]=e>>>16;n[a+63|0]=e>>>24;e=q[f+52|0]|q[f+53|0]<<8|(q[f+54|0]<<16|q[f+55|0]<<24);d=q[f+48|0]|q[f+49|0]<<8|(q[f+50|0]<<16|q[f+51|0]<<24);n[a+48|0]=d;n[a+49|0]=d>>>8;n[a+50|0]=d>>>16;n[a+51|0]=d>>>24;n[a+52|0]=e;n[a+53|0]=e>>>8;n[a+54|0]=e>>>16;n[a+55|0]=e>>>24;e=q[f+44|0]|q[f+45|0]<<8|(q[f+46|0]<<16|q[f+47|0]<<24);d=q[f+40|0]|q[f+41|0]<<8|(q[f+42|0]<<16|q[f+43|0]<<24);n[a+40|0]=d;n[a+41|0]=d>>>8;n[a+42|0]=d>>>16;n[a+43|0]=d>>>24;n[a+44|0]=e;n[a+45|0]=e>>>8;n[a+46|0]=e>>>16;n[a+47|0]=e>>>24;e=q[f+36|0]|q[f+37|0]<<8|(q[f+38|0]<<16|q[f+39|0]<<24);d=q[f+32|0]|q[f+33|0]<<8|(q[f+34|0]<<16|q[f+35|0]<<24);n[a+32|0]=d;n[a+33|0]=d>>>8;n[a+34|0]=d>>>16;n[a+35|0]=d>>>24;n[a+36|0]=e;n[a+37|0]=e>>>8;n[a+38|0]=e>>>16;n[a+39|0]=e>>>24;e=q[f+28|0]|q[f+29|0]<<8|(q[f+30|0]<<16|q[f+31|0]<<24);d=q[f+24|0]|q[f+25|0]<<8|(q[f+26|0]<<16|q[f+27|0]<<24);n[a+24|0]=d;n[a+25|0]=d>>>8;n[a+26|0]=d>>>16;n[a+27|0]=d>>>24;n[a+28|0]=e;n[a+29|0]=e>>>8;n[a+30|0]=e>>>16;n[a+31|0]=e>>>24;e=q[f+20|0]|q[f+21|0]<<8|(q[f+22|0]<<16|q[f+23|0]<<24);d=q[f+16|0]|q[f+17|0]<<8|(q[f+18|0]<<16|q[f+19|0]<<24);n[a+16|0]=d;n[a+17|0]=d>>>8;n[a+18|0]=d>>>16;n[a+19|0]=d>>>24;n[a+20|0]=e;n[a+21|0]=e>>>8;n[a+22|0]=e>>>16;n[a+23|0]=e>>>24;e=q[f+12|0]|q[f+13|0]<<8|(q[f+14|0]<<16|q[f+15|0]<<24);d=q[f+8|0]|q[f+9|0]<<8|(q[f+10|0]<<16|q[f+11|0]<<24);n[a+8|0]=d;n[a+9|0]=d>>>8;n[a+10|0]=d>>>16;n[a+11|0]=d>>>24;n[a+12|0]=e;n[a+13|0]=e>>>8;n[a+14|0]=e>>>16;n[a+15|0]=e>>>24;Ua(c,a);f=f- -64|0;b=b+ -64|0;if(b>>>0>63){continue}break}}da(a,f,b)}f=1}return f}function _d(a,b,c,d,e,f){a=a|0;b=b|0;c=c|0;d=d|0;e=e|0;f=f|0;var g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0,q=0,r=0,s=0,t=0,u=0,w=0,x=0,y=0,z=0,A=0,B=0,C=0,D=0,E=0,F=0,G=0;a:{if(d>>>0>=13){if((b|0)<1){break a}s=d+ -13|0;while(1){B=0;C=0;z=0;A=0;x=0;y=0;u=0;w=0;t=0;q=0;m=0;k=0;o=0;j=0;n=0;h=0;r=0;l=0;i=0;d=0;b:{switch(s|0){case 19:B=v(p[((g<<2)+f|0)+ -128>>2],p[c+124>>2]);case 18:C=v(p[((g<<2)+f|0)+ -124>>2],p[c+120>>2])+B|0;case 17:z=v(p[((g<<2)+f|0)+ -120>>2],p[c+116>>2])+C|0;case 16:A=v(p[((g<<2)+f|0)+ -116>>2],p[c+112>>2])+z|0;case 15:x=v(p[((g<<2)+f|0)+ -112>>2],p[c+108>>2])+A|0;case 14:y=v(p[((g<<2)+f|0)+ -108>>2],p[c+104>>2])+x|0;case 13:u=v(p[((g<<2)+f|0)+ -104>>2],p[c+100>>2])+y|0;case 12:w=v(p[((g<<2)+f|0)+ -100>>2],p[c+96>>2])+u|0;case 11:t=v(p[((g<<2)+f|0)+ -96>>2],p[c+92>>2])+w|0;case 10:q=v(p[((g<<2)+f|0)+ -92>>2],p[c+88>>2])+t|0;case 9:m=v(p[((g<<2)+f|0)+ -88>>2],p[c+84>>2])+q|0;case 8:k=v(p[((g<<2)+f|0)+ -84>>2],p[c+80>>2])+m|0;case 7:o=v(p[((g<<2)+f|0)+ -80>>2],p[c+76>>2])+k|0;case 6:j=v(p[((g<<2)+f|0)+ -76>>2],p[c+72>>2])+o|0;case 5:n=v(p[((g<<2)+f|0)+ -72>>2],p[c+68>>2])+j|0;case 4:h=v(p[((g<<2)+f|0)+ -68>>2],p[c+64>>2])+n|0;case 3:r=v(p[((g<<2)+f|0)+ -64>>2],p[c+60>>2])+h|0;case 2:l=v(p[((g<<2)+f|0)+ -60>>2],p[c+56>>2])+r|0;case 1:i=v(p[((g<<2)+f|0)+ -56>>2],p[c+52>>2])+l|0;case 0:d=(g<<2)+f|0;d=((((((((((((v(p[d+ -52>>2],p[c+48>>2])+i|0)+v(p[d+ -48>>2],p[c+44>>2])|0)+v(p[d+ -44>>2],p[c+40>>2])|0)+v(p[d+ -40>>2],p[c+36>>2])|0)+v(p[d+ -36>>2],p[c+32>>2])|0)+v(p[d+ -32>>2],p[c+28>>2])|0)+v(p[d+ -28>>2],p[c+24>>2])|0)+v(p[d+ -24>>2],p[c+20>>2])|0)+v(p[d+ -20>>2],p[c+16>>2])|0)+v(p[d+ -16>>2],p[c+12>>2])|0)+v(p[d+ -12>>2],p[c+8>>2])|0)+v(p[d+ -8>>2],p[c+4>>2])|0)+v(p[d+ -4>>2],p[c>>2])|0;break;default:break b}}i=g<<2;p[i+f>>2]=p[a+i>>2]+(d>>e);g=g+1|0;if((g|0)!=(b|0)){continue}break}break a}if(d>>>0>=9){if(d>>>0>=11){if((d|0)!=12){if((b|0)<1){break a}g=p[f+ -4>>2];d=p[f+ -8>>2];i=p[f+ -12>>2];l=p[f+ -16>>2];r=p[f+ -20>>2];h=p[f+ -24>>2];n=p[f+ -28>>2];j=p[f+ -32>>2];o=p[f+ -36>>2];k=p[f+ -40>>2];m=p[f+ -44>>2];D=p[c>>2];E=p[c+4>>2];B=p[c+8>>2];C=p[c+12>>2];z=p[c+16>>2];A=p[c+20>>2];x=p[c+24>>2];y=p[c+28>>2];u=p[c+32>>2];w=p[c+36>>2];t=p[c+40>>2];c=0;while(1){s=k;m=v(k,w)+v(m,t)|0;k=o;m=m+v(u,k)|0;o=j;m=v(j,y)+m|0;j=n;m=m+v(x,j)|0;n=h;m=v(h,A)+m|0;h=r;m=m+v(z,h)|0;r=l;m=v(l,C)+m|0;l=i;q=v(i,B)+m|0;i=d;m=c<<2;q=v(d,E)+q|0;d=g;g=p[m+a>>2]+(q+v(D,d)>>e)|0;p[f+m>>2]=g;m=s;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}g=p[f+ -4>>2];d=p[f+ -8>>2];i=p[f+ -12>>2];l=p[f+ -16>>2];r=p[f+ -20>>2];h=p[f+ -24>>2];n=p[f+ -28>>2];j=p[f+ -32>>2];o=p[f+ -36>>2];k=p[f+ -40>>2];m=p[f+ -44>>2];q=p[f+ -48>>2];F=p[c>>2];G=p[c+4>>2];D=p[c+8>>2];E=p[c+12>>2];B=p[c+16>>2];C=p[c+20>>2];z=p[c+24>>2];A=p[c+28>>2];x=p[c+32>>2];y=p[c+36>>2];u=p[c+40>>2];w=p[c+44>>2];c=0;while(1){s=m;q=v(m,u)+v(q,w)|0;m=k;q=v(k,y)+q|0;k=o;q=q+v(x,k)|0;o=j;q=v(j,A)+q|0;j=n;q=q+v(z,j)|0;n=h;q=v(h,C)+q|0;h=r;q=q+v(B,h)|0;r=l;q=v(l,E)+q|0;l=i;t=v(i,D)+q|0;i=d;q=c<<2;t=v(d,G)+t|0;d=g;g=p[q+a>>2]+(t+v(F,d)>>e)|0;p[f+q>>2]=g;q=s;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((d|0)!=10){if((b|0)<1){break a}g=p[f+ -4>>2];d=p[f+ -8>>2];i=p[f+ -12>>2];l=p[f+ -16>>2];r=p[f+ -20>>2];h=p[f+ -24>>2];n=p[f+ -28>>2];j=p[f+ -32>>2];o=p[f+ -36>>2];z=p[c>>2];A=p[c+4>>2];x=p[c+8>>2];y=p[c+12>>2];u=p[c+16>>2];w=p[c+20>>2];t=p[c+24>>2];q=p[c+28>>2];s=p[c+32>>2];c=0;while(1){k=j;o=v(j,q)+v(o,s)|0;j=n;o=o+v(t,j)|0;n=h;o=v(h,w)+o|0;h=r;o=o+v(u,h)|0;r=l;o=v(l,y)+o|0;l=i;m=v(i,x)+o|0;i=d;o=c<<2;m=v(d,A)+m|0;d=g;g=p[o+a>>2]+(m+v(z,d)>>e)|0;p[f+o>>2]=g;o=k;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}g=p[f+ -4>>2];d=p[f+ -8>>2];i=p[f+ -12>>2];l=p[f+ -16>>2];r=p[f+ -20>>2];h=p[f+ -24>>2];n=p[f+ -28>>2];j=p[f+ -32>>2];o=p[f+ -36>>2];k=p[f+ -40>>2];B=p[c>>2];C=p[c+4>>2];z=p[c+8>>2];A=p[c+12>>2];x=p[c+16>>2];y=p[c+20>>2];u=p[c+24>>2];w=p[c+28>>2];t=p[c+32>>2];q=p[c+36>>2];c=0;while(1){m=o;k=v(t,m)+v(k,q)|0;o=j;k=v(j,w)+k|0;j=n;k=k+v(u,j)|0;n=h;k=v(h,y)+k|0;h=r;k=k+v(x,h)|0;r=l;k=v(l,A)+k|0;l=i;s=v(i,z)+k|0;i=d;k=c<<2;s=v(d,C)+s|0;d=g;g=p[k+a>>2]+(s+v(B,d)>>e)|0;p[f+k>>2]=g;k=m;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if(d>>>0>=5){if(d>>>0>=7){if((d|0)!=8){if((b|0)<1){break a}g=p[f+ -4>>2];d=p[f+ -8>>2];i=p[f+ -12>>2];l=p[f+ -16>>2];r=p[f+ -20>>2];h=p[f+ -24>>2];n=p[f+ -28>>2];u=p[c>>2];w=p[c+4>>2];t=p[c+8>>2];q=p[c+12>>2];s=p[c+16>>2];m=p[c+20>>2];k=p[c+24>>2];c=0;while(1){j=h;n=v(h,m)+v(k,n)|0;h=r;n=n+v(s,h)|0;r=l;n=v(l,q)+n|0;l=i;o=v(i,t)+n|0;i=d;n=c<<2;o=v(d,w)+o|0;d=g;g=p[n+a>>2]+(o+v(u,d)>>e)|0;p[f+n>>2]=g;n=j;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}g=p[f+ -4>>2];d=p[f+ -8>>2];i=p[f+ -12>>2];l=p[f+ -16>>2];r=p[f+ -20>>2];h=p[f+ -24>>2];n=p[f+ -28>>2];j=p[f+ -32>>2];x=p[c>>2];y=p[c+4>>2];u=p[c+8>>2];w=p[c+12>>2];t=p[c+16>>2];q=p[c+20>>2];s=p[c+24>>2];m=p[c+28>>2];c=0;while(1){o=n;j=v(s,n)+v(j,m)|0;n=h;j=v(h,q)+j|0;h=r;j=j+v(t,h)|0;r=l;j=v(l,w)+j|0;l=i;k=v(i,u)+j|0;i=d;j=c<<2;k=v(d,y)+k|0;d=g;g=p[j+a>>2]+(k+v(x,d)>>e)|0;p[f+j>>2]=g;j=o;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((d|0)!=6){if((b|0)<1){break a}g=p[f+ -4>>2];d=p[f+ -8>>2];i=p[f+ -12>>2];l=p[f+ -16>>2];r=p[f+ -20>>2];s=p[c>>2];m=p[c+4>>2];k=p[c+8>>2];o=p[c+12>>2];j=p[c+16>>2];c=0;while(1){h=l;r=v(o,h)+v(j,r)|0;l=i;n=v(i,k)+r|0;i=d;r=c<<2;n=v(d,m)+n|0;d=g;g=p[r+a>>2]+(n+v(s,d)>>e)|0;p[f+r>>2]=g;r=h;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}g=p[f+ -4>>2];d=p[f+ -8>>2];i=p[f+ -12>>2];l=p[f+ -16>>2];r=p[f+ -20>>2];h=p[f+ -24>>2];t=p[c>>2];q=p[c+4>>2];s=p[c+8>>2];m=p[c+12>>2];k=p[c+16>>2];o=p[c+20>>2];c=0;while(1){n=r;h=v(k,n)+v(h,o)|0;r=l;h=v(l,m)+h|0;l=i;j=v(i,s)+h|0;i=d;h=c<<2;j=v(d,q)+j|0;d=g;g=p[h+a>>2]+(j+v(t,d)>>e)|0;p[f+h>>2]=g;h=n;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if(d>>>0>=3){if((d|0)!=4){if((b|0)<1){break a}g=p[f+ -4>>2];d=p[f+ -8>>2];i=p[f+ -12>>2];j=p[c>>2];n=p[c+4>>2];h=p[c+8>>2];c=0;while(1){l=d;r=c<<2;i=v(d,n)+v(i,h)|0;d=g;g=p[r+a>>2]+(i+v(j,d)>>e)|0;p[f+r>>2]=g;i=l;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}g=p[f+ -4>>2];d=p[f+ -8>>2];i=p[f+ -12>>2];l=p[f+ -16>>2];k=p[c>>2];o=p[c+4>>2];j=p[c+8>>2];n=p[c+12>>2];c=0;while(1){r=i;h=v(i,j)+v(l,n)|0;i=d;l=c<<2;h=v(d,o)+h|0;d=g;g=p[l+a>>2]+(h+v(k,d)>>e)|0;p[f+l>>2]=g;l=r;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((d|0)!=2){if((b|0)<1){break a}g=p[f+ -4>>2];i=p[c>>2];c=0;while(1){d=c<<2;g=p[d+a>>2]+(v(g,i)>>e)|0;p[d+f>>2]=g;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}g=p[f+ -4>>2];d=p[f+ -8>>2];h=p[c>>2];r=p[c+4>>2];c=0;while(1){i=g;l=c<<2;g=p[l+a>>2]+(v(g,h)+v(d,r)>>e)|0;p[f+l>>2]=g;d=i;c=c+1|0;if((c|0)!=(b|0)){continue}break}}}function be(a,b,c,d,e,f){a=a|0;b=b|0;c=c|0;d=d|0;e=e|0;f=f|0;var g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0,q=0,r=0,s=0,t=0,u=0,w=0,x=0,y=0,z=0,A=0,B=0,C=0,D=0,E=0,F=0,G=0;a:{if(d>>>0>=13){if((b|0)<1){break a}B=d+ -13|0;while(1){s=0;w=0;u=0;y=0;x=0;A=0;z=0;C=0;t=0;r=0;q=0;o=0;n=0;m=0;l=0;k=0;j=0;i=0;h=0;d=0;b:{switch(B|0){case 19:s=v(p[((g<<2)+a|0)+ -128>>2],p[c+124>>2]);case 18:w=v(p[((g<<2)+a|0)+ -124>>2],p[c+120>>2])+s|0;case 17:u=v(p[((g<<2)+a|0)+ -120>>2],p[c+116>>2])+w|0;case 16:y=v(p[((g<<2)+a|0)+ -116>>2],p[c+112>>2])+u|0;case 15:x=v(p[((g<<2)+a|0)+ -112>>2],p[c+108>>2])+y|0;case 14:A=v(p[((g<<2)+a|0)+ -108>>2],p[c+104>>2])+x|0;case 13:z=v(p[((g<<2)+a|0)+ -104>>2],p[c+100>>2])+A|0;case 12:C=v(p[((g<<2)+a|0)+ -100>>2],p[c+96>>2])+z|0;case 11:t=v(p[((g<<2)+a|0)+ -96>>2],p[c+92>>2])+C|0;case 10:r=v(p[((g<<2)+a|0)+ -92>>2],p[c+88>>2])+t|0;case 9:q=v(p[((g<<2)+a|0)+ -88>>2],p[c+84>>2])+r|0;case 8:o=v(p[((g<<2)+a|0)+ -84>>2],p[c+80>>2])+q|0;case 7:n=v(p[((g<<2)+a|0)+ -80>>2],p[c+76>>2])+o|0;case 6:m=v(p[((g<<2)+a|0)+ -76>>2],p[c+72>>2])+n|0;case 5:l=v(p[((g<<2)+a|0)+ -72>>2],p[c+68>>2])+m|0;case 4:k=v(p[((g<<2)+a|0)+ -68>>2],p[c+64>>2])+l|0;case 3:j=v(p[((g<<2)+a|0)+ -64>>2],p[c+60>>2])+k|0;case 2:i=v(p[((g<<2)+a|0)+ -60>>2],p[c+56>>2])+j|0;case 1:h=v(p[((g<<2)+a|0)+ -56>>2],p[c+52>>2])+i|0;case 0:d=(g<<2)+a|0;d=((((((((((((v(p[d+ -52>>2],p[c+48>>2])+h|0)+v(p[d+ -48>>2],p[c+44>>2])|0)+v(p[d+ -44>>2],p[c+40>>2])|0)+v(p[d+ -40>>2],p[c+36>>2])|0)+v(p[d+ -36>>2],p[c+32>>2])|0)+v(p[d+ -32>>2],p[c+28>>2])|0)+v(p[d+ -28>>2],p[c+24>>2])|0)+v(p[d+ -24>>2],p[c+20>>2])|0)+v(p[d+ -20>>2],p[c+16>>2])|0)+v(p[d+ -16>>2],p[c+12>>2])|0)+v(p[d+ -12>>2],p[c+8>>2])|0)+v(p[d+ -8>>2],p[c+4>>2])|0)+v(p[d+ -4>>2],p[c>>2])|0;break;default:break b}}h=g<<2;p[h+f>>2]=p[a+h>>2]-(d>>e);g=g+1|0;if((g|0)!=(b|0)){continue}break}break a}if(d>>>0>=9){if(d>>>0>=11){if((d|0)!=12){if((b|0)<1){break a}q=p[a+ -4>>2];g=p[a+ -8>>2];d=p[a+ -12>>2];h=p[a+ -16>>2];i=p[a+ -20>>2];j=p[a+ -24>>2];k=p[a+ -28>>2];l=p[a+ -32>>2];m=p[a+ -36>>2];n=p[a+ -40>>2];r=p[a+ -44>>2];t=p[c>>2];s=p[c+4>>2];w=p[c+8>>2];u=p[c+12>>2];y=p[c+16>>2];x=p[c+20>>2];A=p[c+24>>2];z=p[c+28>>2];C=p[c+32>>2];B=p[c+36>>2];E=p[c+40>>2];c=0;while(1){o=n;n=m;m=l;l=k;k=j;j=i;i=h;h=d;d=g;g=q;D=c<<2;q=p[D+a>>2];p[f+D>>2]=q-((((((((((v(o,B)+v(r,E)|0)+v(n,C)|0)+v(m,z)|0)+v(l,A)|0)+v(k,x)|0)+v(j,y)|0)+v(i,u)|0)+v(h,w)|0)+v(d,s)|0)+v(g,t)>>e);r=o;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}r=p[a+ -4>>2];g=p[a+ -8>>2];d=p[a+ -12>>2];h=p[a+ -16>>2];i=p[a+ -20>>2];j=p[a+ -24>>2];k=p[a+ -28>>2];l=p[a+ -32>>2];m=p[a+ -36>>2];n=p[a+ -40>>2];o=p[a+ -44>>2];t=p[a+ -48>>2];s=p[c>>2];w=p[c+4>>2];u=p[c+8>>2];y=p[c+12>>2];x=p[c+16>>2];A=p[c+20>>2];z=p[c+24>>2];C=p[c+28>>2];B=p[c+32>>2];E=p[c+36>>2];D=p[c+40>>2];G=p[c+44>>2];c=0;while(1){q=o;o=n;n=m;m=l;l=k;k=j;j=i;i=h;h=d;d=g;g=r;F=c<<2;r=p[F+a>>2];p[f+F>>2]=r-(((((((((((v(q,D)+v(t,G)|0)+v(o,E)|0)+v(n,B)|0)+v(m,C)|0)+v(l,z)|0)+v(k,A)|0)+v(j,x)|0)+v(i,y)|0)+v(h,u)|0)+v(d,w)|0)+v(g,s)>>e);t=q;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((d|0)!=10){if((b|0)<1){break a}n=p[a+ -4>>2];g=p[a+ -8>>2];d=p[a+ -12>>2];h=p[a+ -16>>2];i=p[a+ -20>>2];j=p[a+ -24>>2];k=p[a+ -28>>2];l=p[a+ -32>>2];o=p[a+ -36>>2];r=p[c>>2];q=p[c+4>>2];t=p[c+8>>2];s=p[c+12>>2];w=p[c+16>>2];u=p[c+20>>2];y=p[c+24>>2];x=p[c+28>>2];A=p[c+32>>2];c=0;while(1){m=l;l=k;k=j;j=i;i=h;h=d;d=g;g=n;z=c<<2;n=p[z+a>>2];p[f+z>>2]=n-((((((((v(m,x)+v(o,A)|0)+v(l,y)|0)+v(k,u)|0)+v(j,w)|0)+v(i,s)|0)+v(h,t)|0)+v(d,q)|0)+v(g,r)>>e);o=m;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}o=p[a+ -4>>2];g=p[a+ -8>>2];d=p[a+ -12>>2];h=p[a+ -16>>2];i=p[a+ -20>>2];j=p[a+ -24>>2];k=p[a+ -28>>2];l=p[a+ -32>>2];m=p[a+ -36>>2];q=p[a+ -40>>2];r=p[c>>2];t=p[c+4>>2];s=p[c+8>>2];w=p[c+12>>2];u=p[c+16>>2];y=p[c+20>>2];x=p[c+24>>2];A=p[c+28>>2];z=p[c+32>>2];C=p[c+36>>2];c=0;while(1){n=m;m=l;l=k;k=j;j=i;i=h;h=d;d=g;g=o;B=c<<2;o=p[B+a>>2];p[f+B>>2]=o-(((((((((v(n,z)+v(q,C)|0)+v(m,A)|0)+v(l,x)|0)+v(k,y)|0)+v(j,u)|0)+v(i,w)|0)+v(h,s)|0)+v(d,t)|0)+v(g,r)>>e);q=n;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if(d>>>0>=5){if(d>>>0>=7){if((d|0)!=8){if((b|0)<1){break a}l=p[a+ -4>>2];g=p[a+ -8>>2];d=p[a+ -12>>2];h=p[a+ -16>>2];i=p[a+ -20>>2];j=p[a+ -24>>2];m=p[a+ -28>>2];n=p[c>>2];o=p[c+4>>2];r=p[c+8>>2];q=p[c+12>>2];t=p[c+16>>2];s=p[c+20>>2];w=p[c+24>>2];c=0;while(1){k=j;j=i;i=h;h=d;d=g;g=l;u=c<<2;l=p[u+a>>2];p[f+u>>2]=l-((((((v(k,s)+v(m,w)|0)+v(j,t)|0)+v(i,q)|0)+v(h,r)|0)+v(d,o)|0)+v(g,n)>>e);m=k;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}m=p[a+ -4>>2];g=p[a+ -8>>2];d=p[a+ -12>>2];h=p[a+ -16>>2];i=p[a+ -20>>2];j=p[a+ -24>>2];k=p[a+ -28>>2];n=p[a+ -32>>2];o=p[c>>2];r=p[c+4>>2];q=p[c+8>>2];t=p[c+12>>2];s=p[c+16>>2];w=p[c+20>>2];u=p[c+24>>2];y=p[c+28>>2];c=0;while(1){l=k;k=j;j=i;i=h;h=d;d=g;g=m;x=c<<2;m=p[x+a>>2];p[f+x>>2]=m-(((((((v(l,u)+v(n,y)|0)+v(k,w)|0)+v(j,s)|0)+v(i,t)|0)+v(h,q)|0)+v(d,r)|0)+v(g,o)>>e);n=l;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((d|0)!=6){if((b|0)<1){break a}j=p[a+ -4>>2];g=p[a+ -8>>2];d=p[a+ -12>>2];h=p[a+ -16>>2];k=p[a+ -20>>2];l=p[c>>2];m=p[c+4>>2];n=p[c+8>>2];o=p[c+12>>2];r=p[c+16>>2];c=0;while(1){i=h;h=d;d=g;g=j;q=c<<2;j=p[q+a>>2];p[f+q>>2]=j-((((v(i,o)+v(k,r)|0)+v(h,n)|0)+v(d,m)|0)+v(g,l)>>e);k=i;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}k=p[a+ -4>>2];g=p[a+ -8>>2];d=p[a+ -12>>2];h=p[a+ -16>>2];i=p[a+ -20>>2];l=p[a+ -24>>2];m=p[c>>2];n=p[c+4>>2];o=p[c+8>>2];r=p[c+12>>2];q=p[c+16>>2];t=p[c+20>>2];c=0;while(1){j=i;i=h;h=d;d=g;g=k;s=c<<2;k=p[s+a>>2];p[f+s>>2]=k-(((((v(j,q)+v(l,t)|0)+v(i,r)|0)+v(h,o)|0)+v(d,n)|0)+v(g,m)>>e);l=j;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if(d>>>0>=3){if((d|0)!=4){if((b|0)<1){break a}h=p[a+ -4>>2];g=p[a+ -8>>2];i=p[a+ -12>>2];j=p[c>>2];k=p[c+4>>2];l=p[c+8>>2];c=0;while(1){d=g;g=h;m=c<<2;h=p[m+a>>2];p[f+m>>2]=h-((v(d,k)+v(i,l)|0)+v(g,j)>>e);i=d;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}i=p[a+ -4>>2];g=p[a+ -8>>2];d=p[a+ -12>>2];j=p[a+ -16>>2];k=p[c>>2];l=p[c+4>>2];m=p[c+8>>2];n=p[c+12>>2];c=0;while(1){h=d;d=g;g=i;o=c<<2;i=p[o+a>>2];p[f+o>>2]=i-(((v(h,m)+v(j,n)|0)+v(d,l)|0)+v(g,k)>>e);j=h;c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((d|0)!=2){if((b|0)<1){break a}g=p[a+ -4>>2];d=p[c>>2];c=0;while(1){h=v(d,g);i=c<<2;g=p[i+a>>2];p[f+i>>2]=g-(h>>e);c=c+1|0;if((c|0)!=(b|0)){continue}break}break a}if((b|0)<1){break a}d=p[a+ -4>>2];h=p[a+ -8>>2];i=p[c>>2];j=p[c+4>>2];c=0;while(1){g=d;k=c<<2;d=p[k+a>>2];p[f+k>>2]=d-(v(g,i)+v(h,j)>>e);h=g;c=c+1|0;if((c|0)!=(b|0)){continue}break}}}function aa(a,b,c,d,e,f,g,h,i){var j=0,k=0,l=0,m=0,n=0,o=0,q=0,r=0,s=0,t=0,u=0,v=0,w=0,x=0,z=0,A=0,B=0,C=0,D=0,E=0,F=0,G=0,H=0,I=0,J=0,K=0,L=0,M=0,N=0,P=0,Q=0,S=0,T=0,U=0,V=0,W=0,X=0,Y=0;n=O-96|0;O=n;w=c;k=g;v=(k&131071)<<15|f>>>17;j=i&65535;r=j;o=h;k=h;B=k<<15|g>>>17;q=(e^i)&-2147483648;k=e&65535;m=k;u=d;E=k;k=j;C=(k&131071)<<15|h>>>17;F=i>>>16&32767;N=e>>>16&32767;a:{b:{if(N+ -1>>>0<=32765){j=0;if(F+ -1>>>0<32766){break b}}l=e&2147483647;j=l;k=d;if(!(!d&(j|0)==2147418112?!(b|c):(j|0)==2147418112&d>>>0<0|j>>>0<2147418112)){x=d;q=e|32768;break a}l=i&2147483647;e=l;d=h;if(!(!d&(e|0)==2147418112?!(f|g):(e|0)==2147418112&d>>>0<0|e>>>0<2147418112)){x=h;q=i|32768;b=f;c=g;break a}if(!(b|k|(j^2147418112|c))){if(!(d|f|(e|g))){q=2147450880;b=0;c=0;break a}q=q|2147418112;b=0;c=0;break a}if(!(d|f|(e^2147418112|g))){d=b|k;e=c|j;b=0;c=0;if(!(d|e)){q=2147450880;break a}q=q|2147418112;break a}if(!(b|k|(c|j))){b=0;c=0;break a}if(!(d|f|(e|g))){b=0;c=0;break a}if((j|0)==65535|j>>>0<65535){i=b;j=c;d=!(m|u);h=d<<6;k=y(d?b:u)+32|0;b=y(d?c:m);b=h+((b|0)==32?k:b)|0;ja(n+80|0,i,j,u,m,b+ -15|0);u=p[n+88>>2];w=p[n+84>>2];E=p[n+92>>2];s=16-b|0;b=p[n+80>>2]}j=s;if(e>>>0>65535){break b}c=!(o|r);d=c<<6;e=y(c?f:o)+32|0;c=y(c?g:r);c=d+((c|0)==32?e:c)|0;h=c;ja(n- -64|0,f,g,o,r,c+ -15|0);f=p[n+76>>2];c=f;i=p[n+68>>2];g=i;e=p[n+72>>2];d=e;B=d<<15|g>>>17;d=g;f=p[n+64>>2];v=(d&131071)<<15|f>>>17;C=(c&131071)<<15|e>>>17;j=(s-h|0)+16|0}s=j;d=v;r=0;i=Fe(d,0,b,r);c=R;D=c;z=f<<15&-32768;o=w;f=Fe(z,0,o,0);e=f+i|0;l=R+c|0;l=e>>>0<f>>>0?l+1|0:l;c=e;f=0;g=Fe(b,r,z,G);e=f+g|0;j=R+c|0;j=e>>>0<g>>>0?j+1|0:j;v=e;g=j;Y=(c|0)==(j|0)&e>>>0<f>>>0|j>>>0<c>>>0;Q=Fe(d,A,o,P);J=R;w=u;f=Fe(z,G,u,0);e=f+Q|0;m=R+J|0;m=e>>>0<f>>>0?m+1|0:m;S=e;h=Fe(B,0,b,r);e=e+h|0;f=R+m|0;K=e;f=e>>>0<h>>>0?f+1|0:f;u=f;h=f;f=(l|0)==(D|0)&c>>>0<i>>>0|l>>>0<D>>>0;e=l;c=e+K|0;j=f+h|0;D=c;j=c>>>0<e>>>0?j+1|0:j;e=j;h=c;U=Fe(d,A,w,T);L=R;c=z;H=E|65536;z=t;f=Fe(c,G,H,t);c=f+U|0;j=R+L|0;j=c>>>0<f>>>0?j+1|0:j;V=c;k=Fe(o,P,B,W);c=c+k|0;t=j;f=j+R|0;f=c>>>0<k>>>0?f+1|0:f;M=c;I=C&2147483647|-2147483648;c=Fe(b,r,I,0);b=M+c|0;r=f;k=f+R|0;G=b;c=b>>>0<c>>>0?k+1|0:k;j=e+b|0;f=0;b=f+h|0;if(b>>>0<f>>>0){j=j+1|0}E=b;C=j;f=j;h=b+Y|0;if(h>>>0<b>>>0){f=f+1|0}i=f;s=(s+(F+N|0)|0)+ -16383|0;f=Fe(w,T,B,W);b=R;l=0;k=Fe(d,A,H,z);d=k+f|0;j=R+b|0;j=d>>>0<k>>>0?j+1|0:j;A=d;k=d;d=j;j=(b|0)==(d|0)&k>>>0<f>>>0|d>>>0<b>>>0;f=Fe(I,X,o,P);b=f+k|0;k=R+d|0;k=b>>>0<f>>>0?k+1|0:k;o=b;f=b;b=k;d=(d|0)==(b|0)&f>>>0<A>>>0|b>>>0<d>>>0;f=j+d|0;if(f>>>0<d>>>0){l=1}k=f;d=b;f=l;F=k;j=0;k=(m|0)==(u|0)&K>>>0<S>>>0|u>>>0<m>>>0;m=k+((m|0)==(J|0)&S>>>0<Q>>>0|m>>>0<J>>>0)|0;if(m>>>0<k>>>0){j=1}l=m;m=m+o|0;k=d+j|0;A=m;j=m;k=j>>>0<l>>>0?k+1|0:k;d=k;b=(b|0)==(d|0)&j>>>0<o>>>0|d>>>0<b>>>0;k=F+b|0;if(k>>>0<b>>>0){f=f+1|0}b=k;k=Fe(I,X,H,z);b=b+k|0;j=R+f|0;j=b>>>0<k>>>0?j+1|0:j;l=b;m=Fe(I,X,w,T);f=R;o=Fe(B,W,H,z);b=o+m|0;k=R+f|0;k=b>>>0<o>>>0?k+1|0:k;o=b;b=k;k=(f|0)==(b|0)&o>>>0<m>>>0|b>>>0<f>>>0;f=b+l|0;l=j+k|0;k=f>>>0<b>>>0?l+1|0:l;w=f;j=d+o|0;l=0;b=l+A|0;if(b>>>0<l>>>0){j=j+1|0}m=b;f=b;b=j;d=(d|0)==(b|0)&f>>>0<A>>>0|b>>>0<d>>>0;f=w+d|0;if(f>>>0<d>>>0){k=k+1|0}o=f;l=b;j=0;f=(t|0)==(r|0)&M>>>0<V>>>0|r>>>0<t>>>0;t=f+((t|0)==(L|0)&V>>>0<U>>>0|t>>>0<L>>>0)|0;if(t>>>0<f>>>0){j=1}f=t+((c|0)==(r|0)&G>>>0<M>>>0|c>>>0<r>>>0)|0;d=c;c=d+m|0;l=f+l|0;l=c>>>0<d>>>0?l+1|0:l;t=c;d=c;c=l;b=(b|0)==(c|0)&d>>>0<m>>>0|c>>>0<b>>>0;d=b+o|0;if(d>>>0<b>>>0){k=k+1|0}b=c;j=k;k=d;f=0;d=(e|0)==(C|0)&E>>>0<D>>>0|C>>>0<e>>>0;e=d+((e|0)==(u|0)&D>>>0<K>>>0|e>>>0<u>>>0)|0;if(e>>>0<d>>>0){f=1}d=e+t|0;l=b+f|0;l=d>>>0<e>>>0?l+1|0:l;b=d;e=l;b=(c|0)==(e|0)&b>>>0<t>>>0|e>>>0<c>>>0;c=k+b|0;if(c>>>0<b>>>0){j=j+1|0}b=c;c=j;c:{if(c&65536){s=s+1|0;break c}m=g>>>31|0;j=c<<1|b>>>31;b=b<<1|e>>>31;c=j;j=e<<1|d>>>31;d=d<<1|i>>>31;e=j;k=v;j=g<<1|k>>>31;v=k<<1;g=j;k=i<<1|h>>>31;h=h<<1|m;i=k}if((s|0)>=32767){q=q|2147418112;b=0;c=0;break a}d:{if((s|0)<=0){f=1-s|0;if(f>>>0<=127){k=s+127|0;ja(n+48|0,v,g,h,i,k);ja(n+32|0,d,e,b,c,k);La(n+16|0,v,g,h,i,f);La(n,d,e,b,c,f);v=(p[n+48>>2]|p[n+56>>2])!=0|(p[n+52>>2]|p[n+60>>2])!=0|(p[n+32>>2]|p[n+16>>2]);g=p[n+36>>2]|p[n+20>>2];h=p[n+40>>2]|p[n+24>>2];i=p[n+44>>2]|p[n+28>>2];d=p[n>>2];e=p[n+4>>2];c=p[n+12>>2];b=p[n+8>>2];break d}b=0;c=0;break a}c=c&65535|s<<16}x=b|x;q=c|q;if(!(!h&(i|0)==-2147483648?!(g|v):(i|0)>-1?1:0)){l=q;m=e;b=d+1|0;if(b>>>0<1){m=m+1|0}c=m;d=(e|0)==(c|0)&b>>>0<d>>>0|c>>>0<e>>>0;e=d+x|0;if(e>>>0<d>>>0){l=l+1|0}x=e;q=l;break a}if(h|v|(i^-2147483648|g)){b=d;c=e;break a}m=q;j=e;b=d&1;c=b+d|0;if(c>>>0<b>>>0){j=j+1|0}b=c;c=j;d=(e|0)==(c|0)&b>>>0<d>>>0|c>>>0<e>>>0;e=d+x|0;if(e>>>0<d>>>0){m=m+1|0}x=e;q=m}p[a>>2]=b;p[a+4>>2]=c;p[a+8>>2]=x;p[a+12>>2]=q;O=n+96|0}function Ra(a,b,c){var d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0,q=0;i=O-48|0;O=i;a:{b:{g=p[a>>2];if(!p[g+12>>2]){break b}d=p[a+4>>2];d=$b(d+7060|0,d+4|0,p[g+24>>2],p[g+36>>2],p[g+28>>2]+7>>>3|0);g=p[a>>2];if(d){break b}p[g>>2]=8;b=0;break a}d=p[g+576>>2];if(b){l=0}else{b=ke(p[g+36>>2]);g=p[a>>2];e=p[g+580>>2];l=b>>>0<e>>>0?b:e}j=p[g+36>>2];p[i+8>>2]=j;p[i+12>>2]=p[g+32>>2];b=p[g+24>>2];p[i+20>>2]=0;p[i+16>>2]=b;b=p[g+28>>2];p[i+28>>2]=0;p[i+24>>2]=b;h=p[a+4>>2];p[i+32>>2]=p[h+7056>>2];n=d>>>0<l>>>0?d:l;c:{d:{e:{f:{g:{h:{i:{if(!p[g+16>>2]){k=1;break i}if(!p[g+20>>2]|!p[h+6864>>2]){break i}k=1;e=1;if(p[h+6868>>2]){break h}}j:{if(!p[g+24>>2]){d=0;break j}while(1){o=(f<<2)+h|0;d=0;e=0;k:{if(!j){break k}q=p[o+4>>2];b=0;while(1){l:{d=p[(b<<2)+q>>2]|d;m=d&1;b=b+1|0;if(b>>>0>=j>>>0){break l}if(!m){continue}}break}b=0;e=0;if(!d){break k}e=0;if(m){break k}while(1){b=b+1|0;e=d&2;d=d>>1;if(!e){continue}break}m=0;e=0;if(!b){break k}while(1){d=(m<<2)+q|0;p[d>>2]=p[d>>2]>>b;m=m+1|0;if((m|0)!=(j|0)){continue}break}e=b}j=v(f,584)+h|0;b=p[g+28>>2];d=e>>>0>b>>>0?b:e;p[j+624>>2]=d;p[j+916>>2]=d;p[o+216>>2]=b-d;f=f+1|0;d=p[g+24>>2];if(f>>>0>=d>>>0){break j}j=p[g+36>>2];continue}}b=1;if(k){break g}j=p[g+36>>2];e=0}m=p[h+36>>2];d=0;f=0;m:{if(!j){break m}b=0;while(1){n:{b=p[(f<<2)+m>>2]|b;k=b&1;f=f+1|0;if(f>>>0>=j>>>0){break n}if(!k){continue}}break}f=0;if(k|!b){break m}while(1){f=f+1|0;k=b&2;b=b>>1;if(!k){continue}break}b=0;if(!f){f=0;break m}while(1){k=(b<<2)+m|0;p[k>>2]=p[k>>2]>>f;b=b+1|0;if((j|0)!=(b|0)){continue}break}}b=p[g+28>>2];f=f>>>0>b>>>0?b:f;p[h+5296>>2]=f;p[h+5588>>2]=f;p[h+248>>2]=b-f;f=p[g+36>>2];o:{if(!f){break o}j=p[h+40>>2];b=0;while(1){p:{d=p[j+(b<<2)>>2]|d;k=d&1;b=b+1|0;if(b>>>0>=f>>>0){break p}if(!k){continue}}break}b=0;if(!d){d=0;break o}if(k){d=0;break o}while(1){b=b+1|0;k=d&2;d=d>>1;if(!k){continue}break}d=0;if(!b){break o}while(1){k=j+(d<<2)|0;p[k>>2]=p[k>>2]>>b;d=d+1|0;if((f|0)!=(d|0)){continue}break}d=b}b=p[g+28>>2];d=d>>>0>b>>>0?b:d;p[h+5880>>2]=d;p[h+6172>>2]=d;p[h+252>>2]=(b-d|0)+1;if(e){break f}d=p[g+24>>2];b=0}if(d){d=0;while(1){e=(d<<2)+h|0;g=(d<<3)+h|0;Xa(a,n,l,i+8|0,p[e+216>>2],p[e+4>>2],g+6176|0,g+6640|0,g+256|0,e+6768|0,e+6808|0);h=p[a+4>>2];d=d+1|0;if(d>>>0<s[p[a>>2]+24>>2]){continue}break}}if(b){break e}m=p[h+36>>2]}Xa(a,n,l,i+8|0,p[h+248>>2],m,h+6240|0,h+6704|0,h+320|0,h+6800|0,h+6840|0);b=p[a+4>>2];Xa(a,n,l,i+8|0,p[b+252>>2],p[b+40>>2],b+6248|0,b+6712|0,b+328|0,b+6804|0,b+6844|0);d=i;e=p[a+4>>2];q:{if(!(!p[p[a>>2]+20>>2]|!p[e+6864>>2])){b=p[e+6868>>2]?3:0;break q}b=p[e+6844>>2];l=p[e+6808>>2];g=b+l|0;f=l;l=p[e+6812>>2];h=f+l|0;f=g>>>0<h>>>0;l=b+l|0;g=f?g:h;h=l>>>0<g>>>0;b=b+p[e+6840>>2]>>>0<(h?l:g)>>>0?3:h?2:f}p[d+20>>2]=b;if(!Ub(i+8|0,p[e+6856>>2])){p[p[a>>2]>>2]=7;b=0;break a}r:{s:{switch(b|0){default:d=p[a+4>>2];j=0;b=0;f=0;e=0;break r;case 0:d=p[a+4>>2];e=d+336|0;b=e+v(p[d+6768>>2],292)|0;j=(e+v(p[d+6772>>2],292)|0)+584|0;f=p[d+216>>2];e=p[d+220>>2];break r;case 1:d=p[a+4>>2];b=(d+v(p[d+6768>>2],292)|0)+336|0;j=(v(p[d+6804>>2],292)+d|0)+5592|0;f=p[d+216>>2];e=p[d+252>>2];break r;case 2:d=p[a+4>>2];j=(d+v(p[d+6772>>2],292)|0)+920|0;b=(v(p[d+6804>>2],292)+d|0)+5592|0;f=p[d+252>>2];e=p[d+220>>2];break r;case 3:break s}}d=p[a+4>>2];e=d+5008|0;b=e+v(p[d+6800>>2],292)|0;j=(e+v(p[d+6804>>2],292)|0)+584|0;f=p[d+248>>2];e=p[d+252>>2]}if(!Za(a,p[i+8>>2],f,b,p[d+6856>>2])){break d}if(!Za(a,p[i+8>>2],e,j,p[p[a+4>>2]+6856>>2])){break d}b=p[a>>2];break c}d=Ub(i+8|0,p[h+6856>>2]);b=p[a>>2];if(d){if(!p[b+24>>2]){break c}d=0;while(1){b=p[a+4>>2];e=b+(d<<2)|0;if(!Za(a,p[i+8>>2],p[e+216>>2],((b+v(d,584)|0)+v(p[e+6768>>2],292)|0)+336|0,p[b+6856>>2])){break d}d=d+1|0;b=p[a>>2];if(d>>>0<s[b+24>>2]){continue}break}break c}p[b>>2]=7}b=0;break a}if(p[b+20>>2]){b=p[a+4>>2];d=p[b+6864>>2]+1|0;p[b+6864>>2]=d>>>0<s[b+6860>>2]?d:0}d=p[a+4>>2];p[d+6868>>2]=p[i+20>>2];d=p[d+6856>>2];e=p[d+16>>2]&7;b=1;t:{if(!e){break t}b=Ea(d,8-e|0)}if(!b){p[p[a>>2]>>2]=8;b=0;break a}u:{if(ue(p[p[a+4>>2]+6856>>2],i+8|0)){if($(p[p[a+4>>2]+6856>>2],r[i+8>>1],p[1404])){break u}}p[p[a>>2]>>2]=8;b=0;break a}b=0;if(!Ha(a,p[p[a>>2]+36>>2],c)){break a}b=p[a+4>>2];p[b+7052>>2]=0;p[b+7056>>2]=p[b+7056>>2]+1;c=b+6920|0;d=c;e=d;b=p[d+4>>2];a=p[p[a>>2]+36>>2];c=a+p[d>>2]|0;if(c>>>0<a>>>0){b=b+1|0}p[e>>2]=c;p[d+4>>2]=b;b=1}O=i+48|0;return b}function Bc(a,b,c,d,e){var f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0,r=0,t=0,u=0,v=0,w=0,x=0,y=0,z=0,A=0,B=0,C=0,D=0;f=O-432|0;O=f;g=p[b+4>>2];a:{if(g>>>0<s[b+104>>2]){p[b+4>>2]=g+1;h=q[g|0];break a}h=ha(b)}b:{c:{while(1){d:{if((h|0)!=48){if((h|0)!=46){break b}g=p[b+4>>2];if(g>>>0>=s[b+104>>2]){break d}p[b+4>>2]=g+1;h=q[g|0];break c}g=p[b+4>>2];if(g>>>0<s[b+104>>2]){y=1;p[b+4>>2]=g+1;h=q[g|0]}else{y=1;h=ha(b)}continue}break}h=ha(b)}x=1;if((h|0)!=48){break b}while(1){g=p[b+4>>2];e:{if(g>>>0<s[b+104>>2]){p[b+4>>2]=g+1;h=q[g|0];break e}h=ha(b)}n=n+ -1|0;g=u+ -1|0;if((g|0)!=-1){n=n+1|0}u=g;if((h|0)==48){continue}break}y=1}g=1073676288;while(1){f:{z=h|32;g:{h:{A=h+ -48|0;if(A>>>0<10){break h}if(z+ -97>>>0>5?(h|0)!=46:0){break f}if((h|0)!=46){break h}if(x){break f}x=1;u=l;n=i;break g}h=(h|0)>57?z+ -87|0:A;i:{if((i|0)<0?1:(i|0)<=0?l>>>0>7?0:1:0){o=h+(o<<4)|0;break i}if((i|0)<0?1:(i|0)<=0?l>>>0>28?0:1:0){la(f+48|0,h);aa(f+32|0,v,w,m,g,0,0,0,1073414144);v=p[f+32>>2];w=p[f+36>>2];m=p[f+40>>2];g=p[f+44>>2];aa(f+16|0,v,w,m,g,p[f+48>>2],p[f+52>>2],p[f+56>>2],p[f+60>>2]);ka(f,j,k,r,t,p[f+16>>2],p[f+20>>2],p[f+24>>2],p[f+28>>2]);r=p[f+8>>2];t=p[f+12>>2];j=p[f>>2];k=p[f+4>>2];break i}if(!h|D){break i}aa(f+80|0,v,w,m,g,0,0,0,1073610752);ka(f- -64|0,j,k,r,t,p[f+80>>2],p[f+84>>2],p[f+88>>2],p[f+92>>2]);r=p[f+72>>2];t=p[f+76>>2];D=1;j=p[f+64>>2];k=p[f+68>>2]}l=l+1|0;if(l>>>0<1){i=i+1|0}y=1}h=p[b+4>>2];if(h>>>0<s[b+104>>2]){p[b+4>>2]=h+1;h=q[h|0]}else{h=ha(b)}continue}break}j:{k:{if(!y){if(!p[b+104>>2]){break k}c=p[b+4>>2];p[b+4>>2]=c+ -1;p[b+4>>2]=c+ -2;if(!x){break k}p[b+4>>2]=c+ -3;break k}if((i|0)<0?1:(i|0)<=0?l>>>0>7?0:1:0){m=l;g=i;while(1){o=o<<4;m=m+1|0;if(m>>>0<1){g=g+1|0}if((m|0)!=8|g){continue}break}}l:{if((h&-33)==80){m=nb(b);h=R;g=h;if(m|(g|0)!=-2147483648){break l}m=0;g=0;if(!p[b+104>>2]){break l}p[b+4>>2]=p[b+4>>2]+ -1;break l}m=0;g=0;if(!p[b+104>>2]){break l}p[b+4>>2]=p[b+4>>2]+ -1}if(!o){ta(f+112|0,+(e|0)*0);j=p[f+112>>2];k=p[f+116>>2];c=p[f+120>>2];b=p[f+124>>2];break j}b=x?n:i;i=x?u:l;n=b<<2|i>>>30;b=m+(i<<2)|0;i=g+n|0;i=b>>>0<m>>>0?i+1|0:i;b=b+ -32|0;g=i+ -1|0;l=b;i=b>>>0<4294967264?g+1|0:g;if((i|0)>0?1:(i|0)>=0?b>>>0<=0-d>>>0?0:1:0){p[2896]=68;la(f+160|0,e);aa(f+144|0,p[f+160>>2],p[f+164>>2],p[f+168>>2],p[f+172>>2],-1,-1,-1,2147418111);aa(f+128|0,p[f+144>>2],p[f+148>>2],p[f+152>>2],p[f+156>>2],-1,-1,-1,2147418111);j=p[f+128>>2];k=p[f+132>>2];c=p[f+136>>2];b=p[f+140>>2];break j}b=d+ -226|0;h=l>>>0<b>>>0?0:1;b=b>>31;if((i|0)>(b|0)?1:(i|0)>=(b|0)?h:0){if((o|0)>-1){while(1){ka(f+416|0,j,k,r,t,0,0,0,-1073807360);h=Kb(j,k,r,t,1073610752);g=(h|0)<0;b=g;ka(f+400|0,j,k,r,t,b?j:p[f+416>>2],b?k:p[f+420>>2],b?r:p[f+424>>2],b?t:p[f+428>>2]);i=i+ -1|0;b=l+ -1|0;if((b|0)!=-1){i=i+1|0}l=b;r=p[f+408>>2];t=p[f+412>>2];j=p[f+400>>2];k=p[f+404>>2];o=o<<1|(h|0)>-1;if((o|0)>-1){continue}break}}g=l;b=d;h=(g-b|0)+32|0;i=i-((b>>31)+(g>>>0<b>>>0)|0)|0;b=h;i=b>>>0<32?i+1|0:i;c=((i|0)<0?1:(i|0)<=0?b>>>0>=c>>>0?0:1:0)?(b|0)>0?b:0:c;m:{if((c|0)>=113){la(f+384|0,e);u=p[f+392>>2];n=p[f+396>>2];v=p[f+384>>2];w=p[f+388>>2];d=0;b=0;break m}ta(f+352|0,va(1,144-c|0));la(f+336|0,e);v=p[f+336>>2];w=p[f+340>>2];u=p[f+344>>2];n=p[f+348>>2];Hb(f+368|0,p[f+352>>2],p[f+356>>2],p[f+360>>2],p[f+364>>2],v,w,u,n);B=p[f+376>>2];C=p[f+380>>2];d=p[f+372>>2];b=p[f+368>>2]}c=!(o&1)&((za(j,k,r,t,0,0,0,0)|0)!=0&(c|0)<32);Da(f+320|0,c+o|0);aa(f+304|0,v,w,u,n,p[f+320>>2],p[f+324>>2],p[f+328>>2],p[f+332>>2]);ka(f+272|0,p[f+304>>2],p[f+308>>2],p[f+312>>2],p[f+316>>2],b,d,B,C);aa(f+288|0,c?0:j,c?0:k,c?0:r,c?0:t,v,w,u,n);ka(f+256|0,p[f+288>>2],p[f+292>>2],p[f+296>>2],p[f+300>>2],p[f+272>>2],p[f+276>>2],p[f+280>>2],p[f+284>>2]);_a(f+240|0,p[f+256>>2],p[f+260>>2],p[f+264>>2],p[f+268>>2],b,d,B,C);e=p[f+240>>2];d=p[f+244>>2];c=p[f+248>>2];b=p[f+252>>2];if(!za(e,d,c,b,0,0,0,0)){p[2896]=68}ob(f+224|0,e,d,c,b,l);j=p[f+224>>2];k=p[f+228>>2];c=p[f+232>>2];b=p[f+236>>2];break j}p[2896]=68;la(f+208|0,e);aa(f+192|0,p[f+208>>2],p[f+212>>2],p[f+216>>2],p[f+220>>2],0,0,0,65536);aa(f+176|0,p[f+192>>2],p[f+196>>2],p[f+200>>2],p[f+204>>2],0,0,0,65536);j=p[f+176>>2];k=p[f+180>>2];c=p[f+184>>2];b=p[f+188>>2];break j}ta(f+96|0,+(e|0)*0);j=p[f+96>>2];k=p[f+100>>2];c=p[f+104>>2];b=p[f+108>>2]}p[a>>2]=j;p[a+4>>2]=k;p[a+8>>2]=c;p[a+12>>2]=b;O=f+432|0}function Cb(a,b,c,d,e,f,g,h,i,j,k,l,n){var o=0,q=0,r=0,t=0,u=0,w=0,x=0,z=0,A=0,B=0,C=0,D=0,E=0,F=0,G=0,H=0,I=0,J=0,K=0,L=0,M=0,N=0,O=0,P=0,Q=0,R=0,S=0,T=0,U=0,V=0,W=0,X=0,Y=0,Z=0,_=0;J=e+f|0;o=je(j,J,f);G=o>>>0>i>>>0?i:o;m[p[a+7220>>2]](b,c,e,f,G,o,k);a:{if(!l){break a}k=0;i=0;if((o|0)>=0){i=1<<o;K=i>>>0>1?i:1;H=J>>>o|0;while(1){B=0;j=r;x=0;w=(u<<2)+d|0;b:{c:{z=u?0:f;q=H-z|0;if(!q){break c}while(1){t=p[(j<<2)+b>>2];B=t>>31^t|B;j=j+1|0;x=x+1|0;if((q|0)!=(x|0)){continue}break}r=(r+H|0)-z|0;if(!B){break c}j=(y(B)^31)+2|0;break b}j=1}p[w>>2]=j;u=u+1|0;if((K|0)!=(u|0)){continue}break}}if((o|0)<=(G|0)){break a}b=o;while(1){b=b+ -1|0;j=0;while(1){r=(k<<2)+d|0;t=p[r>>2];r=p[r+4>>2];p[(i<<2)+d>>2]=t>>>0>r>>>0?t:r;i=i+1|0;k=k+2|0;j=j+1|0;if(!(j>>>b)){continue}break}if((b|0)>(G|0)){continue}break}}d:{if((o|0)<(G|0)){B=0;p[n+4>>2]=0;b=6;break d}T=h+ -1|0;U=p[1409]+p[1408]|0;L=p[1406]+p[1405]|0;V=e>>>1|0;H=V;K=g+ -1|0;M=p[1407];W=M+v(g+1|0,e)|0;Y=W;B=0;while(1){e:{D=o;X=!N;i=v(X,12)+a|0;b=i+11724|0;cb(b,o>>>0>6?o:6);C=(O<<2)+d|0;I=(O<<3)+c|0;F=p[i+11728>>2];P=p[b>>2];f:{if(o){Q=J>>>D|0;if(Q>>>0<=f>>>0){break e}x=0;u=0;b=L;if(!l){while(1){z=Q-(x?0:f)|0;i=I+(x<<3)|0;q=p[i+4>>2];w=p[i>>2];g:{if(!q&w>>>0>=268435457|q>>>0>0){j=z;k=0;i=0;h:{if((q|0)==16777216&w>>>0>0|q>>>0>16777216){r=j;o=0;break h}r=j;o=0;t=j>>>25|0;A=j<<7;if((q|0)==(t|0)&A>>>0>=w>>>0|t>>>0>q>>>0){break h}while(1){i=i+8|0;E=j<<15;o=k;A=o<<15|j>>>17;t=o<<8|j>>>24;r=j<<8;j=r;o=t;k=o;if((q|0)==(A|0)&E>>>0<w>>>0|A>>>0<q>>>0){continue}break}}if((o|0)==(q|0)&r>>>0>=w>>>0|o>>>0>q>>>0){break g}while(1){i=i+1|0;j=r;t=o<<1|j>>>31;r=j<<1;j=r;o=t;if((q|0)==(o|0)&j>>>0<w>>>0|o>>>0<q>>>0){continue}break}break g}i=0;k=z;j=w;if(k<<3>>>0<j>>>0){while(1){i=i+4|0;o=k<<7;k=k<<4;if(o>>>0<j>>>0){continue}break}}if(k>>>0>=j>>>0){break g}while(1){i=i+1|0;k=k<<1;if(k>>>0<j>>>0){continue}break}}E=(x<<2)+P|0;j=u;F=i>>>0<h>>>0?i:T;u=F;A=v(z,u+1|0)+M|0;r=A;i=q;o=w;k=u+ -1|0;C=k&31;if(32<=(k&63)>>>0){t=0;o=i>>>C|0}else{t=i>>>C|0;o=((1<<C)-1&i)<<32-C|o>>>C}k=t;R=j;i=w;t=q<<1|i>>>31;j=F?o:i<<1;i=z>>>1|0;z=(j-i|0)+r|0;o=(F?k:t)-(j>>>0<i>>>0)|0;r=j-i|0;q=r+A|0;if(q>>>0<r>>>0){o=o+1|0}i=q;i=!o&(i|0)!=-1|o>>>0<0?z:-1;u=(i|0)==-1?R:u;p[E>>2]=u;i=b+i|0;b=i>>>0<b>>>0?-1:i;x=x+1|0;if(!(x>>>D)){continue}break f}}while(1){z=Q-(x?0:f)|0;i=I+(x<<3)|0;q=p[i+4>>2];u=p[i>>2];i:{j:{if(!q&u>>>0>=268435457|q>>>0>0){j=z;k=0;i=0;if((q|0)==16777216&u>>>0>0|q>>>0>16777216){break j}r=j;o=0;t=j>>>25|0;A=j<<7;if((q|0)==(t|0)&A>>>0>=u>>>0|t>>>0>q>>>0){break j}while(1){i=i+8|0;j=o;k=r;t=j<<15|k>>>17;A=k<<15;r=j<<8;j=k;o=r|j>>>24;j=j<<8;k=o;r=j;if((q|0)==(t|0)&A>>>0<u>>>0|t>>>0<q>>>0){continue}break}break j}i=0;k=z;j=u;if(k<<3>>>0<j>>>0){while(1){i=i+4|0;o=k<<7;k=k<<4;if(o>>>0<j>>>0){continue}break}}if(k>>>0>=j>>>0){break i}while(1){i=i+1|0;k=k<<1;if(k>>>0<j>>>0){continue}break}break i}if((k|0)==(q|0)&j>>>0>=u>>>0|k>>>0>q>>>0){break i}while(1){i=i+1|0;t=k<<1|j>>>31;j=j<<1;k=t;if((q|0)==(k|0)&j>>>0<u>>>0|k>>>0<q>>>0){continue}break}}E=x<<2;Z=E+F|0;j=p[C+E>>2];R=j;A=v(j,z)+U|0;_=A;j=q;k=u;w=i>>>0<h>>>0?i:T;i=w+ -1|0;o=i&31;if(32<=(i&63)>>>0){t=0;j=j>>>o|0}else{t=j>>>o|0;j=((1<<o)-1&j)<<32-o|k>>>o}i=u;o=q<<1|i>>>31;j=w?j:i<<1;i=z>>>1|0;k=v(z,w+1|0)+M|0;r=(j-i|0)+k|0;u=k;k=j-i|0;q=u+k|0;j=(w?t:o)-(j>>>0<i>>>0)|0;i=q;j=i>>>0<k>>>0?j+1|0:j;i=_>>>0>(!j&(i|0)!=-1|j>>>0<0?r:-1)>>>0;p[Z>>2]=i?0:R;p[E+P>>2]=i?w:0;i=(i?r:A)+b|0;b=i>>>0<b>>>0?-1:i;x=x+1|0;if(!(x>>>D)){continue}break}break f}u=g;i=p[I+4>>2];t=i;r=p[I>>2];o=r;b=K;q=b&31;if(32<=(b&63)>>>0){k=0;j=t>>>q|0}else{k=t>>>q|0;j=((1<<q)-1&t)<<32-q|o>>>q}b=i;i=r;o=b<<1|i>>>31;j=g?j:i<<1;r=(j-V|0)+W|0;b=Y;i=H;t=b+(j-i|0)|0;j=(g?k:o)-(j>>>0<i>>>0)|0;j=t>>>0<b>>>0?j+1|0:j;b=t;i=!j&(b|0)!=-1|j>>>0<0?r:-1;k=(i|0)==-1?0:u;if(l){j=p[C>>2];b=v(j,e)+U|0;i=b>>>0>i>>>0;p[F>>2]=i?0:j;k=i?k:0;i=i?r:b}p[P>>2]=k;b=i+L|0;b=b>>>0<L>>>0?-1:b}i=S+ -1>>>0<b>>>0;B=i?B:D;N=i?N:X;S=i?S:b;o=D+ -1|0;O=(1<<D)+O|0;if((D|0)>(G|0)){continue}}break}p[n+4>>2]=B;b=B>>>0>6?B:6}d=p[n+8>>2];cb(d,b);b=v(N,12)+a|0;c=1<<B;a=c<<2;da(p[d>>2],p[b+11724>>2],a);if(l){da(p[d+4>>2],p[b+11728>>2],a)}c=c>>>0>1?c:1;b=p[1410];a=p[d>>2];i=0;k:{while(1){if(s[a+(i<<2)>>2]<b>>>0){i=i+1|0;if((c|0)!=(i|0)){continue}break k}break}p[n>>2]=1}return S}function Xa(a,b,c,d,e,f,g,h,i,j,k){var l=0,n=0,o=0,q=0,r=0,x=0,z=0,A=0,B=0,C=0,D=0,E=0,F=0,G=0,H=0,I=0,J=0,K=0,L=0,M=0,N=0,P=0,Q=0,R=w(0),S=0,T=0,U=0,V=0,W=0,X=0,Y=0,Z=w(0),_=0,$=0,aa=0,ba=0,ca=0,ea=0;q=O-576|0;O=q;G=p[(s[p[a>>2]+28>>2]>16?5644:5640)>>2];n=p[d>>2];a:{b:{if(p[p[a+4>>2]+7256>>2]){l=-1;if(n>>>0>3){break b}}x=p[g>>2];p[x+4>>2]=f;p[x>>2]=1;l=p[x+288>>2]+(p[1416]+(p[1415]+(p[1414]+v(e,n)|0)|0)|0)|0;n=p[d>>2];if(n>>>0<4){break a}}o=p[a+4>>2];x=n+ -4|0;c:{if(((y(x|1)^31)+e|0)+4>>>0<=32){o=m[p[o+7224>>2]](f+16|0,x,q+416|0)|0;break c}o=m[p[o+7228>>2]](f+16|0,x,q+416|0)|0}d:{e:{f:{g:{r=p[a+4>>2];if(p[r+7248>>2]|t[q+420>>2]!=w(0)){break g}n=1;z=p[f>>2];x=p[d>>2];if(x>>>0<=1){break f}while(1){if((z|0)!=p[(n<<2)+f>>2]){break g}n=n+1|0;if(n>>>0<x>>>0){continue}break}break f}n=p[a>>2];if(!p[r+7252>>2]){x=l;break e}x=-1;if((l|0)!=-1){x=l;break d}if(!p[n+556>>2]){break e}x=l;break d}a=p[g+4>>2];p[a+4>>2]=z;p[a>>2]=0;a=p[a+288>>2]+(p[1416]+(p[1415]+(p[1414]+e|0)|0)|0)|0;A=a>>>0<l>>>0;l=A?a:l;break a}l=p[n+568>>2];B=l?0:o;o=l?4:o;l=p[d>>2];K=o>>>0<l>>>0?o:l+ -1|0;if(B>>>0>K>>>0){break d}N=G+ -1|0;P=p[1416];L=p[1415];Q=p[1414];Z=w(e>>>0);while(1){n=B<<2;R=t[n+(q+416|0)>>2];if(!(R>=Z)){M=!A;z=M<<2;S=p[z+h>>2];D=p[g+z>>2];T=p[p[a>>2]+572>>2];l=p[a+4>>2];o=p[l+6852>>2];r=p[l+6848>>2];l=f+n|0;n=p[d>>2]-B|0;z=p[i+z>>2];ne(l,n,B,z);p[D+36>>2]=z;p[D+12>>2]=S;p[D>>2]=2;p[D+4>>2]=0;U=R>w(0);H=p[a+4>>2];E=B;I=+R+.5;h:{if(I<4294967296&I>=0){l=~~I>>>0;break h}l=0}l=U?l+1|0:1;r=Cb(H,z,r,o,n,E,l>>>0<G>>>0?l:N,G,b,c,e,T,D+4|0);p[D+16>>2]=B;if(B){o=D+20|0;l=0;while(1){n=l<<2;p[n+o>>2]=p[f+n>>2];l=l+1|0;if((B|0)!=(l|0)){continue}break}}l=p[D+288>>2]+(P+(L+(Q+(r+v(e,B)|0)|0)|0)|0)|0;n=l>>>0<x>>>0;A=n?M:A;x=n?l:x}B=B+1|0;if(B>>>0<=K>>>0){continue}break}n=p[a>>2]}o=p[n+556>>2];if(!o){l=x;break a}l=p[d>>2];o=o>>>0<l>>>0?o:l+ -1|0;p[q+12>>2]=o;if(!o){l=x;break a}if(!p[n+40>>2]){l=x;break a}X=33-e|0;_=G+ -1|0;$=p[1413];aa=p[1412];ba=p[1416];D=p[1415];ca=p[1414];I=+(e>>>0);K=e>>>0<18;N=e>>>0>16;P=e>>>0>17;while(1){n=p[a+4>>2];Yd(f,p[(n+(V<<2)|0)+84>>2],p[n+212>>2],l);l=p[a+4>>2];m[p[l+7232>>2]](p[l+212>>2],p[d>>2],p[q+12>>2]+1|0,q+272|0);i:{if(t[q+272>>2]==w(0)){break i}ce(q+272|0,q+12|0,p[a+4>>2]+7628|0,q+16|0);r=1;n=p[q+12>>2];z=p[a>>2];if(!p[z+568>>2]){l=q;n=ee(l+16|0,n,p[d>>2],(p[z+564>>2]?5:p[z+560>>2])+e|0);p[l+12>>2]=n;r=n}l=p[d>>2];if(n>>>0>=l>>>0){n=l+ -1|0;p[q+12>>2]=n}if(r>>>0>n>>>0){break i}while(1){j:{L=r+ -1|0;F=de(u[(q+16|0)+(L<<3)>>3],l-r|0);if(F>=I){break j}l=F>0;F=F+.5;k:{if(F<4294967296&F>=0){o=~~F>>>0;break k}o=0}o=l?o+1|0:1;l=o>>>0<G>>>0;n=p[a>>2];l:{if(p[n+564>>2]){E=5;H=15;if(P){break l}z=(y(r)^-32)+X|0;if(z>>>0>14){break l}H=z>>>0>5?z:5;break l}H=p[n+560>>2];E=H}Q=l?o:_;W=(r<<2)+f|0;l=y(r);M=l^31;Y=(l^-32)+X|0;while(1){B=p[d>>2];o=!A;l=o<<2;T=p[l+h>>2];C=p[g+l>>2];J=p[i+l>>2];U=p[n+572>>2];n=p[a+4>>2];S=p[n+6852>>2];z=p[n+6848>>2];l=0;ea=A;A=(n+(L<<7)|0)+7628|0;n=K?Y>>>0>E>>>0?E:Y:E;if(!$d(A,r,n,q+448|0,q+444|0)){A=B-r|0;B=e+n|0;m:{if(B+M>>>0<=32){l=p[a+4>>2];if(!(n>>>0>16|N)){m[p[l+7244>>2]](W,A,q+448|0,r,p[q+444>>2],J);break m}m[p[l+7236>>2]](W,A,q+448|0,r,p[q+444>>2],J);break m}m[p[p[a+4>>2]+7240>>2]](W,A,q+448|0,r,p[q+444>>2],J)}p[C>>2]=3;p[C+4>>2]=0;p[C+284>>2]=J;p[C+12>>2]=T;A=Cb(p[a+4>>2],J,z,S,A,r,Q,G,b,c,e,U,C+4|0);p[C+20>>2]=n;p[C+16>>2]=r;p[C+24>>2]=p[q+444>>2];da(C+28|0,q+448|0,128);l=0;if(r){while(1){z=l<<2;p[(z+C|0)+156>>2]=p[f+z>>2];l=l+1|0;if((r|0)!=(l|0)){continue}break}}l=((p[C+288>>2]+((((A+v(r,B)|0)+ca|0)+D|0)+ba|0)|0)+aa|0)+$|0}n=(l|0)!=0&l>>>0<x>>>0;A=n?o:ea;x=n?l:x;E=E+1|0;if(E>>>0>H>>>0){break j}n=p[a>>2];continue}}r=r+1|0;if(r>>>0>s[q+12>>2]){break i}l=p[d>>2];continue}}V=V+1|0;if(V>>>0<s[p[a>>2]+40>>2]){l=p[d>>2];continue}break}l=x}if((l|0)==-1){a=p[d>>2];b=p[(A<<2)+g>>2];p[b+4>>2]=f;p[b>>2]=1;l=p[b+288>>2]+(p[1416]+(p[1415]+(p[1414]+v(a,e)|0)|0)|0)|0}p[j>>2]=A;p[k>>2]=l;O=q+576|0}function Ua(a,b){var c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0,q=0,r=0,s=0,t=0,u=0,v=0,w=0,x=0,y=0,z=0,A=0,B=0,C=0,D=0;l=p[b+16>>2];i=p[b+32>>2];m=p[b+48>>2];n=p[b+36>>2];o=p[b+52>>2];q=p[b+4>>2];g=p[b+20>>2];h=p[a+4>>2];j=p[b>>2];B=p[a>>2];r=p[a+12>>2];k=p[a+8>>2];c=h+Ie(((j+B|0)+(r^(r^k)&h)|0)+ -680876936|0,7)|0;s=p[b+12>>2];t=p[b+8>>2];e=Ie(((q+r|0)+(c&(h^k)^k)|0)+ -389564586|0,12)+c|0;d=Ie(((t+k|0)+(e&(c^h)^h)|0)+606105819|0,17)+e|0;f=Ie(((h+s|0)+(c^d&(c^e))|0)+ -1044525330|0,22)+d|0;c=Ie(((c+l|0)+(e^f&(d^e))|0)+ -176418897|0,7)+f|0;u=p[b+28>>2];v=p[b+24>>2];e=Ie(((e+g|0)+(d^c&(d^f))|0)+1200080426|0,12)+c|0;d=Ie(((d+v|0)+(f^e&(c^f))|0)+ -1473231341|0,17)+e|0;f=Ie(((f+u|0)+(c^d&(c^e))|0)+ -45705983|0,22)+d|0;c=Ie(((c+i|0)+(e^f&(d^e))|0)+1770035416|0,7)+f|0;w=p[b+44>>2];x=p[b+40>>2];e=Ie(((e+n|0)+(d^c&(d^f))|0)+ -1958414417|0,12)+c|0;d=Ie(((x+d|0)+(f^e&(c^f))|0)+ -42063|0,17)+e|0;f=Ie(((f+w|0)+(c^d&(c^e))|0)+ -1990404162|0,22)+d|0;c=Ie(((c+m|0)+(e^f&(d^e))|0)+1804603682|0,7)+f|0;y=p[b+60>>2];A=c+q|0;z=p[b+56>>2];e=Ie(((e+o|0)+(d^c&(d^f))|0)+ -40341101|0,12)+c|0;b=Ie(((z+d|0)+(f^e&(c^f))|0)+ -1502002290|0,17)+e|0;c=Ie(((f+y|0)+(c^b&(c^e))|0)+1236535329|0,22)+b|0;d=Ie((A+((b^c)&e^b)|0)+ -165796510|0,5)+c|0;f=b+w|0;b=Ie(((e+v|0)+(c^b&(c^d))|0)+ -1069501632|0,9)+d|0;e=Ie((f+(d^c&(b^d))|0)+643717713|0,14)+b|0;c=Ie(((c+j|0)+(b^d&(b^e))|0)+ -373897302|0,20)+e|0;d=Ie(((d+g|0)+((e^c)&b^e)|0)+ -701558691|0,5)+c|0;b=Ie(((b+x|0)+(c^e&(c^d))|0)+38016083|0,9)+d|0;e=Ie(((e+y|0)+(d^c&(b^d))|0)+ -660478335|0,14)+b|0;c=Ie(((c+l|0)+(b^d&(b^e))|0)+ -405537848|0,20)+e|0;d=Ie(((d+n|0)+((e^c)&b^e)|0)+568446438|0,5)+c|0;f=e+s|0;e=Ie(((b+z|0)+(c^e&(c^d))|0)+ -1019803690|0,9)+d|0;f=Ie((f+(d^(e^d)&c)|0)+ -187363961|0,14)+e|0;c=Ie(((c+i|0)+(e^(e^f)&d)|0)+1163531501|0,20)+f|0;b=Ie(((d+o|0)+((f^c)&e^f)|0)+ -1444681467|0,5)+c|0;d=Ie(((e+t|0)+(c^f&(b^c))|0)+ -51403784|0,9)+b|0;e=Ie(((f+u|0)+(b^c&(d^b))|0)+1735328473|0,14)+d|0;A=d+i|0;f=d^e;c=Ie(((c+m|0)+(d^f&b)|0)+ -1926607734|0,20)+e|0;d=Ie(((b+g|0)+(c^f)|0)+ -378558|0,4)+c|0;b=Ie((A+(c^e^d)|0)+ -2022574463|0,11)+d|0;e=Ie(((e+w|0)+(b^(c^d))|0)+1839030562|0,16)+b|0;c=Ie(((c+z|0)+(e^(b^d))|0)+ -35309556|0,23)+e|0;d=Ie(((d+q|0)+(c^(b^e))|0)+ -1530992060|0,4)+c|0;b=Ie(((b+l|0)+(d^(c^e))|0)+1272893353|0,11)+d|0;e=Ie(((e+u|0)+(b^(c^d))|0)+ -155497632|0,16)+b|0;c=Ie(((c+x|0)+(e^(b^d))|0)+ -1094730640|0,23)+e|0;d=Ie(((d+o|0)+(c^(b^e))|0)+681279174|0,4)+c|0;b=Ie(((b+j|0)+(d^(c^e))|0)+ -358537222|0,11)+d|0;e=Ie(((e+s|0)+(b^(c^d))|0)+ -722521979|0,16)+b|0;c=Ie(((c+v|0)+(e^(b^d))|0)+76029189|0,23)+e|0;d=Ie(((d+n|0)+(c^(b^e))|0)+ -640364487|0,4)+c|0;b=Ie(((b+m|0)+(d^(c^e))|0)+ -421815835|0,11)+d|0;f=d+j|0;j=b^d;d=Ie(((e+y|0)+(b^(c^d))|0)+530742520|0,16)+b|0;e=Ie(((c+t|0)+(j^d)|0)+ -995338651|0,23)+d|0;c=Ie((f+((e|b^-1)^d)|0)+ -198630844|0,6)+e|0;f=e+g|0;g=d+z|0;d=Ie(((b+u|0)+(e^(c|d^-1))|0)+1126891415|0,10)+c|0;e=Ie((g+(c^(d|e^-1))|0)+ -1416354905|0,15)+d|0;b=Ie((f+((e|c^-1)^d)|0)+ -57434055|0,21)+e|0;f=e+x|0;g=d+s|0;d=Ie(((c+m|0)+(e^(b|d^-1))|0)+1700485571|0,6)+b|0;e=Ie((g+(b^(d|e^-1))|0)+ -1894986606|0,10)+d|0;c=Ie((f+((e|b^-1)^d)|0)+ -1051523|0,15)+e|0;f=e+y|0;i=d+i|0;d=Ie(((b+q|0)+(e^(c|d^-1))|0)+ -2054922799|0,21)+c|0;e=Ie((i+(c^(d|e^-1))|0)+1873313359|0,6)+d|0;b=Ie((f+((e|c^-1)^d)|0)+ -30611744|0,10)+e|0;c=Ie(((c+v|0)+(e^(b|d^-1))|0)+ -1560198380|0,15)+b|0;d=Ie(((d+o|0)+(b^(c|e^-1))|0)+1309151649|0,21)+c|0;e=Ie(((e+l|0)+((d|b^-1)^c)|0)+ -145523070|0,6)+d|0;p[a>>2]=e+B;b=Ie(((b+w|0)+(d^(e|c^-1))|0)+ -1120210379|0,10)+e|0;p[a+12>>2]=b+r;c=Ie(((c+t|0)+(e^(b|d^-1))|0)+718787259|0,15)+b|0;p[a+8>>2]=c+k;C=a,D=Ie(((d+n|0)+(b^(c|e^-1))|0)+ -343485551|0,21)+(c+h|0)|0,p[C+4>>2]=D}function ab(a,b){var c=0,d=0,e=0,f=0,g=w(0),h=w(0),i=0,j=w(0),k=0,l=0;d=p[a>>2];a:{if(p[d>>2]!=1){break a}p[d+40>>2]=0;while(1){b:{c:{d:{e:{f:{g:{h:{i:{j:{k:{l:{m:{n:{o:{k=Ja(b,59);p:{if(k){e=k-b|0;break p}e=Ia(b)}l=(e|0)!=8;if(!l){if(ia(10584,b,8)){break o}p[d+40>>2]=c+1;p[((c<<4)+d|0)+44>>2]=0;break b}q:{switch(e+ -6|0){case 1:break l;case 0:break m;case 20:break n;case 7:break q;default:break k}}f=1;if(ia(10593,b,13)){break j}p[d+40>>2]=c+1;p[((c<<4)+d|0)+44>>2]=1;break b}f=0;if(ia(10607,b,8)){break j}p[d+40>>2]=c+1;p[((c<<4)+d|0)+44>>2]=2;break b}f=0;if(ia(10616,b,26)){break j}p[d+40>>2]=c+1;p[((c<<4)+d|0)+44>>2]=3;break b}if(ia(10643,b,6)){break b}p[d+40>>2]=c+1;p[((c<<4)+d|0)+44>>2]=4;break b}if(ia(10650,b,7)){break i}p[d+40>>2]=c+1;p[((c<<4)+d|0)+44>>2]=5;break b}f=0;if(e>>>0<8){break h}}if(ia(10658,b,6)){break g}h=w(pa(b+6|0));if(h>w(0)^1|h<=w(.5)^1){break b}b=p[a>>2];t[((p[b+40>>2]<<4)+b|0)+48>>2]=h;b=p[a>>2];e=p[b+40>>2];p[b+40>>2]=e+1;p[(b+(e<<4)|0)+44>>2]=6;break b}if(ia(10665,b,7)){break f}p[d+40>>2]=c+1;p[((c<<4)+d|0)+44>>2]=7;break b}r:{switch(e+ -4|0){case 0:break r;case 1:break d;default:break b}}if(ia(10673,b,4)){break b}p[d+40>>2]=c+1;p[((c<<4)+d|0)+44>>2]=8;break b}if(!f){break e}if(ia(10678,b,13)){break e}p[d+40>>2]=c+1;p[((c<<4)+d|0)+44>>2]=9;break b}if(ia(10692,b,7)){break b}p[d+40>>2]=c+1;p[((c<<4)+d|0)+44>>2]=10;break b}s:{if((e|0)!=9){break s}if(ia(10700,b,9)){break s}p[d+40>>2]=c+1;p[((c<<4)+d|0)+44>>2]=11;break b}if(!l){if(!ia(10710,b,8)){p[d+40>>2]=c+1;p[((c<<4)+d|0)+44>>2]=12;break b}if(ia(10719,b,6)){break b}break c}if(!ia(10719,b,6)){break c}if(e>>>0<16){break b}if(!ia(10726,b,14)){i=pa(b+14|0);t:{if(x(i)<2147483648){e=~~i;break t}e=-2147483648}c=Ja(b,47);g=w(.10000000149011612);u:{if(!c){break u}d=c+1|0;g=w(.9900000095367432);if(!(w(pa(d))<w(.9900000095367432))){break u}g=w(pa(d))}b=Ja(c?c+1|0:b,47);h=w(.20000000298023224);v:{if(!b){break v}h=w(pa(b+1|0))}b=p[a>>2];f=p[b+40>>2];if((e|0)<=1){t[((f<<4)+b|0)+48>>2]=h;b=p[a>>2];e=p[b+40>>2];p[b+40>>2]=e+1;p[(b+(e<<4)|0)+44>>2]=13;break b}if(e+f>>>0>31){break b}j=w(w(w(1)/w(w(1)-g))+w(-1));g=w(j+w(e|0));c=0;while(1){t[((f<<4)+b|0)+48>>2]=h;b=p[a>>2];t[((p[b+40>>2]<<4)+b|0)+52>>2]=w(c|0)/g;b=p[a>>2];c=c+1|0;t[((p[b+40>>2]<<4)+b|0)+56>>2]=w(j+w(c|0))/g;b=p[a>>2];d=p[b+40>>2];f=d+1|0;p[b+40>>2]=f;p[((d<<4)+b|0)+44>>2]=14;if((c|0)!=(e|0)){continue}break}break b}if(e>>>0<17){break b}if(ia(10741,b,15)){break b}i=pa(b+15|0);w:{if(x(i)<2147483648){e=~~i;break w}e=-2147483648}h=w(.20000000298023224);c=Ja(b,47);g=w(.20000000298023224);x:{if(!c){break x}d=c+1|0;g=w(.9900000095367432);if(!(w(pa(d))<w(.9900000095367432))){break x}g=w(pa(d))}b=Ja(c?c+1|0:b,47);if(b){h=w(pa(b+1|0))}b=p[a>>2];f=p[b+40>>2];if((e|0)<=1){t[((f<<4)+b|0)+48>>2]=h;b=p[a>>2];e=p[b+40>>2];p[b+40>>2]=e+1;p[(b+(e<<4)|0)+44>>2]=13;break b}if(e+f>>>0>31){break b}j=w(w(w(1)/w(w(1)-g))+w(-1));g=w(j+w(e|0));c=0;while(1){t[((f<<4)+b|0)+48>>2]=h;b=p[a>>2];t[((p[b+40>>2]<<4)+b|0)+52>>2]=w(c|0)/g;b=p[a>>2];c=c+1|0;t[((p[b+40>>2]<<4)+b|0)+56>>2]=w(j+w(c|0))/g;b=p[a>>2];d=p[b+40>>2];f=d+1|0;p[b+40>>2]=f;p[((d<<4)+b|0)+44>>2]=15;if((c|0)!=(e|0)){continue}break}break b}if(ia(10757,b,5)){break b}p[d+40>>2]=c+1;p[((c<<4)+d|0)+44>>2]=16;break b}h=w(pa(b+6|0));if(h>=w(0)^1|h<=w(1)^1){break b}b=p[a>>2];t[((p[b+40>>2]<<4)+b|0)+48>>2]=h;b=p[a>>2];e=p[b+40>>2];p[b+40>>2]=e+1;p[(b+(e<<4)|0)+44>>2]=13}d=p[a>>2];c=p[d+40>>2];if(k){b=k+1|0;if((c|0)!=32){continue}}break}f=1;if(c){break a}p[d+40>>2]=1;p[d+44>>2]=13;p[d+48>>2]=1056964608}return f}function zd(){var a=0,b=0,c=0,d=0;b=ra(1,8);if(!b){return 0}a=ra(1,1032);p[b>>2]=a;a:{if(!a){break a}d=ra(1,11856);p[b+4>>2]=d;if(!d){Y(a);break a}a=ra(1,20);d=p[b+4>>2];p[d+6856>>2]=a;if(!a){Y(d);Y(p[b>>2]);break a}p[d+7296>>2]=0;a=p[b>>2];p[a+44>>2]=13;p[a+48>>2]=1056964608;p[a+36>>2]=0;p[a+40>>2]=1;p[a+28>>2]=16;p[a+32>>2]=44100;p[a+20>>2]=0;p[a+24>>2]=2;p[a+12>>2]=1;p[a+16>>2]=0;p[a+4>>2]=0;p[a+8>>2]=1;a=p[b>>2];p[a+592>>2]=0;p[a+596>>2]=0;p[a+556>>2]=0;p[a+560>>2]=0;p[a+564>>2]=0;p[a+568>>2]=0;p[a+572>>2]=0;p[a+576>>2]=0;p[a+580>>2]=0;p[a+584>>2]=0;p[a+600>>2]=0;p[a+604>>2]=0;d=p[b+4>>2];c=d;p[c+7248>>2]=0;p[c+7252>>2]=0;p[c+7048>>2]=0;c=c+7256|0;p[c>>2]=0;p[c+4>>2]=0;c=d+7264|0;p[c>>2]=0;p[c+4>>2]=0;c=d+7272|0;p[c>>2]=0;p[c+4>>2]=0;c=d+7280|0;p[c>>2]=0;p[c+4>>2]=0;p[d+7288>>2]=0;p[a+632>>2]=0;p[a+636>>2]=0;a=p[b>>2];b:{if(p[a>>2]!=1){break b}p[a+16>>2]=1;p[a+20>>2]=0;ab(b,10777);a=p[b>>2];if(p[a>>2]!=1){break b}p[a+576>>2]=0;p[a+580>>2]=5;p[a+564>>2]=0;p[a+568>>2]=0;p[a+556>>2]=8;p[a+560>>2]=0}a=p[b+4>>2];p[a+11848>>2]=0;p[a+6176>>2]=a+336;a=p[b+4>>2];p[a+6180>>2]=a+628;a=p[b+4>>2];p[a+6184>>2]=a+920;a=p[b+4>>2];p[a+6188>>2]=a+1212;a=p[b+4>>2];p[a+6192>>2]=a+1504;a=p[b+4>>2];p[a+6196>>2]=a+1796;a=p[b+4>>2];p[a+6200>>2]=a+2088;a=p[b+4>>2];p[a+6204>>2]=a+2380;a=p[b+4>>2];p[a+6208>>2]=a+2672;a=p[b+4>>2];p[a+6212>>2]=a+2964;a=p[b+4>>2];p[a+6216>>2]=a+3256;a=p[b+4>>2];p[a+6220>>2]=a+3548;a=p[b+4>>2];p[a+6224>>2]=a+3840;a=p[b+4>>2];p[a+6228>>2]=a+4132;a=p[b+4>>2];p[a+6232>>2]=a+4424;a=p[b+4>>2];p[a+6236>>2]=a+4716;a=p[b+4>>2];p[a+6240>>2]=a+5008;a=p[b+4>>2];p[a+6244>>2]=a+5300;a=p[b+4>>2];p[a+6248>>2]=a+5592;a=p[b+4>>2];p[a+6252>>2]=a+5884;a=p[b+4>>2];p[a+6640>>2]=a+6256;a=p[b+4>>2];p[a+6644>>2]=a+6268;a=p[b+4>>2];p[a+6648>>2]=a+6280;a=p[b+4>>2];p[a+6652>>2]=a+6292;a=p[b+4>>2];p[a+6656>>2]=a+6304;a=p[b+4>>2];p[a+6660>>2]=a+6316;a=p[b+4>>2];p[a+6664>>2]=a+6328;a=p[b+4>>2];p[a+6668>>2]=a+6340;a=p[b+4>>2];p[a+6672>>2]=a+6352;a=p[b+4>>2];p[a+6676>>2]=a+6364;a=p[b+4>>2];p[a+6680>>2]=a+6376;a=p[b+4>>2];p[a+6684>>2]=a+6388;a=p[b+4>>2];p[a+6688>>2]=a+6400;a=p[b+4>>2];p[a+6692>>2]=a+6412;a=p[b+4>>2];p[a+6696>>2]=a+6424;a=p[b+4>>2];p[a+6700>>2]=a+6436;a=p[b+4>>2];p[a+6704>>2]=a+6448;a=p[b+4>>2];p[a+6708>>2]=a+6460;a=p[b+4>>2];p[a+6712>>2]=a+6472;a=p[b+4>>2];p[a+6716>>2]=a+6484;a=p[b+4>>2]+6256|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6268|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6280|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6292|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6304|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6316|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6328|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6340|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6352|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6364|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6376|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6388|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6400|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6412|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6424|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6436|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6448|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6460|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6472|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+6484|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+11724|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;a=p[b+4>>2]+11736|0;p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0;p[p[b>>2]>>2]=1;return b|0}Y(b);return 0}function ka(a,b,c,d,e,f,g,h,i){var j=0,k=0,l=0,m=0,n=0,o=0,q=0,r=0,s=0,t=0;l=O-112|0;O=l;n=h;m=i&2147483647;k=c+ -1|0;j=b+ -1|0;if((j|0)!=-1){k=k+1|0}o=j;s=(j|0)==-1&(k|0)==-1;q=e&2147483647;j=q;r=d;k=(c|0)==(k|0)&o>>>0<b>>>0|k>>>0<c>>>0;o=d+k|0;if(o>>>0<k>>>0){j=j+1|0}k=o+ -1|0;j=j+ -1|0;j=(k|0)!=-1?j+1|0:j;a:{b:{if(!((k|0)==-1&(j|0)==2147418111?s:j>>>0>2147418111)){k=g+ -1|0;j=f+ -1|0;if((j|0)!=-1){k=k+1|0}o=j;s=(j|0)!=-1|(k|0)!=-1;j=m;k=(g|0)==(k|0)&o>>>0<f>>>0|k>>>0<g>>>0;o=k+n|0;if(o>>>0<k>>>0){j=j+1|0}k=o+ -1|0;j=j+ -1|0;j=(k|0)!=-1?j+1|0:j;if((k|0)==-1&(j|0)==2147418111?s:(j|0)==2147418111&(k|0)!=-1|j>>>0<2147418111){break b}}if(!(!r&(q|0)==2147418112?!(b|c):(q|0)==2147418112&r>>>0<0|q>>>0<2147418112)){h=d;i=e|32768;f=b;g=c;break a}if(!(!n&(m|0)==2147418112?!(f|g):(m|0)==2147418112&n>>>0<0|m>>>0<2147418112)){i=i|32768;break a}if(!(b|r|(q^2147418112|c))){j=d;d=!(b^f|d^h|(c^g|e^i^-2147483648));h=d?0:j;i=d?2147450880:e;f=d?0:b;g=d?0:c;break a}if(!(f|n|(m^2147418112|g))){break a}if(!(b|r|(c|q))){if(f|n|(g|m)){break a}f=b&f;g=c&g;h=d&h;i=e&i;break a}if(f|n|(g|m)){break b}f=b;g=c;h=d;i=e;break a}j=(n|0)==(r|0)&(m|0)==(q|0)?(c|0)==(g|0)&f>>>0>b>>>0|g>>>0>c>>>0:(m|0)==(q|0)&n>>>0>r>>>0|m>>>0>q>>>0;q=j?f:b;k=j?g:c;n=j?i:e;r=n;o=j?h:d;n=n&65535;e=j?e:i;t=e;d=j?d:h;s=e>>>16&32767;m=r>>>16&32767;if(!m){e=!(n|o);h=e<<6;i=y(e?q:o)+32|0;e=y(e?k:n);e=h+((e|0)==32?i:e)|0;ja(l+96|0,q,k,o,n,e+ -15|0);o=p[l+104>>2];n=p[l+108>>2];q=p[l+96>>2];m=16-e|0;k=p[l+100>>2]}f=j?b:f;g=j?c:g;b=d;c=t&65535;if(s){b=c}else{h=b;d=!(b|c);e=d<<6;i=y(d?f:b)+32|0;b=y(d?g:c);b=e+((b|0)==32?i:b)|0;ja(l+80|0,f,g,h,c,b+ -15|0);s=16-b|0;f=p[l+80>>2];g=p[l+84>>2];d=p[l+88>>2];b=p[l+92>>2]}c=d;j=b<<3|c>>>29;h=c<<3|g>>>29;i=j|524288;b=o;d=n<<3|b>>>29;e=b<<3|k>>>29;o=d;n=r^t;b=f;j=g<<3|b>>>29;b=b<<3;c=j;f=m-s|0;d=b;c:{if(!f){break c}if(f>>>0>127){h=0;i=0;j=0;d=1;break c}ja(l- -64|0,b,c,h,i,128-f|0);La(l+48|0,b,c,h,i,f);h=p[l+56>>2];i=p[l+60>>2];j=p[l+52>>2];d=p[l+48>>2]|((p[l+64>>2]|p[l+72>>2])!=0|(p[l+68>>2]|p[l+76>>2])!=0)}g=j;o=o|524288;b=q;j=k<<3|b>>>29;c=b<<3;d:{if((n|0)<-1?1:(n|0)<=-1?1:0){n=d;b=c-d|0;q=e-h|0;d=(g|0)==(j|0)&c>>>0<d>>>0|j>>>0<g>>>0;f=q-d|0;c=j-((c>>>0<n>>>0)+g|0)|0;g=(o-((e>>>0<h>>>0)+i|0)|0)-(q>>>0<d>>>0)|0;if(!(b|f|(c|g))){f=0;g=0;h=0;i=0;break a}if(g>>>0>524287){break d}h=b;d=!(f|g);e=d<<6;i=y(d?b:f)+32|0;b=y(d?c:g);b=e+((b|0)==32?i:b)|0;b=b+ -12|0;ja(l+32|0,h,c,f,g,b);m=m-b|0;f=p[l+40>>2];g=p[l+44>>2];b=p[l+32>>2];c=p[l+36>>2];break d}j=g+j|0;b=d;c=b+c|0;if(c>>>0<b>>>0){j=j+1|0}b=c;c=j;g=(g|0)==(c|0)&b>>>0<d>>>0|c>>>0<g>>>0;k=i+o|0;d=e+h|0;if(d>>>0<e>>>0){k=k+1|0}f=d;e=g+d|0;d=k;d=e>>>0<f>>>0?d+1|0:d;f=e;g=d;if(!(d&1048576)){break d}b=b&1|((c&1)<<31|b>>>1);c=f<<31|c>>>1;m=m+1|0;f=(g&1)<<31|f>>>1;g=g>>>1|0}h=0;k=r&-2147483648;if((m|0)>=32767){i=k|2147418112;f=0;g=0;break a}e=0;e:{if((m|0)>0){e=m;break e}ja(l+16|0,b,c,f,g,m+127|0);La(l,b,c,f,g,1-m|0);b=p[l>>2]|((p[l+16>>2]|p[l+24>>2])!=0|(p[l+20>>2]|p[l+28>>2])!=0);c=p[l+4>>2];f=p[l+8>>2];g=p[l+12>>2]}m=(c&7)<<29|b>>>3;d=f<<29|c>>>3;j=d;n=b&7;b=n>>>0>4;c=b+m|0;if(c>>>0<b>>>0){j=j+1|0}i=c;b=c;c=j;b=(d|0)==(c|0)&b>>>0<m>>>0|c>>>0<d>>>0;d=h|((g&7)<<29|f>>>3);j=k|g>>>3&65535|e<<16;b=d+b|0;if(b>>>0<d>>>0){j=j+1|0}d=b;e=(n|0)==4;b=e?i&1:0;k=j;h=d;e=0;d=e+c|0;f=b+i|0;if(f>>>0<b>>>0){d=d+1|0}c=f;g=d;b=(e|0)==(d|0)&c>>>0<b>>>0|d>>>0<e>>>0;c=h+b|0;if(c>>>0<b>>>0){k=k+1|0}h=c;i=k}p[a>>2]=f;p[a+4>>2]=g;p[a+8>>2]=h;p[a+12>>2]=i;O=l+112|0}function Y(a){a=a|0;var b=0,c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0;a:{if(!a){break a}d=a+ -8|0;c=p[a+ -4>>2];a=c&-8;f=d+a|0;b:{if(c&1){break b}if(!(c&3)){break a}c=p[d>>2];d=d-c|0;if(d>>>0<s[2901]){break a}a=a+c|0;if(p[2902]!=(d|0)){if(c>>>0<=255){e=p[d+8>>2];c=c>>>3|0;b=p[d+12>>2];if((b|0)==(e|0)){i=11588,j=p[2897]&Ie(-2,c),p[i>>2]=j;break b}p[e+12>>2]=b;p[b+8>>2]=e;break b}h=p[d+24>>2];c=p[d+12>>2];c:{if((d|0)!=(c|0)){b=p[d+8>>2];p[b+12>>2]=c;p[c+8>>2]=b;break c}d:{e=d+20|0;b=p[e>>2];if(b){break d}e=d+16|0;b=p[e>>2];if(b){break d}c=0;break c}while(1){g=e;c=b;e=c+20|0;b=p[e>>2];if(b){continue}e=c+16|0;b=p[c+16>>2];if(b){continue}break}p[g>>2]=0}if(!h){break b}e=p[d+28>>2];b=(e<<2)+11892|0;e:{if(p[b>>2]==(d|0)){p[b>>2]=c;if(c){break e}i=11592,j=p[2898]&Ie(-2,e),p[i>>2]=j;break b}p[h+(p[h+16>>2]==(d|0)?16:20)>>2]=c;if(!c){break b}}p[c+24>>2]=h;b=p[d+16>>2];if(b){p[c+16>>2]=b;p[b+24>>2]=c}b=p[d+20>>2];if(!b){break b}p[c+20>>2]=b;p[b+24>>2]=c;break b}c=p[f+4>>2];if((c&3)!=3){break b}p[2899]=a;p[f+4>>2]=c&-2;p[d+4>>2]=a|1;p[a+d>>2]=a;return}if(f>>>0<=d>>>0){break a}c=p[f+4>>2];if(!(c&1)){break a}f:{if(!(c&2)){if(p[2903]==(f|0)){p[2903]=d;a=p[2900]+a|0;p[2900]=a;p[d+4>>2]=a|1;if(p[2902]!=(d|0)){break a}p[2899]=0;p[2902]=0;return}if(p[2902]==(f|0)){p[2902]=d;a=p[2899]+a|0;p[2899]=a;p[d+4>>2]=a|1;p[a+d>>2]=a;return}a=(c&-8)+a|0;g:{if(c>>>0<=255){b=p[f+8>>2];c=c>>>3|0;e=p[f+12>>2];if((b|0)==(e|0)){i=11588,j=p[2897]&Ie(-2,c),p[i>>2]=j;break g}p[b+12>>2]=e;p[e+8>>2]=b;break g}h=p[f+24>>2];c=p[f+12>>2];h:{if((f|0)!=(c|0)){b=p[f+8>>2];p[b+12>>2]=c;p[c+8>>2]=b;break h}i:{e=f+20|0;b=p[e>>2];if(b){break i}e=f+16|0;b=p[e>>2];if(b){break i}c=0;break h}while(1){g=e;c=b;e=c+20|0;b=p[e>>2];if(b){continue}e=c+16|0;b=p[c+16>>2];if(b){continue}break}p[g>>2]=0}if(!h){break g}e=p[f+28>>2];b=(e<<2)+11892|0;j:{if(p[b>>2]==(f|0)){p[b>>2]=c;if(c){break j}i=11592,j=p[2898]&Ie(-2,e),p[i>>2]=j;break g}p[h+(p[h+16>>2]==(f|0)?16:20)>>2]=c;if(!c){break g}}p[c+24>>2]=h;b=p[f+16>>2];if(b){p[c+16>>2]=b;p[b+24>>2]=c}b=p[f+20>>2];if(!b){break g}p[c+20>>2]=b;p[b+24>>2]=c}p[d+4>>2]=a|1;p[a+d>>2]=a;if(p[2902]!=(d|0)){break f}p[2899]=a;return}p[f+4>>2]=c&-2;p[d+4>>2]=a|1;p[a+d>>2]=a}if(a>>>0<=255){a=a>>>3|0;c=(a<<3)+11628|0;b=p[2897];a=1<<a;k:{if(!(b&a)){p[2897]=a|b;a=c;break k}a=p[c+8>>2]}p[c+8>>2]=d;p[a+12>>2]=d;p[d+12>>2]=c;p[d+8>>2]=a;return}p[d+16>>2]=0;p[d+20>>2]=0;f=d;e=a>>>8|0;b=0;l:{if(!e){break l}b=31;if(a>>>0>16777215){break l}c=e;e=e+1048320>>>16&8;b=c<<e;h=b+520192>>>16&4;b=b<<h;g=b+245760>>>16&2;b=(b<<g>>>15|0)-(g|(e|h))|0;b=(b<<1|a>>>b+21&1)+28|0}p[f+28>>2]=b;g=(b<<2)+11892|0;m:{n:{e=p[2898];c=1<<b;o:{if(!(e&c)){p[2898]=c|e;p[g>>2]=d;p[d+24>>2]=g;break o}e=a<<((b|0)==31?0:25-(b>>>1|0)|0);c=p[g>>2];while(1){b=c;if((p[c+4>>2]&-8)==(a|0)){break n}c=e>>>29|0;e=e<<1;g=b+(c&4)|0;c=p[g+16>>2];if(c){continue}break}p[g+16>>2]=d;p[d+24>>2]=b}p[d+12>>2]=d;p[d+8>>2]=d;break m}a=p[b+8>>2];p[a+12>>2]=d;p[b+8>>2]=d;p[d+24>>2]=0;p[d+12>>2]=b;p[d+8>>2]=a}a=p[2905]+ -1|0;p[2905]=a;if(a){break a}d=12044;while(1){a=p[d>>2];d=a+8|0;if(a){continue}break}p[2905]=-1}}function Oc(a,b,c){var d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0,q=0,r=0,s=0,t=0,w=0,y=0;g=O-560|0;O=g;e=c;c=(c+ -3|0)/24|0;q=(c|0)>0?c:0;k=e+v(q,-24)|0;i=p[1900];if((i|0)>=0){e=i+1|0;c=q;while(1){u[(g+320|0)+(f<<3)>>3]=(c|0)<0?0:+p[(c<<2)+7616>>2];c=c+1|0;f=f+1|0;if((e|0)!=(f|0)){continue}break}}m=k+ -24|0;e=0;f=(i|0)>0?i:0;while(1){c=0;d=0;while(1){d=d+u[(c<<3)+a>>3]*u[(g+320|0)+(e-c<<3)>>3];c=c+1|0;if((c|0)!=1){continue}break}u[(e<<3)+g>>3]=d;c=(e|0)==(f|0);e=e+1|0;if(!c){continue}break}w=47-k|0;r=48-k|0;y=k+ -25|0;e=i;a:{while(1){d=u[(e<<3)+g>>3];c=0;f=e;l=(e|0)<1;if(!l){while(1){j=(g+480|0)+(c<<2)|0;n=d;d=d*5.960464477539063e-8;b:{if(x(d)<2147483648){h=~~d;break b}h=-2147483648}d=+(h|0);n=n+d*-16777216;c:{if(x(n)<2147483648){h=~~n;break c}h=-2147483648}p[j>>2]=h;f=f+ -1|0;d=u[(f<<3)+g>>3]+d;c=c+1|0;if((e|0)!=(c|0)){continue}break}}d=va(d,m);d=d+B(d*.125)*-8;d:{if(x(d)<2147483648){h=~~d;break d}h=-2147483648}d=d- +(h|0);e:{f:{g:{s=(m|0)<1;h:{if(!s){f=(e<<2)+g|0;j=p[f+476>>2];c=j>>r;o=f;f=j-(c<<r)|0;p[o+476>>2]=f;h=c+h|0;j=f>>w;break h}if(m){break g}j=p[((e<<2)+g|0)+476>>2]>>23}if((j|0)<1){break e}break f}j=2;if(!!(d>=.5)){break f}j=0;break e}c=0;f=0;if(!l){while(1){o=(g+480|0)+(c<<2)|0;t=p[o>>2];l=16777215;i:{j:{if(f){break j}l=16777216;if(t){break j}f=0;break i}p[o>>2]=l-t;f=1}c=c+1|0;if((e|0)!=(c|0)){continue}break}}k:{if(s){break k}l:{switch(y|0){case 0:c=(e<<2)+g|0;p[c+476>>2]=p[c+476>>2]&8388607;break k;case 1:break l;default:break k}}c=(e<<2)+g|0;p[c+476>>2]=p[c+476>>2]&4194303}h=h+1|0;if((j|0)!=2){break e}d=1-d;j=2;if(!f){break e}d=d-va(1,m)}if(d==0){f=0;m:{c=e;if((c|0)<=(i|0)){break m}while(1){c=c+ -1|0;f=p[(g+480|0)+(c<<2)>>2]|f;if((c|0)>(i|0)){continue}break}if(!f){break m}k=m;while(1){k=k+ -24|0;e=e+ -1|0;if(!p[(g+480|0)+(e<<2)>>2]){continue}break}break a}c=1;while(1){f=c;c=c+1|0;if(!p[(g+480|0)+(i-f<<2)>>2]){continue}break}f=e+f|0;while(1){h=e+1|0;e=e+1|0;u[(g+320|0)+(h<<3)>>3]=p[(q+e<<2)+7616>>2];c=0;d=0;while(1){d=d+u[(c<<3)+a>>3]*u[(g+320|0)+(h-c<<3)>>3];c=c+1|0;if((c|0)!=1){continue}break}u[(e<<3)+g>>3]=d;if((e|0)<(f|0)){continue}break}e=f;continue}break}d=va(d,0-m|0);n:{if(!!(d>=16777216)){f=(g+480|0)+(e<<2)|0;n=d;d=d*5.960464477539063e-8;o:{if(x(d)<2147483648){c=~~d;break o}c=-2147483648}d=n+ +(c|0)*-16777216;p:{if(x(d)<2147483648){a=~~d;break p}a=-2147483648}p[f>>2]=a;e=e+1|0;break n}if(x(d)<2147483648){c=~~d}else{c=-2147483648}k=m}p[(g+480|0)+(e<<2)>>2]=c}d=va(1,k);q:{if((e|0)<=-1){break q}c=e;while(1){u[(c<<3)+g>>3]=d*+p[(g+480|0)+(c<<2)>>2];d=d*5.960464477539063e-8;a=(c|0)>0;c=c+ -1|0;if(a){continue}break}l=0;if((e|0)<0){break q}a=(i|0)>0?i:0;f=e;while(1){k=a>>>0<l>>>0?a:l;m=e-f|0;c=0;d=0;while(1){d=d+u[(c<<3)+10384>>3]*u[(c+f<<3)+g>>3];i=(c|0)!=(k|0);c=c+1|0;if(i){continue}break}u[(g+160|0)+(m<<3)>>3]=d;f=f+ -1|0;c=(e|0)!=(l|0);l=l+1|0;if(c){continue}break}}d=0;if((e|0)>=0){while(1){d=d+u[(g+160|0)+(e<<3)>>3];a=(e|0)>0;e=e+ -1|0;if(a){continue}break}}u[b>>3]=j?-d:d;O=g+560|0;return h&7}function Fb(a,b){var c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0;f=a+b|0;a:{b:{c=p[a+4>>2];if(c&1){break b}if(!(c&3)){break a}c=p[a>>2];b=c+b|0;a=a-c|0;if((a|0)!=p[2902]){if(c>>>0<=255){e=c>>>3|0;c=p[a+8>>2];d=p[a+12>>2];if((d|0)==(c|0)){i=11588,j=p[2897]&Ie(-2,e),p[i>>2]=j;break b}p[c+12>>2]=d;p[d+8>>2]=c;break b}h=p[a+24>>2];c=p[a+12>>2];c:{if((c|0)!=(a|0)){d=p[a+8>>2];p[d+12>>2]=c;p[c+8>>2]=d;break c}d:{d=a+20|0;e=p[d>>2];if(e){break d}d=a+16|0;e=p[d>>2];if(e){break d}c=0;break c}while(1){g=d;c=e;d=c+20|0;e=p[d>>2];if(e){continue}d=c+16|0;e=p[c+16>>2];if(e){continue}break}p[g>>2]=0}if(!h){break b}d=p[a+28>>2];e=(d<<2)+11892|0;e:{if(p[e>>2]==(a|0)){p[e>>2]=c;if(c){break e}i=11592,j=p[2898]&Ie(-2,d),p[i>>2]=j;break b}p[h+(p[h+16>>2]==(a|0)?16:20)>>2]=c;if(!c){break b}}p[c+24>>2]=h;d=p[a+16>>2];if(d){p[c+16>>2]=d;p[d+24>>2]=c}d=p[a+20>>2];if(!d){break b}p[c+20>>2]=d;p[d+24>>2]=c;break b}c=p[f+4>>2];if((c&3)!=3){break b}p[2899]=b;p[f+4>>2]=c&-2;p[a+4>>2]=b|1;p[f>>2]=b;return}c=p[f+4>>2];f:{if(!(c&2)){if(p[2903]==(f|0)){p[2903]=a;b=p[2900]+b|0;p[2900]=b;p[a+4>>2]=b|1;if(p[2902]!=(a|0)){break a}p[2899]=0;p[2902]=0;return}if(p[2902]==(f|0)){p[2902]=a;b=p[2899]+b|0;p[2899]=b;p[a+4>>2]=b|1;p[a+b>>2]=b;return}b=(c&-8)+b|0;g:{if(c>>>0<=255){e=c>>>3|0;c=p[f+8>>2];d=p[f+12>>2];if((d|0)==(c|0)){i=11588,j=p[2897]&Ie(-2,e),p[i>>2]=j;break g}p[c+12>>2]=d;p[d+8>>2]=c;break g}h=p[f+24>>2];c=p[f+12>>2];h:{if((f|0)!=(c|0)){d=p[f+8>>2];p[d+12>>2]=c;p[c+8>>2]=d;break h}i:{d=f+20|0;e=p[d>>2];if(e){break i}d=f+16|0;e=p[d>>2];if(e){break i}c=0;break h}while(1){g=d;c=e;d=c+20|0;e=p[d>>2];if(e){continue}d=c+16|0;e=p[c+16>>2];if(e){continue}break}p[g>>2]=0}if(!h){break g}d=p[f+28>>2];e=(d<<2)+11892|0;j:{if(p[e>>2]==(f|0)){p[e>>2]=c;if(c){break j}i=11592,j=p[2898]&Ie(-2,d),p[i>>2]=j;break g}p[h+(p[h+16>>2]==(f|0)?16:20)>>2]=c;if(!c){break g}}p[c+24>>2]=h;d=p[f+16>>2];if(d){p[c+16>>2]=d;p[d+24>>2]=c}d=p[f+20>>2];if(!d){break g}p[c+20>>2]=d;p[d+24>>2]=c}p[a+4>>2]=b|1;p[a+b>>2]=b;if(p[2902]!=(a|0)){break f}p[2899]=b;return}p[f+4>>2]=c&-2;p[a+4>>2]=b|1;p[a+b>>2]=b}if(b>>>0<=255){c=b>>>3|0;b=(c<<3)+11628|0;d=p[2897];c=1<<c;k:{if(!(d&c)){p[2897]=c|d;c=b;break k}c=p[b+8>>2]}p[b+8>>2]=a;p[c+12>>2]=a;p[a+12>>2]=b;p[a+8>>2]=c;return}p[a+16>>2]=0;p[a+20>>2]=0;d=a;e=b>>>8|0;c=0;l:{if(!e){break l}c=31;if(b>>>0>16777215){break l}g=e+1048320>>>16&8;e=e<<g;c=e+520192>>>16&4;f=e<<c;e=f+245760>>>16&2;c=(f<<e>>>15|0)-(e|(c|g))|0;c=(c<<1|b>>>c+21&1)+28|0}p[d+28>>2]=c;e=(c<<2)+11892|0;m:{d=p[2898];g=1<<c;n:{if(!(d&g)){p[2898]=d|g;p[e>>2]=a;break n}d=b<<((c|0)==31?0:25-(c>>>1|0)|0);c=p[e>>2];while(1){e=c;if((p[c+4>>2]&-8)==(b|0)){break m}c=d>>>29|0;d=d<<1;g=e+(c&4)|0;c=p[g+16>>2];if(c){continue}break}p[g+16>>2]=a}p[a+24>>2]=e;p[a+12>>2]=a;p[a+8>>2]=a;return}b=p[e+8>>2];p[b+12>>2]=a;p[e+8>>2]=a;p[a+24>>2]=0;p[a+12>>2]=e;p[a+8>>2]=b}}function jb(a,b){var c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,o=0,r=0,t=0,u=0;d=Ia(p[2720]);a:{if(!$(b,p[a+4>>2],p[1391])){break a}if(!$(b,p[a>>2],p[1392])){break a}c=p[a+8>>2];c=p[a>>2]==4?(c+d|0)-p[a+16>>2]|0:c;e=p[1393];if(c>>>e){break a}if(!$(b,c,e)){break a}b:{c:{d:{e:{f:{g:{h:{switch(p[a>>2]){case 3:if(!p[a+16>>2]){break b}e=p[1367];g=p[1366];h=p[1365];c=0;break g;case 0:if(!$(b,p[a+16>>2],p[1356])){break a}if(!$(b,p[a+20>>2],p[1357])){break a}if(!$(b,p[a+24>>2],p[1358])){break a}if(!$(b,p[a+28>>2],p[1359])){break a}if(!$(b,p[a+32>>2],p[1360])){break a}if(!$(b,p[a+36>>2]+ -1|0,p[1361])){break a}if(!$(b,p[a+40>>2]+ -1|0,p[1362])){break a}if(!Fa(b,p[a+48>>2],p[a+52>>2],p[1363])){break a}if(na(b,a+56|0,16)){break b}break a;case 1:if(Ea(b,p[a+8>>2]<<3)){break b}break a;case 6:break d;case 5:break e;case 4:break f;case 2:break h;default:break c}}c=p[1364]>>>3|0;if(!na(b,a+16|0,c)){break a}if(na(b,p[a+20>>2],p[a+8>>2]-c|0)){break b}break a}while(1){d=v(c,24);f=d+p[a+20>>2]|0;if(!Fa(b,p[f>>2],p[f+4>>2],h)){break a}f=d+p[a+20>>2]|0;if(!Fa(b,p[f+8>>2],p[f+12>>2],g)){break a}if(!$(b,p[(d+p[a+20>>2]|0)+16>>2],e)){break a}c=c+1|0;if(c>>>0<s[a+16>>2]){continue}break}break b}if(!db(b,d)){break a}if(!na(b,p[2720],d)){break a}if(!db(b,p[a+24>>2])){break a}if(!p[a+24>>2]){break b}c=0;while(1){d=c<<3;if(!db(b,p[d+p[a+28>>2]>>2])){break a}d=d+p[a+28>>2]|0;if(!na(b,p[d+4>>2],p[d>>2])){break a}c=c+1|0;if(c>>>0<s[a+24>>2]){continue}break}break b}if(!na(b,a+16|0,p[1378]>>>3|0)){break a}if(!Fa(b,p[a+152>>2],p[a+156>>2],p[1379])){break a}if(!$(b,p[a+160>>2]!=0,p[1380])){break a}if(!Ea(b,p[1381])){break a}if(!$(b,p[a+164>>2],p[1382])){break a}if(!p[a+164>>2]){break b}g=p[1373]>>>3|0;h=p[1370];f=p[1369];j=p[1368];k=p[1377];l=p[1376];m=p[1375];o=p[1374];r=p[1372];t=p[1371];e=0;while(1){d=p[a+168>>2]+(e<<5)|0;if(!Fa(b,p[d>>2],p[d+4>>2],t)){break a}if(!$(b,q[d+8|0],r)){break a}if(!na(b,d+9|0,g)){break a}if(!$(b,n[d+22|0]&1,o)){break a}if(!$(b,q[d+22|0]>>>1&1,m)){break a}if(!Ea(b,l)){break a}if(!$(b,q[d+23|0],k)){break a}i:{if(!q[d+23|0]){break i}c=0;while(1){i=p[d+24>>2]+(c<<4)|0;if(!Fa(b,p[i>>2],p[i+4>>2],j)){return 0}if(!$(b,q[i+8|0],f)){return 0}if(Ea(b,h)){c=c+1|0;if(c>>>0>=q[d+23|0]){break i}continue}break}return 0}e=e+1|0;if(e>>>0<s[a+164>>2]){continue}break}break b}if(!$(b,p[a+16>>2],p[1383])){break a}c=Ia(p[a+20>>2]);if(!$(b,c,p[1384])){break a}if(!na(b,p[a+20>>2],c)){break a}c=Ia(p[a+24>>2]);if(!$(b,c,p[1385])){break a}if(!na(b,p[a+24>>2],c)){break a}if(!$(b,p[a+28>>2],p[1386])){break a}if(!$(b,p[a+32>>2],p[1387])){break a}if(!$(b,p[a+36>>2],p[1388])){break a}if(!$(b,p[a+40>>2],p[1389])){break a}if(!$(b,p[a+44>>2],p[1390])){break a}if(na(b,p[a+48>>2],p[a+44>>2])){break b}break a}if(!na(b,p[a+16>>2],p[a+8>>2])){break a}}u=1}return u}function Rd(a,b,c,d,e,f,g,h,i){var j=0,k=0,l=0,o=0,r=0;j=O-96|0;O=j;a:{b:{if(p[a+384>>2]){p[j+72>>2]=0;p[j+76>>2]=0;p[j+80>>2]=0;p[j+84>>2]=0;p[j+88>>2]=0;p[j+92>>2]=0;p[j+64>>2]=0;p[j+68>>2]=0;k=p[a+396>>2];l=d;o=p[a+392>>2];r=d+o|0;if(r>>>0<o>>>0){k=k+1|0}p[j+80>>2]=r;p[j+84>>2]=k;c:{d:{if(p[a+388>>2]){if((c|0)!=38){break c}n[j|0]=q[7536];c=p[2721];c=q[c|0]|q[c+1|0]<<8|(q[c+2|0]<<16|q[c+3|0]<<24);n[j+5|0]=1;n[j+6|0]=0;n[j+1|0]=c;n[j+2|0]=c>>>8;n[j+3|0]=c>>>16;n[j+4|0]=c>>>24;k=p[a+4>>2];c=q[5409]|q[5410]<<8|(q[5411]<<16|q[5412]<<24);n[j+9|0]=c;n[j+10|0]=c>>>8;n[j+11|0]=c>>>16;n[j+12|0]=c>>>24;n[j+8|0]=k;n[j+7|0]=k>>>8;c=q[b+34|0]|q[b+35|0]<<8|(q[b+36|0]<<16|q[b+37|0]<<24);k=q[b+30|0]|q[b+31|0]<<8|(q[b+32|0]<<16|q[b+33|0]<<24);n[j+43|0]=k;n[j+44|0]=k>>>8;n[j+45|0]=k>>>16;n[j+46|0]=k>>>24;n[j+47|0]=c;n[j+48|0]=c>>>8;n[j+49|0]=c>>>16;n[j+50|0]=c>>>24;c=q[b+28|0]|q[b+29|0]<<8|(q[b+30|0]<<16|q[b+31|0]<<24);k=q[b+24|0]|q[b+25|0]<<8|(q[b+26|0]<<16|q[b+27|0]<<24);n[j+37|0]=k;n[j+38|0]=k>>>8;n[j+39|0]=k>>>16;n[j+40|0]=k>>>24;n[j+41|0]=c;n[j+42|0]=c>>>8;n[j+43|0]=c>>>16;n[j+44|0]=c>>>24;c=q[b+20|0]|q[b+21|0]<<8|(q[b+22|0]<<16|q[b+23|0]<<24);k=q[b+16|0]|q[b+17|0]<<8|(q[b+18|0]<<16|q[b+19|0]<<24);n[j+29|0]=k;n[j+30|0]=k>>>8;n[j+31|0]=k>>>16;n[j+32|0]=k>>>24;n[j+33|0]=c;n[j+34|0]=c>>>8;n[j+35|0]=c>>>16;n[j+36|0]=c>>>24;c=q[b+12|0]|q[b+13|0]<<8|(q[b+14|0]<<16|q[b+15|0]<<24);k=q[b+8|0]|q[b+9|0]<<8|(q[b+10|0]<<16|q[b+11|0]<<24);n[j+21|0]=k;n[j+22|0]=k>>>8;n[j+23|0]=k>>>16;n[j+24|0]=k>>>24;n[j+25|0]=c;n[j+26|0]=c>>>8;n[j+27|0]=c>>>16;n[j+28|0]=c>>>24;c=q[b+4|0]|q[b+5|0]<<8|(q[b+6|0]<<16|q[b+7|0]<<24);b=q[b|0]|q[b+1|0]<<8|(q[b+2|0]<<16|q[b+3|0]<<24);n[j+13|0]=b;n[j+14|0]=b>>>8;n[j+15|0]=b>>>16;n[j+16|0]=b>>>24;n[j+17|0]=c;n[j+18|0]=c>>>8;n[j+19|0]=c>>>16;n[j+20|0]=c>>>24;p[j+68>>2]=51;p[j+72>>2]=1;p[j+64>>2]=j;p[a+388>>2]=0;break d}p[j+68>>2]=c;p[j+64>>2]=b}if(f){p[j+76>>2]=1}b=a+8|0;if(xc(b,j- -64|0)){break c}c=a+368|0;if(!d){while(1){if(!tb(b,c,1)){break b}if(m[g](h,p[a+368>>2],p[a+372>>2],0,e,i)){break c}if(!m[g](h,p[a+376>>2],p[a+380>>2],0,e,i)){continue}break c}}while(1){if(!uc(b,c)){break b}if(m[g](h,p[a+368>>2],p[a+372>>2],0,e,i)){break c}if(!m[g](h,p[a+376>>2],p[a+380>>2],0,e,i)){continue}break}}g=1;break a}g=1;if(d|e|(c|0)!=4|(q[b|0]|q[b+1|0]<<8|(q[b+2|0]<<16|q[b+3|0]<<24))!=(q[5409]|q[5410]<<8|(q[5411]<<16|q[5412]<<24))){break a}p[a+384>>2]=1;l=d}b=a;d=b;c=p[b+396>>2];a=l+p[b+392>>2]|0;if(a>>>0<l>>>0){c=c+1|0}p[d+392>>2]=a;p[b+396>>2]=c;g=0}O=j+96|0;return g}function vc(a,b){var c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0,r=0;e=-1;a:{b:{if(!a){break b}g=p[a>>2];if(!g){break b}d=p[b>>2];k=q[d+5|0];f=p[b+12>>2];l=p[b+8>>2];i=q[d+26|0];n=q[d+18|0]|q[d+19|0]<<8|(q[d+20|0]<<16|q[d+21|0]<<24);j=q[d+14|0]|q[d+15|0]<<8|(q[d+16|0]<<16|q[d+17|0]<<24);o=q[d+6|0]|q[d+7|0]<<8|(q[d+8|0]<<16|q[d+9|0]<<24);r=q[d+10|0]|q[d+11|0]<<8|(q[d+12|0]<<16|q[d+13|0]<<24);m=q[d+4|0];c=p[a+36>>2];b=p[a+12>>2];if(b){h=p[a+8>>2]-b|0;p[a+8>>2]=h;if(h){qa(g,b+g|0,h)}p[a+12>>2]=0}if(c){b=a;g=p[a+28>>2]-c|0;if(g){h=p[a+16>>2];qa(h,h+(c<<2)|0,g<<2);g=p[a+20>>2];qa(g,g+(c<<3)|0,p[a+28>>2]-c<<3);h=p[a+28>>2]-c|0}else{h=0}p[b+28>>2]=h;p[a+36>>2]=0;p[a+32>>2]=p[a+32>>2]-c}if((j|0)!=p[a+336>>2]|m){break b}if(Jb(a,i+1|0)){break b}h=k&1;g=p[a+340>>2];c:{if((g|0)==(n|0)){break c}c=p[a+32>>2];j=p[a+28>>2];if((c|0)<(j|0)){e=p[a+8>>2];m=p[a+16>>2];b=c;while(1){e=e-q[m+(b<<2)|0]|0;b=b+1|0;if((b|0)<(j|0)){continue}break}p[a+8>>2]=e}p[a+28>>2]=c;if((g|0)==-1){break c}b=c+1|0;p[a+28>>2]=b;p[p[a+16>>2]+(c<<2)>>2]=1024;p[a+32>>2]=b}g=k&2;e=0;d:{if(!h){break d}b=p[a+28>>2];if(p[(p[a+16>>2]+(b<<2)|0)+ -4>>2]!=1024?(b|0)>=1:0){break d}g=0;if(!i){break d}b=0;while(1){e=b+1|0;b=q[(b+d|0)+27|0];f=f-b|0;l=b+l|0;if((b|0)!=255){break d}b=e;if((i|0)!=(b|0)){continue}break}e=i}if(f){c=p[a+4>>2];b=p[a+8>>2];e:{if((c-f|0)>(b|0)){c=p[a>>2];break e}if((c|0)>(2147483647-f|0)){break a}b=c+f|0;b=(b|0)<2147482623?b+1024|0:b;c=fa(p[a>>2],b);if(!c){break a}p[a>>2]=c;p[a+4>>2]=b;b=p[a+8>>2]}da(b+c|0,l,f);p[a+8>>2]=p[a+8>>2]+f}l=k&4;f:{if((e|0)>=(i|0)){break f}k=p[a+20>>2];h=p[a+16>>2];c=p[a+28>>2];b=h+(c<<2)|0;f=q[(d+e|0)+27|0];p[b>>2]=f;j=k+(c<<3)|0;p[j>>2]=-1;p[j+4>>2]=-1;if(g){p[b>>2]=f|256}b=c+1|0;p[a+28>>2]=b;e=e+1|0;g:{if((f|0)==255){c=-1;break g}p[a+32>>2]=b}if((e|0)!=(i|0)){while(1){g=q[(d+e|0)+27|0];p[h+(b<<2)>>2]=g;f=k+(b<<3)|0;p[f>>2]=-1;p[f+4>>2]=-1;f=b+1|0;p[a+28>>2]=f;e=e+1|0;if((g|0)!=255){p[a+32>>2]=f;c=b}b=f;if((e|0)!=(i|0)){continue}break}}if((c|0)==-1){break f}b=p[a+20>>2]+(c<<3)|0;p[b>>2]=o;p[b+4>>2]=r}h:{if(!l){break h}p[a+328>>2]=1;b=p[a+28>>2];if((b|0)<1){break h}b=(p[a+16>>2]+(b<<2)|0)+ -4|0;p[b>>2]=p[b>>2]|512}p[a+340>>2]=n+1;e=0}return e}b=p[a>>2];if(b){Y(b)}b=p[a+16>>2];if(b){Y(b)}b=p[a+20>>2];if(b){Y(b)}ga(a,360);return-1}function Ha(a,b,c){var d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,n=0,o=0,r=0,s=0,t=0,u=0,w=0,x=0;f=O-16|0;O=f;d=eb(p[p[a+4>>2]+6856>>2],f+4|0,f);h=p[a>>2];a:{b:{if(!d){p[h>>2]=8;break b}c:{if(!p[h+4>>2]){break c}h=p[a+4>>2];p[h+11804>>2]=p[f+4>>2];p[h+11812>>2]=p[f>>2];if(!p[h+11756>>2]){p[h+11760>>2]=1;break c}if(Pb(p[h+11752>>2])){if(!p[p[a>>2]+4>>2]|c|p[p[p[p[a+4>>2]+11752>>2]>>2]>>2]!=4){break c}}b=p[p[a+4>>2]+6856>>2];p[b+12>>2]=0;p[b+16>>2]=0;a=p[a>>2];if(p[a>>2]==4){break a}p[a>>2]=3;break a}h=p[f>>2];r=p[f+4>>2];p[f+8>>2]=0;p[f+12>>2]=0;d:{e:{d=p[a+4>>2];e=p[d+7272>>2];if(!e){break e}if((m[e](a,f+8|0,p[d+7288>>2])|0)!=1){break e}break d}f:{if(b){break f}g:{switch(q[r|0]&127){case 0:e=p[f+12>>2];d=p[a>>2];p[d+608>>2]=p[f+8>>2];p[d+612>>2]=e;break f;case 3:break g;default:break f}}d=p[a>>2];if(p[d+616>>2]|p[d+620>>2]){break f}e=p[f+12>>2];p[d+616>>2]=p[f+8>>2];p[d+620>>2]=e}j=p[a+4>>2];i=p[j+7048>>2];h:{if(!i){break h}g=p[a>>2];e=g;d=p[e+628>>2];e=p[e+624>>2];n=d;if(!(e|d)){break h}s=p[i>>2];if(!s){break h}k=p[j+7292>>2];if(k>>>0>=s>>>0){break h}o=p[j+7316>>2];d=o;t=p[j+7312>>2];u=p[g+36>>2];g=u;l=t+g|0;if(l>>>0<g>>>0){d=d+1|0}g=l+ -1|0;d=d+ -1|0;d=(g|0)!=-1?d+1|0:d;w=g;x=p[i+4>>2];while(1){l=v(k,24)+x|0;i=l;g=p[i>>2];i=p[i+4>>2];if((d|0)==(i|0)&g>>>0>w>>>0|i>>>0>d>>>0){break h}if((i|0)==(o|0)&g>>>0>=t>>>0|i>>>0>o>>>0){p[l>>2]=t;p[l+4>>2]=o;i=p[f+8>>2];g=p[f+12>>2];p[l+16>>2]=u;p[l+8>>2]=i-e;p[l+12>>2]=g-(n+(i>>>0<e>>>0)|0)}k=k+1|0;p[j+7292>>2]=k;if((k|0)!=(s|0)){continue}break}}i:{if(p[j+7260>>2]){c=Rd(p[a>>2]+632|0,r,h,b,p[j+7056>>2],c,p[j+7276>>2],a,p[j+7288>>2]);break i}c=m[p[j+7276>>2]](a,r,h,b,p[j+7056>>2],p[j+7288>>2])|0}if(!c){c=p[a+4>>2];e=c;g=c;d=p[c+7308>>2];n=h+p[c+7304>>2]|0;if(n>>>0<h>>>0){d=d+1|0}p[g+7304>>2]=n;p[e+7308>>2]=d;e=p[c+7316>>2];d=b;n=d+p[c+7312>>2]|0;if(n>>>0<d>>>0){e=e+1|0}p[c+7312>>2]=n;p[c+7316>>2]=e;k=1;h=p[c+7320>>2];d=p[c+7056>>2]+1|0;p[c+7320>>2]=h>>>0>d>>>0?h:d;c=p[p[a+4>>2]+6856>>2];p[c+12>>2]=0;p[c+16>>2]=0;if(!b){break a}b=p[a+4>>2]+6896|0;c=p[b>>2];g=b;b=p[f>>2];p[g>>2]=b>>>0<c>>>0?b:c;c=p[a+4>>2]+6900|0;a=p[c>>2];p[c>>2]=b>>>0>a>>>0?b:a;break a}}p[p[a>>2]>>2]=5;b=p[p[a+4>>2]+6856>>2];p[b+12>>2]=0;p[b+16>>2]=0;p[p[a>>2]>>2]=5}k=0}O=f+16|0;return k}function Rc(a,b){var c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0;e=O-48|0;O=e;k=p[2644];l=p[2641];while(1){c=p[b+4>>2];a:{if(c>>>0<s[b+104>>2]){p[b+4>>2]=c+1;c=q[c|0];break a}c=ha(b)}if((c|0)==32|c+ -9>>>0<5){continue}break}g=1;b:{c:{switch(c+ -43|0){case 0:case 2:break c;default:break b}}g=(c|0)==45?-1:1;c=p[b+4>>2];if(c>>>0<s[b+104>>2]){p[b+4>>2]=c+1;c=q[c|0];break b}c=ha(b)}d:{e:{f:{while(1){if(n[d+10484|0]==(c|32)){g:{if(d>>>0>6){break g}c=p[b+4>>2];if(c>>>0<s[b+104>>2]){p[b+4>>2]=c+1;c=q[c|0];break g}c=ha(b)}d=d+1|0;if((d|0)!=8){continue}break f}break}if((d|0)!=3){if((d|0)==8){break f}if(d>>>0<4){break e}if((d|0)==8){break f}}c=p[b+104>>2];if(c){p[b+4>>2]=p[b+4>>2]+ -1}if(d>>>0<4){break f}while(1){if(c){p[b+4>>2]=p[b+4>>2]+ -1}d=d+ -1|0;if(d>>>0>3){continue}break}}Sc(e,w(w(g|0)*w(G)));h=p[e+8>>2];f=p[e+12>>2];i=p[e>>2];j=p[e+4>>2];break d}h:{i:{j:{if(d){break j}d=0;while(1){if(n[d+10493|0]!=(c|32)){break j}k:{if(d>>>0>1){break k}c=p[b+4>>2];if(c>>>0<s[b+104>>2]){p[b+4>>2]=c+1;c=q[c|0];break k}c=ha(b)}d=d+1|0;if((d|0)!=3){continue}break}break i}l:{switch(d|0){case 0:m:{if((c|0)!=48){break m}d=p[b+4>>2];n:{if(d>>>0<s[b+104>>2]){p[b+4>>2]=d+1;d=q[d|0];break n}d=ha(b)}if((d&-33)==88){Bc(e+16|0,b,l,k,g);h=p[e+24>>2];f=p[e+28>>2];i=p[e+16>>2];j=p[e+20>>2];break d}if(!p[b+104>>2]){break m}p[b+4>>2]=p[b+4>>2]+ -1}Dc(e+32|0,b,c,l,k,g);h=p[e+40>>2];f=p[e+44>>2];i=p[e+32>>2];j=p[e+36>>2];break d;case 3:break i;default:break l}}if(p[b+104>>2]){p[b+4>>2]=p[b+4>>2]+ -1}break h}o:{c=p[b+4>>2];p:{if(c>>>0<s[b+104>>2]){p[b+4>>2]=c+1;c=q[c|0];break p}c=ha(b)}if((c|0)==40){d=1;break o}f=2147450880;if(!p[b+104>>2]){break d}p[b+4>>2]=p[b+4>>2]+ -1;break d}while(1){q:{c=p[b+4>>2];r:{if(c>>>0<s[b+104>>2]){p[b+4>>2]=c+1;c=q[c|0];break r}c=ha(b)}if(!(c+ -48>>>0<10|c+ -65>>>0<26|(c|0)==95)){if(c+ -97>>>0>=26){break q}}d=d+1|0;continue}break}f=2147450880;if((c|0)==41){break d}c=p[b+104>>2];if(c){p[b+4>>2]=p[b+4>>2]+ -1}if(!d){break d}while(1){d=d+ -1|0;if(c){p[b+4>>2]=p[b+4>>2]+ -1}if(d){continue}break}break d}p[2896]=28;p[b+112>>2]=0;p[b+116>>2]=0;c=p[b+8>>2];d=c-p[b+4>>2]|0;p[b+120>>2]=d;p[b+124>>2]=d>>31;p[b+104>>2]=c}p[a>>2]=i;p[a+4>>2]=j;p[a+8>>2]=h;p[a+12>>2]=f;O=e+48|0}function Ub(a,b){var c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0;f=O-16|0;O=f;a:{if(!$(b,p[1394],p[1395])){break a}if(!$(b,0,p[1396])){break a}if(!$(b,p[a+20>>2]!=0,p[1397])){break a}i=16;j=1;d=b;b:{c:{d:{e:{f:{g:{h:{i:{j:{c=p[a>>2];if((c|0)<=2047){if((c|0)<=575){e=1;if((c|0)==192){break b}if((c|0)==256){break g}if((c|0)!=512){break c}e=9;break b}if((c|0)==576){break j}if((c|0)==1024){break f}if((c|0)!=1152){break c}e=3;break b}if((c|0)<=4607){if((c|0)==2048){break e}if((c|0)==2304){break i}if((c|0)!=4096){break c}e=12;break b}if((c|0)<=16383){if((c|0)==4608){break h}if((c|0)!=8192){break c}e=13;break b}if((c|0)==16384){break d}if((c|0)!=32768){break c}e=15;break b}e=2;break b}e=4;break b}e=5;break b}e=8;break b}e=10;break b}e=11;break b}e=14;break b}c=c>>>0<257;i=c?8:16;j=0;e=c?6:7}if(!$(d,e,p[1398])){break a}k:{l:{m:{n:{o:{p:{q:{r:{c=p[a+4>>2];if((c|0)<=44099){if((c|0)<=22049){if((c|0)==8e3){break r}if((c|0)!=16e3){break l}d=5;break k}if((c|0)==22050){break q}if((c|0)==24e3){break p}if((c|0)!=32e3){break l}d=8;break k}if((c|0)<=95999){if((c|0)==44100){break o}if((c|0)==48e3){break n}d=1;if((c|0)==88200){break k}break l}if((c|0)==96e3){break m}if((c|0)!=192e3){if((c|0)!=176400){break l}d=2;break k}d=3;break k}d=4;break k}d=6;break k}d=7;break k}d=9;break k}d=10;break k}d=11;break k}g=(c>>>0)%1e3|0;if(c>>>0<=255e3){d=12;h=12;if(!g){break k}}if(!((c>>>0)%10)){d=14;h=14;break k}d=c>>>0<65536?13:0;h=d}g=0;if(!$(b,d,p[1399])){break a}s:{t:{switch(p[a+12>>2]){case 0:d=p[a+8>>2]+ -1|0;break s;case 1:d=8;break s;case 2:d=9;break s;case 3:break t;default:break s}}d=10}if(!$(b,d,p[1400])){break a}d=b;c=Ie(p[a+16>>2]+ -8|0,30);if(c>>>0<=4){c=p[(c<<2)+10464>>2]}else{c=0}if(!$(d,c,p[1401])){break a}if(!$(b,0,p[1402])){break a}u:{if(!p[a+20>>2]){if(se(b,p[a+24>>2])){break u}break a}if(!re(b,p[a+24>>2],p[a+28>>2])){break a}}if(!j){if(!$(b,p[a>>2]+ -1|0,i)){break a}}v:{w:{switch(h+ -12|0){case 0:if($(b,s[a+4>>2]/1e3|0,8)){break v}break a;case 1:if($(b,p[a+4>>2],16)){break v}break a;case 2:break w;default:break v}}if(!$(b,s[a+4>>2]/10|0,16)){break a}}if(!te(b,f+15|0)){break a}g=($(b,q[f+15|0],p[1403])|0)!=0}O=f+16|0;return g}function Bb(a,b,c,d,e,f,g,h,i){var j=0,k=0,l=0,m=0,n=0,o=0,q=0,r=0,s=0,t=0,u=0,v=0,w=0;j=O-128|0;O=j;a:{b:{c:{if(!za(f,g,h,i,0,0,0,0)){break c}m=Qc(f,g,h,i);u=e>>>16|0;q=u&32767;if((q|0)==32767){break c}if(m){break b}}aa(j+16|0,b,c,d,e,f,g,h,i);e=p[j+16>>2];d=p[j+20>>2];c=p[j+24>>2];b=p[j+28>>2];Lb(j,e,d,c,b,e,d,c,b);d=p[j+8>>2];e=p[j+12>>2];h=p[j>>2];i=p[j+4>>2];break a}n=e&65535|q<<16;l=n;k=d;n=h;t=i>>>16&32767;r=i&65535|t<<16;if((za(b,c,k,l,f,g,h,r)|0)<=0){if(za(b,c,k,l,f,g,n,r)){h=b;i=c;break a}aa(j+112|0,b,c,d,e,0,0,0,0);d=p[j+120>>2];e=p[j+124>>2];h=p[j+112>>2];i=p[j+116>>2];break a}if(q){i=c;h=b}else{aa(j+96|0,b,c,k,l,0,0,0,1081540608);h=p[j+108>>2];l=h;k=p[j+104>>2];q=(h>>>16|0)+ -120|0;i=p[j+100>>2];h=p[j+96>>2]}if(!t){aa(j+80|0,f,g,n,r,0,0,0,1081540608);f=p[j+92>>2];r=f;n=p[j+88>>2];t=(f>>>16|0)+ -120|0;g=p[j+84>>2];f=p[j+80>>2]}w=n;m=n;n=k-m|0;l=l&65535|65536;v=r&65535|65536;o=(g|0)==(i|0)&h>>>0<f>>>0|i>>>0<g>>>0;m=(l-(v+(k>>>0<m>>>0)|0)|0)-(n>>>0<o>>>0)|0;s=n-o|0;o=(m|0)>-1?1:0;n=h-f|0;r=i-((h>>>0<f>>>0)+g|0)|0;if((q|0)>(t|0)){while(1){d:{if(o){if(!(n|s|(m|r))){aa(j+32|0,b,c,d,e,0,0,0,0);d=p[j+40>>2];e=p[j+44>>2];h=p[j+32>>2];i=p[j+36>>2];break a}k=r>>>31|0;l=0;h=s;o=m<<1|h>>>31;h=h<<1;break d}m=l<<1|k>>>31;k=k<<1;l=m;n=h;r=i;o=0;h=i>>>31|0}k=h|k;i=k;h=w;s=i-h|0;l=l|o;m=l-((i>>>0<h>>>0)+v|0)|0;h=n;o=r<<1|h>>>31;h=h<<1;i=o;o=(g|0)==(i|0)&h>>>0<f>>>0|i>>>0<g>>>0;m=m-(s>>>0<o>>>0)|0;s=s-o|0;o=(m|0)>-1?1:0;n=h-f|0;r=i-((h>>>0<f>>>0)+g|0)|0;q=q+ -1|0;if((q|0)>(t|0)){continue}break}q=t}e:{if(!o){break e}h=n;k=s;i=r;l=m;if(h|k|(i|l)){break e}aa(j+48|0,b,c,d,e,0,0,0,0);d=p[j+56>>2];e=p[j+60>>2];h=p[j+48>>2];i=p[j+52>>2];break a}if((l|0)==65535|l>>>0<65535){while(1){d=i>>>31|0;b=0;q=q+ -1|0;m=i<<1|h>>>31;h=h<<1;i=m;o=l<<1|k>>>31;k=k<<1|d;b=b|o;l=b;if((b|0)==65536&k>>>0<0|b>>>0<65536){continue}break}}b=u&32768;if((q|0)<=0){aa(j- -64|0,h,i,k,l&65535|(b|q+120)<<16,0,0,0,1065811968);d=p[j+72>>2];e=p[j+76>>2];h=p[j+64>>2];i=p[j+68>>2];break a}d=k;e=l&65535|(b|q)<<16}p[a>>2]=h;p[a+4>>2]=i;p[a+8>>2]=d;p[a+12>>2]=e;O=j+128|0}function xd(a,b,c){a=a|0;b=b|0;c=c|0;var d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0,q=0,r=0;d=p[a>>2];j=p[d+36>>2];r=j+1|0;a:{b:{k=p[d+24>>2];if(!(!p[d+16>>2]|(k|0)!=2)){while(1){f=p[a+4>>2];if(p[d+4>>2]){d=p[f+11800>>2];e=r-p[f+7052>>2]|0;g=c-i|0;h=e>>>0<g>>>0?e:g;c:{if(!h){break c}if(!k){d=d+h|0;break c}e=i<<1;l=p[f+11768>>2];q=p[f+11764>>2];g=0;while(1){n=d<<2;o=e<<2;p[n+q>>2]=p[o+b>>2];p[l+n>>2]=p[(o|4)+b>>2];d=d+1|0;e=e+2|0;g=g+1|0;if((h|0)!=(g|0)){continue}break}}p[f+11800>>2]=d}e=i>>>0<c>>>0;d=p[f+7052>>2];d:{if(d>>>0>j>>>0|i>>>0>=c>>>0){break d}l=p[f+40>>2];q=p[f+8>>2];n=p[f+36>>2];o=p[f+4>>2];while(1){e=d<<2;h=(m<<2)+b|0;g=p[h>>2];p[e+o>>2]=g;h=p[h+4>>2];p[e+q>>2]=h;p[e+l>>2]=g-h;p[e+n>>2]=g+h>>1;d=d+1|0;m=m+2|0;i=i+1|0;e=i>>>0<c>>>0;if(i>>>0>=c>>>0){break d}if(d>>>0<=j>>>0){continue}break}}p[f+7052>>2]=d;if(d>>>0>j>>>0){h=0;if(!Ra(a,0,0)){break a}d=p[a+4>>2];g=p[d+4>>2];h=g;g=j<<2;p[h>>2]=p[h+g>>2];f=p[d+8>>2];p[f>>2]=p[f+g>>2];f=p[d+36>>2];p[f>>2]=p[f+g>>2];f=p[d+40>>2];p[f>>2]=p[f+g>>2];p[d+7052>>2]=1}if(!e){break b}d=p[a>>2];continue}}while(1){i=p[a+4>>2];if(p[d+4>>2]){g=p[i+11800>>2];d=r-p[i+7052>>2]|0;e=c-f|0;h=d>>>0<e>>>0?d:e;e:{if(!h){break e}if(!k){g=g+h|0;break e}e=v(f,k);l=0;while(1){d=0;while(1){p[p[(i+(d<<2)|0)+11764>>2]+(g<<2)>>2]=p[(e<<2)+b>>2];e=e+1|0;d=d+1|0;if((k|0)!=(d|0)){continue}break}g=g+1|0;l=l+1|0;if((h|0)!=(l|0)){continue}break}}p[i+11800>>2]=g}g=f>>>0<c>>>0;e=p[i+7052>>2];f:{if(e>>>0>j>>>0|f>>>0>=c>>>0){break f}if(k){while(1){d=0;while(1){p[p[(i+(d<<2)|0)+4>>2]+(e<<2)>>2]=p[(m<<2)+b>>2];m=m+1|0;d=d+1|0;if((k|0)!=(d|0)){continue}break}e=e+1|0;f=f+1|0;g=f>>>0<c>>>0;if(f>>>0>=c>>>0){break f}if(e>>>0<=j>>>0){continue}break f}}while(1){e=e+1|0;f=f+1|0;g=f>>>0<c>>>0;if(f>>>0>=c>>>0){break f}if(e>>>0<=j>>>0){continue}break}}p[i+7052>>2]=e;if(e>>>0>j>>>0){d=0;h=d;if(!Ra(a,0,0)){break a}e=p[a+4>>2];if(k){while(1){i=p[(e+(d<<2)|0)+4>>2];p[i>>2]=p[i+(j<<2)>>2];d=d+1|0;if((k|0)!=(d|0)){continue}break}}p[e+7052>>2]=1}if(!g){break b}d=p[a>>2];continue}}h=1}return h|0}function tb(a,b,c){var d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,r=0,s=0;a:{if(!a){break a}j=p[a+28>>2];d=(j|0)<255?j:255;if(!d){break a}k=p[a>>2];if(!k){break a}b:{c:{d:{l=p[a+332>>2];if(l){if((j|0)>=1){break d}i=-1;g=-1;d=0;break c}d=(d|0)>0?d:0;while(1){if((d|0)==(f|0)){break c}h=f<<2;e=f+1|0;f=e;if(q[h+p[a+16>>2]|0]==255){continue}break}d=e;break c}e=(d|0)>1?d:1;i=-1;g=-1;d=0;e:{while(1){if(!((f|0)<=4096|(h|0)<=3)){c=1;break e}h=0;m=q[p[a+16>>2]+(d<<2)|0];if((m|0)!=255){r=r+1|0;h=r;g=p[a+20>>2]+(d<<3)|0;i=p[g>>2];g=p[g+4>>2]}f=f+m|0;d=d+1|0;if((e|0)!=(d|0)){continue}break}d=e}e=255;if((d|0)==255){break b}}e=d;if(!c){break a}}p[a+40>>2]=1399285583;o[a+44>>1]=0;h=p[a+16>>2];c=(q[h+1|0]^-1)&1;c=l?c:c|2;n[a+45|0]=c;if(!(!p[a+328>>2]|(e|0)!=(j|0))){n[a+45|0]=c|4}p[a+332>>2]=1;c=g;n[a+53|0]=c>>>24;n[a+52|0]=c>>>16;n[a+51|0]=c>>>8;n[a+50|0]=c;n[a+49|0]=(c&16777215)<<8|i>>>24;n[a+48|0]=(c&65535)<<16|i>>>16;n[a+47|0]=(c&255)<<24|i>>>8;n[a+46|0]=i;c=p[a+336>>2];n[a+54|0]=c;n[a+55|0]=c>>>8;n[a+56|0]=c>>>16;n[a+57|0]=c>>>24;d=p[a+340>>2];if((d|0)==-1){p[a+340>>2]=0;d=0}n[a+66|0]=e;f=0;o[a+62>>1]=0;o[a+64>>1]=0;n[a+61|0]=d>>>24;n[a+60|0]=d>>>16;n[a+59|0]=d>>>8;n[a+58|0]=d;s=1;p[a+340>>2]=d+1;if((e|0)>=1){d=0;while(1){c=p[h+(d<<2)>>2];n[(a+d|0)+67|0]=c;f=(c&255)+f|0;d=d+1|0;if((e|0)!=(d|0)){continue}break}}p[b>>2]=a+40;c=e+27|0;p[a+324>>2]=c;p[b+4>>2]=c;c=p[a+12>>2];p[b+12>>2]=f;p[b+8>>2]=c+k;c=j-e|0;p[a+28>>2]=c;qa(h,h+(e<<2)|0,c<<2);c=p[a+20>>2];qa(c,c+(e<<3)|0,p[a+28>>2]<<3);p[a+12>>2]=p[a+12>>2]+f;if(!b){break a}a=0;n[p[b>>2]+22|0]=0;n[p[b>>2]+23|0]=0;n[p[b>>2]+24|0]=0;n[p[b>>2]+25|0]=0;c=p[b+4>>2];if((c|0)>=1){g=p[b>>2];d=0;while(1){a=p[((q[d+g|0]^a>>>24)<<2)+6512>>2]^a<<8;d=d+1|0;if((c|0)!=(d|0)){continue}break}}c=p[b+12>>2];if((c|0)>=1){g=p[b+8>>2];d=0;while(1){a=p[((q[d+g|0]^a>>>24)<<2)+6512>>2]^a<<8;d=d+1|0;if((c|0)!=(d|0)){continue}break}}n[p[b>>2]+22|0]=a;n[p[b>>2]+23|0]=a>>>8;n[p[b>>2]+24|0]=a>>>16;n[p[b>>2]+25|0]=a>>>24}return s}function bb(a){a=a|0;var b=0,c=0;c=1;if(p[p[a>>2]>>2]!=9){b=p[a+4>>2];_b(b+3732|0,b+3636|0);Y(p[p[a+4>>2]+452>>2]);p[p[a+4>>2]+452>>2]=0;b=p[a+4>>2];p[b+252>>2]=0;Be(p[b+56>>2]);b=p[a+4>>2];c=p[b+60>>2];if(c){Y(c+ -16|0);p[p[a+4>>2]+60>>2]=0;b=p[a+4>>2]}c=p[b+3592>>2];if(c){Y(c);p[p[a+4>>2]+92>>2]=0;p[p[a+4>>2]+3592>>2]=0;b=p[a+4>>2]}c=p[b- -64>>2];if(c){Y(c+ -16|0);p[p[a+4>>2]- -64>>2]=0;b=p[a+4>>2]}c=p[b+3596>>2];if(c){Y(c);p[p[a+4>>2]+96>>2]=0;p[p[a+4>>2]+3596>>2]=0;b=p[a+4>>2]}c=p[b+68>>2];if(c){Y(c+ -16|0);p[p[a+4>>2]+68>>2]=0;b=p[a+4>>2]}c=p[b+3600>>2];if(c){Y(c);p[p[a+4>>2]+100>>2]=0;p[p[a+4>>2]+3600>>2]=0;b=p[a+4>>2]}c=p[b+72>>2];if(c){Y(c+ -16|0);p[p[a+4>>2]+72>>2]=0;b=p[a+4>>2]}c=p[b+3604>>2];if(c){Y(c);p[p[a+4>>2]+104>>2]=0;p[p[a+4>>2]+3604>>2]=0;b=p[a+4>>2]}c=p[b+76>>2];if(c){Y(c+ -16|0);p[p[a+4>>2]+76>>2]=0;b=p[a+4>>2]}c=p[b+3608>>2];if(c){Y(c);p[p[a+4>>2]+108>>2]=0;p[p[a+4>>2]+3608>>2]=0;b=p[a+4>>2]}c=p[b+80>>2];if(c){Y(c+ -16|0);p[p[a+4>>2]+80>>2]=0;b=p[a+4>>2]}c=p[b+3612>>2];if(c){Y(c);p[p[a+4>>2]+112>>2]=0;p[p[a+4>>2]+3612>>2]=0;b=p[a+4>>2]}c=p[b+84>>2];if(c){Y(c+ -16|0);p[p[a+4>>2]+84>>2]=0;b=p[a+4>>2]}c=p[b+3616>>2];if(c){Y(c);p[p[a+4>>2]+116>>2]=0;p[p[a+4>>2]+3616>>2]=0;b=p[a+4>>2]}c=p[b+88>>2];if(c){Y(c+ -16|0);p[p[a+4>>2]+88>>2]=0;b=p[a+4>>2]}c=p[b+3620>>2];if(c){Y(c);p[p[a+4>>2]+120>>2]=0;p[p[a+4>>2]+3620>>2]=0;b=p[a+4>>2]}p[b+220>>2]=0;p[b+224>>2]=0;if(p[b>>2]){b=p[a>>2]+32|0;sc(b+368|0);ub(b+8|0);b=p[a+4>>2]}c=p[b+52>>2];if(c){if((c|0)!=p[1887]){Eb(c);b=p[a+4>>2]}p[b+52>>2]=0}c=1;if(p[b+3624>>2]){c=!Sa(b+312|0,b+3732|0,16)}p[b+48>>2]=0;p[b+3632>>2]=0;ga(b+608|0,512);p[b+32>>2]=0;p[b+24>>2]=0;p[b+28>>2]=0;p[b+16>>2]=0;p[b+20>>2]=0;p[b+8>>2]=0;p[b+12>>2]=0;p[b>>2]=0;p[b+4>>2]=0;b=p[a+4>>2];p[b+1124>>2]=0;p[b+608>>2]=1;b=p[a>>2];p[b+28>>2]=0;p[b+32>>2]=1;p[p[a>>2]>>2]=9}return c|0}function _c(a,b,c,d,e){var f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=w(0),n=0,o=w(0),q=0,r=w(0);while(1){m=c;c=w(.05000000074505806);if(m<=w(0)){continue}c=w(.949999988079071);if(m>=w(1)){continue}break}c=w(m*w(.5));o=c;m=w(b|0);d=w(m*d);a:{if(w(x(d))<w(2147483648)){k=~~d;break a}k=-2147483648}d=w(o*w(k|0));b:{if(w(x(d))<w(2147483648)){g=~~d;break b}g=-2147483648}i=(g|0)<1;h=b;d=w(m*e);c:{if(w(x(d))<w(2147483648)){j=~~d;break c}j=-2147483648}c=w(c*w(h-j|0));d:{if(w(x(c))<w(2147483648)){h=~~c;break d}h=-2147483648}if(!((b|0)<1|i)){f=g+ -1>>>0<b+ -1>>>0?g:b;l=+(g|0);i=0;n=1;while(1){q=(i<<2)+a|0,r=w(w(.5)-w(ca(w(+(n|0)*3.141592653589793/l))*w(.5))),t[q>>2]=r;n=n+1|0;i=i+1|0;if((i|0)!=(f|0)){continue}break}}i=k-g|0;e:{if((f|0)>=(i|0)|(f|0)>=(b|0)){break e}while(1){p[(f<<2)+a>>2]=1065353216;f=f+1|0;if((f|0)>=(i|0)){break e}if((f|0)<(b|0)){continue}break}}f:{if((f|0)>=(k|0)|(f|0)>=(b|0)){break f}l=+(g|0);while(1){q=(f<<2)+a|0,r=w(w(.5)-w(ca(w(+(g|0)*3.141592653589793/l))*w(.5))),t[q>>2]=r;f=f+1|0;if((f|0)>=(k|0)){break f}g=g+ -1|0;if((f|0)<(b|0)){continue}break}}g:{if((f|0)>=(j|0)|(f|0)>=(b|0)){break g}g=f^-1;k=g+j|0;g=b+g|0;ga((f<<2)+a|0,((k>>>0<g>>>0?k:g)<<2)+4|0);while(1){f=f+1|0;if((f|0)>=(j|0)){break g}if((f|0)<(b|0)){continue}break}}j=h+j|0;h:{if((f|0)>=(j|0)|(f|0)>=(b|0)){break h}l=+(h|0);g=1;while(1){q=(f<<2)+a|0,r=w(w(.5)-w(ca(w(+(g|0)*3.141592653589793/l))*w(.5))),t[q>>2]=r;f=f+1|0;if((f|0)>=(j|0)){break h}g=g+1|0;if((f|0)<(b|0)){continue}break}}g=b-h|0;i:{if((f|0)>=(g|0)|(f|0)>=(b|0)){break i}while(1){p[(f<<2)+a>>2]=1065353216;f=f+1|0;if((f|0)>=(g|0)){break i}if((f|0)<(b|0)){continue}break}}if((f|0)<(b|0)){l=+(h|0);while(1){q=(f<<2)+a|0,r=w(w(.5)-w(ca(w(+(h|0)*3.141592653589793/l))*w(.5))),t[q>>2]=r;h=h+ -1|0;f=f+1|0;if((f|0)!=(b|0)){continue}break}}}function oe(a,b,c){a=a|0;b=b|0;c=c|0;var d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=w(0),m=0,n=0,o=0,q=0,r=0,s=0,u=0,v=0,x=0,y=0,z=0,A=w(0);if(b){f=p[a+ -4>>2];d=p[a+ -8>>2];g=f-d|0;e=p[a+ -12>>2];o=g+(e-d|0)|0;y=o+(((e<<1)-d|0)-p[a+ -16>>2]|0)|0;while(1){d=p[(x<<2)+a>>2];e=d>>31;e=e^d+e;h=e+v|0;if(h>>>0<e>>>0){u=u+1|0}v=h;e=d-f|0;h=e>>31;h=h^e+h;f=h+s|0;if(f>>>0<h>>>0){q=q+1|0}s=f;h=e-g|0;f=h>>31;f=f^f+h;g=f+r|0;if(g>>>0<f>>>0){k=k+1|0}r=g;o=h-o|0;f=o>>31;f=f^f+o;g=f+m|0;if(g>>>0<f>>>0){i=i+1|0}m=g;g=o-y|0;f=g>>31;f=f^f+g;g=f+n|0;if(g>>>0<f>>>0){j=j+1|0}n=g;f=d;g=e;y=o;o=h;x=x+1|0;if((x|0)!=(b|0)){continue}break}}d=(k|0)==(q|0)&s>>>0<r>>>0|q>>>0<k>>>0;e=d?s:r;a=e;d=d?q:k;e=(i|0)==(d|0)&e>>>0<m>>>0|d>>>0<i>>>0;h=e?a:m;d=e?d:i;e=(j|0)==(d|0)&h>>>0<n>>>0|d>>>0<j>>>0;h=e?h:n;d=e?d:j;a=0;a:{if((d|0)==(u|0)&v>>>0<h>>>0|u>>>0<d>>>0){break a}d=(i|0)==(k|0)&r>>>0<m>>>0|k>>>0<i>>>0;e=d?r:m;a=e;d=d?k:i;e=(j|0)==(d|0)&e>>>0<n>>>0|d>>>0<j>>>0;h=e?a:n;d=e?d:j;a=1;if((d|0)==(q|0)&s>>>0<h>>>0|q>>>0<d>>>0){break a}a=(i|0)==(j|0)&m>>>0<n>>>0|i>>>0<j>>>0;d=a;e=d?m:n;a=d?i:j;a=(a|0)==(k|0)&r>>>0<e>>>0|k>>>0<a>>>0?2:d?3:4}g=c;if(u|v){l=w(ma((+(v>>>0)+4294967296*+(u>>>0))*.6931471805599453/+(b>>>0))/.6931471805599453)}else{l=w(0)}t[g>>2]=l;g=c;if(q|s){l=w(ma((+(s>>>0)+4294967296*+(q>>>0))*.6931471805599453/+(b>>>0))/.6931471805599453)}else{l=w(0)}t[g+4>>2]=l;g=c;if(k|r){l=w(ma((+(r>>>0)+4294967296*+(k>>>0))*.6931471805599453/+(b>>>0))/.6931471805599453)}else{l=w(0)}t[g+8>>2]=l;g=c;if(i|m){l=w(ma((+(m>>>0)+4294967296*+(i>>>0))*.6931471805599453/+(b>>>0))/.6931471805599453)}else{l=w(0)}t[g+12>>2]=l;if(!(j|n)){t[c+16>>2]=0;return a|0}z=c,A=w(ma((+(n>>>0)+4294967296*+(j>>>0))*.6931471805599453/+(b>>>0))/.6931471805599453),t[z+16>>2]=A;return a|0}function fc(a,b){var c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0;g=p[a+4>>2];c=g&3;d=g&-8;f=d+a|0;a:{if(!c){c=0;if(b>>>0<256){break a}if(d>>>0>=b+4>>>0){c=a;if(d-b>>>0<=p[3017]<<1>>>0){break a}}return 0}b:{if(d>>>0>=b>>>0){c=d-b|0;if(c>>>0<16){break b}p[a+4>>2]=g&1|b|2;b=a+b|0;p[b+4>>2]=c|3;p[f+4>>2]=p[f+4>>2]|1;Fb(b,c);break b}c=0;if(p[2903]==(f|0)){d=d+p[2900]|0;if(d>>>0<=b>>>0){break a}p[a+4>>2]=g&1|b|2;c=a+b|0;b=d-b|0;p[c+4>>2]=b|1;p[2900]=b;p[2903]=c;break b}if(p[2902]==(f|0)){d=d+p[2899]|0;if(d>>>0<b>>>0){break a}c=d-b|0;c:{if(c>>>0>=16){p[a+4>>2]=g&1|b|2;b=a+b|0;p[b+4>>2]=c|1;d=a+d|0;p[d>>2]=c;p[d+4>>2]=p[d+4>>2]&-2;break c}p[a+4>>2]=d|g&1|2;b=a+d|0;p[b+4>>2]=p[b+4>>2]|1;c=0;b=0}p[2902]=b;p[2899]=c;break b}e=p[f+4>>2];if(e&2){break a}h=d+(e&-8)|0;if(h>>>0<b>>>0){break a}j=h-b|0;d:{if(e>>>0<=255){c=p[f+8>>2];e=e>>>3|0;d=p[f+12>>2];if((d|0)==(c|0)){l=11588,m=p[2897]&Ie(-2,e),p[l>>2]=m;break d}p[c+12>>2]=d;p[d+8>>2]=c;break d}i=p[f+24>>2];d=p[f+12>>2];e:{if((f|0)!=(d|0)){c=p[f+8>>2];p[c+12>>2]=d;p[d+8>>2]=c;break e}f:{c=f+20|0;e=p[c>>2];if(e){break f}c=f+16|0;e=p[c>>2];if(e){break f}d=0;break e}while(1){k=c;d=e;c=d+20|0;e=p[c>>2];if(e){continue}c=d+16|0;e=p[d+16>>2];if(e){continue}break}p[k>>2]=0}if(!i){break d}c=p[f+28>>2];e=(c<<2)+11892|0;g:{if(p[e>>2]==(f|0)){p[e>>2]=d;if(d){break g}l=11592,m=p[2898]&Ie(-2,c),p[l>>2]=m;break d}p[i+(p[i+16>>2]==(f|0)?16:20)>>2]=d;if(!d){break d}}p[d+24>>2]=i;c=p[f+16>>2];if(c){p[d+16>>2]=c;p[c+24>>2]=d}c=p[f+20>>2];if(!c){break d}p[d+20>>2]=c;p[c+24>>2]=d}if(j>>>0<=15){p[a+4>>2]=g&1|h|2;b=a+h|0;p[b+4>>2]=p[b+4>>2]|1;break b}p[a+4>>2]=g&1|b|2;b=a+b|0;p[b+4>>2]=j|3;c=a+h|0;p[c+4>>2]=p[c+4>>2]|1;Fb(b,j)}c=a}return c}function mb(a,b,c,d,e,f,g){var h=0,i=0,j=0;h=O-16|0;O=h;a:{if(!e){break a}b:{switch(m[e](a,b,c,g)|0){case 1:p[p[a>>2]>>2]=5;break a;case 0:break b;default:break a}}e=ea(282);p[d>>2]=e;if(!e){p[p[a>>2]>>2]=8;break a}i=27;while(1){p[h+12>>2]=i;b=5;c:{d:{switch(m[f](a,e,h+12|0,g)|0){case 1:b=p[h+12>>2];if(b){break c}b=2;default:p[p[a>>2]>>2]=b;break a;case 3:break a;case 0:break d}}b=p[h+12>>2]}e=b+e|0;i=i-b|0;if(i){continue}break}b=p[d>>2];p[d+4>>2]=q[b+26|0]+27;e:{if(!(n[b+5|0]&1|(q[b|0]|q[b+1|0]<<8|(q[b+2|0]<<16|q[b+3|0]<<24))!=1399285583|((q[b+6|0]|q[b+7|0]<<8|(q[b+8|0]<<16|q[b+9|0]<<24))!=0|(q[b+10|0]|q[b+11|0]<<8|(q[b+12|0]<<16|q[b+13|0]<<24))!=0))){i=q[b+26|0];if(i){break e}}p[p[a>>2]>>2]=2;break a}e=b+27|0;while(1){p[h+12>>2]=i;b=5;f:{g:{switch(m[f](a,e,h+12|0,g)|0){case 1:b=p[h+12>>2];if(b){break f}b=2;default:p[p[a>>2]>>2]=b;break a;case 3:break a;case 0:break g}}b=p[h+12>>2]}e=b+e|0;i=i-b|0;if(i){continue}break}e=0;b=p[d>>2];c=q[b+26|0];h:{if((c|0)!=1){c=c+ -1|0;while(1){if(q[(b+e|0)+27|0]!=255){p[p[a>>2]>>2]=2;break h}e=e+1|0;if(e>>>0<c>>>0){continue}break}}e=q[(b+e|0)+27|0]+v(e,255)|0;p[d+12>>2]=e;i=ea(e?e:1);p[d+8>>2]=i;if(!i){p[p[a>>2]>>2]=8;break h}c=h;if(e){while(1){p[h+12>>2]=e;b=5;i:{j:{switch(m[f](a,i,h+12|0,g)|0){case 1:b=p[h+12>>2];if(b){break i}b=2;default:p[p[a>>2]>>2]=b;break h;case 3:break h;case 0:break j}}b=p[h+12>>2]}i=b+i|0;e=e-b|0;if(e){continue}break}b=p[d>>2]}p[c+12>>2]=q[b+22|0]|q[b+23|0]<<8|(q[b+24|0]<<16|q[b+25|0]<<24);vb(d);b=p[d>>2];if(p[h+12>>2]==(q[b+22|0]|q[b+23|0]<<8|(q[b+24|0]<<16|q[b+25|0]<<24))){j=1;break a}p[p[a>>2]>>2]=2}}O=h+16|0;return j}function qc(a,b){var c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0;i=O-16|0;O=i;a:{if(p[a+4>>2]<0){break a}e=p[a+12>>2];j=p[a+8>>2]-e|0;c=e+p[a>>2]|0;b:{c:{d:{f=p[a+20>>2];e:{if(!f){if((j|0)<27){break a}if((q[c|0]|q[c+1|0]<<8|(q[c+2|0]<<16|q[c+3|0]<<24))!=1399285583){break e}e=q[c+26|0];f=e+27|0;if((j|0)<(f|0)){break a}if(e){e=p[a+24>>2];while(1){e=q[(c+g|0)+27|0]+e|0;p[a+24>>2]=e;g=g+1|0;if(g>>>0<q[c+26|0]){continue}break}}p[a+20>>2]=f}if((p[a+24>>2]+f|0)>(j|0)){break a}e=q[c+22|0]|q[c+23|0]<<8|(q[c+24|0]<<16|q[c+25|0]<<24);p[i+12>>2]=e;g=0;n[c+22|0]=0;n[c+23|0]=0;n[c+24|0]=0;n[c+25|0]=0;k=p[a+24>>2];h=p[a+20>>2];n[c+22|0]=0;n[c+23|0]=0;n[c+24|0]=0;n[c+25|0]=0;if((h|0)>0){f=0;while(1){d=p[((q[c+f|0]^d>>>24)<<2)+6512>>2]^d<<8;f=f+1|0;if((h|0)!=(f|0)){continue}break}}if((k|0)>0){h=c+h|0;while(1){d=p[((q[g+h|0]^d>>>24)<<2)+6512>>2]^d<<8;g=g+1|0;if((k|0)!=(g|0)){continue}break}}n[c+22|0]=d;n[c+23|0]=d>>>8;n[c+24|0]=d>>>16;n[c+25|0]=d>>>24;if(p[i+12>>2]==(q[c+22|0]|q[c+23|0]<<8|(q[c+24|0]<<16|q[c+25|0]<<24))){break d}n[c+22|0]=e;n[c+23|0]=e>>>8;n[c+24|0]=e>>>16;n[c+25|0]=e>>>24}p[a+20>>2]=0;p[a+24>>2]=0;d=zc(c+1|0,j+ -1|0);if(!d){break c}g=p[a>>2];break b}h=p[a+12>>2];f:{if(!b){f=p[a+24>>2];d=p[a+20>>2];break f}e=h+p[a>>2]|0;p[b>>2]=e;d=p[a+20>>2];p[b+4>>2]=d;p[b+8>>2]=d+e;f=p[a+24>>2];p[b+12>>2]=f}p[a+24>>2]=0;p[a+16>>2]=0;p[a+20>>2]=0;d=d+f|0;p[a+12>>2]=h+d;break a}g=p[a>>2];d=g+p[a+8>>2]|0}p[a+12>>2]=d-g;d=c-d|0}O=i+16|0;return d}function Ud(a,b,c,d,e){var f=0,g=0,h=0,i=0,j=0,k=0,l=0,n=0,o=0,r=0,s=0,t=0;i=O-16|0;O=i;k=p[c>>2];p[c>>2]=0;a:{b:{c:{if(!k){break c}l=a+416|0;n=a+368|0;o=a+440|0;r=a+8|0;s=p[2721];t=q[7536];while(1){if(p[a+408>>2]){break c}d:{e:{if(p[a+412>>2]){if(p[a+432>>2]){j=p[a+440>>2];h=p[a+444>>2];f=k-g|0;if(h>>>0>f>>>0){break e}b=da(b,j,h);p[c>>2]=h+p[c>>2];p[a+432>>2]=0;b=b+h|0;break d}f=wc(r,o);if((f|0)>=1){p[a+432>>2]=1;j=p[a+444>>2];if((j|0)<1){break d}h=p[o>>2];if(q[h|0]!=(t|0)){break d}g=3;if((j|0)<9){break a}f=s;if((q[h+1|0]|q[h+2|0]<<8|(q[h+3|0]<<16|q[h+4|0]<<24))!=(q[f|0]|q[f+1|0]<<8|(q[f+2|0]<<16|q[f+3|0]<<24))){break a}f=q[h+5|0];p[a+396>>2]=f;p[a+400>>2]=q[h+6|0];if((f|0)!=1){g=4;break a}p[a+444>>2]=j+ -9;p[a+440>>2]=h+9;break d}if(f){g=2;break a}p[a+412>>2]=0;break d}f=rc(n,l);if((f|0)>=1){if(p[a+404>>2]){f=p[l>>2];f=q[f+14|0]|q[f+15|0]<<8|(q[f+16|0]<<16|q[f+17|0]<<24);p[a+404>>2]=0;p[a+344>>2]=f;p[a+4>>2]=f}if(vc(r,l)){break d}p[a+432>>2]=0;p[a+412>>2]=1;break d}if(f){g=2;break a}f=k-p[c>>2]|0;f=f>>>0>8192?f:8192;g=tc(n,f);if(!g){g=7;break a}p[i+12>>2]=f;f:{switch((m[8](d,g,i+12|0,e)|0)+ -1|0){case 0:p[a+408>>2]=1;break;case 4:break b;default:break f}}if((pc(n,p[i+12>>2])|0)>=0){break d}g=6;break a}b=da(b,j,f);p[c>>2]=f+p[c>>2];p[a+440>>2]=f+p[a+440>>2];p[a+444>>2]=p[a+444>>2]-f;b=b+f|0}g=p[c>>2];if(k>>>0>g>>>0){continue}break}}O=i+16|0;return!g&p[a+408>>2]!=0}g=5}O=i+16|0;return g}function ye(a,b,c,d){var e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0;g=O-16|0;O=g;l=(c<<2)+b|0;a:{if(!d){n=1;if((c|0)<1){break a}while(1){if(!gb(a,g+8|0)){n=0;break a}c=p[g+8>>2];p[b>>2]=c>>>1^0-(c&1);b=b+4|0;if(b>>>0<l>>>0){continue}break}break a}e=p[a+16>>2];k=p[a+8>>2];b:{if(e>>>0<k>>>0){m=p[a+20>>2];i=p[p[a>>2]+(e<<2)>>2]<<m;c=0;break b}c=1}while(1){c:{d:{e:{f:{if(!c){f=32-m|0;g:{if(b>>>0<l>>>0){o=32-d|0;while(1){c=e;h=f;h:{if(i){h=y(i);j=h;break h}while(1){c=c+1|0;if(c>>>0>=k>>>0){break g}i=p[p[a>>2]+(c<<2)>>2];j=y(i);h=j+h|0;if(!i){continue}break}}e=i<<j<<1;j=e>>>o|0;p[g+8>>2]=h;f=(h^-1)+f&31;i:{if(f>>>0>=d>>>0){i=e<<d;f=f-d|0;e=c;break i}e=c+1|0;if(e>>>0>=k>>>0){break f}c=p[p[a>>2]+(e<<2)>>2];f=f+o|0;i=c<<32-f;j=c>>>f|j}p[g+12>>2]=j;c=h<<d|j;p[b>>2]=c>>>1^0-(c&1);b=b+4|0;if(b>>>0<l>>>0){continue}break}}b=e>>>0<k>>>0;p[a+16>>2]=(b&!f)+e;p[a+20>>2]=32-(f?f:b<<5);n=1;break a}p[a+20>>2]=0;c=e+1|0;p[a+16>>2]=k>>>0>c>>>0?k:c;break d}if(!gb(a,g+8|0)){break a}h=p[g+8>>2]+h|0;p[g+8>>2]=h;j=0;f=0;break e}p[a+16>>2]=e;p[a+20>>2]=0}if(!Z(a,g+12|0,d-f|0)){break a}c=h<<d;e=p[g+12>>2]|j;p[g+12>>2]=e;h=0;c=c|e;p[b>>2]=c>>>1^0-(c&1);b=b+4|0;m=p[a+20>>2];k=p[a+8>>2];i=0;e=p[a+16>>2];if(e>>>0<s[a+4>>2]){i=p[p[a>>2]+(e<<2)>>2]<<m}if(e>>>0<k>>>0|b>>>0>=l>>>0){break c}}c=1;continue}c=0;continue}}O=g+16|0;return n}function yd(a,b,c){a=a|0;b=b|0;c=c|0;var d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0,q=0,r=0,s=0,t=0;f=p[a>>2];l=p[f+36>>2];r=l+1|0;e=p[a+4>>2];k=p[f+24>>2];n=l<<2;a:{while(1){d=r-p[e+7052>>2]|0;g=c-h|0;g=d>>>0<g>>>0?d:g;if(p[f+4>>2]){if(k){f=g<<2;d=0;while(1){i=d<<2;da(p[(i+e|0)+11764>>2]+(p[e+11800>>2]<<2)|0,p[b+i>>2]+(h<<2)|0,f);d=d+1|0;if((k|0)!=(d|0)){continue}break}}e=e+11800|0;p[e>>2]=g+p[e>>2]}if(k){f=g<<2;e=0;d=0;while(1){i=d<<2;m=p[i+b>>2];if(!m){break a}j=i;i=p[a+4>>2];da(p[(j+i|0)+4>>2]+(p[i+7052>>2]<<2)|0,m+(h<<2)|0,f);d=d+1|0;if((k|0)!=(d|0)){continue}break}}f=p[a>>2];b:{if(p[f+16>>2]){e=p[a+4>>2];if(h>>>0>=c>>>0){break b}d=p[e+7052>>2];if(d>>>0>l>>>0){break b}i=p[e+40>>2];m=p[e+36>>2];s=p[b+4>>2];t=p[b>>2];while(1){o=d<<2;j=h<<2;q=j+t|0;j=j+s|0;p[i+o>>2]=p[q>>2]-p[j>>2];p[m+o>>2]=p[j>>2]+p[q>>2]>>1;h=h+1|0;if(h>>>0>=c>>>0){break b}d=d+1|0;if(d>>>0<=l>>>0){continue}break}break b}h=h+g|0;e=p[a+4>>2]}d=g+p[e+7052>>2]|0;p[e+7052>>2]=d;if(d>>>0>l>>>0){e=0;if(!Ra(a,0,0)){break a}if(k){e=p[a+4>>2];d=0;while(1){g=p[(e+(d<<2)|0)+4>>2];p[g>>2]=p[g+n>>2];d=d+1|0;if((k|0)!=(d|0)){continue}break}}e=p[a+4>>2];f=p[a>>2];if(p[f+16>>2]){d=p[e+36>>2];p[d>>2]=p[d+n>>2];d=p[e+40>>2];p[d>>2]=p[d+n>>2]}p[e+7052>>2]=1}if(h>>>0<c>>>0){continue}break}e=1}return e|0}function Zb(a,b,c,d){var e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0;i=1;a:{if(!c){break a}l=d+1|0;m=-1<<d;n=-1>>>31-d|0;while(1){g=p[b>>2];k=g<<1^g>>31;g=k>>>d|0;e=l+g|0;b:{c:{f=p[a+16>>2];if(!f){break c}h=e+f|0;if(h>>>0>31){break c}p[a+16>>2]=h;p[a+4>>2]=(k|m)&n|p[a+4>>2]<<e;break b}j=p[a+8>>2];h=p[a+12>>2];d:{if(j>>>0>(h+(g+f|0)|0)+1>>>0){break d}e=h+((e+f|0)+31>>>5|0)|0;if(e>>>0<=j>>>0){break d}h=p[a>>2];i=e;e=e-j&1023;f=i+(e?1024-e|0:0)|0;e:{if(f){i=0;if((f|0)!=(f&1073741823)){break a}j=fa(h,f<<2);if(j){break e}Y(h);return 0}j=fa(h,0);i=0;if(!j){break a}}p[a+8>>2]=f;p[a>>2]=j}f:{if(!g){break f}e=p[a+16>>2];if(e){f=p[a+4>>2];h=32-e|0;if(g>>>0<h>>>0){p[a+16>>2]=e+g;p[a+4>>2]=f<<g;break f}e=f<<h;p[a+4>>2]=e;f=p[a+12>>2];p[a+12>>2]=f+1;p[p[a>>2]+(f<<2)>>2]=e<<8&16711680|e<<24|(e>>>8&65280|e>>>24);p[a+16>>2]=0;g=g-h|0}if(g>>>0>=32){e=p[a>>2];while(1){f=p[a+12>>2];p[a+12>>2]=f+1;p[e+(f<<2)>>2]=0;g=g+ -32|0;if(g>>>0>31){continue}break}}if(!g){break f}p[a+16>>2]=g;p[a+4>>2]=0}g=(k|m)&n;e=p[a+4>>2];h=p[a+16>>2];f=32-h|0;if(l>>>0<f>>>0){p[a+16>>2]=h+l;p[a+4>>2]=g|e<<l;break b}h=l-f|0;p[a+16>>2]=h;k=p[a+12>>2];p[a+12>>2]=k+1;e=e<<f|g>>>h;p[p[a>>2]+(k<<2)>>2]=e<<24|e<<8&16711680|(e>>>8&65280|e>>>24);p[a+4>>2]=g}b=b+4|0;c=c+ -1|0;if(c){continue}break}i=1}return i}function yc(a,b,c,d,e){var f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0;g=-1;a:{b:{if(!a){break b}h=p[a>>2];if(!h){break b}if(!b){return 0}while(1){j=p[((f<<3)+b|0)+4>>2];if((j|0)<0|(k|0)>(2147483647-j|0)){break b}k=k+j|0;f=f+1|0;if((f|0)!=1){continue}break}j=(k|0)/255|0;f=p[a+12>>2];if(f){i=p[a+8>>2]-f|0;p[a+8>>2]=i;if(i){qa(h,f+h|0,i)}p[a+12>>2]=0}f=p[a+4>>2];if((f-k|0)<=p[a+8>>2]){if((f|0)>(2147483647-k|0)){break a}f=f+k|0;f=(f|0)<2147482623?f+1024|0:f;h=fa(p[a>>2],f);if(!h){break a}p[a>>2]=h;p[a+4>>2]=f}l=j+1|0;if(Jb(a,l)){break b}g=p[a+8>>2];f=0;while(1){i=p[a>>2]+g|0;g=(f<<3)+b|0;da(i,p[g>>2],p[g+4>>2]);g=p[a+8>>2]+p[g+4>>2]|0;p[a+8>>2]=g;f=f+1|0;if((f|0)!=1){continue}break}h=p[a+28>>2];i=p[a+16>>2];m=i;c:{if((k|0)<=254){g=p[a+20>>2];b=0;break c}g=p[a+20>>2];f=0;while(1){b=f+h|0;p[i+(b<<2)>>2]=255;n=p[a+356>>2];b=(b<<3)+g|0;p[b>>2]=p[a+352>>2];p[b+4>>2]=n;f=f+1|0;if((j|0)!=(f|0)){continue}break}b=j}b=b+h|0;p[m+(b<<2)>>2]=k-v(j,255);b=(b<<3)+g|0;p[b>>2]=d;p[b+4>>2]=e;p[a+352>>2]=d;p[a+356>>2]=e;b=i+(h<<2)|0;p[b>>2]=p[b>>2]|256;p[a+28>>2]=h+l;d=p[a+348>>2];e=p[a+344>>2]+1|0;if(e>>>0<1){d=d+1|0}p[a+344>>2]=e;p[a+348>>2]=d;g=0;if(!c){break b}p[a+328>>2]=1}return g}b=p[a>>2];if(b){Y(b)}b=p[a+16>>2];if(b){Y(b)}b=p[a+20>>2];if(b){Y(b)}ga(a,360);return-1}function nb(a){var b=0,c=0,d=0,e=0,f=0;a:{b:{c:{b=p[a+4>>2];d:{if(b>>>0<s[a+104>>2]){p[a+4>>2]=b+1;b=q[b|0];break d}b=ha(a)}switch(b+ -43|0){case 0:case 2:break b;default:break c}}c=b+ -48|0;break a}f=(b|0)==45;d=p[a+4>>2];e:{if(d>>>0<s[a+104>>2]){p[a+4>>2]=d+1;b=q[d|0];break e}b=ha(a)}c=b+ -48|0;if(!(c>>>0<10|!p[a+104>>2])){p[a+4>>2]=p[a+4>>2]+ -1}}f:{if(c>>>0<10){c=0;while(1){d=v(c,10)+b|0;b=p[a+4>>2];g:{if(b>>>0<s[a+104>>2]){p[a+4>>2]=b+1;b=q[b|0];break g}b=ha(a)}e=b+ -48|0;c=d+ -48|0;if((c|0)<214748364?e>>>0<=9:0){continue}break}d=c;c=c>>31;h:{if(e>>>0>=10){break h}while(1){e=b;b=Fe(d,c,10,0);c=e+b|0;d=R;d=c>>>0<b>>>0?d+1|0:d;e=c;b=p[a+4>>2];i:{if(b>>>0<s[a+104>>2]){p[a+4>>2]=b+1;b=q[b|0];break i}b=ha(a)}c=d+ -1|0;d=e+ -48|0;if(d>>>0<4294967248){c=c+1|0}e=b+ -48|0;if(e>>>0>9){break h}if((c|0)<21474836?1:(c|0)<=21474836?d>>>0>=2061584302?0:1:0){continue}break}}if(e>>>0<10){while(1){b=p[a+4>>2];j:{if(b>>>0<s[a+104>>2]){p[a+4>>2]=b+1;b=q[b|0];break j}b=ha(a)}if(b+ -48>>>0<10){continue}break}}if(p[a+104>>2]){p[a+4>>2]=p[a+4>>2]+ -1}a=d;d=f?0-a|0:a;c=f?0-(c+(0<a>>>0)|0)|0:c;break f}d=0;c=-2147483648;if(!p[a+104>>2]){break f}p[a+4>>2]=p[a+4>>2]+ -1;R=-2147483648;return 0}R=c;return d}function Qb(){var a=0,b=0,c=0,d=0,e=0;d=ra(1,8);if(d){c=ra(1,504);p[d>>2]=c;if(c){a=ra(1,6160);p[d+4>>2]=a;if(a){e=ra(1,44);p[a+56>>2]=e;if(e){p[a+1128>>2]=16;b=ea(p[1364]<<1&-16);p[a+1120>>2]=b;if(b){p[a+252>>2]=0;p[a+220>>2]=0;p[a+224>>2]=0;b=a+3616|0;p[b>>2]=0;p[b+4>>2]=0;b=a+3608|0;p[b>>2]=0;p[b+4>>2]=0;b=a+3600|0;p[b>>2]=0;p[b+4>>2]=0;b=a+3592|0;p[b>>2]=0;p[b+4>>2]=0;p[a+60>>2]=0;p[a+64>>2]=0;p[a+68>>2]=0;p[a+72>>2]=0;p[a+76>>2]=0;p[a+80>>2]=0;p[a+84>>2]=0;p[a+88>>2]=0;p[a+92>>2]=0;p[a+96>>2]=0;p[a+100>>2]=0;p[a+104>>2]=0;p[a+108>>2]=0;p[a+112>>2]=0;p[a+116>>2]=0;p[a+120>>2]=0;p[a+132>>2]=0;p[a+124>>2]=0;p[a+128>>2]=0;p[a+144>>2]=0;p[a+136>>2]=0;p[a+140>>2]=0;p[a+156>>2]=0;p[a+148>>2]=0;p[a+152>>2]=0;p[a+168>>2]=0;p[a+160>>2]=0;p[a+164>>2]=0;p[a+180>>2]=0;p[a+172>>2]=0;p[a+176>>2]=0;p[a+192>>2]=0;p[a+184>>2]=0;p[a+188>>2]=0;p[a+204>>2]=0;p[a+196>>2]=0;p[a+200>>2]=0;p[a+216>>2]=0;p[a+208>>2]=0;p[a+212>>2]=0;p[a+48>>2]=0;p[a+52>>2]=0;ga(a+608|0,512);p[a+1124>>2]=0;p[a+608>>2]=1;p[a+32>>2]=0;p[a+24>>2]=0;p[a+28>>2]=0;p[a+16>>2]=0;p[a+20>>2]=0;p[a+8>>2]=0;p[a+12>>2]=0;p[a>>2]=0;p[a+4>>2]=0;p[c+28>>2]=0;p[c+32>>2]=1;p[c>>2]=9;return d|0}ib(e)}Y(a)}Y(c)}Y(d)}return 0}function le(a,b){var c=0,d=0,e=0,f=0,g=0,h=0;a:{b:{c:{d:{e:{f:{g:{if(b){b=p[a+140>>2];d=b;c=p[a+136>>2];if(!b&c>>>0<=88199|b>>>0<0){a=0;break a}if(He(c,d)|R){a=0;break a}d=p[a+148>>2];if(!d){break b}if(q[(p[a+152>>2]+(d<<5)|0)+ -24|0]==170){break g}a=0;break a}e=p[a+148>>2];if(!e){break b}g=e+ -1|0;h=p[a+152>>2];b=0;while(1){d=h+(b<<5)|0;if(!q[d+8|0]){break c}c=q[d+23|0];h:{i:{if(b>>>0<g>>>0){if(!c){break d}if(q[p[d+24>>2]+8|0]>1){break e}break i}if(!c){break h}}a=0;while(1){if(a){f=p[d+24>>2]+(a<<4)|0;if((q[f+ -8|0]+1|0)!=q[f+8|0]){break f}}a=a+1|0;if(a>>>0<c>>>0){continue}break}}a=1;b=b+1|0;if((e|0)!=(b|0)){continue}break}break a}g=d+ -1|0;h=p[a+152>>2];b=0;while(1){a=h+(b<<5)|0;c=q[a+8|0];if(!c){break c}if(!((c|0)==170|c>>>0<100)){a=0;break a}if(He(p[a>>2],p[a+4>>2])|R){a=0;break a}c=q[a+23|0];j:{k:{if(b>>>0<g>>>0){if(!c){break d}if(q[p[a+24>>2]+8|0]<2){break k}break e}if(!c){break j}}f=p[a+24>>2];a=0;while(1){e=f+(a<<4)|0;if(He(p[e>>2],p[e+4>>2])|R){a=0;break a}if(q[e+8|0]!=(q[e+ -8|0]+1|0)?a:0){break f}a=a+1|0;if(a>>>0<c>>>0){continue}break}}a=1;b=b+1|0;if((d|0)!=(b|0)){continue}break}break a}a=0;break a}a=0;break a}a=0;break a}a=0;break a}a=0}return a}function $c(a,b,c,d,e){var f=0,g=0,h=0,i=0,j=0,k=0,l=w(0),m=0,n=0,o=0,q=w(0);while(1){l=c;c=w(.05000000074505806);if(l<=w(0)){continue}c=w(.949999988079071);if(l>=w(1)){continue}break}c=w(b|0);d=w(c*d);a:{if(w(x(d))<w(2147483648)){g=~~d;break a}g=-2147483648}d=w(l*w(.5));c=w(c*e);b:{if(w(x(c))<w(2147483648)){k=~~c;break b}k=-2147483648}c=w(d*w(k-g|0));c:{if(w(x(c))<w(2147483648)){h=~~c;break c}h=-2147483648}if(!((g|0)<1|(b|0)<1)){f=g+ -1|0;i=b+ -1|0;i=f>>>0<i>>>0?f:i;ga(a,(i<<2)+4|0);f=i+1|0;while(1){n=(j|0)==(i|0);j=j+1|0;if(!n){continue}break}}g=g+h|0;d:{if((f|0)>=(g|0)|(f|0)>=(b|0)){break d}m=+(h|0);j=1;while(1){o=(f<<2)+a|0,q=w(w(.5)-w(ca(w(+(j|0)*3.141592653589793/m))*w(.5))),t[o>>2]=q;f=f+1|0;if((f|0)>=(g|0)){break d}j=j+1|0;if((f|0)<(b|0)){continue}break}}g=k-h|0;e:{if((f|0)>=(g|0)|(f|0)>=(b|0)){break e}while(1){p[(f<<2)+a>>2]=1065353216;f=f+1|0;if((f|0)>=(g|0)){break e}if((f|0)<(b|0)){continue}break}}f:{if((f|0)>=(k|0)|(f|0)>=(b|0)){break f}m=+(h|0);while(1){o=(f<<2)+a|0,q=w(w(.5)-w(ca(w(+(h|0)*3.141592653589793/m))*w(.5))),t[o>>2]=q;f=f+1|0;if((f|0)>=(k|0)){break f}h=h+ -1|0;if((f|0)<(b|0)){continue}break}}if((f|0)<(b|0)){ga((f<<2)+a|0,b-f<<2)}}function Ka(a){var b=0,c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0;h=O-16|0;O=h;e=p[a+16>>2];a:{if(!e){c=p[a+8>>2];break a}d=p[a+28>>2];b:{if(e>>>0<=d>>>0){b=d;break b}c=p[a+32>>2];if(!c){b=d;break b}b=d+1|0;p[a+28>>2]=b;f=p[a+24>>2];if(c>>>0<=31){d=p[p[a>>2]+(d<<2)>>2];while(1){g=24-c|0;f=r[((f>>>8^(g>>>0<32?d>>>g&255:0))<<1)+1280>>1]^f<<8&65280;g=c>>>0<24;i=c+8|0;c=i;if(g){continue}break}p[a+32>>2]=i}p[a+32>>2]=0;p[a+24>>2]=f}if(e>>>0>b>>>0){j=a,k=Xb(p[a>>2]+(b<<2)|0,e-b|0,r[a+24>>1]),p[j+24>>2]=k;e=p[a+16>>2]}p[a+28>>2]=0;b=p[a>>2];qa(b,b+(e<<2)|0,(p[a+8>>2]-e|0)+(p[a+12>>2]!=0)<<2);p[a+16>>2]=0;c=p[a+8>>2]-e|0;p[a+8>>2]=c}b=p[a+12>>2];d=(p[a+4>>2]-c<<2)-b|0;p[h+12>>2]=d;f=0;c:{if(!d){break c}d=p[a>>2]+(c<<2)|0;c=d+b|0;if(b){b=p[d>>2];p[d>>2]=b<<24|b<<8&16711680|(b>>>8&65280|b>>>24)}if(!m[p[a+36>>2]](c,h+12|0,p[a+40>>2])){break c}g=p[h+12>>2];c=p[a+12>>2];f=p[a+8>>2];e=f<<2;d=(g+(c+e|0)|0)+3>>>2|0;if(f>>>0<d>>>0){c=p[a>>2];while(1){e=c+(f<<2)|0;b=p[e>>2];p[e>>2]=b<<8&16711680|b<<24|(b>>>8&65280|b>>>24);f=f+1|0;if((d|0)!=(f|0)){continue}break}e=p[a+8>>2]<<2;c=p[a+12>>2]}b=(c+g|0)+e|0;p[a+12>>2]=b&3;p[a+8>>2]=b>>>2;f=1}O=h+16|0;return f}function pe(a,b,c){a=a|0;b=b|0;c=c|0;var d=0,e=w(0),f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0,q=0,r=0,s=0,u=0,v=w(0);if(b){d=p[a+ -4>>2];i=p[a+ -8>>2];m=d-i|0;f=p[a+ -12>>2];j=m+(f-i|0)|0;s=j+(((f<<1)-i|0)-p[a+ -16>>2]|0)|0;while(1){i=p[(q<<2)+a>>2];f=i>>31;o=(f^f+i)+o|0;f=i-d|0;l=f>>31;n=(l^f+l)+n|0;l=f-m|0;d=l>>31;k=(d^d+l)+k|0;j=l-j|0;d=j>>31;g=(d^d+j)+g|0;m=j-s|0;d=m>>31;h=(d^d+m)+h|0;d=i;m=f;s=j;j=l;q=q+1|0;if((q|0)!=(b|0)){continue}break}}a=n>>>0<k>>>0?n:k;a=a>>>0<g>>>0?a:g;a:{if(o>>>0<(a>>>0<h>>>0?a:h)>>>0){break a}r=1;a=k>>>0<g>>>0?k:g;if(n>>>0<(a>>>0<h>>>0?a:h)>>>0){break a}a=g>>>0<h>>>0;r=k>>>0<(a?g:h)>>>0?2:a?3:4}a=c;if(o){e=w(ma(+(o>>>0)*.6931471805599453/+(b>>>0))/.6931471805599453)}else{e=w(0)}t[a>>2]=e;a=c;if(n){e=w(ma(+(n>>>0)*.6931471805599453/+(b>>>0))/.6931471805599453)}else{e=w(0)}t[a+4>>2]=e;a=c;if(k){e=w(ma(+(k>>>0)*.6931471805599453/+(b>>>0))/.6931471805599453)}else{e=w(0)}t[a+8>>2]=e;a=c;if(g){e=w(ma(+(g>>>0)*.6931471805599453/+(b>>>0))/.6931471805599453)}else{e=w(0)}t[a+12>>2]=e;if(!h){t[c+16>>2]=0;return r|0}u=c,v=w(ma(+(h>>>0)*.6931471805599453/+(b>>>0))/.6931471805599453),t[u+16>>2]=v;return r|0}function Gc(a,b,c,d){var e=0,h=0,i=0,j=0,k=0,l=0,m=0;i=O-32|0;O=i;e=d&2147483647;k=e;e=e+ -1006698496|0;j=c;h=c;if(c>>>0<0){e=e+1|0}l=h;h=e;e=k+ -1140785152|0;m=j;if(j>>>0<0){e=e+1|0}a:{if((e|0)==(h|0)&l>>>0<m>>>0|h>>>0<e>>>0){e=d<<4|c>>>28;c=c<<4|b>>>28;b=b&268435455;j=b;if((b|0)==134217728&a>>>0>=1|b>>>0>134217728){e=e+1073741824|0;a=c+1|0;if(a>>>0<1){e=e+1|0}h=a;break a}h=c;e=e-((c>>>0<0)+ -1073741824|0)|0;if(a|j^134217728){break a}a=h+(h&1)|0;if(a>>>0<h>>>0){e=e+1|0}h=a;break a}if(!(!j&(k|0)==2147418112?!(a|b):(k|0)==2147418112&j>>>0<0|k>>>0<2147418112)){e=d<<4|c>>>28;h=c<<4|b>>>28;e=e&524287|2146959360;break a}h=0;e=2146435072;if(k>>>0>1140785151){break a}e=0;j=k>>>16|0;if(j>>>0<15249){break a}e=d&65535|65536;ja(i+16|0,a,b,c,e,j+ -15233|0);La(i,a,b,c,e,15361-j|0);c=p[i+4>>2];a=p[i+8>>2];e=p[i+12>>2]<<4|a>>>28;h=a<<4|c>>>28;a=c&268435455;c=a;b=p[i>>2]|((p[i+16>>2]|p[i+24>>2])!=0|(p[i+20>>2]|p[i+28>>2])!=0);if((a|0)==134217728&b>>>0>=1|a>>>0>134217728){a=h+1|0;if(a>>>0<1){e=e+1|0}h=a;break a}if(b|c^134217728){break a}a=h+(h&1)|0;if(a>>>0<h>>>0){e=e+1|0}h=a}O=i+32|0;f(0,h|0);f(1,d&-2147483648|e);return+g()}function Ya(a){var b=0,c=0,d=0,e=0,f=0,g=0,h=0;c=O-16|0;O=c;f=1;a:{while(1){b=0;b:{while(1){g=p[a+4>>2];c:{if(p[g+3520>>2]){e=q[g+3590|0];p[c+8>>2]=e;p[g+3520>>2]=0;break c}if(!Z(p[g+56>>2],c+8|0,8)){d=0;break a}e=p[c+8>>2]}if(q[d+5409|0]==(e|0)){d=d+1|0;b=1;break b}d=0;if((b|0)==3){break a}if(q[b+7552|0]==(e|0)){b=b+1|0;if((b|0)!=3){continue}if(!Z(p[p[a+4>>2]+56>>2],c+12|0,24)){break a}if(!Z(p[p[a+4>>2]+56>>2],c+12|0,8)){break a}e=p[c+12>>2];if(!Z(p[p[a+4>>2]+56>>2],c+12|0,8)){break a}g=p[c+12>>2];if(!Z(p[p[a+4>>2]+56>>2],c+12|0,8)){break a}h=p[c+12>>2];if(!Z(p[p[a+4>>2]+56>>2],c+12|0,8)){break a}if(Ga(p[p[a+4>>2]+56>>2],p[c+12>>2]&127|(h<<7&16256|(g&127|e<<7&16256)<<14))){continue}break a}break}d:{if((e|0)!=255){break d}n[p[a+4>>2]+3588|0]=255;if(!Z(p[p[a+4>>2]+56>>2],c+8|0,8)){break a}b=p[c+8>>2];if((b|0)==255){b=p[a+4>>2];p[b+3520>>2]=1;n[b+3590|0]=255;break d}if((b&-2)!=248){break d}n[p[a+4>>2]+3589|0]=b;p[p[a>>2]>>2]=3;d=1;break a}b=0;if(!f){break b}f=p[a+4>>2];b=0;if(p[f+3632>>2]){break b}m[p[f+32>>2]](a,0,p[f+48>>2]);b=0}f=b;if(d>>>0<4){continue}break}d=1;p[p[a>>2]>>2]=1}O=c+16|0;return d}function da(a,b,c){var d=0,e=0,f=0;if(c>>>0>=512){L(a|0,b|0,c|0)|0;return a}e=a+c|0;a:{if(!((a^b)&3)){b:{if((c|0)<1){c=a;break b}if(!(a&3)){c=a;break b}c=a;while(1){n[c|0]=q[b|0];b=b+1|0;c=c+1|0;if(c>>>0>=e>>>0){break b}if(c&3){continue}break}}d=e&-4;c:{if(d>>>0<64){break c}f=d+ -64|0;if(c>>>0>f>>>0){break c}while(1){p[c>>2]=p[b>>2];p[c+4>>2]=p[b+4>>2];p[c+8>>2]=p[b+8>>2];p[c+12>>2]=p[b+12>>2];p[c+16>>2]=p[b+16>>2];p[c+20>>2]=p[b+20>>2];p[c+24>>2]=p[b+24>>2];p[c+28>>2]=p[b+28>>2];p[c+32>>2]=p[b+32>>2];p[c+36>>2]=p[b+36>>2];p[c+40>>2]=p[b+40>>2];p[c+44>>2]=p[b+44>>2];p[c+48>>2]=p[b+48>>2];p[c+52>>2]=p[b+52>>2];p[c+56>>2]=p[b+56>>2];p[c+60>>2]=p[b+60>>2];b=b- -64|0;c=c- -64|0;if(c>>>0<=f>>>0){continue}break}}if(c>>>0>=d>>>0){break a}while(1){p[c>>2]=p[b>>2];b=b+4|0;c=c+4|0;if(c>>>0<d>>>0){continue}break}break a}if(e>>>0<4){c=a;break a}d=e+ -4|0;if(d>>>0<a>>>0){c=a;break a}c=a;while(1){n[c|0]=q[b|0];n[c+1|0]=q[b+1|0];n[c+2|0]=q[b+2|0];n[c+3|0]=q[b+3|0];b=b+4|0;c=c+4|0;if(c>>>0<=d>>>0){continue}break}}if(c>>>0<e>>>0){while(1){n[c|0]=q[b|0];b=b+1|0;c=c+1|0;if((e|0)!=(c|0)){continue}break}}return a}function nc(a,b){var c=0,d=0,e=0,f=0,g=0;c=O-208|0;O=c;p[c+8>>2]=1;p[c+12>>2]=0;a:{g=v(b,24);if(!g){break a}p[c+16>>2]=24;p[c+20>>2]=24;b=24;f=24;e=2;while(1){d=b;b=(f+24|0)+b|0;p[(c+16|0)+(e<<2)>>2]=b;e=e+1|0;f=d;if(b>>>0<g>>>0){continue}break}d=(a+g|0)+ -24|0;b:{if(d>>>0<=a>>>0){e=1;b=1;break b}e=1;b=1;while(1){c:{if((e&3)==3){Va(a,b,c+16|0);Oa(c+8|0,2);b=b+2|0;break c}f=b+ -1|0;d:{if(s[(c+16|0)+(f<<2)>>2]>=d-a>>>0){Na(a,c+8|0,b,0,c+16|0);break d}Va(a,b,c+16|0)}if((b|0)==1){Pa(c+8|0,1);b=0;break c}Pa(c+8|0,f);b=1}e=p[c+8>>2]|1;p[c+8>>2]=e;a=a+24|0;if(a>>>0<d>>>0){continue}break}}Na(a,c+8|0,b,0,c+16|0);while(1){e:{f:{g:{if(!((b|0)!=1|(e|0)!=1)){if(p[c+12>>2]){break g}break a}if((b|0)>1){break f}}f=c+8|0;d=Ee(p[c+8>>2]+ -1|0);if(!d){d=Ee(p[c+12>>2]);d=d?d+32|0:0}Oa(f,d);e=p[c+8>>2];b=b+d|0;break e}Pa(c+8|0,2);p[c+8>>2]=p[c+8>>2]^7;Oa(c+8|0,1);f=a+ -24|0;d=b+ -2|0;Na(f-p[(c+16|0)+(d<<2)>>2]|0,c+8|0,b+ -1|0,1,c+16|0);Pa(c+8|0,1);e=p[c+8>>2]|1;p[c+8>>2]=e;Na(f,c+8|0,d,1,c+16|0);b=d}a=a+ -24|0;continue}}O=c+208|0}function ec(a){var b=0,c=0,d=0,e=0;c=1;a:{b=q[a|0];b:{if(!(b&128)){break b}if(!((b&224)!=192|(q[a+1|0]&192)!=128)){return((b&254)!=192)<<1}c:{if((b&240)!=224){break c}d=q[a+1|0];if((d&192)!=128){break c}e=q[a+2|0];if((e&192)!=128){break c}c=0;if((d&224)==128?(b|0)==224:0){break b}d:{e:{switch(b+ -237|0){case 0:if((d&224)!=160){break d}break b;case 2:break e;default:break d}}if((d|0)!=191){break d}if((e&254)==190){break b}}return 3}f:{if((b&248)!=240){break f}c=q[a+1|0];if((c&192)!=128|(q[a+2|0]&192)!=128){break f}if((q[a+3|0]&192)==128){break a}}g:{if((b&252)!=248){break g}c=q[a+1|0];if((c&192)!=128|(q[a+2|0]&192)!=128|((q[a+3|0]&192)!=128|(q[a+4|0]&192)!=128)){break g}return(b|0)==248?(c&248)==128?0:5:5}c=0;if((b&254)!=252){break b}d=q[a+1|0];if((d&192)!=128|(q[a+2|0]&192)!=128|((q[a+3|0]&192)!=128|(q[a+4|0]&192)!=128)){break b}if((q[a+5|0]&192)!=128){break b}c=(b|0)==252?(d&252)==128?0:6:6}return c}return(b|0)==240?((c&240)!=128)<<2:4}function oc(a,b,c,d,e,f,g){a=a|0;b=b|0;c=c|0;d=d|0;e=e|0;f=f|0;g=g|0;var h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0;l=1<<f;o=l>>>0>1?l:1;i=0-d|0;m=c+d>>>f|0;j=m-d|0;a:{if(g+4>>>0<(y(m)^-32)+33>>>0){g=0;while(1){d=0;i=i+m|0;if(h>>>0<i>>>0){while(1){c=p[(h<<2)+a>>2];k=c>>31;d=(k^c+k)+d|0;h=h+1|0;if(h>>>0<i>>>0){continue}break}h=j}c=(g<<3)+b|0;p[c>>2]=d;p[c+4>>2]=0;j=j+m|0;g=g+1|0;if((o|0)!=(g|0)){continue}break}break a}c=0;while(1){n=0;d=0;i=i+m|0;if(h>>>0<i>>>0){while(1){g=p[(h<<2)+a>>2];k=g>>31;k=k^g+k;g=k+n|0;if(g>>>0<k>>>0){d=d+1|0}n=g;h=h+1|0;if(h>>>0<i>>>0){continue}break}h=j}g=(c<<3)+b|0;p[g>>2]=n;p[g+4>>2]=d;j=j+m|0;c=c+1|0;if((o|0)!=(c|0)){continue}break}}if((f|0)>(e|0)){h=0;a=l;while(1){f=f+ -1|0;i=0;a=a>>>1|0;if(a){while(1){d=(h<<3)+b|0;c=p[d+8>>2];j=p[d+12>>2]+p[d+4>>2]|0;d=p[d>>2];c=d+c|0;if(c>>>0<d>>>0){j=j+1|0}g=(l<<3)+b|0;p[g>>2]=c;p[g+4>>2]=j;h=h+2|0;l=l+1|0;i=i+1|0;if((i|0)!=(a|0)){continue}break}}if((f|0)>(e|0)){continue}break}}}function De(a,b,c){var d=0,e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0;a:{b:{c:{d:{e:{f:{g:{h:{i:{d=b;if(d){e=c;if(!e){break i}break h}b=a;a=(a>>>0)/(c>>>0)|0;P=b-v(a,c)|0;Q=0;R=0;return a}if(!a){break g}break f}g=e+ -1|0;if(!(g&e)){break e}g=(y(e)+33|0)-y(d)|0;h=0-g|0;break c}P=0;a=(d>>>0)/0|0;Q=d-v(a,0)|0;R=0;return a}d=32-y(d)|0;if(d>>>0<31){break d}break b}P=a&g;Q=0;if((e|0)==1){break a}d=Ee(e);c=d&31;if(32<=(d&63)>>>0){e=0;a=b>>>c|0}else{e=b>>>c|0;a=((1<<c)-1&b)<<32-c|a>>>c}R=e;return a}g=d+1|0;h=63-d|0}d=b;e=g&63;f=e&31;if(32<=e>>>0){e=0;f=d>>>f|0}else{e=d>>>f|0;f=((1<<f)-1&d)<<32-f|a>>>f}h=h&63;d=h&31;if(32<=h>>>0){b=a<<d;a=0}else{b=(1<<d)-1&a>>>32-d|b<<d;a=a<<d}if(g){h=-1;d=c+ -1|0;if((d|0)!=-1){h=0}while(1){i=f<<1|b>>>31;j=i;e=e<<1|f>>>31;i=h-(e+(d>>>0<i>>>0)|0)>>31;k=c&i;f=j-k|0;e=e-(j>>>0<k>>>0)|0;b=b<<1|a>>>31;a=l|a<<1;i=i&1;l=i;g=g+ -1|0;if(g){continue}break}}P=f;Q=e;R=b<<1|a>>>31;return i|a<<1}P=a;Q=b;a=0;b=0}R=b;return a}function ac(a,b,c,d){a=a|0;b=b|0;c=c|0;d=d|0;var e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0;h=p[b>>2];f=p[d+4>>2];a=p[b+8>>2];if(a){e=h<<2;while(1){i=g<<2;j=p[i+c>>2];k=p[(f+i|0)+11764>>2];if(Sa(j,k,e)){e=0;a:{if(h){a=0;while(1){c=a<<2;i=p[c+j>>2];c=p[c+k>>2];if((i|0)!=(c|0)){e=a;break a}a=a+1|0;if((h|0)!=(a|0)){continue}break}}c=0;i=0}j=p[b+28>>2];a=e;l=a+p[b+24>>2]|0;if(l>>>0<a>>>0){j=j+1|0}k=f+11816|0;p[k>>2]=l;p[k+4>>2]=j;a=p[b+28>>2];b=p[b+24>>2];p[f+11840>>2]=i;p[f+11836>>2]=c;p[f+11832>>2]=e;p[f+11828>>2]=g;m=f+11824|0,n=Ge(b,a,h),p[m>>2]=n;p[p[d>>2]>>2]=4;return 1}g=g+1|0;if((a|0)!=(g|0)){continue}break}c=f+11800|0;b=p[c>>2]-h|0;p[c>>2]=b;b:{if(!a){break b}c=p[f+11764>>2];e=c;c=h<<2;qa(e,e+c|0,b<<2);g=1;if((a|0)==1){break b}while(1){b=p[d+4>>2];e=p[(b+(g<<2)|0)+11764>>2];qa(e,c+e|0,p[b+11800>>2]<<2);g=g+1|0;if((a|0)!=(g|0)){continue}break}}return 0}a=f+11800|0;p[a>>2]=p[a>>2]-h;return 0}function re(a,b,c){if((c|0)==15|c>>>0<15){if(!c&b>>>0<=127|c>>>0<0){return _(a,b,8)}if(!c&b>>>0<=2047|c>>>0<0){return _(a,(c&63)<<26|b>>>6|192,8)&_(a,b&63|128,8)&1}if(!c&b>>>0<=65535|c>>>0<0){return _(a,(c&4095)<<20|b>>>12|224,8)&_(a,b>>>6&63|128,8)&_(a,b&63|128,8)&1}if(!c&b>>>0<=2097151|c>>>0<0){return _(a,(c&262143)<<14|b>>>18|240,8)&_(a,b>>>12&63|128,8)&_(a,b>>>6&63|128,8)&_(a,b&63|128,8)&1}if(!c&b>>>0<=67108863|c>>>0<0){return _(a,(c&16777215)<<8|b>>>24|248,8)&_(a,b>>>18&63|128,8)&_(a,b>>>12&63|128,8)&_(a,b>>>6&63|128,8)&_(a,b&63|128,8)&1}if(!c&b>>>0<=2147483647|c>>>0<0){return _(a,(c&1073741823)<<2|b>>>30|252,8)&_(a,b>>>24&63|128,8)&_(a,b>>>18&63|128,8)&_(a,b>>>12&63|128,8)&_(a,b>>>6&63|128,8)&_(a,b&63|128,8)&1}a=_(a,254,8)&_(a,(c&1073741823)<<2|b>>>30|128,8)&_(a,b>>>24&63|128,8)&_(a,b>>>18&63|128,8)&_(a,b>>>12&63|128,8)&_(a,b>>>6&63|128,8)&_(a,b&63|128,8)&1}else{a=0}return a}function Ab(a){var b=0,c=0,d=0,e=0,f=0;e=O-16|0;O=e;a:{b:{c:{c=p[a+4>>2];if(!p[c+248>>2]){break c}d=p[c+308>>2];b=d;f=p[c+304>>2];if(!(b|f)){break c}d=p[c+244>>2];if((b|0)==(d|0)&s[c+240>>2]<f>>>0|d>>>0<b>>>0){break c}p[p[a>>2]>>2]=4;break b}d:{if(!(q[p[c+56>>2]+20|0]&7)){break d}c=p[p[a+4>>2]+56>>2];if(Z(c,e+12|0,8-(p[c+20>>2]&7)|0)){break d}b=0;break a}c=0;while(1){d=p[a+4>>2];e:{if(p[d+3520>>2]){b=q[d+3590|0];p[e+12>>2]=b;p[d+3520>>2]=0;break e}b=0;if(!Z(p[d+56>>2],e+12|0,8)){break a}b=p[e+12>>2]}f:{if((b|0)!=255){break f}n[p[a+4>>2]+3588|0]=255;b=0;if(!Z(p[p[a+4>>2]+56>>2],e+12|0,8)){break a}b=p[e+12>>2];if((b|0)==255){b=p[a+4>>2];p[b+3520>>2]=1;n[b+3590|0]=255;break f}if((b&-2)!=248){break f}n[p[a+4>>2]+3589|0]=b;p[p[a>>2]>>2]=3;break b}b=c;c=1;if(b){continue}b=p[a+4>>2];if(p[b+3632>>2]){continue}m[p[b+32>>2]](a,0,p[b+48>>2]);continue}}b=1}O=e+16|0;return b}function Z(a,b,c){var d=0,e=0,f=0,g=0;a:{if(c){b:{while(1){f=p[a+8>>2];e=p[a+16>>2];d=p[a+20>>2];if(((f-e<<5)+(p[a+12>>2]<<3)|0)-d>>>0>=c>>>0){break b}if(Ka(a)){continue}break}return 0}if(f>>>0>e>>>0){if(d){f=d>>>0<32?-1>>>d|0:0;g=p[a>>2];e=p[g+(e<<2)>>2];d=32-d|0;if(d>>>0>c>>>0){g=b;b=d-c|0;p[g>>2]=b>>>0<32?(e&f)>>>b|0:0;p[a+20>>2]=p[a+20>>2]+c;break a}p[b>>2]=e&f;p[a+20>>2]=0;p[a+16>>2]=p[a+16>>2]+1;c=c-d|0;if(!c){break a}c:{d:{if(c>>>0<=31){d=p[b>>2]<<c;p[b>>2]=d;break d}d=0;p[b>>2]=0;e=0;if((c|0)!=32){break c}}e=p[(p[a+16>>2]<<2)+g>>2]>>>32-c|0}p[b>>2]=d|e;p[a+20>>2]=c;return 1}d=p[p[a>>2]+(e<<2)>>2];if(c>>>0<=31){p[b>>2]=d>>>32-c;p[a+20>>2]=c;break a}p[b>>2]=d;p[a+16>>2]=p[a+16>>2]+1;return 1}e=p[p[a>>2]+(e<<2)>>2];if(d){p[b>>2]=(e&-1>>>d)>>>32-(c+d|0);p[a+20>>2]=p[a+20>>2]+c;break a}p[b>>2]=e>>>32-c;p[a+20>>2]=p[a+20>>2]+c;break a}p[b>>2]=0}return 1}function Ob(a){a=a|0;var b=0,c=0,d=0;b=p[a+4>>2];a:{if(p[p[a>>2]>>2]==9?!p[b+3628>>2]:0){break a}p[b+3624>>2]=0;p[b+240>>2]=0;p[b+244>>2]=0;if(p[b>>2]){Wd(p[a>>2]+32|0);b=p[a+4>>2]}b=p[b+56>>2];p[b+8>>2]=0;p[b+12>>2]=0;p[b+16>>2]=0;p[b+20>>2]=0;c=p[a>>2];p[c>>2]=2;b=p[a+4>>2];if(p[b>>2]){Td(c+32|0);b=p[a+4>>2]}b:{if(!p[b+3628>>2]){c=0;if(p[b+52>>2]==p[1887]){break a}d=p[b+8>>2];if(!d){break b}if((m[d](a,0,0,p[b+48>>2])|0)==1){break a}b=p[a+4>>2];break b}p[b+3628>>2]=0}p[p[a>>2]>>2]=0;p[b+248>>2]=0;Y(p[b+452>>2]);p[p[a+4>>2]+452>>2]=0;b=p[a+4>>2];p[b+252>>2]=0;p[b+3624>>2]=p[p[a>>2]+28>>2];p[b+228>>2]=0;p[b+232>>2]=0;b=b+3636|0;p[b+80>>2]=0;p[b+84>>2]=0;p[b+64>>2]=1732584193;p[b+68>>2]=-271733879;p[b+72>>2]=-1732584194;p[b+76>>2]=271733878;p[b+88>>2]=0;p[b+92>>2]=0;a=p[a+4>>2];p[a+6152>>2]=0;p[a+6136>>2]=0;p[a+6140>>2]=0;c=1}return c|0}function we(a,b,c,d){var e=0,f=0,g=0,h=0,i=0,j=0;h=O-16|0;O=h;a:{if(!Z(a,h+12|0,8)){break a}e=p[h+12>>2];if(c){g=p[d>>2];p[d>>2]=g+1;n[c+g|0]=e}b:{c:{d:{e:{if(e&128){if(!(!(e&192)|e&32)){e=e&31;f=1;break e}if(!(!(e&224)|e&16)){e=e&15;f=2;break e}if(!(!(e&240)|e&8)){e=e&7;f=3;break e}if(!(!(e&248)|e&4)){e=e&3;f=4;break e}if(!(!(e&252)|e&2)){e=e&1;f=5;break e}f=1;if(!(!(e&254)|e&1)){f=6;e=0;break e}p[b>>2]=-1;p[b+4>>2]=-1;break a}g=0;break d}g=0;if(!c){while(1){if(!Z(a,h+12|0,8)){f=0;break a}c=p[h+12>>2];if((c&192)!=128){break c}c=c&63;g=g<<6|e>>>26;e=c|e<<6;f=f+ -1|0;if(f){continue}break d}}while(1){if(!Z(a,h+12|0,8)){f=0;break a}i=p[h+12>>2];j=p[d>>2];p[d>>2]=j+1;n[c+j|0]=i;if((i&192)!=128){break c}g=g<<6|e>>>26;e=i&63|e<<6;f=f+ -1|0;if(f){continue}break}}p[b>>2]=e;p[b+4>>2]=g;break b}p[b>>2]=-1;p[b+4>>2]=-1}f=1}O=h+16|0;return f}function Cc(a){var b=0,c=0,d=0,f=0,g=0,i=0,j=0,k=0;h(+a);d=e(1)|0;j=e(0)|0;g=d>>>31|0;a:{b:{c:{d:{f=a;e:{f:{c=d;d=c&2147483647;g:{if(d>>>0>=1082532651){c=c&2147483647;if((c|0)==2146435072&j>>>0>0|c>>>0>2146435072){return a}if(!!(a>709.782712893384)){return a*8.98846567431158e+307}if(!(a<-745.1332191019411)|a<-708.3964185322641^1){break g}break b}if(d>>>0<1071001155){break d}if(d>>>0<1072734898){break f}}a=a*1.4426950408889634+u[(g<<3)+10448>>3];if(x(a)<2147483648){c=~~a;break e}c=-2147483648;break e}c=(g^1)-g|0}b=+(c|0);a=f+b*-.6931471803691238;i=b*1.9082149292705877e-10;f=a-i;break c}if(d>>>0<=1043333120){break a}c=0;f=a}b=f;k=a;b=b*b;a=f-b*(b*(b*(b*(b*4.1381367970572385e-8+ -16533902205465252e-22)+6613756321437934e-20)+ -.0027777777777015593)+.16666666666666602);b=k+(f*a/(2-a)-i)+1;if(!c){break b}b=va(b,c)}return b}return a+1}function me(a,b,c,d){var e=0,f=0,g=0,h=0,i=0;a:{b:{c:{switch(c|0){case 4:if((b|0)<1){break b}f=p[d+ -12>>2];g=p[d+ -4>>2];c=0;while(1){i=c<<2;h=i+d|0;e=p[h+ -8>>2];g=((p[a+i>>2]+v(e,-6)|0)-p[h+ -16>>2]|0)+(f+g<<2)|0;p[h>>2]=g;f=e;c=c+1|0;if((c|0)!=(b|0)){continue}break}break b;case 3:if((b|0)<1){break b}e=p[d+ -12>>2];f=p[d+ -4>>2];c=0;while(1){g=c<<2;h=g+d|0;i=p[a+g>>2]+e|0;e=p[h+ -8>>2];f=i+v(f-e|0,3)|0;p[h>>2]=f;c=c+1|0;if((c|0)!=(b|0)){continue}break}break b;case 2:if((b|0)<1){break b}e=p[d+ -4>>2];c=0;while(1){f=c<<2;g=f+d|0;e=(p[a+f>>2]+(e<<1)|0)-p[g+ -8>>2]|0;p[g>>2]=e;c=c+1|0;if((c|0)!=(b|0)){continue}break}break b;case 0:break a;case 1:break c;default:break b}}if((b|0)<1){break b}e=p[d+ -4>>2];c=0;while(1){f=c<<2;e=p[f+a>>2]+e|0;p[d+f>>2]=e;c=c+1|0;if((c|0)!=(b|0)){continue}break}}return}da(d,a,b<<2)}function $d(a,b,c,d,e){var f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=w(0);i=O-16|0;O=i;a:{if(!b){h=2;break a}f=c+ -1|0;c=0;while(1){m=+w(x(t[(c<<2)+a>>2]));g=g<m?m:g;c=c+1|0;if((c|0)!=(b|0)){continue}break}h=2;if(g<=0){break a}k=1<<f;n=k+ -1|0;l=0-k|0;zb(g,i+12|0);c=p[i+12>>2];p[i+12>>2]=c+ -1;f=f-c|0;p[e>>2]=f;b:{h=-1<<p[1413]+ -1;c=h^-1;if((f|0)>(c|0)){p[e>>2]=c;f=c;break b}if((f|0)>=(h|0)){break b}h=1;break a}h=0;if((f|0)>=0){if(!b){break a}g=0;c=0;while(1){j=c<<2;g=g+ +w(t[j+a>>2]*w(1<<f));f=wb(g);f=(f|0)<(k|0)?(f|0)<(l|0)?l:f:n;p[d+j>>2]=f;c=c+1|0;if((c|0)==(b|0)){break a}g=g- +(f|0);f=p[e>>2];continue}}if(b){c=0;o=w(1<<0-f);g=0;while(1){j=c<<2;g=g+ +w(t[j+a>>2]/o);f=wb(g);f=(f|0)<(k|0)?(f|0)<(l|0)?l:f:n;p[d+j>>2]=f;g=g- +(f|0);c=c+1|0;if((c|0)!=(b|0)){continue}break}}p[e>>2]=0}O=i+16|0;return h}function Jc(a,b,c){a=a|0;b=b|0;c=c|0;var d=0,e=0,f=0,g=0,h=0,i=0,j=0;e=O-32|0;O=e;g=p[a+28>>2];p[e+16>>2]=g;d=p[a+20>>2];p[e+28>>2]=c;p[e+24>>2]=b;b=d-g|0;p[e+20>>2]=b;g=b+c|0;j=2;b=e+16|0;a:{b:{f=H(p[a+60>>2],e+16|0,2,e+12|0)|0;d=0;c:{if(!f){break c}p[2896]=f;d=-1}d:{if(!d){while(1){d=p[e+12>>2];if((d|0)==(g|0)){break d}if((d|0)<=-1){break b}h=p[b+4>>2];f=d>>>0>h>>>0;i=(f<<3)+b|0;h=d-(f?h:0)|0;p[i>>2]=h+p[i>>2];i=(f?12:4)+b|0;p[i>>2]=p[i>>2]-h;g=g-d|0;b=f?b+8|0:b;j=j-f|0;f=H(p[a+60>>2],b|0,j|0,e+12|0)|0;d=0;e:{if(!f){break e}p[2896]=f;d=-1}if(!d){continue}break}}p[e+12>>2]=-1;if((g|0)!=-1){break b}}b=p[a+44>>2];p[a+28>>2]=b;p[a+20>>2]=b;p[a+16>>2]=b+p[a+48>>2];a=c;break a}p[a+28>>2]=0;p[a+16>>2]=0;p[a+20>>2]=0;p[a>>2]=p[a>>2]|32;a=0;if((j|0)==2){break a}a=c-p[b+4>>2]|0}O=e+32|0;return a|0}function Ib(a,b,c,d,e,f,g,h){var i=0,j=0,k=0,l=0,m=0,n=0,o=0,q=0,r=0;m=p[(h?5644:5640)>>2];j=p[(h?5632:5628)>>2];a:{b:{if(!g){if(!p[f>>2]){if(!$(a,p[e>>2],j)){break b}if(!Zb(a,b,c,p[e>>2])){break b}break a}if(!$(a,m,j)){break b}if(!$(a,p[f>>2],p[1409])){break b}if(!c){break a}h=0;while(1){if(wa(a,p[(h<<2)+b>>2],p[f>>2])){h=h+1|0;if((h|0)!=(c|0)){continue}break a}break}return 0}q=c+d>>>g|0;r=p[1409];c=0;while(1){h=c;n=q-(k?0:d)|0;c=h+n|0;o=k<<2;i=o+f|0;c:{if(!p[i>>2]){l=0;i=e+o|0;if(!$(a,p[i>>2],j)){break b}if(Zb(a,(h<<2)+b|0,n,p[i>>2])){break c}break b}l=0;if(!$(a,m,j)){break b}if(!$(a,p[i>>2],r)){break b}if(h>>>0>=c>>>0){break c}while(1){if(!wa(a,p[(h<<2)+b>>2],p[i>>2])){break b}h=h+1|0;if((h|0)!=(c|0)){continue}break}}l=1;k=k+1|0;if(!(k>>>g)){continue}break}}return l}return 1}function wc(a,b){var c=0,d=0,e=0,f=0,g=0,h=0,i=0;a:{if(!a){break a}i=p[a>>2];if(!i){break a}f=p[a+36>>2];if(p[a+32>>2]<=(f|0)){break a}d=p[a+16>>2];g=p[d+(f<<2)>>2];if(g&1024){p[a+36>>2]=f+1;b=a;d=a;c=p[a+348>>2];a=p[a+344>>2]+1|0;if(a>>>0<1){c=c+1|0}p[d+344>>2]=a;p[b+348>>2]=c;return-1}e=g&512;h=255;c=g&255;b:{if((c|0)!=255){h=c;break b}while(1){f=f+1|0;c=p[(f<<2)+d>>2];e=c&512?512:e;c=c&255;h=c+h|0;if((c|0)==255){continue}break}}c:{if(!b){e=p[a+344>>2];c=p[a+348>>2];g=p[a+12>>2];break c}p[b+8>>2]=g&256;p[b+12>>2]=e;g=p[a+12>>2];p[b>>2]=i+g;d=p[a+348>>2];c=d;e=p[a+344>>2];p[b+24>>2]=e;p[b+28>>2]=c;d=p[a+20>>2]+(f<<3)|0;i=p[d+4>>2];d=p[d>>2];p[b+4>>2]=h;p[b+16>>2]=d;p[b+20>>2]=i}d=e+1|0;if(d>>>0<1){c=c+1|0}p[a+344>>2]=d;p[a+348>>2]=c;e=1;p[a+36>>2]=f+1;p[a+12>>2]=g+h}return e}function Xc(a,b,c){var d=0,e=0,f=0,g=0,h=0,i=w(0);a:{if(!!(c<=w(0))){if((b|0)<1){break a}while(1){p[(d<<2)+a>>2]=1065353216;d=d+1|0;if((d|0)!=(b|0)){continue}break}break a}if(!!(c>=w(1))){if((b|0)<1){break a}f=+(b+ -1|0);while(1){h=(d<<2)+a|0,i=w(w(.5)-w(ca(w(+(d|0)*6.283185307179586/f))*w(.5))),t[h>>2]=i;d=d+1|0;if((d|0)!=(b|0)){continue}break}break a}c=w(w(c*w(.5))*w(b|0));b:{if(w(x(c))<w(2147483648)){e=~~c;break b}e=-2147483648}if((b|0)>=1){while(1){p[(d<<2)+a>>2]=1065353216;d=d+1|0;if((d|0)!=(b|0)){continue}break}}if((e|0)<2){break a}b=b-e|0;g=e+ -1|0;f=+(g|0);d=0;while(1){h=(d<<2)+a|0,i=w(w(.5)-w(ca(w(+(d|0)*3.141592653589793/f))*w(.5))),t[h>>2]=i;h=(b+d<<2)+a|0,i=w(w(.5)-w(ca(w(+(d+g|0)*3.141592653589793/f))*w(.5))),t[h>>2]=i;d=d+1|0;if((e|0)!=(d|0)){continue}break}}}function ca(a){var b=w(0),c=0,d=0,f=0,g=0;c=O-16|0;O=c;f=(i(a),e(0));d=f&2147483647;a:{if(d>>>0<=1061752794){b=w(1);if(d>>>0<964689920){break a}b=Ma(+a);break a}if(d>>>0<=1081824209){g=+a;if(d>>>0>=1075235812){b=w(-Ma(((f|0)>-1?-3.141592653589793:3.141592653589793)+g));break a}if((f|0)<=-1){b=Ca(g+1.5707963267948966);break a}b=Ca(1.5707963267948966-g);break a}if(d>>>0<=1088565717){if(d>>>0>=1085271520){b=Ma(((f|0)>-1?-6.283185307179586:6.283185307179586)+ +a);break a}if((f|0)<=-1){b=Ca(-4.71238898038469- +a);break a}b=Ca(+a+ -4.71238898038469);break a}b=w(a-a);if(d>>>0>=2139095040){break a}b:{switch(Nc(a,c+8|0)&3){case 0:b=Ma(u[c+8>>3]);break a;case 1:b=Ca(-u[c+8>>3]);break a;case 2:b=w(-Ma(u[c+8>>3]));break a;default:break b}}b=Ca(u[c+8>>3])}a=b;O=c+16|0;return a}function ne(a,b,c,d){var e=0,f=0;a:{b:{c:{switch(c|0){case 4:c=0;if((b|0)<=0){break b}while(1){f=c<<2;e=f+a|0;p[d+f>>2]=(p[e+ -16>>2]+(p[e>>2]+v(p[e+ -8>>2],6)|0)|0)-(p[e+ -12>>2]+p[e+ -4>>2]<<2);c=c+1|0;if((c|0)!=(b|0)){continue}break}break b;case 3:c=0;if((b|0)<=0){break b}while(1){f=c<<2;e=f+a|0;p[d+f>>2]=(p[e>>2]-p[e+ -12>>2]|0)+v(p[e+ -8>>2]-p[e+ -4>>2]|0,3);c=c+1|0;if((c|0)!=(b|0)){continue}break}break b;case 2:c=0;if((b|0)<=0){break b}while(1){f=c<<2;e=f+a|0;p[d+f>>2]=p[e+ -8>>2]+(p[e>>2]-(p[e+ -4>>2]<<1)|0);c=c+1|0;if((c|0)!=(b|0)){continue}break}break b;case 0:break a;case 1:break c;default:break b}}c=0;if((b|0)<=0){break b}while(1){f=c<<2;e=f+a|0;p[d+f>>2]=p[e>>2]-p[e+ -4>>2];c=c+1|0;if((c|0)!=(b|0)){continue}break}}return}da(d,a,b<<2)}function ma(a){var b=0,c=0,d=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0;a:{b:{c:{d:{h(+a);b=e(1)|0;d=e(0)|0;if((b|0)>0?1:(b|0)>=0?d>>>0<0?0:1:0){j=b;if(b>>>0>1048575){break d}}if(!(b&2147483647|d)){return-1/(a*a)}if((b|0)>-1?1:0){break c}return(a-a)/0}if(j>>>0>2146435071){break a}b=1072693248;k=-1023;if((j|0)!=1072693248){b=j;break b}if(d){break b}return 0}h(+(a*0x40000000000000));b=e(1)|0;d=e(0)|0;k=-1077}b=b+614242|0;i=+((b>>>20|0)+k|0);f(0,d|0);f(1,(b&1048575)+1072079006|0);a=+g()+ -1;c=a/(a+2);l=i*.6931471803691238;m=a;n=i*1.9082149292705877e-10;o=c;i=a*(a*.5);c=c*c;a=c*c;a=l+(m+(n+o*(i+(a*(a*(a*.15313837699209373+.22222198432149784)+.3999999999940942)+c*(a*(a*(a*.14798198605116586+.1818357216161805)+.2857142874366239)+.6666666666666735)))-i))}return a}function _(a,b,c){var d=0,e=0,f=0,g=0,h=0;a:{if(!a|c>>>0>32){break a}e=p[a>>2];if(!e){break a}g=1;if(!c){break a}f=p[a+8>>2];d=p[a+12>>2];b:{if(f>>>0>d+c>>>0){d=e;break b}d=d+((p[a+16>>2]+c|0)+31>>>5|0)|0;if(d>>>0<=f>>>0){d=e;break b}g=0;h=d;d=d-f&1023;f=h+(d?1024-d|0:0)|0;c:{if(f){if((f|0)!=(f&1073741823)){break a}d=fa(e,f<<2);if(d){break c}Y(e);return 0}d=fa(e,0);if(!d){break a}}p[a+8>>2]=f;p[a>>2]=d}e=p[a+16>>2];f=32-e|0;if(f>>>0>c>>>0){p[a+16>>2]=c+e;p[a+4>>2]=p[a+4>>2]<<c|b;return 1}if(e){e=c-f|0;p[a+16>>2]=e;c=p[a+12>>2];p[a+12>>2]=c+1;d=(c<<2)+d|0;c=p[a+4>>2]<<f|b>>>e;p[d>>2]=c<<24|c<<8&16711680|(c>>>8&65280|c>>>24);p[a+4>>2]=b;return 1}g=1;c=a;a=p[a+12>>2];p[c+12>>2]=a+1;p[(a<<2)+d>>2]=b<<8&16711680|b<<24|(b>>>8&65280|b>>>24)}return g}function ld(a,b,c,d,e){var f=0;a:{if(!$(e,(p[a+12>>2]<<1)+ -2|(p[1420]|(d|0)!=0),p[1416]+(p[1415]+p[1414]|0)|0)){break a}if(d){if(!Ta(e,d+ -1|0)){break a}}b:{if(!p[a+12>>2]){break b}d=0;while(1){if(wa(e,p[((d<<2)+a|0)+152>>2],c)){d=d+1|0;if(d>>>0<s[a+12>>2]){continue}break b}break}return 0}if(!$(e,p[a+16>>2]+ -1|0,p[1412])){break a}if(!wa(e,p[a+20>>2],p[1413])){break a}c:{if(!p[a+12>>2]){break c}d=0;while(1){if(wa(e,p[((d<<2)+a|0)+24>>2],p[a+16>>2])){d=d+1|0;if(d>>>0<s[a+12>>2]){continue}break c}break}return 0}if(!$(e,p[a>>2],p[1405])){break a}d:{if(s[a>>2]>1){break d}if(!$(e,p[a+4>>2],p[1406])){break a}c=p[a>>2];if(c>>>0>1){break d}d=b;b=p[a+8>>2];if(!Ib(e,p[a+280>>2],d,p[a+12>>2],p[b>>2],p[b+4>>2],p[a+4>>2],(c|0)==1)){break a}}f=1}return f}function pb(a,b,c,d,e,f){var g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0;g=O-16|0;O=g;l=p[(f?5644:5640)>>2];m=p[(f?5632:5628)>>2];f=p[p[a+4>>2]+1136>>2];a:{if(cb(d,c>>>0>6?c:6)){k=f>>>c|0;n=p[1409];f=0;while(1){if(!Z(p[p[a+4>>2]+56>>2],g+12|0,m)){h=0;break a}i=j<<2;p[i+p[d>>2]>>2]=p[g+12>>2];b:{if(s[g+12>>2]<l>>>0){h=0;p[i+p[d+4>>2]>>2]=0;i=k-(j?0:b)|0;if(!ye(p[p[a+4>>2]+56>>2],(f<<2)+e|0,i,p[g+12>>2])){break a}f=f+i|0;break b}if(!Z(p[p[a+4>>2]+56>>2],g+12|0,n)){h=0;break a}p[i+p[d+4>>2]>>2]=p[g+12>>2];h=j?0:b;if(h>>>0>=k>>>0){break b}while(1){if(!Aa(p[p[a+4>>2]+56>>2],g+8|0,p[g+12>>2])){h=0;break a}p[(f<<2)+e>>2]=p[g+8>>2];f=f+1|0;h=h+1|0;if((k|0)!=(h|0)){continue}break}}h=1;j=j+1|0;if(!(j>>>c)){continue}break}break a}p[p[a>>2]>>2]=8}O=g+16|0;return h}function Ea(a,b){var c=0,d=0,e=0,f=0;a:{b:{if(!b){break b}c=p[a+8>>2];e=p[a+12>>2];c:{if(c>>>0>e+b>>>0){break c}d=e+((p[a+16>>2]+b|0)+31>>>5|0)|0;if(d>>>0<=c>>>0){break c}e=p[a>>2];c=d-c&1023;c=d+(c?1024-c|0:0)|0;d:{if(c){if((c|0)!=(c&1073741823)){break a}d=fa(e,c<<2);if(d){break d}Y(e);return 0}d=fa(e,0);if(!d){break a}}p[a+8>>2]=c;p[a>>2]=d}c=p[a+16>>2];if(c){f=c;c=32-c|0;e=c>>>0<b>>>0?c:b;d=f+e|0;p[a+16>>2]=d;c=p[a+4>>2]<<e;p[a+4>>2]=c;if((d|0)!=32){break b}d=p[a+12>>2];p[a+12>>2]=d+1;p[p[a>>2]+(d<<2)>>2]=c<<8&16711680|c<<24|(c>>>8&65280|c>>>24);p[a+16>>2]=0;b=b-e|0}if(b>>>0>=32){c=p[a>>2];while(1){e=p[a+12>>2];p[a+12>>2]=e+1;p[c+(e<<2)>>2]=0;b=b+ -32|0;if(b>>>0>31){continue}break}}if(!b){break b}p[a+16>>2]=b;p[a+4>>2]=0}f=1}return f}function _b(a,b){var c=0,d=0,e=0;d=p[b+80>>2]&63;c=d+b|0;n[c|0]=128;c=c+1|0;e=56;a:{if(d>>>0<56){e=55-d|0;break a}ga(c,d^63);Ua(b- -64|0,b);c=b}ga(c,e);c=p[b+80>>2];p[b+56>>2]=c<<3;p[b+60>>2]=p[b+84>>2]<<3|c>>>29;Ua(b- -64|0,b);c=q[b+76|0]|q[b+77|0]<<8|(q[b+78|0]<<16|q[b+79|0]<<24);d=q[b+72|0]|q[b+73|0]<<8|(q[b+74|0]<<16|q[b+75|0]<<24);n[a+8|0]=d;n[a+9|0]=d>>>8;n[a+10|0]=d>>>16;n[a+11|0]=d>>>24;n[a+12|0]=c;n[a+13|0]=c>>>8;n[a+14|0]=c>>>16;n[a+15|0]=c>>>24;c=q[b+68|0]|q[b+69|0]<<8|(q[b+70|0]<<16|q[b+71|0]<<24);d=q[b+64|0]|q[b+65|0]<<8|(q[b+66|0]<<16|q[b+67|0]<<24);n[a|0]=d;n[a+1|0]=d>>>8;n[a+2|0]=d>>>16;n[a+3|0]=d>>>24;n[a+4|0]=c;n[a+5|0]=c>>>8;n[a+6|0]=c>>>16;n[a+7|0]=c>>>24;a=p[b+88>>2];if(a){Y(a);p[b+88>>2]=0;p[b+92>>2]=0}ga(b,96)}function qa(a,b,c){var d=0;a:{if((a|0)==(b|0)){break a}if((b-a|0)-c>>>0<=0-(c<<1)>>>0){da(a,b,c);return}d=(a^b)&3;b:{c:{if(a>>>0<b>>>0){if(d){break b}if(!(a&3)){break c}while(1){if(!c){break a}n[a|0]=q[b|0];b=b+1|0;c=c+ -1|0;a=a+1|0;if(a&3){continue}break}break c}d:{if(d){break d}if(a+c&3){while(1){if(!c){break a}c=c+ -1|0;d=c+a|0;n[d|0]=q[b+c|0];if(d&3){continue}break}}if(c>>>0<=3){break d}while(1){c=c+ -4|0;p[c+a>>2]=p[b+c>>2];if(c>>>0>3){continue}break}}if(!c){break a}while(1){c=c+ -1|0;n[c+a|0]=q[b+c|0];if(c){continue}break}break a}if(c>>>0<=3){break b}while(1){p[a>>2]=p[b>>2];b=b+4|0;a=a+4|0;c=c+ -4|0;if(c>>>0>3){continue}break}}if(!c){break a}while(1){n[a|0]=q[b|0];a=a+1|0;b=b+1|0;c=c+ -1|0;if(c){continue}break}}}function Ae(a){var b=0,c=0,d=0,e=0,f=0,g=0,h=0,i=0,j=0;g=p[a+16>>2];d=p[a+28>>2];a:{if(g>>>0<=d>>>0){c=d;break a}b=p[a+32>>2];if(!b){c=d;break a}c=d+1|0;p[a+28>>2]=c;e=p[a+24>>2];if(b>>>0<=31){d=p[p[a>>2]+(d<<2)>>2];while(1){f=24-b|0;e=r[((e>>>8^(f>>>0<32?d>>>f&255:0))<<1)+1280>>1]^e<<8&65280;f=b>>>0<24;h=b+8|0;b=h;if(f){continue}break}p[a+32>>2]=h}p[a+32>>2]=0;p[a+24>>2]=e}if(g>>>0>c>>>0){i=a,j=Xb(p[a>>2]+(c<<2)|0,g-c|0,r[a+24>>1]),p[i+24>>2]=j}p[a+28>>2]=0;c=p[a+20>>2];b:{if(!c){break b}b=p[a+32>>2];if(b>>>0>=c>>>0){break b}d=p[p[a>>2]+(p[a+16>>2]<<2)>>2];e=p[a+24>>2];while(1){e=r[((d>>>24-b&255^e>>>8)<<1)+1280>>1]^e<<8&65280;b=b+8|0;if(b>>>0<c>>>0){continue}break}p[a+32>>2]=b;p[a+24>>2]=e}return r[a+24>>1]}function xe(a,b,c,d){var e=0,f=0,g=0,h=0,i=0,j=0;h=O-16|0;O=h;a:{if(!Z(a,h+12|0,8)){break a}e=p[h+12>>2];if(c){f=p[d>>2];p[d>>2]=f+1;n[c+f|0]=e}b:{c:{d:{e:{if(!(e&128)){break e}f:{if(!(!(e&192)|e&32)){g=31;f=1;break f}if(!(!(e&224)|e&16)){g=15;f=2;break f}if(!(!(e&240)|e&8)){g=7;f=3;break f}if(e&248){g=3;f=4;if(!(e&4)){break f}}if(!(e&252)|e&2){break d}g=1;f=5}e=e&g;if(!c){while(1){if(!Z(a,h+12|0,8)){break a}c=p[h+12>>2];if((c&192)!=128){break c}e=c&63|e<<6;f=f+ -1|0;if(f){continue}break e}}while(1){if(!Z(a,h+12|0,8)){break a}g=p[h+12>>2];i=p[d>>2];p[d>>2]=i+1;n[c+i|0]=g;if((g&192)!=128){break c}e=g&63|e<<6;f=f+ -1|0;if(f){continue}break}}p[b>>2]=e;break b}p[b>>2]=-1;break b}p[b>>2]=-1}j=1}O=h+16|0;return j}function ce(a,b,c,d){var e=0,f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0;h=O-256|0;O=h;n=p[b>>2];k=+t[a>>2];a:{while(1){if((f|0)==(n|0)){break a}m=f+1|0;g=+w(-t[(m<<2)+a>>2]);b:{if(f){l=f>>>1|0;e=0;while(1){g=g-u[(e<<3)+h>>3]*+t[(f-e<<2)+a>>2];e=e+1|0;if((e|0)!=(f|0)){continue}break}g=g/k;u[(f<<3)+h>>3]=g;e=0;if(l){while(1){i=(e<<3)+h|0;j=u[i>>3];o=i;i=((e^-1)+f<<3)+h|0;u[o>>3]=j+g*u[i>>3];u[i>>3]=g*j+u[i>>3];e=e+1|0;if((l|0)!=(e|0)){continue}break}}if(!(f&1)){break b}i=(l<<3)+h|0;j=u[i>>3];u[i>>3]=j+g*j;break b}g=g/k;u[(f<<3)+h>>3]=g}j=1-g*g;e=0;while(1){t[((f<<7)+c|0)+(e<<2)>>2]=-w(u[(e<<3)+h>>3]);e=e+1|0;if(e>>>0<=f>>>0){continue}break}k=k*j;u[(f<<3)+d>>3]=k;f=m;if(k!=0){continue}break}p[b>>2]=f}O=h+256|0}function ob(a,b,c,d,e,f){var g=0;g=O-80|0;O=g;a:{if((f|0)>=16384){aa(g+32|0,b,c,d,e,0,0,0,2147352576);d=p[g+40>>2];e=p[g+44>>2];b=p[g+32>>2];c=p[g+36>>2];if((f|0)<32767){f=f+ -16383|0;break a}aa(g+16|0,b,c,d,e,0,0,0,2147352576);f=((f|0)<49149?f:49149)+ -32766|0;d=p[g+24>>2];e=p[g+28>>2];b=p[g+16>>2];c=p[g+20>>2];break a}if((f|0)>-16383){break a}aa(g- -64|0,b,c,d,e,0,0,0,65536);d=p[g+72>>2];e=p[g+76>>2];b=p[g+64>>2];c=p[g+68>>2];if((f|0)>-32765){f=f+16382|0;break a}aa(g+48|0,b,c,d,e,0,0,0,65536);f=((f|0)>-49146?f:-49146)+32764|0;d=p[g+56>>2];e=p[g+60>>2];b=p[g+48>>2];c=p[g+52>>2]}aa(g,b,c,d,e,0,0,0,f+16383<<16);b=p[g+12>>2];p[a+8>>2]=p[g+8>>2];p[a+12>>2]=b;b=p[g+4>>2];p[a>>2]=p[g>>2];p[a+4>>2]=b;O=g+80|0}function mc(a,b,c){a=a|0;b=b|0;c=c|0;var d=0,e=0;a:{d=p[c+4>>2];if(p[d>>2]){break a}e=p[d+20>>2];if(!e){break a}if(!m[e](c,p[d+48>>2])){break a}p[b>>2]=0;p[p[c>>2]>>2]=4;return 0}b:{c:{if(p[b>>2]){d=p[c+4>>2];if(!(!p[d+3632>>2]|s[d+6152>>2]<21)){p[p[c>>2]>>2]=7;break c}d:{e:{f:{g:{if(p[d>>2]){e=0;switch(Ud(p[c>>2]+32|0,a,b,c,p[d+48>>2])|0){case 0:case 2:break e;case 1:break f;default:break g}}e=m[p[d+4>>2]](c,a,b,p[d+48>>2])|0;if((e|0)!=2){break e}}p[p[c>>2]>>2]=7;break c}a=1;if(!p[b>>2]){break d}break b}a=1;if(p[b>>2]){break b}if((e|0)==1){break d}b=p[c+4>>2];if(p[b>>2]){break b}d=p[b+20>>2];if(!d){break b}if(!m[d](c,p[b+48>>2])){break b}}p[p[c>>2]>>2]=4;break c}p[p[c>>2]>>2]=7}a=0}return a|0}function ha(a){var b=0,c=0,d=0,e=0,f=0,g=0,h=0;b=p[a+116>>2];c=b;a:{f=p[a+112>>2];b:{if(b|f){b=p[a+124>>2];if((b|0)>(c|0)?1:(b|0)>=(c|0)?s[a+120>>2]<f>>>0?0:1:0){break b}}f=Fc(a);if((f|0)>-1){break a}}p[a+104>>2]=0;return-1}b=p[a+8>>2];c=p[a+116>>2];d=c;c:{d:{e=p[a+112>>2];if(!(c|e)){break d}c=(p[a+124>>2]^-1)+d|0;d=p[a+120>>2]^-1;e=d+e|0;if(e>>>0<d>>>0){c=c+1|0}d=e;e=p[a+4>>2];g=b-e|0;h=d>>>0<g>>>0?0:1;g=g>>31;if((c|0)>(g|0)?1:(c|0)>=(g|0)?h:0){break d}p[a+104>>2]=d+e;break c}p[a+104>>2]=b}e:{if(!b){a=p[a+4>>2];break e}e=p[a+124>>2];c=a;d=p[a+120>>2];a=p[a+4>>2];b=(b-a|0)+1|0;g=b;d=d+b|0;b=(b>>31)+e|0;p[c+120>>2]=d;p[c+124>>2]=d>>>0<g>>>0?b+1|0:b}a=a+ -1|0;if(q[a|0]!=(f|0)){n[a|0]=f}return f}function ga(a,b){var c=0,d=0;a:{if(!b){break a}c=a+b|0;n[c+ -1|0]=0;n[a|0]=0;if(b>>>0<3){break a}n[c+ -2|0]=0;n[a+1|0]=0;n[c+ -3|0]=0;n[a+2|0]=0;if(b>>>0<7){break a}n[c+ -4|0]=0;n[a+3|0]=0;if(b>>>0<9){break a}d=0-a&3;c=d+a|0;p[c>>2]=0;d=b-d&-4;b=d+c|0;p[b+ -4>>2]=0;if(d>>>0<9){break a}p[c+8>>2]=0;p[c+4>>2]=0;p[b+ -8>>2]=0;p[b+ -12>>2]=0;if(d>>>0<25){break a}p[c+24>>2]=0;p[c+20>>2]=0;p[c+16>>2]=0;p[c+12>>2]=0;p[b+ -16>>2]=0;p[b+ -20>>2]=0;p[b+ -24>>2]=0;p[b+ -28>>2]=0;b=d;d=c&4|24;b=b-d|0;if(b>>>0<32){break a}c=c+d|0;while(1){p[c+24>>2]=0;p[c+28>>2]=0;p[c+16>>2]=0;p[c+20>>2]=0;p[c+8>>2]=0;p[c+12>>2]=0;p[c>>2]=0;p[c+4>>2]=0;c=c+32|0;b=b+ -32|0;if(b>>>0>31){continue}break}}return a}function za(a,b,c,d,e,f,g,h){var i=0,j=0,k=0,l=0,m=0,n=0;j=1;i=d&2147483647;m=i;k=c;a:{if(!c&(i|0)==2147418112?a|b:(i|0)==2147418112&c>>>0>0|i>>>0>2147418112){break a}l=h&2147483647;n=l;i=g;if(!g&(l|0)==2147418112?e|f:(l|0)==2147418112&g>>>0>0|l>>>0>2147418112){break a}if(!(a|e|(i|k)|(b|f|(m|n)))){return 0}k=d&h;if((k|0)>0?1:(k|0)>=0?(c&g)>>>0<0?0:1:0){j=-1;if((c|0)==(g|0)&(d|0)==(h|0)?(b|0)==(f|0)&a>>>0<e>>>0|b>>>0<f>>>0:(d|0)<(h|0)?1:(d|0)<=(h|0)?c>>>0>=g>>>0?0:1:0){break a}return(a^e|c^g)!=0|(b^f|d^h)!=0}j=-1;if((c|0)==(g|0)&(d|0)==(h|0)?(b|0)==(f|0)&a>>>0>e>>>0|b>>>0>f>>>0:(d|0)>(h|0)?1:(d|0)>=(h|0)?c>>>0<=g>>>0?0:1:0){break a}j=(a^e|c^g)!=0|(b^f|d^h)!=0}return j}function Vb(a){var b=0,c=0,d=0,e=0,f=0,g=0,h=0,i=0;a:{b=p[a>>2];if(!b){break a}nc(p[a+4>>2],b);if(!p[a>>2]){break a}e=1;f=p[a>>2];if(f>>>0>1){h=1;while(1){c=p[a+4>>2];d=c+v(h,24)|0;b=p[d+4>>2];g=p[d>>2];b:{if((g|0)!=-1|(b|0)!=-1){i=g;g=(v(e,24)+c|0)+ -24|0;if((i|0)==p[g>>2]&p[g+4>>2]==(b|0)){break b}}b=p[d+4>>2];c=v(e,24)+c|0;p[c>>2]=p[d>>2];p[c+4>>2]=b;b=p[d+20>>2];p[c+16>>2]=p[d+16>>2];p[c+20>>2]=b;b=p[d+12>>2];p[c+8>>2]=p[d+8>>2];p[c+12>>2]=b;e=e+1|0;f=p[a>>2]}h=h+1|0;if(h>>>0<f>>>0){continue}break}}if(e>>>0>=f>>>0){break a}d=p[a+4>>2];a=e;while(1){b=d+v(a,24)|0;p[b+16>>2]=0;p[b+8>>2]=0;p[b+12>>2]=0;p[b>>2]=-1;p[b+4>>2]=-1;a=a+1|0;if((f|0)!=(a|0)){continue}break}}}function Yc(a,b){var c=0,d=0,e=w(0),f=0,g=w(0),h=0;d=1;a:{if(b&1){c=(b+1|0)/2|0;if((b|0)>=1){e=w(w(b|0)+w(1));f=(c|0)>1?c:1;d=f+1|0;c=1;while(1){g=w(c|0);t[((c<<2)+a|0)+ -4>>2]=w(g+g)/e;h=(c|0)==(f|0);c=c+1|0;if(!h){continue}break}}if((d|0)>(b|0)){break a}e=w(w(b|0)+w(1));while(1){t[((d<<2)+a|0)+ -4>>2]=w((b-d<<1)+2|0)/e;c=(b|0)==(d|0);d=d+1|0;if(!c){continue}break}break a}c=1;if((b|0)>=2){f=b>>>1|0;c=f+1|0;e=w(w(b|0)+w(1));while(1){g=w(d|0);t[((d<<2)+a|0)+ -4>>2]=w(g+g)/e;h=(d|0)==(f|0);d=d+1|0;if(!h){continue}break}}if((c|0)>(b|0)){break a}e=w(w(b|0)+w(1));while(1){t[((c<<2)+a|0)+ -4>>2]=w((b-c<<1)+2|0)/e;d=(b|0)!=(c|0);c=c+1|0;if(d){continue}break}}}function gb(a,b){var c=0,d=0,e=0;p[b>>2]=0;a:{while(1){c=p[a+20>>2];d=p[a+16>>2];if(d>>>0<s[a+8>>2]){while(1){b:{if(c>>>0>31){break b}d=p[p[a>>2]+(d<<2)>>2]<<c;if(!d){break b}c=b;e=p[b>>2];b=y(d);p[c>>2]=e+b;c=(b+p[a+20>>2]|0)+1|0;p[a+20>>2]=c;b=1;if(c>>>0<32){break a}p[a+20>>2]=0;p[a+16>>2]=p[a+16>>2]+1;return 1}p[b>>2]=(p[b>>2]-c|0)+32;c=0;p[a+20>>2]=0;d=p[a+16>>2]+1|0;p[a+16>>2]=d;if(d>>>0<s[a+8>>2]){continue}break}}e=p[a+12>>2]<<3;if(e>>>0>c>>>0){d=(p[p[a>>2]+(d<<2)>>2]&-1<<32-e)<<c;if(d){c=b;e=p[b>>2];b=y(d);p[c>>2]=e+b;p[a+20>>2]=(b+p[a+20>>2]|0)+1;return 1}p[b>>2]=p[b>>2]+(e-c|0);p[a+20>>2]=e}if(Ka(a)){continue}break}b=0}return b}function yb(a,b,c,d,e,f,g,h,i,j,k){var l=0,m=0;l=5;a:{m=p[a>>2];b:{if(p[m>>2]!=9){break b}l=2;if(!i|(!b|!g)){break b}if(c){if(!f|(!d|!e)){break b}}l=p[a+4>>2];p[l>>2]=k;if(k){if(!Vd(m+32|0)){break a}l=p[a+4>>2]}Yb(l+3524|0);k=p[a+4>>2];p[k+44>>2]=5;p[k+40>>2]=6;p[k+36>>2]=5;if(!ze(p[k+56>>2],a)){p[p[a>>2]>>2]=8;return 3}k=p[a+4>>2];p[k+48>>2]=j;p[k+32>>2]=i;p[k+28>>2]=h;p[k+24>>2]=g;p[k+20>>2]=f;p[k+16>>2]=e;p[k+12>>2]=d;p[k+8>>2]=c;p[k+4>>2]=b;p[k+3520>>2]=0;p[k+248>>2]=0;p[k+240>>2]=0;p[k+244>>2]=0;p[k+228>>2]=0;p[k+232>>2]=0;p[k+3624>>2]=p[p[a>>2]+28>>2];p[k+3628>>2]=1;p[k+3632>>2]=0;l=Ob(a)?0:3}return l}p[p[a>>2]+4>>2]=4;return 4}function Na(a,b,c,d,e){var f=0,g=0,h=0,i=0;f=O-240|0;O=f;g=p[b>>2];p[f+232>>2]=g;b=p[b+4>>2];p[f>>2]=a;p[f+236>>2]=b;h=1;a:{b:{c:{d:{if(b?0:(g|0)==1){break d}g=a-p[(c<<2)+e>>2]|0;if((m[1](g,a)|0)<1){break d}i=!d;while(1){e:{b=g;if(!(!i|(c|0)<2)){d=p[((c<<2)+e|0)+ -8>>2];g=a+ -24|0;if((m[1](g,b)|0)>-1){break e}if((m[1](g-d|0,b)|0)>-1){break e}}p[(h<<2)+f>>2]=b;d=f+232|0;a=Ee(p[f+232>>2]+ -1|0);if(!a){a=Ee(p[f+236>>2]);a=a?a+32|0:0}Oa(d,a);h=h+1|0;c=a+c|0;if(p[f+236>>2]?0:p[f+232>>2]==1){break b}d=0;i=1;a=b;g=a-p[(c<<2)+e>>2]|0;if((m[1](g,p[f>>2])|0)>0){continue}break c}break}b=a;break b}b=a}if(d){break a}}Gb(f,h);Va(b,c,e)}O=f+240|0}function Ed(a){a=a|0;var b=0,c=0;if(a){p[p[a+4>>2]+11848>>2]=1;Nb(a);b=p[a+4>>2];c=p[b+11752>>2];if(c){Tb(c);b=p[a+4>>2]}ba(b+6256|0);ba(p[a+4>>2]+6268|0);ba(p[a+4>>2]+6280|0);ba(p[a+4>>2]+6292|0);ba(p[a+4>>2]+6304|0);ba(p[a+4>>2]+6316|0);ba(p[a+4>>2]+6328|0);ba(p[a+4>>2]+6340|0);ba(p[a+4>>2]+6352|0);ba(p[a+4>>2]+6364|0);ba(p[a+4>>2]+6376|0);ba(p[a+4>>2]+6388|0);ba(p[a+4>>2]+6400|0);ba(p[a+4>>2]+6412|0);ba(p[a+4>>2]+6424|0);ba(p[a+4>>2]+6436|0);ba(p[a+4>>2]+6448|0);ba(p[a+4>>2]+6460|0);ba(p[a+4>>2]+6472|0);ba(p[a+4>>2]+6484|0);ba(p[a+4>>2]+11724|0);ba(p[a+4>>2]+11736|0);ib(p[p[a+4>>2]+6856>>2]);Y(p[a+4>>2]);Y(p[a>>2]);Y(a)}}function oa(a,b,c){var d=0,e=0;e=O-16|0;O=e;a:{if(!c){d=1;break a}while(1){if(!p[a+20>>2]){b:{if(c>>>0<4){break b}while(1){c:{d=p[a+16>>2];if(d>>>0<s[a+8>>2]){p[a+16>>2]=d+1;d=p[p[a>>2]+(d<<2)>>2];d=d<<24|d<<8&16711680|(d>>>8&65280|d>>>24);n[b|0]=d;n[b+1|0]=d>>>8;n[b+2|0]=d>>>16;n[b+3|0]=d>>>24;c=c+ -4|0;b=b+4|0;break c}if(Ka(a)){break c}d=0;break a}if(c>>>0>3){continue}break}if(c){break b}d=1;break a}while(1){if(!Z(a,e+12|0,8)){d=0;break a}n[b|0]=p[e+12>>2];d=1;b=b+1|0;c=c+ -1|0;if(c){continue}break}break a}if(!Z(a,e+12|0,8)){d=0;break a}n[b|0]=p[e+12>>2];d=1;b=b+1|0;c=c+ -1|0;if(c){continue}break}}O=e+16|0;return d}function ta(a,b){var c=0,d=0,f=0,g=0,i=0,j=0,k=0,l=0;g=O-16|0;O=g;h(+b);j=e(1)|0;i=e(0)|0;f=j&2147483647;c=f;f=c+ -1048576|0;d=i;if(d>>>0<0){f=f+1|0}a:{if((f|0)==2145386495|f>>>0<2145386495){k=d<<28;f=(c&15)<<28|d>>>4;c=(c>>>4|0)+1006632960|0;d=f;c=d>>>0<0?c+1|0:c;break a}if((c|0)==2146435072&d>>>0>=0|c>>>0>2146435072){k=i<<28;f=i;c=j;i=c>>>4|0;d=(c&15)<<28|f>>>4;c=i|2147418112;break a}if(!(c|d)){d=0;c=0;break a}f=c;c=(c|0)==1&d>>>0<0|c>>>0<1?y(i)+32|0:y(c);ja(g,d,f,0,0,c+49|0);l=p[g>>2];k=p[g+4>>2];d=p[g+8>>2];c=p[g+12>>2]^65536|15372-c<<16}p[a>>2]=l;p[a+4>>2]=k;p[a+8>>2]=d;p[a+12>>2]=j&-2147483648|c;O=g+16|0}function jd(a,b){var c=0,d=w(0),e=0,f=w(0),g=0,h=0,i=0;h=b+ -1|0;a:{if(b&1){e=(h|0)/2|0;if((b|0)>=0){i=(e|0)>0?e:0;g=i+1|0;f=w(h|0);while(1){d=w(c|0);t[(c<<2)+a>>2]=w(d+d)/f;e=(c|0)==(i|0);c=c+1|0;if(!e){continue}break}}if((g|0)>=(b|0)){break a}f=w(h|0);while(1){d=w(g|0);t[(g<<2)+a>>2]=w(2)-w(w(d+d)/f);g=g+1|0;if((g|0)!=(b|0)){continue}break}break a}e=(b|0)/2|0;if((b|0)>=2){f=w(h|0);while(1){d=w(c|0);t[(c<<2)+a>>2]=w(d+d)/f;c=c+1|0;if((e|0)!=(c|0)){continue}break}c=e}if((c|0)>=(b|0)){break a}f=w(h|0);while(1){d=w(c|0);t[(c<<2)+a>>2]=w(2)-w(w(d+d)/f);c=c+1|0;if((c|0)!=(b|0)){continue}break}}}function se(a,b){if((b|0)>=0){if(b>>>0<=127){return _(a,b,8)}if(b>>>0<=2047){return _(a,b>>>6|192,8)&_(a,b&63|128,8)&1}if(b>>>0<=65535){return _(a,b>>>12|224,8)&_(a,b>>>6&63|128,8)&_(a,b&63|128,8)&1}if(b>>>0<=2097151){return _(a,b>>>18|240,8)&_(a,b>>>12&63|128,8)&_(a,b>>>6&63|128,8)&_(a,b&63|128,8)&1}if(b>>>0<=67108863){return _(a,b>>>24|248,8)&_(a,b>>>18&63|128,8)&_(a,b>>>12&63|128,8)&_(a,b>>>6&63|128,8)&_(a,b&63|128,8)&1}a=_(a,b>>>30|252,8)&_(a,b>>>24&63|128,8)&_(a,b>>>18&63|128,8)&_(a,b>>>12&63|128,8)&_(a,b>>>6&63|128,8)&_(a,b&63|128,8)&1}else{a=0}return a}function fb(a,b){var c=0,d=0,e=0,f=0;d=O-16|0;O=d;e=1;a:{if(!b){break a}c=p[a+20>>2]&7;b:{if(c){c=8-c|0;c=c>>>0<b>>>0?c:b;if(!Z(a,d+8|0,c)){break b}b=b-c|0}c=b>>>3|0;if(c){while(1){c:{if(!p[a+20>>2]){if(c>>>0>3){while(1){f=p[a+16>>2];d:{if(f>>>0<s[a+8>>2]){p[a+16>>2]=f+1;c=c+ -4|0;break d}if(!Ka(a)){break b}}if(c>>>0>3){continue}break}if(!c){break c}}while(1){if(!Z(a,d+12|0,8)){break b}c=c+ -1|0;if(c){continue}break}break c}if(!Z(a,d+12|0,8)){break b}c=c+ -1|0;if(c){continue}}break}b=b&7}if(!b){break a}if(Z(a,d+8|0,b)){break a}}e=0}O=d+16|0;return e}function eb(a,b,c){var d=0,e=0,f=0,g=0,h=0;f=p[a+16>>2];a:{if(f&7){break a}b:{if(!f){e=p[a>>2];d=0;break b}g=p[a+12>>2];c:{if((g|0)!=p[a+8>>2]){break c}e=f+63>>>5|0;d=e+g|0;if(d>>>0<=g>>>0){break c}g=0;f=p[a>>2];h=d;d=e&1023;d=h+(d?1024-d|0:0)|0;d:{if(d){if((d|0)!=(d&1073741823)){break a}e=fa(f,d<<2);if(e){break d}Y(f);return 0}e=fa(f,0);if(!e){break a}}p[a+8>>2]=d;p[a>>2]=e;g=p[a+12>>2];f=p[a+16>>2]}e=p[a>>2];d=p[a+4>>2]<<32-f;p[e+(g<<2)>>2]=d<<24|d<<8&16711680|(d>>>8&65280|d>>>24);d=p[a+16>>2]>>>3|0}p[b>>2]=e;p[c>>2]=d+(p[a+12>>2]<<2);g=1}return g}function fe(a,b,c,d){a=a|0;b=b|0;c=c|0;d=d|0;var e=0,f=0,g=0,h=w(0),i=0,j=0;g=b-c|0;a:{if(!c){while(1){e=e+1|0;if(e>>>0<=g>>>0){continue}break}break a}j=ga(d,c<<2);while(1){h=t[(e<<2)+a>>2];f=0;while(1){i=(f<<2)+j|0;t[i>>2]=t[i>>2]+w(h*t[(e+f<<2)+a>>2]);f=f+1|0;if((f|0)!=(c|0)){continue}break}e=e+1|0;if(e>>>0<=g>>>0){continue}break}}if(e>>>0<b>>>0){while(1){c=b-e|0;if(c){h=t[(e<<2)+a>>2];f=0;while(1){g=(f<<2)+d|0;t[g>>2]=t[g>>2]+w(h*t[(e+f<<2)+a>>2]);f=f+1|0;if(f>>>0<c>>>0){continue}break}}e=e+1|0;if((e|0)!=(b|0)){continue}break}}}function Kb(a,b,c,d,e){var f=0,g=0,h=0,i=0,j=0;h=-1;f=d&2147483647;i=f;g=c;a:{if(!c&(f|0)==2147418112?a|b:(f|0)==2147418112&c>>>0>0|f>>>0>2147418112){break a}f=e&2147483647;j=f;if((f|0)==2147418112?0:f>>>0>2147418112){break a}if(!(a|g|(i|j|b))){return 0}g=d&e;if((g|0)>0?1:(g|0)>=0?1:0){if(!c&(d|0)==(e|0)?!b&a>>>0<0|b>>>0<0:(d|0)<(e|0)?1:(d|0)<=(e|0)?c>>>0>=0?0:1:0){break a}return(a|c)!=0|(d^e|b)!=0}if(!c&(d|0)==(e|0)?!b&a>>>0>0|b>>>0>0:(d|0)>(e|0)?1:(d|0)>=(e|0)?c>>>0<=0?0:1:0){break a}h=(a|c)!=0|(d^e|b)!=0}return h}function md(a,b,c,d,e){var f=0;a:{if(!$(e,p[1419]|(d|0)!=0|p[a+12>>2]<<1,p[1416]+(p[1415]+p[1414]|0)|0)){break a}if(d){if(!Ta(e,d+ -1|0)){break a}}b:{if(!p[a+12>>2]){break b}d=0;while(1){if(wa(e,p[((d<<2)+a|0)+16>>2],c)){d=d+1|0;if(d>>>0<s[a+12>>2]){continue}break b}break}return 0}if(!$(e,p[a>>2],p[1405])){break a}c:{if(s[a>>2]>1){break c}if(!$(e,p[a+4>>2],p[1406])){break a}c=p[a>>2];if(c>>>0>1){break c}d=b;b=p[a+8>>2];if(!Ib(e,p[a+32>>2],d,p[a+12>>2],p[b>>2],p[b+4>>2],p[a+4>>2],(c|0)==1)){break a}}f=1}return f}function Gd(a,b){a=a|0;b=b|0;var c=0,d=0,e=0;c=0;a:{if(p[p[a>>2]>>2]!=9){break a}d=p[a+4>>2];c=1;if(p[d+616>>2]){break a}c=p[d+1120>>2];b:{e=p[d+1124>>2];c:{if((e|0)!=p[d+1128>>2]){d=c;break c}d:{if(!e){d=fa(c,0);break d}if(e+e>>>0>=e>>>0){d=fa(c,e<<1);if(d){break d}Y(c);d=p[a+4>>2]}p[d+1120>>2]=0;break b}c=p[a+4>>2];p[c+1120>>2]=d;if(!d){break b}p[c+1128>>2]=p[c+1128>>2]<<1;e=p[c+1124>>2]}c=d;d=p[1364]>>>3|0;da(c+v(d,e)|0,b,d);a=p[a+4>>2];p[a+1124>>2]=p[a+1124>>2]+1;return 1}p[p[a>>2]>>2]=8;c=0}return c|0}function La(a,b,c,d,e,f){var g=0,h=0,i=0,j=0;a:{if(f&64){c=f+ -64|0;b=c&31;if(32<=(c&63)>>>0){c=0;b=e>>>b|0}else{c=e>>>b|0;b=((1<<b)-1&e)<<32-b|d>>>b}d=0;e=0;break a}if(!f){break a}h=e;i=d;j=64-f|0;g=j&31;if(32<=(j&63)>>>0){h=i<<g;j=0}else{h=(1<<g)-1&i>>>32-g|h<<g;j=i<<g}i=b;g=f;b=g&31;if(32<=(g&63)>>>0){g=0;b=c>>>b|0}else{g=c>>>b|0;b=((1<<b)-1&c)<<32-b|i>>>b}b=j|b;c=g|h;g=d;d=f&31;if(32<=(f&63)>>>0){h=0;d=e>>>d|0}else{h=e>>>d|0;d=((1<<d)-1&e)<<32-d|g>>>d}e=h}p[a>>2]=b;p[a+4>>2]=c;p[a+8>>2]=d;p[a+12>>2]=e}function Lc(a,b,c){a=a|0;b=b|0;c=c|0;var d=0,e=0,f=0,g=0;e=O-32|0;O=e;p[e+16>>2]=b;d=p[a+48>>2];p[e+20>>2]=c-((d|0)!=0);f=p[a+44>>2];p[e+28>>2]=d;p[e+24>>2]=f;a:{b:{f=M(p[a+60>>2],e+16|0,2,e+12|0)|0;d=0;c:{if(!f){break c}p[2896]=f;d=-1}d:{if(d){p[e+12>>2]=-1;c=-1;break d}d=p[e+12>>2];if((d|0)>0){break b}c=d}p[a>>2]=p[a>>2]|c&48^16;break a}g=p[e+20>>2];if(d>>>0<=g>>>0){c=d;break a}f=p[a+44>>2];p[a+4>>2]=f;p[a+8>>2]=f+(d-g|0);if(!p[a+48>>2]){break a}p[a+4>>2]=f+1;n[(b+c|0)+ -1|0]=q[f|0]}O=e+32|0;return c|0}function ja(a,b,c,d,e,f){var g=0,h=0,i=0,j=0;a:{if(f&64){d=b;e=f+ -64|0;b=e&31;if(32<=(e&63)>>>0){e=d<<b;d=0}else{e=(1<<b)-1&d>>>32-b|c<<b;d=d<<b}b=0;c=0;break a}if(!f){break a}g=d;i=f;d=f&31;if(32<=(f&63)>>>0){h=g<<d;j=0}else{h=(1<<d)-1&g>>>32-d|e<<d;j=g<<d}d=c;g=b;f=64-f|0;e=f&31;if(32<=(f&63)>>>0){f=0;d=d>>>e|0}else{f=d>>>e|0;d=((1<<e)-1&d)<<32-e|g>>>e}d=j|d;e=f|h;f=b;b=i&31;if(32<=(i&63)>>>0){h=f<<b;b=0}else{h=(1<<b)-1&f>>>32-b|c<<b;b=f<<b}c=h}p[a>>2]=b;p[a+4>>2]=c;p[a+8>>2]=d;p[a+12>>2]=e}function Nc(a,b){var c=0,d=0,g=0,h=0,k=0,l=0;g=O-16|0;O=g;h=(i(a),e(0));c=h&2147483647;a:{if(c>>>0<=1305022426){k=+a;d=k*.6366197723675814+6755399441055744+ -6755399441055744;u[b>>3]=k+d*-1.5707963109016418+d*-1.5893254773528196e-8;if(x(d)<2147483648){c=~~d;break a}c=-2147483648;break a}if(c>>>0>=2139095040){u[b>>3]=w(a-a);c=0;break a}l=c;c=(c>>>23|0)+ -150|0;u[g+8>>3]=(f(0,l-(c<<23)|0),j());c=Oc(g+8|0,g,c);d=u[g>>3];if((h|0)<=-1){u[b>>3]=-d;c=0-c|0;break a}u[b>>3]=d}O=g+16|0;return c}function Jd(a,b){a=a|0;b=b|0;var c=0,d=0,e=0;if(p[p[a>>2]>>2]==9){c=p[a+4>>2];if(!p[c+616>>2]){return 1}d=p[c+1120>>2];a:{e=p[c+1124>>2];b:{if((e|0)!=p[c+1128>>2]){c=d;break b}c:{if(!e){c=fa(d,0);break c}if(e+e>>>0>=e>>>0){c=fa(d,e<<1);if(c){break c}Y(d);c=p[a+4>>2]}p[c+1120>>2]=0;break a}d=p[a+4>>2];p[d+1120>>2]=c;if(!c){break a}p[d+1128>>2]=p[d+1128>>2]<<1;e=p[d+1124>>2]}d=c;c=p[1364]>>>3|0;da(d+v(c,e)|0,b,c);a=p[a+4>>2];p[a+1124>>2]=p[a+1124>>2]+1;return 1}p[p[a>>2]>>2]=8}return 0}function qe(a,b){var c=0,d=0;if(b>>>0>7){while(1){d=c;c=q[a|0]|q[a+1|0]<<8;c=d^(c<<8&16711680|c<<24)>>>16;c=r[(q[a+7|0]<<1)+1280>>1]^(r[((q[a+6|0]<<1)+1280|0)+512>>1]^(r[(q[a+5|0]<<1)+2304>>1]^(r[(q[a+4|0]<<1)+2816>>1]^(r[(q[a+3|0]<<1)+3328>>1]^(r[(q[a+2|0]<<1)+3840>>1]^(r[((c&255)<<1)+4352>>1]^r[(c>>>7&510)+4864>>1]))))));a=a+8|0;b=b+ -8|0;if(b>>>0>7){continue}break}}if(b){while(1){c=r[((q[a|0]^(c&65280)>>>8)<<1)+1280>>1]^c<<8;a=a+1|0;b=b+ -1|0;if(b){continue}break}}return c&65535}function Xb(a,b,c){var d=0;if(b>>>0>=2){while(1){d=c;c=p[a>>2];d=d^c>>>16;d=r[((d&255)<<1)+4352>>1]^r[(d>>>7&510)+4864>>1]^r[(c>>>7&510)+3840>>1]^r[((c&255)<<1)+3328>>1];c=p[a+4>>2];c=d^r[(c>>>23&510)+2816>>1]^r[(c>>>15&510)+2304>>1]^r[((c>>>7&510)+1280|0)+512>>1]^r[((c&255)<<1)+1280>>1];a=a+8|0;b=b+ -2|0;if(b>>>0>1){continue}break}}if(b){a=p[a>>2];b=a>>>16^c;c=r[((b&255)<<1)+2304>>1]^r[(b>>>7&510)+2816>>1]^r[((a>>>7&510)+1280|0)+512>>1]^r[((a&255)<<1)+1280>>1]}return c&65535}function na(a,b,c){var d=0,e=0,f=0,g=0;d=p[a+8>>2];e=p[a+12>>2];a:{b:{if(d>>>0>(e+(c>>>2|0)|0)+1>>>0){break b}f=e+((p[a+16>>2]+(c<<3)|0)+31>>>5|0)|0;if(f>>>0<=d>>>0){break b}e=0;g=p[a>>2];d=f-d&1023;d=f+(d?1024-d|0:0)|0;c:{if(d){if((d|0)!=(d&1073741823)){break a}f=fa(g,d<<2);if(f){break c}Y(g);return 0}f=fa(g,0);if(!f){break a}}p[a+8>>2]=d;p[a>>2]=f}e=1;if(!c){break a}e=0;d:{while(1){if(!_(a,q[b+e|0],8)){break d}e=e+1|0;if((e|0)!=(c|0)){continue}break}return 1}e=0}return e}function tc(a,b){var c=0,d=0,e=0;c=p[a+4>>2];if((c|0)>=0){e=p[a+12>>2];if(e){d=p[a+8>>2]-e|0;p[a+8>>2]=d;if((d|0)>=1){c=p[a>>2];qa(c,c+e|0,d);c=p[a+4>>2]}p[a+12>>2]=0}d=c;c=p[a+8>>2];a:{if((d-c|0)>=(b|0)){b=p[a>>2];break a}c=(b+c|0)+4096|0;b=p[a>>2];b:{if(b){b=fa(b,c);break b}b=ea(c)}if(!b){b=p[a>>2];if(b){Y(b)}p[a>>2]=0;p[a+4>>2]=0;p[a+24>>2]=0;p[a+16>>2]=0;p[a+20>>2]=0;p[a+8>>2]=0;p[a+12>>2]=0;return 0}p[a+4>>2]=c;p[a>>2]=b;c=p[a+8>>2]}a=b+c|0}else{a=0}return a}function vb(a){var b=0,c=0,d=0,e=0;if(a){n[p[a>>2]+22|0]=0;n[p[a>>2]+23|0]=0;n[p[a>>2]+24|0]=0;n[p[a>>2]+25|0]=0;d=p[a+4>>2];if((d|0)>=1){e=p[a>>2];while(1){b=p[((q[c+e|0]^b>>>24)<<2)+6512>>2]^b<<8;c=c+1|0;if((d|0)!=(c|0)){continue}break}}d=p[a+12>>2];if((d|0)>=1){e=p[a+8>>2];c=0;while(1){b=p[((q[c+e|0]^b>>>24)<<2)+6512>>2]^b<<8;c=c+1|0;if((d|0)!=(c|0)){continue}break}}n[p[a>>2]+22|0]=b;n[p[a>>2]+23|0]=b>>>8;n[p[a>>2]+24|0]=b>>>16;n[p[a>>2]+25|0]=b>>>24}}function Sc(a,b){var c=0,d=0,f=0,g=0,h=0,j=0,k=0;f=O-16|0;O=f;g=(i(b),e(0));c=g&2147483647;a:{if(c+ -8388608>>>0<=2130706431){d=c;c=c>>>7|0;d=d<<25;c=c+1065353216|0;h=d;c=d>>>0<0?c+1|0:c;break a}if(c>>>0>=2139095040){c=g;d=c>>>7|0;h=c<<25;c=d|2147418112;break a}if(!c){c=0;break a}d=c;c=y(c);ja(f,d,0,0,0,c+81|0);j=p[f>>2];k=p[f+4>>2];h=p[f+8>>2];c=p[f+12>>2]^65536|16265-c<<16}p[a>>2]=j;p[a+4>>2]=k;p[a+8>>2]=h;p[a+12>>2]=g&-2147483648|c;O=f+16|0}function Ic(a,b){var c=0,d=0;a:{d=b&255;if(d){if(a&3){while(1){c=q[a|0];if(!c|(c|0)==(b&255)){break a}a=a+1|0;if(a&3){continue}break}}c=p[a>>2];b:{if((c^-1)&c+ -16843009&-2139062144){break b}d=v(d,16843009);while(1){c=c^d;if((c^-1)&c+ -16843009&-2139062144){break b}c=p[a+4>>2];a=a+4|0;if(!(c+ -16843009&(c^-1)&-2139062144)){continue}break}}while(1){c=a;d=q[c|0];if(d){a=c+1|0;if((d|0)!=(b&255)){continue}}break}return c}return Ia(a)+a|0}return a}function ed(a,b){var c=0,d=0,e=0,f=w(0),g=w(0),h=w(0),i=0,j=w(0);if((b|0)>=1){c=+(b+ -1|0);while(1){e=+(d|0);f=ca(w(e*12.566370614359172/c));g=ca(w(e*6.283185307179586/c));h=ca(w(e*18.84955592153876/c));i=(d<<2)+a|0,j=w(w(ca(w(e*25.132741228718345/c))*w(.0069473679177463055))+w(w(w(f*w(.27726316452026367))+w(w(g*w(-.4166315793991089))+w(.21557894349098206)))+w(h*w(-.08357894420623779)))),t[i>>2]=j;d=d+1|0;if((d|0)!=(b|0)){continue}break}}}function zc(a,b){var c=0;c=(b|0)!=0;a:{b:{c:{if(!b|!(a&3)){break c}while(1){if(q[a|0]==79){break b}a=a+1|0;b=b+ -1|0;c=(b|0)!=0;if(!b){break c}if(a&3){continue}break}}if(!c){break a}}d:{if(q[a|0]==79|b>>>0<4){break d}while(1){c=p[a>>2]^1330597711;if((c^-1)&c+ -16843009&-2139062144){break d}a=a+4|0;b=b+ -4|0;if(b>>>0>3){continue}break}}if(!b){break a}while(1){if(q[a|0]==79){return a}a=a+1|0;b=b+ -1|0;if(b){continue}break}}return 0}function Ga(a,b){var c=0,d=0,e=0;c=O-16|0;O=c;d=1;a:{if(!b){break a}while(1){b:{if(!p[a+20>>2]){c:{if(b>>>0<4){break c}while(1){e=p[a+16>>2];d:{if(e>>>0<s[a+8>>2]){p[a+16>>2]=e+1;b=b+ -4|0;break d}if(!Ka(a)){break b}}if(b>>>0>3){continue}break}if(b){break c}break a}while(1){if(!Z(a,c+12|0,8)){break b}b=b+ -1|0;if(b){continue}break}break a}if(!Z(a,c+12|0,8)){break b}b=b+ -1|0;if(b){continue}break a}break}d=0}O=c+16|0;return d}function bc(a,b,c,d){a=a|0;b=b|0;c=c|0;d=d|0;var e=0,f=0;f=p[d+4>>2];if(p[f+11760>>2]){p[c>>2]=4;a=q[5409]|q[5410]<<8|(q[5411]<<16|q[5412]<<24);n[b|0]=a;n[b+1|0]=a>>>8;n[b+2|0]=a>>>16;n[b+3|0]=a>>>24;p[p[d+4>>2]+11760>>2]=0;return 0}a=p[f+11812>>2];if(!a){return 2}e=p[c>>2];if(a>>>0<e>>>0){p[c>>2]=a;e=a}da(b,p[f+11804>>2],e);a=p[d+4>>2];b=a+11804|0;d=b;e=p[b>>2];b=p[c>>2];p[d>>2]=e+b;a=a+11812|0;p[a>>2]=p[a>>2]-b;return 0}function td(a,b){a=a|0;b=b|0;var c=0,d=0,e=0,f=0;d=p[a>>2];if(p[d>>2]==1){c=v(b>>>0<8?b:8,44);b=c+11184|0;e=p[b+4>>2];p[d+16>>2]=p[b>>2];p[d+20>>2]=e;d=ab(a,p[b+40>>2]);a=p[a>>2];if(p[a>>2]==1){b=c+11184|0;c=p[b+32>>2];p[a+576>>2]=p[b+28>>2];p[a+580>>2]=c;p[a+568>>2]=p[b+24>>2];p[a+564>>2]=p[b+16>>2];c=p[b+12>>2];p[a+556>>2]=p[b+8>>2];p[a+560>>2]=c;f=d&1;a=1}else{a=0}a=a&f}else{a=0}return a|0}function sa(a,b,c,d,e){var f=0,g=0,h=0,i=0,j=0,k=0,l=0,m=0;j=e;e=0;k=e;h=c;c=0;g=Fe(j,e,h,c);e=R;l=g;g=g>>>0<0?e+1|0:e;f=d;e=0;i=b;d=Fe(f,e,b,0);b=R;f=Fe(f,e,h,c);c=b+f|0;b=R;b=c>>>0<f>>>0?b+1|0:b;h=b;f=b+l|0;b=g;b=f>>>0<h>>>0?b+1|0:b;g=b;b=Fe(i,m,j,k)+c|0;e=R;e=b>>>0<c>>>0?e+1|0:e;i=e;f=e+f|0;e=g;p[a+8>>2]=f;p[a+12>>2]=f>>>0<i>>>0?e+1|0:e;p[a>>2]=d;p[a+4>>2]=b}function bd(a,b){var c=0,d=0,e=0,f=0,g=w(0);if((b|0)>=1){d=+(b+ -1|0);while(1){e=+(c|0);f=(c<<2)+a|0,g=w(w(w(ca(w(e*12.566370614359172/d))*w(.09799999743700027))+w(w(ca(w(e*6.283185307179586/d))*w(-.49799999594688416))+w(.4020000100135803)))+w(ca(w(e*18.84955592153876/d))*w(-.0010000000474974513))),t[f>>2]=g;c=c+1|0;if((c|0)!=(b|0)){continue}break}}}function ad(a,b){var c=0,d=0,e=0,f=0,g=w(0);if((b|0)>=1){d=+(b+ -1|0);while(1){e=+(c|0);f=(c<<2)+a|0,g=w(w(w(ca(w(e*12.566370614359172/d))*w(.13659949600696564))+w(w(ca(w(e*6.283185307179586/d))*w(-.48917749524116516))+w(.36358189582824707)))+w(ca(w(e*18.84955592153876/d))*w(-.010641099885106087))),t[f>>2]=g;c=c+1|0;if((c|0)!=(b|0)){continue}break}}}function Za(a,b,c,d,e){var f=0;f=1;a:{b:{c:{switch(p[d>>2]){case 0:if(nd(d+4|0,c,p[d+288>>2],e)){break a}break b;case 2:if(md(d+4|0,b-p[d+16>>2]|0,c,p[d+288>>2],e)){break a}break b;case 3:if(ld(d+4|0,b-p[d+16>>2]|0,c,p[d+288>>2],e)){break a}break b;case 1:break c;default:break a}}if(kd(d+4|0,b,c,p[d+288>>2],e)){break a}}p[p[a>>2]>>2]=7;f=0}return f}function gd(a,b){var c=0,d=0,e=0,f=0,g=w(0);if((b|0)>=1){d=+(b+ -1|0);while(1){e=+(c|0);f=(c<<2)+a|0,g=w(w(w(ca(w(e*12.566370614359172/d))*w(.14127999544143677))+w(w(ca(w(e*6.283185307179586/d))*w(-.488290011882782))+w(.35874998569488525)))+w(ca(w(e*18.84955592153876/d))*w(-.011680000461637974))),t[f>>2]=g;c=c+1|0;if((c|0)!=(b|0)){continue}break}}}function Va(a,b,c){var d=0,e=0,f=0,g=0,h=0;d=O-240|0;O=d;p[d>>2]=a;g=1;a:{if((b|0)<2){break a}e=a;while(1){f=e+ -24|0;h=b+ -2|0;e=f-p[(h<<2)+c>>2]|0;if((m[1](a,e)|0)>=0){if((m[1](a,f)|0)>-1){break a}}a=(g<<2)+d|0;b:{if((m[1](e,f)|0)>=0){p[a>>2]=e;h=b+ -1|0;break b}p[a>>2]=f;e=f}g=g+1|0;if((h|0)<2){break a}a=p[d>>2];b=h;continue}}Gb(d,g);O=d+240|0}function va(a,b){a:{if((b|0)>=1024){a=a*8.98846567431158e+307;if((b|0)<2047){b=b+ -1023|0;break a}a=a*8.98846567431158e+307;b=((b|0)<3069?b:3069)+ -2046|0;break a}if((b|0)>-1023){break a}a=a*2.2250738585072014e-308;if((b|0)>-2045){b=b+1022|0;break a}a=a*2.2250738585072014e-308;b=((b|0)>-3066?b:-3066)+2044|0}f(0,0);f(1,b+1023<<20);return a*+g()}function Jb(a,b){var c=0;a:{c=p[a+24>>2];if((c-b|0)<=p[a+28>>2]){if((c|0)>(2147483647-b|0)){break a}b=b+c|0;b=(b|0)<2147483615?b+32|0:b;c=fa(p[a+16>>2],b<<2);if(!c){break a}p[a+16>>2]=c;c=fa(p[a+20>>2],b<<3);if(!c){break a}p[a+24>>2]=b;p[a+20>>2]=c}return 0}b=p[a>>2];if(b){Y(b)}b=p[a+16>>2];if(b){Y(b)}b=p[a+20>>2];if(b){Y(b)}ga(a,360);return-1}function Pb(a){a=a|0;var b=0,c=0,d=0;b=O-16|0;O=b;c=1;a:{while(1){b:{c:{switch(p[p[a>>2]>>2]){case 0:if(Ya(a)){continue}c=0;break b;case 1:d=(Wa(a)|0)!=0;break a;case 2:if(Ab(a)){continue}break b;case 4:case 7:break b;case 3:break c;default:break a}}if(!qb(a,b+12|0)){c=0;break b}if(!p[b+12>>2]){continue}}break}d=c}O=b+16|0;return d|0}function gc(a,b){var c=0,d=0,e=0;c=O-160|0;O=c;ga(c+16|0,144);p[c+92>>2]=-1;p[c+60>>2]=b;p[c+24>>2]=-1;p[c+20>>2]=b;p[c+128>>2]=0;p[c+132>>2]=0;b=p[c+24>>2];d=b-p[c+20>>2]|0;p[c+136>>2]=d;p[c+140>>2]=d>>31;p[c+120>>2]=b;Rc(c,c+16|0);b=p[c+8>>2];d=p[c+12>>2];e=p[c+4>>2];p[a>>2]=p[c>>2];p[a+4>>2]=e;p[a+8>>2]=b;p[a+12>>2]=d;O=c+160|0}function Ia(a){var b=0,c=0,d=0;a:{b:{b=a;if(!(b&3)){break b}if(!q[a|0]){return 0}while(1){b=b+1|0;if(!(b&3)){break b}if(q[b|0]){continue}break}break a}while(1){c=b;b=b+4|0;d=p[c>>2];if(!((d^-1)&d+ -16843009&-2139062144)){continue}break}if(!(d&255)){return c-a|0}while(1){d=q[c+1|0];b=c+1|0;c=b;if(d){continue}break}}return b-a|0}function Gb(a,b){var c=0,d=0,e=0,f=0,g=0,h=0;d=24;e=O-256|0;O=e;a:{if((b|0)<2){break a}h=(b<<2)+a|0;p[h>>2]=e;c=e;while(1){f=d>>>0<256?d:256;da(c,p[a>>2],f);c=0;while(1){g=(c<<2)+a|0;c=c+1|0;da(p[g>>2],p[(c<<2)+a>>2],f);p[g>>2]=p[g>>2]+f;if((b|0)!=(c|0)){continue}break}d=d-f|0;if(!d){break a}c=p[h>>2];continue}}O=e+256|0}function ee(a,b,c,d){var e=0,f=0,g=0,h=0,i=0,j=0,k=0;f=1;if(b){k=.5/+(c>>>0);h=4294967295;while(1){e=u[(g<<3)+a>>3];a:{if(!!(e>0)){e=ma(k*e)*.5/.6931471805599453;e=e>=0?e:0;break a}e=e<0?1e+32:0}e=e*+(c-f>>>0)+ +(v(d,f)>>>0);i=e<h;h=i?e:h;j=i?g:j;f=f+1|0;g=g+1|0;if((g|0)!=(b|0)){continue}break}a=j+1|0}else{a=1}return a}function Nd(a){a=a|0;var b=0,c=0,d=0;b=O-16|0;O=b;c=1;a:{b:{while(1){c:{d:{switch(p[p[a>>2]>>2]){case 0:if(Ya(a)){continue}break c;case 1:if(Wa(a)){continue}break c;case 2:if(Ab(a)){continue}break b;case 4:case 7:break b;case 3:break d;default:break a}}if(qb(a,b+12|0)){continue}}break}c=0}d=c}O=b+16|0;return d|0}function la(a,b){var c=0,d=0,e=0,f=0,g=0,h=0;d=O-16|0;O=d;g=a;h=a;a:{if(!b){b=0;break a}c=b>>31;e=c+b^c;c=y(e);ja(d,e,0,0,0,c+81|0);c=(p[d+12>>2]^65536)+(16414-c<<16)|0;e=0+p[d+8>>2]|0;if(e>>>0<f>>>0){c=c+1|0}f=b&-2147483648|c;c=p[d+4>>2];b=p[d>>2]}p[h>>2]=b;p[g+4>>2]=c;p[a+8>>2]=e;p[a+12>>2]=f;O=d+16|0}function sd(a,b,c){a=a|0;b=b|0;c=c|0;var d=0,e=0;d=p[a>>2];if(p[d>>2]==1){e=p[d+600>>2];if(e){Y(e);d=p[a>>2];p[d+600>>2]=0;p[d+604>>2]=0}c=b?c:0;if(c){d=Qa(4,c);if(!d){return 0}b=da(d,b,c<<2);d=p[a>>2];p[d+604>>2]=c;p[d+600>>2]=b}if(c>>>p[1886]){a=0}else{p[d+636>>2]=c;a=1}a=(a|0)!=0}else{a=0}return a|0}function hb(a,b){var c=0,d=0,e=0;c=O-16|0;O=c;p[c+8>>2]=0;a:{if(!Z(a,c+8|0,8)){break a}if(!Z(a,c+12|0,8)){break a}d=p[c+8>>2]|p[c+12>>2]<<8;p[c+8>>2]=d;if(!Z(a,c+12|0,8)){break a}d=d|p[c+12>>2]<<16;p[c+8>>2]=d;if(!Z(a,c+12|0,8)){break a}a=d|p[c+12>>2]<<24;p[c+8>>2]=a;p[b>>2]=a;e=1}O=c+16|0;return e}function Tb(a){a=a|0;var b=0,c=0;if(a){bb(a);b=p[a+4>>2];c=p[b+1120>>2];if(c){Y(c);b=p[a+4>>2]}ib(p[b+56>>2]);ba(p[a+4>>2]+124|0);ba(p[a+4>>2]+136|0);ba(p[a+4>>2]+148|0);ba(p[a+4>>2]+160|0);ba(p[a+4>>2]+172|0);ba(p[a+4>>2]+184|0);ba(p[a+4>>2]+196|0);ba(p[a+4>>2]+208|0);Y(p[a+4>>2]);Y(p[a>>2]);Y(a)}}function id(a,b){var c=0,d=w(0),e=w(0),f=0,g=w(0);if((b|0)>=1){e=w(b+ -1|0);while(1){d=w(w(c|0)/e);f=(c<<2)+a|0,g=w(w(w(w(x(w(d+w(-.5))))*w(-.47999998927116394))+w(.6200000047683716))+w(ca(w(+d*6.283185307179586))*w(-.3799999952316284))),t[f>>2]=g;c=c+1|0;if((c|0)!=(b|0)){continue}break}}}



function sb(a,b){var c=0,d=0,e=0;if(a){ga(a+8|0,352);p[a+24>>2]=1024;p[a+4>>2]=16384;d=ea(16384);p[a>>2]=d;c=ea(4096);p[a+16>>2]=c;e=ea(8192);p[a+20>>2]=e;a:{if(d){if(c?e:0){break a}Y(d);c=p[a+16>>2]}if(c){Y(c)}b=p[a+20>>2];if(b){Y(b)}ga(a,360);return-1}p[a+336>>2]=b;a=0}else{a=-1}return a}function Da(a,b){var c=0,d=0,e=0,f=0,g=0,h=0;c=O-16|0;O=c;g=a;h=a;a:{if(!b){b=0;e=0;break a}d=b;b=y(b)^31;ja(c,d,0,0,0,112-b|0);b=(p[c+12>>2]^65536)+(b+16383<<16)|0;d=0+p[c+8>>2]|0;if(d>>>0<f>>>0){b=b+1|0}f=d;d=b;b=p[c+4>>2];e=p[c>>2]}p[h>>2]=e;p[g+4>>2]=b;p[a+8>>2]=f;p[a+12>>2]=d;O=c+16|0}function xa(a,b,c){var d=0,e=0,f=0,g=0;d=O-16|0;O=d;e=b;f=b;a:{b:{if(c>>>0>=33){if(!Z(a,d+12|0,c+ -32|0)){break a}if(!Z(a,d+8|0,32)){break a}a=p[d+12>>2];c=0;p[b>>2]=c;p[b+4>>2]=a;b=p[d+8>>2]|c;break b}if(!Z(a,d+8|0,c)){break a}a=0;b=p[d+8>>2]}p[f>>2]=b;p[e+4>>2]=a;g=1}O=d+16|0;return g}function pd(a,b,c){var d=0,e=0,f=0,g=0,h=0,i=0;a=p[a>>2];if(p[a>>2]==1){g=c;h=a;i=b;e=p[1363];d=e&31;if(32<=(e&63)>>>0){e=-1<<d;d=0}else{e=(1<<d)-1&-1>>>32-d|-1<<d;d=-1<<d}f=d^-1;d=e^-1;b=(c|0)==(d|0)&f>>>0>b>>>0|d>>>0>c>>>0;p[h+592>>2]=b?i:f;p[a+596>>2]=b?g:d;a=1}else{a=0}return a}function hd(a,b){var c=0,d=0,e=0,f=0,g=w(0);if((b|0)>=1){d=+(b+ -1|0);while(1){e=+(c|0);f=(c<<2)+a|0,g=w(w(ca(w(e*12.566370614359172/d))*w(.07999999821186066))+w(w(ca(w(e*6.283185307179586/d))*w(-.5))+w(.41999998688697815))),t[f>>2]=g;c=c+1|0;if((c|0)!=(b|0)){continue}break}}}function ie(a){var b=0,c=0;a:{b:{c=p[a+4>>2];b=q[c|0];if(!b){break b}while(1){if((b+ -32&255)>>>0<95){c=c+1|0;b=q[c|0];if(b){continue}break b}break}c=0;break a}c=1;b=p[a+8>>2];if(!q[b|0]){break a}while(1){a=ec(b);if(!a){c=0;break a}b=a+b|0;if(q[b|0]){continue}break}}return c}function ge(a){var b=0,c=0,d=0,e=0,f=0,g=0,h=0;d=p[a>>2];if(!d){return 1}g=p[a+4>>2];a=0;e=1;while(1){h=c;f=b;b=v(a,24)+g|0;c=p[b>>2];b=p[b+4>>2];if(!((c|0)==-1&(b|0)==-1|e|((b|0)==(f|0)&c>>>0>h>>>0|b>>>0>f>>>0))){return 0}e=0;a=a+1|0;if(a>>>0<d>>>0){continue}break}return 1}function lb(a,b,c,d,e,f,g){a:{b:{if(!e){break b}c:{switch(m[e](a,b,c,g)|0){case 1:break a;case 0:break c;default:break b}}vb(d);if(m[f](a,p[d>>2],p[d+4>>2],0,0,g)){break a}if(!m[f](a,p[d+8>>2],p[d+12>>2],0,0,g)){return 1}p[p[a>>2]>>2]=5}return 0}p[p[a>>2]>>2]=5;return 0}function $a(a){var b=0,c=0;a:{if(s[a+20>>2]<=s[a+28>>2]){break a}m[p[a+36>>2]](a,0,0)|0;if(p[a+20>>2]){break a}return-1}b=p[a+4>>2];c=p[a+8>>2];if(b>>>0<c>>>0){b=b-c|0;m[p[a+40>>2]](a,b,b>>31,1)|0}p[a+28>>2]=0;p[a+16>>2]=0;p[a+20>>2]=0;p[a+4>>2]=0;p[a+8>>2]=0;return 0}function Eb(a){var b=0,c=0,d=0,e=0;d=p[a+76>>2]>=0?1:d;e=p[a>>2]&1;if(!e){b=p[a+52>>2];if(b){p[b+56>>2]=p[a+56>>2]}c=p[a+56>>2];if(c){p[c+52>>2]=b}if(p[3023]==(a|0)){p[3023]=c}}Db(a);m[p[a+12>>2]](a)|0;b=p[a+96>>2];if(b){Y(b)}a:{if(!e){Y(a);break a}if(!d){break a}}}function kd(a,b,c,d,e){a=p[a>>2];a:{if(!$(e,p[1418]|(d|0)!=0,p[1416]+(p[1415]+p[1414]|0)|0)){break a}if(d){if(!Ta(e,d+ -1|0)){break a}}if(!b){return 1}d=0;b:{while(1){if(!wa(e,p[a+(d<<2)>>2],c)){break b}d=d+1|0;if((d|0)!=(b|0)){continue}break}return 1}}return 0}function zb(a,b){var c=0,d=0,i=0;h(+a);c=e(1)|0;d=e(0)|0;i=c;c=c>>>20&2047;if((c|0)!=2047){if(!c){c=b;if(a==0){b=0}else{a=zb(a*0x10000000000000000,b);b=p[b>>2]+ -64|0}p[c>>2]=b;return a}p[b>>2]=c+ -1022;f(0,d|0);f(1,i&-2146435073|1071644672);a=+g()}return a}function cb(a,b){var c=0,d=0,e=0,f=0;d=1;a:{if(s[a+8>>2]>=b>>>0){break a}d=p[a>>2];e=4<<b;c=fa(d,e);if(!(c|b>>>0>29)){Y(d)}p[a>>2]=c;d=0;if(!c){break a}f=p[a+4>>2];c=fa(f,e);if(!(c|b>>>0>29)){Y(f)}p[a+4>>2]=c;if(!c){break a}ga(c,e);p[a+8>>2]=b;d=1}return d}function Hc(a){var b=0,c=0;b=q[a+74|0];n[a+74|0]=b+ -1|b;if(s[a+20>>2]>s[a+28>>2]){m[p[a+36>>2]](a,0,0)|0}p[a+28>>2]=0;p[a+16>>2]=0;p[a+20>>2]=0;b=p[a>>2];if(b&4){p[a>>2]=b|32;return-1}c=p[a+44>>2]+p[a+48>>2]|0;p[a+8>>2]=c;p[a+4>>2]=c;return b<<27>>31}function Kc(a,b,c,d){a=a|0;b=b|0;c=c|0;d=d|0;var e=0;e=O-16|0;O=e;a=J(p[a+60>>2],b|0,c|0,d&255,e+8|0)|0;b=0;a:{if(!a){break a}p[2896]=a;b=-1}b:{if(!b){b=p[e+12>>2];a=p[e+8>>2];break b}p[e+8>>2]=-1;p[e+12>>2]=-1;b=-1;a=-1}O=e+16|0;R=b;return a|0}function fa(a,b){var c=0,d=0;if(!a){return ea(b)}if(b>>>0>=4294967232){p[2896]=48;return 0}c=fc(a+ -8|0,b>>>0<11?16:b+11&-8);if(c){return c+8|0}c=ea(b);if(!c){return 0}d=p[a+ -4>>2];d=(d&3?-4:-8)+(d&-8)|0;da(c,a,d>>>0<b>>>0?d:b);Y(a);return c}function Vd(a){var b=0;if(!sb(a+8|0,p[a+4>>2])){b=a+368|0;if(b){p[b>>2]=0;p[b+4>>2]=0;p[b+24>>2]=0;p[b+16>>2]=0;p[b+20>>2]=0;p[b+8>>2]=0;p[b+12>>2]=0}p[a+396>>2]=-1;p[a+400>>2]=-1;p[a+408>>2]=0;p[a+412>>2]=0;p[a+404>>2]=p[a>>2];b=1}return b}function ia(a,b,c){var d=0,e=0,f=0;if(!c){return 0}d=q[a|0];a:{if(!d){break a}while(1){b:{e=q[b|0];if((e|0)!=(d|0)){break b}c=c+ -1|0;if(!c|!e){break b}b=b+1|0;d=q[a+1|0];a=a+1|0;if(d){continue}break a}break}f=d}return(f&255)-q[b|0]|0}function Od(a){a=a|0;var b=0,c=0;a:{b:{while(1){c:{b=1;d:{switch(p[p[a>>2]>>2]){case 0:if(Ya(a)){continue}break c;case 2:case 3:case 4:case 7:break b;case 1:break d;default:break a}}if(Wa(a)){continue}}break}b=0}c=b}return c|0}function cd(a,b){var c=0,d=0,e=0,f=w(0);if((b|0)>=1){d=+(b+ -1|0);while(1){e=(c<<2)+a|0,f=w(w(ca(w(+(c|0)*6.283185307179586/d))*w(-.46000000834465027))+w(.5400000214576721)),t[e>>2]=f;c=c+1|0;if((c|0)!=(b|0)){continue}break}}}function Ce(a,b,c,d){var e=0,f=0,g=0,h=0,i=0,j=0;e=c>>>16|0;f=a>>>16|0;j=v(e,f);g=c&65535;h=a&65535;i=v(g,h);f=(i>>>16|0)+v(f,g)|0;e=(f&65535)+v(e,h)|0;a=(v(b,c)+j|0)+v(a,d)+(f>>>16)+(e>>>16)|0;b=i&65535|e<<16;R=a;return b}function Yb(a){p[a+8>>2]=0;p[a+12>>2]=0;p[a>>2]=0;p[a+4>>2]=3;p[a+56>>2]=0;p[a+60>>2]=0;p[a+48>>2]=0;p[a+52>>2]=0;p[a+40>>2]=0;p[a+44>>2]=0;p[a+32>>2]=0;p[a+36>>2]=0;p[a+24>>2]=0;p[a+28>>2]=0;p[a+16>>2]=0;p[a+20>>2]=0}function rb(a){if(!(!a|!p[a>>2])){p[a+344>>2]=0;p[a+348>>2]=0;p[a+340>>2]=-1;p[a+332>>2]=0;p[a+324>>2]=0;p[a+328>>2]=0;p[a+36>>2]=0;p[a+28>>2]=0;p[a+32>>2]=0;p[a+8>>2]=0;p[a+12>>2]=0;p[a+352>>2]=0;p[a+356>>2]=0}}function Db(a){var b=0;if(a){if(p[a+76>>2]<=-1){return $a(a)}return $a(a)}if(p[2794]){b=Db(p[2794])}a=p[3023];if(a){while(1){if(s[a+20>>2]>s[a+28>>2]){b=$a(a)|b}a=p[a+56>>2];if(a){continue}break}}return b}function dd(a,b,c){var d=0,e=0,f=0,g=0,h=0,i=w(0);if((b|0)>=1){e=+(b+ -1|0)*.5;g=e*+c;while(1){f=(+(d|0)-e)/g;h=(d<<2)+a|0,i=w(Cc(f*(f*-.5))),t[h>>2]=i;d=d+1|0;if((d|0)!=(b|0)){continue}break}}}function Mb(a,b){var c=0,d=0,e=0,f=w(0);if((b|0)>=1){d=+(b+ -1|0);while(1){e=(c<<2)+a|0,f=w(w(.5)-w(ca(w(+(c|0)*6.283185307179586/d))*w(.5))),t[e>>2]=f;c=c+1|0;if((c|0)!=(b|0)){continue}break}}}function kb(a,b){var c=0,d=0;c=q[a|0];d=q[b|0];a:{if(!c|(c|0)!=(d|0)){break a}while(1){d=q[b+1|0];c=q[a+1|0];if(!c){break a}b=b+1|0;a=a+1|0;if((c|0)==(d|0)){continue}break}}return c-d|0}function Fa(a,b,c,d){var e=0;a:{if(d>>>0>=33){d=d+ -32|0;if(c>>>d|0?d>>>0<=31:0){break a}if(!_(a,c,d)){break a}return(_(a,b,32)|0)!=0}if(b>>>d|0?(d|0)!=32:0){break a}e=_(a,b,d)}return e}function _a(a,b,c,d,e,f,g,h,i){var j=0;j=O-16|0;O=j;ka(j,b,c,d,e,f,g,h,i^-2147483648);b=p[j+4>>2];p[a>>2]=p[j>>2];p[a+4>>2]=b;b=p[j+12>>2];p[a+8>>2]=p[j+8>>2];p[a+12>>2]=b;O=j+16|0}function Hd(a){a=a|0;var b=0;if(p[p[a>>2]>>2]==9){b=p[a+4>>2];a=0;while(1){p[((a<<2)+b|0)+608>>2]=1;a=a+1|0;if((a|0)!=128){continue}break}p[b+1124>>2]=0;a=1}else{a=0}return a|0}function ya(a){var b=0,c=0;b=p[3544];c=a+3&-4;a=b+c|0;a:{if(a>>>0<=b>>>0?(c|0)>=1:0){break a}if(a>>>0>S()<<16>>>0){if(!K(a|0)){break a}}p[3544]=a;return b}p[2896]=48;return-1}function Oa(a,b){var c=0,d=0,e=0;e=a;a:{if(b>>>0<=31){c=p[a>>2];d=p[a+4>>2];break a}c=p[a+4>>2];p[a+4>>2]=0;p[a>>2]=c;b=b+ -32|0;d=0}p[e+4>>2]=d>>>b;p[a>>2]=d<<32-b|c>>>b}function ra(a,b){var c=0,d=0,e=0;c=0;a:{if(!a){break a}d=Fe(a,0,b,0);e=R;c=d;if((a|b)>>>0<65536){break a}c=e?-1:d}b=c;a=ea(b);if(!(!a|!(q[a+ -4|0]&3))){ga(a,b)}return a}function Td(a){rb(a+8|0);if(p[a+372>>2]>=0){p[a+376>>2]=0;p[a+380>>2]=0;p[a+392>>2]=0;p[a+384>>2]=0;p[a+388>>2]=0}p[a+408>>2]=0;p[a+412>>2]=0;if(p[a>>2]){p[a+404>>2]=1}}function Sa(a,b,c){var d=0,e=0,f=0;a:{if(!c){break a}while(1){d=q[a|0];e=q[b|0];if((d|0)==(e|0)){b=b+1|0;a=a+1|0;c=c+ -1|0;if(c){continue}break a}break}f=d-e|0}return f}function Pa(a,b){var c=0,d=0,e=0;e=a;a:{if(b>>>0<=31){c=p[a+4>>2];d=p[a>>2];break a}c=p[a>>2];p[a+4>>2]=c;p[a>>2]=0;b=b+ -32|0;d=0}p[e>>2]=d<<b;p[a+4>>2]=c<<b|d>>>32-b}function Ld(a,b){a=a|0;b=b|0;var c=0;a:{if(p[p[a>>2]>>2]!=9|b>>>0>126){break a}a=p[a+4>>2];p[(a+(b<<2)|0)+608>>2]=0;c=1;if((b|0)!=2){break a}p[a+1124>>2]=0}return c|0}function Id(a,b){a=a|0;b=b|0;var c=0;a:{if(p[p[a>>2]>>2]!=9|b>>>0>126){break a}c=1;a=p[a+4>>2];p[(a+(b<<2)|0)+608>>2]=1;if((b|0)!=2){break a}p[a+1124>>2]=0}return c|0}function nd(a,b,c,d){var e=0;a:{if(!$(d,p[1417]|(c|0)!=0,p[1416]+(p[1415]+p[1414]|0)|0)){break a}if(c){if(!Ta(d,c+ -1|0)){break a}}e=(wa(d,p[a>>2],b)|0)!=0}return e}function kc(a,b){a=a|0;b=b|0;var c=0,d=0;c=p[a+4>>2];d=p[b+4>>2];a=p[a>>2];b=p[b>>2];return((a|0)==(b|0)&(c|0)==(d|0)?0:(c|0)==(d|0)&a>>>0<b>>>0|c>>>0<d>>>0?-1:1)|0}function rc(a,b){var c=0;if(p[a+4>>2]>=0){while(1){c=qc(a,b);if((c|0)>0){return 1}if(!c){return 0}if(p[a+16>>2]){continue}break}p[a+16>>2]=1;a=-1}else{a=0}return a}function ze(a,b){var c=0;p[a+8>>2]=0;p[a+12>>2]=0;p[a+4>>2]=2048;p[a+16>>2]=0;p[a+20>>2]=0;c=ea(8192);p[a>>2]=c;if(!c){return 0}p[a+40>>2]=b;p[a+36>>2]=7;return 1}function uc(a,b){var c=0,d=0;if(!(!a|!p[a>>2])){d=p[a+28>>2];a:{b:{if(p[a+328>>2]){if(d){break b}break a}if(p[a+332>>2]|!d){break a}}c=1}c=tb(a,b,c)}return c}function Aa(a,b,c){var d=0,e=0;d=O-16|0;O=d;a:{if(!c){break a}if(!Z(a,d+12|0,c)){break a}e=1;a=c>>>0>32?0:1<<c+ -1;p[b>>2]=(a^p[d+12>>2])-a}O=d+16|0;return e}function Ca(a){var b=0,c=0;b=a*a;c=b*a;return w(c*(b*b)*(b*2718311493989822e-21+ -.00019839334836096632)+(c*(b*.008333329385889463+ -.16666666641626524)+a))}function fd(a,b){var c=0,d=0,e=0;if((b|0)>=1){e=+(b+ -1|0)*.5;while(1){c=(+(d|0)-e)/e;c=1-c*c;t[(d<<2)+a>>2]=c*c;d=d+1|0;if((d|0)!=(b|0)){continue}break}}}function ue(a,b){var c=0,d=0,e=0,f=0;c=O-16|0;O=c;d=0;a:{if(!eb(a,c+12|0,c+8|0)){break a}e=b,f=qe(p[c+12>>2],p[c+8>>2]),o[e>>1]=f;d=1}O=c+16|0;return d}function te(a,b){var c=0,d=0,e=0,f=0;c=O-16|0;O=c;d=0;a:{if(!eb(a,c+12|0,c+8|0)){break a}e=b,f=Wb(p[c+12>>2],p[c+8>>2]),n[e|0]=f;d=1}O=c+16|0;return d}function db(a,b){var c=0;a:{if(!_(a,b&255,8)){break a}if(!_(a,b>>>8&255,8)){break a}if(!_(a,b>>>16&255,8)){break a}c=(_(a,b>>>24|0,8)|0)!=0}return c}function Wc(a,b){var c=0,d=0,e=0;if((b|0)>=1){d=+(b+ -1|0)*.5;while(1){e=(+(c|0)-d)/d;t[(c<<2)+a>>2]=1-e*e;c=c+1|0;if((c|0)!=(b|0)){continue}break}}}function ua(a,b,c){var d=0;a:{if(a>>>0>1073741823){break a}a=ea(a?a<<2:1);if(!a){break a}d=p[b>>2];if(d){Y(d)}p[b>>2]=a;p[c>>2]=a;d=1}return d}function Be(a){var b=0;b=p[a>>2];if(b){Y(b)}p[a+36>>2]=0;p[a+40>>2]=0;p[a>>2]=0;p[a+4>>2]=0;p[a+8>>2]=0;p[a+12>>2]=0;p[a+16>>2]=0;p[a+20>>2]=0}function xc(a,b){var c=0;c=O-16|0;O=c;p[c+8>>2]=p[b>>2];p[c+12>>2]=p[b+4>>2];a=yc(a,c+8|0,p[b+12>>2],p[b+16>>2],p[b+20>>2]);O=c+16|0;return a}function Xd(a,b,c){var d=0;a:{if(a>>>0>536870911){break a}a=ea(a?a<<3:1);if(!a){break a}d=p[b>>2];if(d){Y(d)}p[b>>2]=a;p[c>>2]=a;d=1}return d}function Wd(a){rb(a+8|0);if(p[a+372>>2]>=0){p[a+376>>2]=0;p[a+380>>2]=0;p[a+392>>2]=0;p[a+384>>2]=0;p[a+388>>2]=0}p[a+408>>2]=0;p[a+412>>2]=0}function Qc(a,b,c,d){var e=0,f=0;f=d&65535;d=d>>>16&32767;a:{if((d|0)!=32767){e=4;if(d){break a}return a|c|(b|f)?3:2}e=!(a|c|(b|f))}return e}function Fc(a){var b=0,c=0;b=O-16|0;O=b;c=-1;a:{if(Hc(a)){break a}if((m[p[a+32>>2]](a,b+15|0,1)|0)!=1){break a}c=q[b+15|0]}O=b+16|0;return c}function Ma(a){var b=0;a=a*a;b=a*a;return w(a*-.499999997251031+1+b*.04166662332373906+a*b*(a*2439044879627741e-20+ -.001388676377460993))}function sc(a){var b=0;if(a){b=p[a>>2];if(b){Y(b)}p[a>>2]=0;p[a+4>>2]=0;p[a+24>>2]=0;p[a+16>>2]=0;p[a+20>>2]=0;p[a+8>>2]=0;p[a+12>>2]=0}}function ke(a){var b=0,c=0;a:{if(!(a&1)){while(1){b=b+1|0;c=a&2;a=a>>>1|0;if(!c){continue}break}a=15;if(b>>>0>14){break a}}a=b}return a}function pc(a,b){var c=0,d=0;c=-1;d=p[a+4>>2];a:{if((d|0)<0){break a}b=p[a+8>>2]+b|0;if((b|0)>(d|0)){break a}p[a+8>>2]=b;c=0}return c}function Yd(a,b,c,d){var e=0,f=0;if(d){while(1){f=e<<2;t[f+c>>2]=t[b+f>>2]*w(p[a+f>>2]);e=e+1|0;if((e|0)!=(d|0)){continue}break}}}function Rb(a,b,c,d,e,f,g,h,i,j){a=a|0;b=b|0;c=c|0;d=d|0;e=e|0;f=f|0;g=g|0;h=h|0;i=i|0;j=j|0;return yb(a,b,c,d,e,f,g,h,i,j,0)|0}function Pd(a,b,c,d,e,f,g,h,i,j){a=a|0;b=b|0;c=c|0;d=d|0;e=e|0;f=f|0;g=g|0;h=h|0;i=i|0;j=j|0;return yb(a,b,c,d,e,f,g,h,i,j,1)|0}function lc(a,b,c,d){a=a|0;b=b|0;c=c|0;d=d|0;a=m[p[p[a+4>>2]+4>>2]](a,b,c,d)|0;if(a>>>0<=2){return p[(a<<2)+7572>>2]}return 5}function Hb(a,b,c,d,e,f,g,h,i){p[a>>2]=b;p[a+4>>2]=c;p[a+8>>2]=d;p[a+12>>2]=e&65535|(i>>>16&32768|e>>>16&32767)<<16}function Zc(a,b){var c=0;if((b|0)>=1){while(1){p[(c<<2)+a>>2]=1065353216;c=c+1|0;if((c|0)!=(b|0)){continue}break}}}function Sd(a){if(sb(a+8|0,p[a>>2])){a=0}else{p[a+392>>2]=0;p[a+396>>2]=0;p[a+384>>2]=0;p[a+388>>2]=1;a=1}return a}function Ba(a){var b=0;b=p[a>>2];if(b){Y(b)}b=p[a+8>>2];if(b){Y(b)}p[a>>2]=0;p[a+4>>2]=0;p[a+8>>2]=0;p[a+12>>2]=0}function Kd(a){a=a|0;if(p[p[a>>2]>>2]==9){ga(p[a+4>>2]+608|0,512);p[p[a+4>>2]+1124>>2]=0;a=1}else{a=0}return a|0}function Wb(a,b){var c=0;if(b){while(1){c=q[(q[a|0]^c)+1024|0];a=a+1|0;b=b+ -1|0;if(b){continue}break}}return c}function pa(a){var b=0,c=0;b=O-16|0;O=b;gc(b,a);c=Gc(p[b>>2],p[b+4>>2],p[b+8>>2],p[b+12>>2]);O=b+16|0;return c}function ub(a){var b=0;if(a){b=p[a>>2];if(b){Y(b)}b=p[a+16>>2];if(b){Y(b)}b=p[a+20>>2];if(b){Y(b)}ga(a,360)}}function de(a,b){if(!!(a>0)){a=ma(.5/+(b>>>0)*a)*.5/.6931471805599453;return a>=0?a:0}return a<0?1e+32:0}function Fd(a,b){a=a|0;b=b|0;a=p[a>>2];if(p[a>>2]==9){p[a+36>>2]=b;p[a+32>>2]=0;a=1}else{a=0}return a|0}function je(a,b,c){var d=0;while(1){d=a;if(d){a=d+ -1|0;if(b>>>d>>>0<=c>>>0){continue}}break}return d}function ba(a){var b=0;b=p[a>>2];if(b){Y(b)}b=p[a+4>>2];if(b){Y(b)}p[a+8>>2]=0;p[a>>2]=0;p[a+4>>2]=0}function Bd(a,b,c,d,e,f,g){a=a|0;b=b|0;c=c|0;d=d|0;e=e|0;f=f|0;g=g|0;return xb(a,b,c,d,e,f,g,1)|0}function he(a){if(a+ -1>>>0<=655349){return!((a>>>0)%10)|(!((a>>>0)%1e3)|a>>>0<65536)}return 0}function Ta(a,b){if(b>>>0<=31){return _(a,1,b+1|0)}if(!Ea(a,b)){return 0}return(_(a,1,1)|0)!=0}function ve(a){var b=0;b=p[a>>2];if(b){Y(b)}p[a+16>>2]=0;p[a>>2]=0;p[a+8>>2]=0;p[a+12>>2]=0}function rd(a,b){a=a|0;b=b|0;a=p[a>>2];if(p[a>>2]==1){p[a+632>>2]=b;a=1}else{a=0}return a|0}function Qa(a,b){if(!(b?a:0)){return ea(1)}Fe(b,0,a,0);if(R){a=0}else{a=ea(v(a,b))}return a}function Ie(a,b){var c=0,d=0;c=b&31;d=(-1>>>c&a)<<c;c=a;a=0-b&31;return d|(c&-1<<a)>>>a}



function Cd(a){a=a|0;if(!p[p[a>>2]+4>>2]){return 9}return p[p[p[p[a+4>>2]+11752>>2]>>2]>>2]}function wd(a,b){a=a|0;b=b|0;a=p[a>>2];if(p[a>>2]==1){p[a+28>>2]=b;a=1}else{a=0}return a|0}function vd(a,b){a=a|0;b=b|0;a=p[a>>2];if(p[a>>2]==1){p[a+36>>2]=b;a=1}else{a=0}return a|0}function ud(a,b){a=a|0;b=b|0;a=p[a>>2];if(p[a>>2]==1){p[a+24>>2]=b;a=1}else{a=0}return a|0}function qd(a,b){a=a|0;b=b|0;a=p[a>>2];if(p[a>>2]==1){p[a+32>>2]=b;a=1}else{a=0}return a|0}function Md(a,b){a=a|0;b=b|0;a=p[a>>2];if(p[a>>2]==9){p[a+28>>2]=b;a=1}else{a=0}return a|0}function od(a,b){a=a|0;b=b|0;a=p[a>>2];if(p[a>>2]==1){p[a+4>>2]=b;a=1}else{a=0}return a|0}function Ad(a,b,c,d,e,f){a=a|0;b=b|0;c=c|0;d=d|0;e=e|0;f=f|0;return xb(a,0,b,c,d,e,f,0)|0}function $(a,b,c){var d=0;a:{if(c>>>0<=31){d=0;if(b>>>c){break a}}d=_(a,b,c)}return d}function wb(a){a=+I(+a);if(x(a)<2147483648){return~~a}return-2147483648}function wa(a,b,c){return _(a,(c>>>0<32?-1<<c^-1:-1)&b,c)}function Uc(a,b,c,d){a=a|0;b=b|0;c=c|0;d=d|0;R=0;return 0}function Ac(a,b,c){a=a|0;b=b|0;c=c|0;return pd(a,b,c)|0}function Ja(a,b){a=Ic(a,b);return q[a|0]==(b&255)?a:0}function Ee(a){if(a){return 31-y(a+ -1^a)|0}return 32}function dc(a,b,c){a=a|0;b=b|0;c=c|0;p[p[c>>2]>>2]=3}function ib(a){var b=0;b=p[a>>2];if(b){Y(b)}Y(a)}function jc(a){a=a|0;a=O-a&-16;O=a;return a|0}function Qd(a){a=a|0;return p[p[a>>2]+28>>2]}function Mc(a){a=a|0;return N(p[a+60>>2])|0}function Fe(a,b,c,d){a=Ce(a,b,c,d);return a}function Dd(a){a=a|0;return p[p[a>>2]+4>>2]}function Sb(a){a=a|0;return p[p[a>>2]>>2]}function He(a,b){De(a,b,588);R=Q;return P}function cc(a,b,c){a=a|0;b=b|0;c=c|0}function Pc(a){a=a|0;return T(a|0)|0}function Ge(a,b,c){return De(a,b,c)}function Vc(a){a=a|0;return 0}function Tc(){return 11584}function ic(a){a=a|0;O=a}function hc(){return O|0}function Ec(){}
// EMSCRIPTEN_END_FUNCS
m[1]=kc;m[2]=Mc;m[3]=Lc;m[4]=Kc;m[5]=_d;m[6]=Zd;m[7]=mc;m[8]=lc;m[9]=Vc;m[10]=Jc;m[11]=Uc;m[12]=be;m[13]=ae;m[14]=oe;m[15]=pe;m[16]=oc;m[17]=fe;m[18]=bc;m[19]=ac;m[20]=cc;m[21]=dc;function S(){return buffer.byteLength/65536|0}function T(pagesToAdd){pagesToAdd=pagesToAdd|0;var U=S()|0;var V=U+pagesToAdd|0;if(U<V&&V<65536){var W=new ArrayBuffer(v(V,65536));var X=new global.Int8Array(W);X.set(n);n=X;n=new global.Int8Array(W);o=new global.Int16Array(W);p=new global.Int32Array(W);q=new global.Uint8Array(W);r=new global.Uint16Array(W);s=new global.Uint32Array(W);t=new global.Float32Array(W);u=new global.Float64Array(W);buffer=W;l.buffer=W}return U}return{"__wasm_call_ctors":Ec,"FLAC__stream_decoder_new":Qb,"FLAC__stream_decoder_delete":Tb,"FLAC__stream_decoder_finish":bb,"FLAC__stream_decoder_init_stream":Rb,"FLAC__stream_decoder_reset":Ob,"FLAC__stream_decoder_init_ogg_stream":Pd,"FLAC__stream_decoder_set_ogg_serial_number":Fd,"FLAC__stream_decoder_set_md5_checking":Md,"FLAC__stream_decoder_set_metadata_respond":Id,"FLAC__stream_decoder_set_metadata_respond_application":Gd,"FLAC__stream_decoder_set_metadata_respond_all":Hd,"FLAC__stream_decoder_set_metadata_ignore":Ld,"FLAC__stream_decoder_set_metadata_ignore_application":Jd,"FLAC__stream_decoder_set_metadata_ignore_all":Kd,"FLAC__stream_decoder_get_state":Sb,"FLAC__stream_decoder_get_md5_checking":Qd,"FLAC__stream_decoder_process_single":Pb,"FLAC__stream_decoder_process_until_end_of_metadata":Od,"FLAC__stream_decoder_process_until_end_of_stream":Nd,"FLAC__stream_encoder_new":zd,"FLAC__stream_encoder_delete":Ed,"FLAC__stream_encoder_finish":Nb,"FLAC__stream_encoder_init_stream":Ad,"FLAC__stream_encoder_init_ogg_stream":Bd,"FLAC__stream_encoder_set_ogg_serial_number":rd,"FLAC__stream_encoder_set_verify":od,"FLAC__stream_encoder_set_channels":ud,"FLAC__stream_encoder_set_bits_per_sample":wd,"FLAC__stream_encoder_set_sample_rate":qd,"FLAC__stream_encoder_set_compression_level":td,"FLAC__stream_encoder_set_blocksize":vd,"FLAC__stream_encoder_set_total_samples_estimate":Ac,"FLAC__stream_encoder_set_metadata":sd,"FLAC__stream_encoder_get_state":Sb,"FLAC__stream_encoder_get_verify_decoder_state":Cd,"FLAC__stream_encoder_get_verify":Dd,"FLAC__stream_encoder_process":yd,"FLAC__stream_encoder_process_interleaved":xd,"__errno_location":Tc,"stackSave":hc,"stackRestore":ic,"stackAlloc":jc,"malloc":ea,"free":Y,"__growWasmMemory":Pc}}return k({"Int8Array":Int8Array,"Int16Array":Int16Array,"Int32Array":Int32Array,"Uint8Array":Uint8Array,"Uint16Array":Uint16Array,"Uint32Array":Uint32Array,"Float32Array":Float32Array,"Float64Array":Float64Array,"NaN":NaN,"Infinity":Infinity,"Math":Math},asmLibraryArg,wasmMemory.buffer)}


// EMSCRIPTEN_END_ASM




)(asmLibraryArg,wasmMemory,wasmTable)},instantiate:function(binary,info){return{then:function(ok){ok({"instance":new WebAssembly.Instance(new WebAssembly.Module(binary))})}}},RuntimeError:Error};wasmBinary=[];if(typeof WebAssembly!=="object"){abort("no native wasm support detected")}function setValue(ptr,value,type,noSafe){type=type||"i8";if(type.charAt(type.length-1)==="*")type="i32";switch(type){case"i1":HEAP8[ptr>>0]=value;break;case"i8":HEAP8[ptr>>0]=value;break;case"i16":HEAP16[ptr>>1]=value;break;case"i32":HEAP32[ptr>>2]=value;break;case"i64":tempI64=[value>>>0,(tempDouble=value,+Math_abs(tempDouble)>=1?tempDouble>0?(Math_min(+Math_floor(tempDouble/4294967296),4294967295)|0)>>>0:~~+Math_ceil((tempDouble-+(~~tempDouble>>>0))/4294967296)>>>0:0)],HEAP32[ptr>>2]=tempI64[0],HEAP32[ptr+4>>2]=tempI64[1];break;case"float":HEAPF32[ptr>>2]=value;break;case"double":HEAPF64[ptr>>3]=value;break;default:abort("invalid type for setValue: "+type)}}function getValue(ptr,type,noSafe){type=type||"i8";if(type.charAt(type.length-1)==="*")type="i32";switch(type){case"i1":return HEAP8[ptr>>0];case"i8":return HEAP8[ptr>>0];case"i16":return HEAP16[ptr>>1];case"i32":return HEAP32[ptr>>2];case"i64":return HEAP32[ptr>>2];case"float":return HEAPF32[ptr>>2];case"double":return HEAPF64[ptr>>3];default:abort("invalid type for getValue: "+type)}return null}var wasmMemory;var wasmTable=new WebAssembly.Table({"initial":22,"maximum":22+5,"element":"anyfunc"});var ABORT=false;var EXITSTATUS=0;function assert(condition,text){if(!condition){abort("Assertion failed: "+text)}}function getCFunc(ident){var func=Module["_"+ident];assert(func,"Cannot call unknown function "+ident+", make sure it is exported");return func}function ccall(ident,returnType,argTypes,args,opts){var toC={"string":function(str){var ret=0;if(str!==null&&str!==undefined&&str!==0){var len=(str.length<<2)+1;ret=stackAlloc(len);stringToUTF8(str,ret,len)}return ret},"array":function(arr){var ret=stackAlloc(arr.length);writeArrayToMemory(arr,ret);return ret}};function convertReturnValue(ret){if(returnType==="string")return UTF8ToString(ret);if(returnType==="boolean")return Boolean(ret);return ret}var func=getCFunc(ident);var cArgs=[];var stack=0;if(args){for(var i=0;i<args.length;i++){var converter=toC[argTypes[i]];if(converter){if(stack===0)stack=stackSave();cArgs[i]=converter(args[i])}else{cArgs[i]=args[i]}}}var ret=func.apply(null,cArgs);ret=convertReturnValue(ret);if(stack!==0)stackRestore(stack);return ret}function cwrap(ident,returnType,argTypes,opts){argTypes=argTypes||[];var numericArgs=argTypes.every(function(type){return type==="number"});var numericRet=returnType!=="string";if(numericRet&&numericArgs&&!opts){return getCFunc(ident)}return function(){return ccall(ident,returnType,argTypes,arguments,opts)}}var UTF8Decoder=typeof TextDecoder!=="undefined"?new TextDecoder("utf8"):undefined;function UTF8ArrayToString(heap,idx,maxBytesToRead){var endIdx=idx+maxBytesToRead;var endPtr=idx;while(heap[endPtr]&&!(endPtr>=endIdx))++endPtr;if(endPtr-idx>16&&heap.subarray&&UTF8Decoder){return UTF8Decoder.decode(heap.subarray(idx,endPtr))}else{var str="";while(idx<endPtr){var u0=heap[idx++];if(!(u0&128)){str+=String.fromCharCode(u0);continue}var u1=heap[idx++]&63;if((u0&224)==192){str+=String.fromCharCode((u0&31)<<6|u1);continue}var u2=heap[idx++]&63;if((u0&240)==224){u0=(u0&15)<<12|u1<<6|u2}else{u0=(u0&7)<<18|u1<<12|u2<<6|heap[idx++]&63}if(u0<65536){str+=String.fromCharCode(u0)}else{var ch=u0-65536;str+=String.fromCharCode(55296|ch>>10,56320|ch&1023)}}}return str}function UTF8ToString(ptr,maxBytesToRead){return ptr?UTF8ArrayToString(HEAPU8,ptr,maxBytesToRead):""}function stringToUTF8Array(str,heap,outIdx,maxBytesToWrite){if(!(maxBytesToWrite>0))return 0;var startIdx=outIdx;var endIdx=outIdx+maxBytesToWrite-1;for(var i=0;i<str.length;++i){var u=str.charCodeAt(i);if(u>=55296&&u<=57343){var u1=str.charCodeAt(++i);u=65536+((u&1023)<<10)|u1&1023}if(u<=127){if(outIdx>=endIdx)break;heap[outIdx++]=u}else if(u<=2047){if(outIdx+1>=endIdx)break;heap[outIdx++]=192|u>>6;heap[outIdx++]=128|u&63}else if(u<=65535){if(outIdx+2>=endIdx)break;heap[outIdx++]=224|u>>12;heap[outIdx++]=128|u>>6&63;heap[outIdx++]=128|u&63}else{if(outIdx+3>=endIdx)break;heap[outIdx++]=240|u>>18;heap[outIdx++]=128|u>>12&63;heap[outIdx++]=128|u>>6&63;heap[outIdx++]=128|u&63}}heap[outIdx]=0;return outIdx-startIdx}function stringToUTF8(str,outPtr,maxBytesToWrite){return stringToUTF8Array(str,HEAPU8,outPtr,maxBytesToWrite)}function lengthBytesUTF8(str){var len=0;for(var i=0;i<str.length;++i){var u=str.charCodeAt(i);if(u>=55296&&u<=57343)u=65536+((u&1023)<<10)|str.charCodeAt(++i)&1023;if(u<=127)++len;else if(u<=2047)len+=2;else if(u<=65535)len+=3;else len+=4}return len}function writeArrayToMemory(array,buffer){HEAP8.set(array,buffer)}var WASM_PAGE_SIZE=65536;function alignUp(x,multiple){if(x%multiple>0){x+=multiple-x%multiple}return x}var buffer,HEAP8,HEAPU8,HEAP16,HEAPU16,HEAP32,HEAPU32,HEAPF32,HEAPF64;function updateGlobalBufferAndViews(buf){buffer=buf;Module["HEAP8"]=HEAP8=new Int8Array(buf);Module["HEAP16"]=HEAP16=new Int16Array(buf);Module["HEAP32"]=HEAP32=new Int32Array(buf);Module["HEAPU8"]=HEAPU8=new Uint8Array(buf);Module["HEAPU16"]=HEAPU16=new Uint16Array(buf);Module["HEAPU32"]=HEAPU32=new Uint32Array(buf);Module["HEAPF32"]=HEAPF32=new Float32Array(buf);Module["HEAPF64"]=HEAPF64=new Float64Array(buf)}var DYNAMIC_BASE=5257216,DYNAMICTOP_PTR=14176;var INITIAL_INITIAL_MEMORY=Module["INITIAL_MEMORY"]||16777216;if(Module["wasmMemory"]){wasmMemory=Module["wasmMemory"]}else{wasmMemory=new WebAssembly.Memory({"initial":INITIAL_INITIAL_MEMORY/WASM_PAGE_SIZE,"maximum":2147483648/WASM_PAGE_SIZE})}if(wasmMemory){buffer=wasmMemory.buffer}INITIAL_INITIAL_MEMORY=buffer.byteLength;updateGlobalBufferAndViews(buffer);HEAP32[DYNAMICTOP_PTR>>2]=DYNAMIC_BASE;function callRuntimeCallbacks(callbacks){while(callbacks.length>0){var callback=callbacks.shift();if(typeof callback=="function"){callback(Module);continue}var func=callback.func;if(typeof func==="number"){if(callback.arg===undefined){Module["dynCall_v"](func)}else{Module["dynCall_vi"](func,callback.arg)}}else{func(callback.arg===undefined?null:callback.arg)}}}var __ATPRERUN__=[];var __ATINIT__=[];var __ATMAIN__=[];var __ATPOSTRUN__=[];var runtimeInitialized=false;function preRun(){if(Module["preRun"]){if(typeof Module["preRun"]=="function")Module["preRun"]=[Module["preRun"]];while(Module["preRun"].length){addOnPreRun(Module["preRun"].shift())}}callRuntimeCallbacks(__ATPRERUN__)}function initRuntime(){runtimeInitialized=true;if(!Module["noFSInit"]&&!FS.init.initialized)FS.init();TTY.init();callRuntimeCallbacks(__ATINIT__)}function preMain(){FS.ignorePermissions=false;callRuntimeCallbacks(__ATMAIN__)}function postRun(){if(Module["postRun"]){if(typeof Module["postRun"]=="function")Module["postRun"]=[Module["postRun"]];while(Module["postRun"].length){addOnPostRun(Module["postRun"].shift())}}callRuntimeCallbacks(__ATPOSTRUN__)}function addOnPreRun(cb){__ATPRERUN__.unshift(cb)}function addOnPostRun(cb){__ATPOSTRUN__.unshift(cb)}var Math_abs=Math.abs;var Math_ceil=Math.ceil;var Math_floor=Math.floor;var Math_min=Math.min;var runDependencies=0;var runDependencyWatcher=null;var dependenciesFulfilled=null;function getUniqueRunDependency(id){return id}function addRunDependency(id){runDependencies++;if(Module["monitorRunDependencies"]){Module["monitorRunDependencies"](runDependencies)}}function removeRunDependency(id){runDependencies--;if(Module["monitorRunDependencies"]){Module["monitorRunDependencies"](runDependencies)}if(runDependencies==0){if(runDependencyWatcher!==null){clearInterval(runDependencyWatcher);runDependencyWatcher=null}if(dependenciesFulfilled){var callback=dependenciesFulfilled;dependenciesFulfilled=null;callback()}}}Module["preloadedImages"]={};Module["preloadedAudios"]={};function abort(what){if(Module["onAbort"]){Module["onAbort"](what)}what+="";out(what);err(what);ABORT=true;EXITSTATUS=1;what="abort("+what+"). Build with -s ASSERTIONS=1 for more info.";throw new WebAssembly.RuntimeError(what)}var memoryInitializer="data:application/octet-stream;base64,"+FLAC_MEM_B64;function hasPrefix(str,prefix){return String.prototype.startsWith?str.startsWith(prefix):str.indexOf(prefix)===0}var dataURIPrefix="data:application/octet-stream;base64,";function isDataURI(filename){return hasPrefix(filename,dataURIPrefix)}var fileURIPrefix="file://";function isFileURI(filename){return hasPrefix(filename,fileURIPrefix)}var wasmBinaryFile="libflac.min.wasm";if(!isDataURI(wasmBinaryFile)){wasmBinaryFile=locateFile(wasmBinaryFile)}function getBinary(){try{if(wasmBinary){return new Uint8Array(wasmBinary)}if(readBinary){return readBinary(wasmBinaryFile)}else{throw"both async and sync fetching of the wasm failed"}}catch(err){abort(err)}}function getBinaryPromise(){if(!wasmBinary&&(ENVIRONMENT_IS_WEB||ENVIRONMENT_IS_WORKER)&&typeof fetch==="function"&&!isFileURI(wasmBinaryFile)){return fetch(wasmBinaryFile,{credentials:"same-origin"}).then(function(response){if(!response["ok"]){throw"failed to load wasm binary file at '"+wasmBinaryFile+"'"}return response["arrayBuffer"]()}).catch(function(){return getBinary()})}return new Promise(function(resolve,reject){resolve(getBinary())})}function createWasm(){var info={"env":asmLibraryArg,"wasi_snapshot_preview1":asmLibraryArg};function receiveInstance(instance,module){var exports=instance.exports;Module["asm"]=exports;removeRunDependency("wasm-instantiate")}addRunDependency("wasm-instantiate");function receiveInstantiatedSource(output){receiveInstance(output["instance"])}function instantiateArrayBuffer(receiver){return getBinaryPromise().then(function(binary){return WebAssembly.instantiate(binary,info)}).then(receiver,function(reason){err("failed to asynchronously prepare wasm: "+reason);abort(reason)})}function instantiateAsync(){if(!wasmBinary&&typeof WebAssembly.instantiateStreaming==="function"&&!isDataURI(wasmBinaryFile)&&!isFileURI(wasmBinaryFile)&&typeof fetch==="function"){fetch(wasmBinaryFile,{credentials:"same-origin"}).then(function(response){var result=WebAssembly.instantiateStreaming(response,info);return result.then(receiveInstantiatedSource,function(reason){err("wasm streaming compile failed: "+reason);err("falling back to ArrayBuffer instantiation");return instantiateArrayBuffer(receiveInstantiatedSource)})})}else{return instantiateArrayBuffer(receiveInstantiatedSource)}}if(Module["instantiateWasm"]){try{var exports=Module["instantiateWasm"](info,receiveInstance);return exports}catch(e){err("Module.instantiateWasm callback failed with error: "+e);return false}}instantiateAsync();return{}}var tempDouble;var tempI64;__ATINIT__.push({func:function(){___wasm_call_ctors()}});function demangle(func){return func}function demangleAll(text){var regex=/\b_Z[\w\d_]+/g;return text.replace(regex,function(x){var y=demangle(x);return x===y?x:y+" ["+x+"]"})}function jsStackTrace(){var err=new Error;if(!err.stack){try{throw new Error}catch(e){err=e}if(!err.stack){return"(no stack trace available)"}}return err.stack.toString()}function stackTrace(){var js=jsStackTrace();if(Module["extraStackTrace"])js+="\n"+Module["extraStackTrace"]();return demangleAll(js)}function _emscripten_memcpy_big(dest,src,num){HEAPU8.copyWithin(dest,src,src+num)}function _emscripten_get_heap_size(){return HEAPU8.length}function emscripten_realloc_buffer(size){try{wasmMemory.grow(size-buffer.byteLength+65535>>>16);updateGlobalBufferAndViews(wasmMemory.buffer);return 1}catch(e){}}function _emscripten_resize_heap(requestedSize){requestedSize=requestedSize>>>0;var oldSize=_emscripten_get_heap_size();var PAGE_MULTIPLE=65536;var maxHeapSize=2147483648;if(requestedSize>maxHeapSize){return false}var minHeapSize=16777216;for(var cutDown=1;cutDown<=4;cutDown*=2){var overGrownHeapSize=oldSize*(1+.2/cutDown);overGrownHeapSize=Math.min(overGrownHeapSize,requestedSize+100663296);var newSize=Math.min(maxHeapSize,alignUp(Math.max(minHeapSize,requestedSize,overGrownHeapSize),PAGE_MULTIPLE));var replacement=emscripten_realloc_buffer(newSize);if(replacement){return true}}return false}var PATH={splitPath:function(filename){var splitPathRe=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return splitPathRe.exec(filename).slice(1)},normalizeArray:function(parts,allowAboveRoot){var up=0;for(var i=parts.length-1;i>=0;i--){var last=parts[i];if(last==="."){parts.splice(i,1)}else if(last===".."){parts.splice(i,1);up++}else if(up){parts.splice(i,1);up--}}if(allowAboveRoot){for(;up;up--){parts.unshift("..")}}return parts},normalize:function(path){var isAbsolute=path.charAt(0)==="/",trailingSlash=path.substr(-1)==="/";path=PATH.normalizeArray(path.split("/").filter(function(p){return!!p}),!isAbsolute).join("/");if(!path&&!isAbsolute){path="."}if(path&&trailingSlash){path+="/"}return(isAbsolute?"/":"")+path},dirname:function(path){var result=PATH.splitPath(path),root=result[0],dir=result[1];if(!root&&!dir){return"."}if(dir){dir=dir.substr(0,dir.length-1)}return root+dir},basename:function(path){if(path==="/")return"/";var lastSlash=path.lastIndexOf("/");if(lastSlash===-1)return path;return path.substr(lastSlash+1)},extname:function(path){return PATH.splitPath(path)[3]},join:function(){var paths=Array.prototype.slice.call(arguments,0);return PATH.normalize(paths.join("/"))},join2:function(l,r){return PATH.normalize(l+"/"+r)}};function setErrNo(value){HEAP32[___errno_location()>>2]=value;return value}var PATH_FS={resolve:function(){var resolvedPath="",resolvedAbsolute=false;for(var i=arguments.length-1;i>=-1&&!resolvedAbsolute;i--){var path=i>=0?arguments[i]:FS.cwd();if(typeof path!=="string"){throw new TypeError("Arguments to path.resolve must be strings")}else if(!path){return""}resolvedPath=path+"/"+resolvedPath;resolvedAbsolute=path.charAt(0)==="/"}resolvedPath=PATH.normalizeArray(resolvedPath.split("/").filter(function(p){return!!p}),!resolvedAbsolute).join("/");return(resolvedAbsolute?"/":"")+resolvedPath||"."},relative:function(from,to){from=PATH_FS.resolve(from).substr(1);to=PATH_FS.resolve(to).substr(1);function trim(arr){var start=0;for(;start<arr.length;start++){if(arr[start]!=="")break}var end=arr.length-1;for(;end>=0;end--){if(arr[end]!=="")break}if(start>end)return[];return arr.slice(start,end-start+1)}var fromParts=trim(from.split("/"));var toParts=trim(to.split("/"));var length=Math.min(fromParts.length,toParts.length);var samePartsLength=length;for(var i=0;i<length;i++){if(fromParts[i]!==toParts[i]){samePartsLength=i;break}}var outputParts=[];for(var i=samePartsLength;i<fromParts.length;i++){outputParts.push("..")}outputParts=outputParts.concat(toParts.slice(samePartsLength));return outputParts.join("/")}};var TTY={ttys:[],init:function(){},shutdown:function(){},register:function(dev,ops){TTY.ttys[dev]={input:[],output:[],ops:ops};FS.registerDevice(dev,TTY.stream_ops)},stream_ops:{open:function(stream){var tty=TTY.ttys[stream.node.rdev];if(!tty){throw new FS.ErrnoError(43)}stream.tty=tty;stream.seekable=false},close:function(stream){stream.tty.ops.flush(stream.tty)},flush:function(stream){stream.tty.ops.flush(stream.tty)},read:function(stream,buffer,offset,length,pos){if(!stream.tty||!stream.tty.ops.get_char){throw new FS.ErrnoError(60)}var bytesRead=0;for(var i=0;i<length;i++){var result;try{result=stream.tty.ops.get_char(stream.tty)}catch(e){throw new FS.ErrnoError(29)}if(result===undefined&&bytesRead===0){throw new FS.ErrnoError(6)}if(result===null||result===undefined)break;bytesRead++;buffer[offset+i]=result}if(bytesRead){stream.node.timestamp=Date.now()}return bytesRead},write:function(stream,buffer,offset,length,pos){if(!stream.tty||!stream.tty.ops.put_char){throw new FS.ErrnoError(60)}try{for(var i=0;i<length;i++){stream.tty.ops.put_char(stream.tty,buffer[offset+i])}}catch(e){throw new FS.ErrnoError(29)}if(length){stream.node.timestamp=Date.now()}return i}},default_tty_ops:{get_char:function(tty){if(!tty.input.length){var result=null;if(ENVIRONMENT_IS_NODE){var BUFSIZE=256;var buf=Buffer.alloc?Buffer.alloc(BUFSIZE):new Buffer(BUFSIZE);var bytesRead=0;try{bytesRead=nodeFS.readSync(process.stdin.fd,buf,0,BUFSIZE,null)}catch(e){if(e.toString().indexOf("EOF")!=-1)bytesRead=0;else throw e}if(bytesRead>0){result=buf.slice(0,bytesRead).toString("utf-8")}else{result=null}}else if(typeof window!="undefined"&&typeof window.prompt=="function"){result=window.prompt("Input: ");if(result!==null){result+="\n"}}else if(typeof readline=="function"){result=readline();if(result!==null){result+="\n"}}if(!result){return null}tty.input=intArrayFromString(result,true)}return tty.input.shift()},put_char:function(tty,val){if(val===null||val===10){out(UTF8ArrayToString(tty.output,0));tty.output=[]}else{if(val!=0)tty.output.push(val)}},flush:function(tty){if(tty.output&&tty.output.length>0){out(UTF8ArrayToString(tty.output,0));tty.output=[]}}},default_tty1_ops:{put_char:function(tty,val){if(val===null||val===10){err(UTF8ArrayToString(tty.output,0));tty.output=[]}else{if(val!=0)tty.output.push(val)}},flush:function(tty){if(tty.output&&tty.output.length>0){err(UTF8ArrayToString(tty.output,0));tty.output=[]}}}};var MEMFS={ops_table:null,mount:function(mount){return MEMFS.createNode(null,"/",16384|511,0)},createNode:function(parent,name,mode,dev){if(FS.isBlkdev(mode)||FS.isFIFO(mode)){throw new FS.ErrnoError(63)}if(!MEMFS.ops_table){MEMFS.ops_table={dir:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr,lookup:MEMFS.node_ops.lookup,mknod:MEMFS.node_ops.mknod,rename:MEMFS.node_ops.rename,unlink:MEMFS.node_ops.unlink,rmdir:MEMFS.node_ops.rmdir,readdir:MEMFS.node_ops.readdir,symlink:MEMFS.node_ops.symlink},stream:{llseek:MEMFS.stream_ops.llseek}},file:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr},stream:{llseek:MEMFS.stream_ops.llseek,read:MEMFS.stream_ops.read,write:MEMFS.stream_ops.write,allocate:MEMFS.stream_ops.allocate,mmap:MEMFS.stream_ops.mmap,msync:MEMFS.stream_ops.msync}},link:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr,readlink:MEMFS.node_ops.readlink},stream:{}},chrdev:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr},stream:FS.chrdev_stream_ops}}}var node=FS.createNode(parent,name,mode,dev);if(FS.isDir(node.mode)){node.node_ops=MEMFS.ops_table.dir.node;node.stream_ops=MEMFS.ops_table.dir.stream;node.contents={}}else if(FS.isFile(node.mode)){node.node_ops=MEMFS.ops_table.file.node;node.stream_ops=MEMFS.ops_table.file.stream;node.usedBytes=0;node.contents=null}else if(FS.isLink(node.mode)){node.node_ops=MEMFS.ops_table.link.node;node.stream_ops=MEMFS.ops_table.link.stream}else if(FS.isChrdev(node.mode)){node.node_ops=MEMFS.ops_table.chrdev.node;node.stream_ops=MEMFS.ops_table.chrdev.stream}node.timestamp=Date.now();if(parent){parent.contents[name]=node}return node},getFileDataAsRegularArray:function(node){if(node.contents&&node.contents.subarray){var arr=[];for(var i=0;i<node.usedBytes;++i)arr.push(node.contents[i]);return arr}return node.contents},getFileDataAsTypedArray:function(node){if(!node.contents)return new Uint8Array(0);if(node.contents.subarray)return node.contents.subarray(0,node.usedBytes);return new Uint8Array(node.contents)},expandFileStorage:function(node,newCapacity){var prevCapacity=node.contents?node.contents.length:0;if(prevCapacity>=newCapacity)return;var CAPACITY_DOUBLING_MAX=1024*1024;newCapacity=Math.max(newCapacity,prevCapacity*(prevCapacity<CAPACITY_DOUBLING_MAX?2:1.125)>>>0);if(prevCapacity!=0)newCapacity=Math.max(newCapacity,256);var oldContents=node.contents;node.contents=new Uint8Array(newCapacity);if(node.usedBytes>0)node.contents.set(oldContents.subarray(0,node.usedBytes),0);return},resizeFileStorage:function(node,newSize){if(node.usedBytes==newSize)return;if(newSize==0){node.contents=null;node.usedBytes=0;return}if(!node.contents||node.contents.subarray){var oldContents=node.contents;node.contents=new Uint8Array(newSize);if(oldContents){node.contents.set(oldContents.subarray(0,Math.min(newSize,node.usedBytes)))}node.usedBytes=newSize;return}if(!node.contents)node.contents=[];if(node.contents.length>newSize)node.contents.length=newSize;else while(node.contents.length<newSize)node.contents.push(0);node.usedBytes=newSize},node_ops:{getattr:function(node){var attr={};attr.dev=FS.isChrdev(node.mode)?node.id:1;attr.ino=node.id;attr.mode=node.mode;attr.nlink=1;attr.uid=0;attr.gid=0;attr.rdev=node.rdev;if(FS.isDir(node.mode)){attr.size=4096}else if(FS.isFile(node.mode)){attr.size=node.usedBytes}else if(FS.isLink(node.mode)){attr.size=node.link.length}else{attr.size=0}attr.atime=new Date(node.timestamp);attr.mtime=new Date(node.timestamp);attr.ctime=new Date(node.timestamp);attr.blksize=4096;attr.blocks=Math.ceil(attr.size/attr.blksize);return attr},setattr:function(node,attr){if(attr.mode!==undefined){node.mode=attr.mode}if(attr.timestamp!==undefined){node.timestamp=attr.timestamp}if(attr.size!==undefined){MEMFS.resizeFileStorage(node,attr.size)}},lookup:function(parent,name){throw FS.genericErrors[44]},mknod:function(parent,name,mode,dev){return MEMFS.createNode(parent,name,mode,dev)},rename:function(old_node,new_dir,new_name){if(FS.isDir(old_node.mode)){var new_node;try{new_node=FS.lookupNode(new_dir,new_name)}catch(e){}if(new_node){for(var i in new_node.contents){throw new FS.ErrnoError(55)}}}delete old_node.parent.contents[old_node.name];old_node.name=new_name;new_dir.contents[new_name]=old_node;old_node.parent=new_dir},unlink:function(parent,name){delete parent.contents[name]},rmdir:function(parent,name){var node=FS.lookupNode(parent,name);for(var i in node.contents){throw new FS.ErrnoError(55)}delete parent.contents[name]},readdir:function(node){var entries=[".",".."];for(var key in node.contents){if(!node.contents.hasOwnProperty(key)){continue}entries.push(key)}return entries},symlink:function(parent,newname,oldpath){var node=MEMFS.createNode(parent,newname,511|40960,0);node.link=oldpath;return node},readlink:function(node){if(!FS.isLink(node.mode)){throw new FS.ErrnoError(28)}return node.link}},stream_ops:{read:function(stream,buffer,offset,length,position){var contents=stream.node.contents;if(position>=stream.node.usedBytes)return 0;var size=Math.min(stream.node.usedBytes-position,length);if(size>8&&contents.subarray){buffer.set(contents.subarray(position,position+size),offset)}else{for(var i=0;i<size;i++)buffer[offset+i]=contents[position+i]}return size},write:function(stream,buffer,offset,length,position,canOwn){if(buffer.buffer===HEAP8.buffer){canOwn=false}if(!length)return 0;var node=stream.node;node.timestamp=Date.now();if(buffer.subarray&&(!node.contents||node.contents.subarray)){if(canOwn){node.contents=buffer.subarray(offset,offset+length);node.usedBytes=length;return length}else if(node.usedBytes===0&&position===0){node.contents=buffer.slice(offset,offset+length);node.usedBytes=length;return length}else if(position+length<=node.usedBytes){node.contents.set(buffer.subarray(offset,offset+length),position);return length}}MEMFS.expandFileStorage(node,position+length);if(node.contents.subarray&&buffer.subarray)node.contents.set(buffer.subarray(offset,offset+length),position);else{for(var i=0;i<length;i++){node.contents[position+i]=buffer[offset+i]}}node.usedBytes=Math.max(node.usedBytes,position+length);return length},llseek:function(stream,offset,whence){var position=offset;if(whence===1){position+=stream.position}else if(whence===2){if(FS.isFile(stream.node.mode)){position+=stream.node.usedBytes}}if(position<0){throw new FS.ErrnoError(28)}return position},allocate:function(stream,offset,length){MEMFS.expandFileStorage(stream.node,offset+length);stream.node.usedBytes=Math.max(stream.node.usedBytes,offset+length)},mmap:function(stream,address,length,position,prot,flags){assert(address===0);if(!FS.isFile(stream.node.mode)){throw new FS.ErrnoError(43)}var ptr;var allocated;var contents=stream.node.contents;if(!(flags&2)&&contents.buffer===buffer){allocated=false;ptr=contents.byteOffset}else{if(position>0||position+length<contents.length){if(contents.subarray){contents=contents.subarray(position,position+length)}else{contents=Array.prototype.slice.call(contents,position,position+length)}}allocated=true;ptr=_malloc(length);if(!ptr){throw new FS.ErrnoError(48)}HEAP8.set(contents,ptr)}return{ptr:ptr,allocated:allocated}},msync:function(stream,buffer,offset,length,mmapFlags){if(!FS.isFile(stream.node.mode)){throw new FS.ErrnoError(43)}if(mmapFlags&2){return 0}var bytesWritten=MEMFS.stream_ops.write(stream,buffer,0,length,offset,false);return 0}}};var FS={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:false,ignorePermissions:true,trackingDelegate:{},tracking:{openFlags:{READ:1,WRITE:2}},ErrnoError:null,genericErrors:{},filesystems:null,syncFSRequests:0,handleFSError:function(e){if(!(e instanceof FS.ErrnoError))throw e+" : "+stackTrace();return setErrNo(e.errno)},lookupPath:function(path,opts){path=PATH_FS.resolve(FS.cwd(),path);opts=opts||{};if(!path)return{path:"",node:null};var defaults={follow_mount:true,recurse_count:0};for(var key in defaults){if(opts[key]===undefined){opts[key]=defaults[key]}}if(opts.recurse_count>8){throw new FS.ErrnoError(32)}var parts=PATH.normalizeArray(path.split("/").filter(function(p){return!!p}),false);var current=FS.root;var current_path="/";for(var i=0;i<parts.length;i++){var islast=i===parts.length-1;if(islast&&opts.parent){break}current=FS.lookupNode(current,parts[i]);current_path=PATH.join2(current_path,parts[i]);if(FS.isMountpoint(current)){if(!islast||islast&&opts.follow_mount){current=current.mounted.root}}if(!islast||opts.follow){var count=0;while(FS.isLink(current.mode)){var link=FS.readlink(current_path);current_path=PATH_FS.resolve(PATH.dirname(current_path),link);var lookup=FS.lookupPath(current_path,{recurse_count:opts.recurse_count});current=lookup.node;if(count++>40){throw new FS.ErrnoError(32)}}}}return{path:current_path,node:current}},getPath:function(node){var path;while(true){if(FS.isRoot(node)){var mount=node.mount.mountpoint;if(!path)return mount;return mount[mount.length-1]!=="/"?mount+"/"+path:mount+path}path=path?node.name+"/"+path:node.name;node=node.parent}},hashName:function(parentid,name){var hash=0;for(var i=0;i<name.length;i++){hash=(hash<<5)-hash+name.charCodeAt(i)|0}return(parentid+hash>>>0)%FS.nameTable.length},hashAddNode:function(node){var hash=FS.hashName(node.parent.id,node.name);node.name_next=FS.nameTable[hash];FS.nameTable[hash]=node},hashRemoveNode:function(node){var hash=FS.hashName(node.parent.id,node.name);if(FS.nameTable[hash]===node){FS.nameTable[hash]=node.name_next}else{var current=FS.nameTable[hash];while(current){if(current.name_next===node){current.name_next=node.name_next;break}current=current.name_next}}},lookupNode:function(parent,name){var errCode=FS.mayLookup(parent);if(errCode){throw new FS.ErrnoError(errCode,parent)}var hash=FS.hashName(parent.id,name);for(var node=FS.nameTable[hash];node;node=node.name_next){var nodeName=node.name;if(node.parent.id===parent.id&&nodeName===name){return node}}return FS.lookup(parent,name)},createNode:function(parent,name,mode,rdev){var node=new FS.FSNode(parent,name,mode,rdev);FS.hashAddNode(node);return node},destroyNode:function(node){FS.hashRemoveNode(node)},isRoot:function(node){return node===node.parent},isMountpoint:function(node){return!!node.mounted},isFile:function(mode){return(mode&61440)===32768},isDir:function(mode){return(mode&61440)===16384},isLink:function(mode){return(mode&61440)===40960},isChrdev:function(mode){return(mode&61440)===8192},isBlkdev:function(mode){return(mode&61440)===24576},isFIFO:function(mode){return(mode&61440)===4096},isSocket:function(mode){return(mode&49152)===49152},flagModes:{"r":0,"rs":1052672,"r+":2,"w":577,"wx":705,"xw":705,"w+":578,"wx+":706,"xw+":706,"a":1089,"ax":1217,"xa":1217,"a+":1090,"ax+":1218,"xa+":1218},modeStringToFlags:function(str){var flags=FS.flagModes[str];if(typeof flags==="undefined"){throw new Error("Unknown file open mode: "+str)}return flags},flagsToPermissionString:function(flag){var perms=["r","w","rw"][flag&3];if(flag&512){perms+="w"}return perms},nodePermissions:function(node,perms){if(FS.ignorePermissions){return 0}if(perms.indexOf("r")!==-1&&!(node.mode&292)){return 2}else if(perms.indexOf("w")!==-1&&!(node.mode&146)){return 2}else if(perms.indexOf("x")!==-1&&!(node.mode&73)){return 2}return 0},mayLookup:function(dir){var errCode=FS.nodePermissions(dir,"x");if(errCode)return errCode;if(!dir.node_ops.lookup)return 2;return 0},mayCreate:function(dir,name){try{var node=FS.lookupNode(dir,name);return 20}catch(e){}return FS.nodePermissions(dir,"wx")},mayDelete:function(dir,name,isdir){var node;try{node=FS.lookupNode(dir,name)}catch(e){return e.errno}var errCode=FS.nodePermissions(dir,"wx");if(errCode){return errCode}if(isdir){if(!FS.isDir(node.mode)){return 54}if(FS.isRoot(node)||FS.getPath(node)===FS.cwd()){return 10}}else{if(FS.isDir(node.mode)){return 31}}return 0},mayOpen:function(node,flags){if(!node){return 44}if(FS.isLink(node.mode)){return 32}else if(FS.isDir(node.mode)){if(FS.flagsToPermissionString(flags)!=="r"||flags&512){return 31}}return FS.nodePermissions(node,FS.flagsToPermissionString(flags))},MAX_OPEN_FDS:4096,nextfd:function(fd_start,fd_end){fd_start=fd_start||0;fd_end=fd_end||FS.MAX_OPEN_FDS;for(var fd=fd_start;fd<=fd_end;fd++){if(!FS.streams[fd]){return fd}}throw new FS.ErrnoError(33)},getStream:function(fd){return FS.streams[fd]},createStream:function(stream,fd_start,fd_end){if(!FS.FSStream){FS.FSStream=function(){};FS.FSStream.prototype={object:{get:function(){return this.node},set:function(val){this.node=val}},isRead:{get:function(){return(this.flags&2097155)!==1}},isWrite:{get:function(){return(this.flags&2097155)!==0}},isAppend:{get:function(){return this.flags&1024}}}}var newStream=new FS.FSStream;for(var p in stream){newStream[p]=stream[p]}stream=newStream;var fd=FS.nextfd(fd_start,fd_end);stream.fd=fd;FS.streams[fd]=stream;return stream},closeStream:function(fd){FS.streams[fd]=null},chrdev_stream_ops:{open:function(stream){var device=FS.getDevice(stream.node.rdev);stream.stream_ops=device.stream_ops;if(stream.stream_ops.open){stream.stream_ops.open(stream)}},llseek:function(){throw new FS.ErrnoError(70)}},major:function(dev){return dev>>8},minor:function(dev){return dev&255},makedev:function(ma,mi){return ma<<8|mi},registerDevice:function(dev,ops){FS.devices[dev]={stream_ops:ops}},getDevice:function(dev){return FS.devices[dev]},getMounts:function(mount){var mounts=[];var check=[mount];while(check.length){var m=check.pop();mounts.push(m);check.push.apply(check,m.mounts)}return mounts},syncfs:function(populate,callback){if(typeof populate==="function"){callback=populate;populate=false}FS.syncFSRequests++;if(FS.syncFSRequests>1){err("warning: "+FS.syncFSRequests+" FS.syncfs operations in flight at once, probably just doing extra work")}var mounts=FS.getMounts(FS.root.mount);var completed=0;function doCallback(errCode){FS.syncFSRequests--;return callback(errCode)}function done(errCode){if(errCode){if(!done.errored){done.errored=true;return doCallback(errCode)}return}if(++completed>=mounts.length){doCallback(null)}}mounts.forEach(function(mount){if(!mount.type.syncfs){return done(null)}mount.type.syncfs(mount,populate,done)})},mount:function(type,opts,mountpoint){var root=mountpoint==="/";var pseudo=!mountpoint;var node;if(root&&FS.root){throw new FS.ErrnoError(10)}else if(!root&&!pseudo){var lookup=FS.lookupPath(mountpoint,{follow_mount:false});mountpoint=lookup.path;node=lookup.node;if(FS.isMountpoint(node)){throw new FS.ErrnoError(10)}if(!FS.isDir(node.mode)){throw new FS.ErrnoError(54)}}var mount={type:type,opts:opts,mountpoint:mountpoint,mounts:[]};var mountRoot=type.mount(mount);mountRoot.mount=mount;mount.root=mountRoot;if(root){FS.root=mountRoot}else if(node){node.mounted=mount;if(node.mount){node.mount.mounts.push(mount)}}return mountRoot},unmount:function(mountpoint){var lookup=FS.lookupPath(mountpoint,{follow_mount:false});if(!FS.isMountpoint(lookup.node)){throw new FS.ErrnoError(28)}var node=lookup.node;var mount=node.mounted;var mounts=FS.getMounts(mount);Object.keys(FS.nameTable).forEach(function(hash){var current=FS.nameTable[hash];while(current){var next=current.name_next;if(mounts.indexOf(current.mount)!==-1){FS.destroyNode(current)}current=next}});node.mounted=null;var idx=node.mount.mounts.indexOf(mount);node.mount.mounts.splice(idx,1)},lookup:function(parent,name){return parent.node_ops.lookup(parent,name)},mknod:function(path,mode,dev){var lookup=FS.lookupPath(path,{parent:true});var parent=lookup.node;var name=PATH.basename(path);if(!name||name==="."||name===".."){throw new FS.ErrnoError(28)}var errCode=FS.mayCreate(parent,name);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.mknod){throw new FS.ErrnoError(63)}return parent.node_ops.mknod(parent,name,mode,dev)},create:function(path,mode){mode=mode!==undefined?mode:438;mode&=4095;mode|=32768;return FS.mknod(path,mode,0)},mkdir:function(path,mode){mode=mode!==undefined?mode:511;mode&=511|512;mode|=16384;return FS.mknod(path,mode,0)},mkdirTree:function(path,mode){var dirs=path.split("/");var d="";for(var i=0;i<dirs.length;++i){if(!dirs[i])continue;d+="/"+dirs[i];try{FS.mkdir(d,mode)}catch(e){if(e.errno!=20)throw e}}},mkdev:function(path,mode,dev){if(typeof dev==="undefined"){dev=mode;mode=438}mode|=8192;return FS.mknod(path,mode,dev)},symlink:function(oldpath,newpath){if(!PATH_FS.resolve(oldpath)){throw new FS.ErrnoError(44)}var lookup=FS.lookupPath(newpath,{parent:true});var parent=lookup.node;if(!parent){throw new FS.ErrnoError(44)}var newname=PATH.basename(newpath);var errCode=FS.mayCreate(parent,newname);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.symlink){throw new FS.ErrnoError(63)}return parent.node_ops.symlink(parent,newname,oldpath)},rename:function(old_path,new_path){var old_dirname=PATH.dirname(old_path);var new_dirname=PATH.dirname(new_path);var old_name=PATH.basename(old_path);var new_name=PATH.basename(new_path);var lookup,old_dir,new_dir;try{lookup=FS.lookupPath(old_path,{parent:true});old_dir=lookup.node;lookup=FS.lookupPath(new_path,{parent:true});new_dir=lookup.node}catch(e){throw new FS.ErrnoError(10)}if(!old_dir||!new_dir)throw new FS.ErrnoError(44);if(old_dir.mount!==new_dir.mount){throw new FS.ErrnoError(75)}var old_node=FS.lookupNode(old_dir,old_name);var relative=PATH_FS.relative(old_path,new_dirname);if(relative.charAt(0)!=="."){throw new FS.ErrnoError(28)}relative=PATH_FS.relative(new_path,old_dirname);if(relative.charAt(0)!=="."){throw new FS.ErrnoError(55)}var new_node;try{new_node=FS.lookupNode(new_dir,new_name)}catch(e){}if(old_node===new_node){return}var isdir=FS.isDir(old_node.mode);var errCode=FS.mayDelete(old_dir,old_name,isdir);if(errCode){throw new FS.ErrnoError(errCode)}errCode=new_node?FS.mayDelete(new_dir,new_name,isdir):FS.mayCreate(new_dir,new_name);if(errCode){throw new FS.ErrnoError(errCode)}if(!old_dir.node_ops.rename){throw new FS.ErrnoError(63)}if(FS.isMountpoint(old_node)||new_node&&FS.isMountpoint(new_node)){throw new FS.ErrnoError(10)}if(new_dir!==old_dir){errCode=FS.nodePermissions(old_dir,"w");if(errCode){throw new FS.ErrnoError(errCode)}}try{if(FS.trackingDelegate["willMovePath"]){FS.trackingDelegate["willMovePath"](old_path,new_path)}}catch(e){err("FS.trackingDelegate['willMovePath']('"+old_path+"', '"+new_path+"') threw an exception: "+e.message)}FS.hashRemoveNode(old_node);try{old_dir.node_ops.rename(old_node,new_dir,new_name)}catch(e){throw e}finally{FS.hashAddNode(old_node)}try{if(FS.trackingDelegate["onMovePath"])FS.trackingDelegate["onMovePath"](old_path,new_path)}catch(e){err("FS.trackingDelegate['onMovePath']('"+old_path+"', '"+new_path+"') threw an exception: "+e.message)}},rmdir:function(path){var lookup=FS.lookupPath(path,{parent:true});var parent=lookup.node;var name=PATH.basename(path);var node=FS.lookupNode(parent,name);var errCode=FS.mayDelete(parent,name,true);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.rmdir){throw new FS.ErrnoError(63)}if(FS.isMountpoint(node)){throw new FS.ErrnoError(10)}try{if(FS.trackingDelegate["willDeletePath"]){FS.trackingDelegate["willDeletePath"](path)}}catch(e){err("FS.trackingDelegate['willDeletePath']('"+path+"') threw an exception: "+e.message)}parent.node_ops.rmdir(parent,name);FS.destroyNode(node);try{if(FS.trackingDelegate["onDeletePath"])FS.trackingDelegate["onDeletePath"](path)}catch(e){err("FS.trackingDelegate['onDeletePath']('"+path+"') threw an exception: "+e.message)}},readdir:function(path){var lookup=FS.lookupPath(path,{follow:true});var node=lookup.node;if(!node.node_ops.readdir){throw new FS.ErrnoError(54)}return node.node_ops.readdir(node)},unlink:function(path){var lookup=FS.lookupPath(path,{parent:true});var parent=lookup.node;var name=PATH.basename(path);var node=FS.lookupNode(parent,name);var errCode=FS.mayDelete(parent,name,false);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.unlink){throw new FS.ErrnoError(63)}if(FS.isMountpoint(node)){throw new FS.ErrnoError(10)}try{if(FS.trackingDelegate["willDeletePath"]){FS.trackingDelegate["willDeletePath"](path)}}catch(e){err("FS.trackingDelegate['willDeletePath']('"+path+"') threw an exception: "+e.message)}parent.node_ops.unlink(parent,name);FS.destroyNode(node);try{if(FS.trackingDelegate["onDeletePath"])FS.trackingDelegate["onDeletePath"](path)}catch(e){err("FS.trackingDelegate['onDeletePath']('"+path+"') threw an exception: "+e.message)}},readlink:function(path){var lookup=FS.lookupPath(path);var link=lookup.node;if(!link){throw new FS.ErrnoError(44)}if(!link.node_ops.readlink){throw new FS.ErrnoError(28)}return PATH_FS.resolve(FS.getPath(link.parent),link.node_ops.readlink(link))},stat:function(path,dontFollow){var lookup=FS.lookupPath(path,{follow:!dontFollow});var node=lookup.node;if(!node){throw new FS.ErrnoError(44)}if(!node.node_ops.getattr){throw new FS.ErrnoError(63)}return node.node_ops.getattr(node)},lstat:function(path){return FS.stat(path,true)},chmod:function(path,mode,dontFollow){var node;if(typeof path==="string"){var lookup=FS.lookupPath(path,{follow:!dontFollow});node=lookup.node}else{node=path}if(!node.node_ops.setattr){throw new FS.ErrnoError(63)}node.node_ops.setattr(node,{mode:mode&4095|node.mode&~4095,timestamp:Date.now()})},lchmod:function(path,mode){FS.chmod(path,mode,true)},fchmod:function(fd,mode){var stream=FS.getStream(fd);if(!stream){throw new FS.ErrnoError(8)}FS.chmod(stream.node,mode)},chown:function(path,uid,gid,dontFollow){var node;if(typeof path==="string"){var lookup=FS.lookupPath(path,{follow:!dontFollow});node=lookup.node}else{node=path}if(!node.node_ops.setattr){throw new FS.ErrnoError(63)}node.node_ops.setattr(node,{timestamp:Date.now()})},lchown:function(path,uid,gid){FS.chown(path,uid,gid,true)},fchown:function(fd,uid,gid){var stream=FS.getStream(fd);if(!stream){throw new FS.ErrnoError(8)}FS.chown(stream.node,uid,gid)},truncate:function(path,len){if(len<0){throw new FS.ErrnoError(28)}var node;if(typeof path==="string"){var lookup=FS.lookupPath(path,{follow:true});node=lookup.node}else{node=path}if(!node.node_ops.setattr){throw new FS.ErrnoError(63)}if(FS.isDir(node.mode)){throw new FS.ErrnoError(31)}if(!FS.isFile(node.mode)){throw new FS.ErrnoError(28)}var errCode=FS.nodePermissions(node,"w");if(errCode){throw new FS.ErrnoError(errCode)}node.node_ops.setattr(node,{size:len,timestamp:Date.now()})},ftruncate:function(fd,len){var stream=FS.getStream(fd);if(!stream){throw new FS.ErrnoError(8)}if((stream.flags&2097155)===0){throw new FS.ErrnoError(28)}FS.truncate(stream.node,len)},utime:function(path,atime,mtime){var lookup=FS.lookupPath(path,{follow:true});var node=lookup.node;node.node_ops.setattr(node,{timestamp:Math.max(atime,mtime)})},open:function(path,flags,mode,fd_start,fd_end){if(path===""){throw new FS.ErrnoError(44)}flags=typeof flags==="string"?FS.modeStringToFlags(flags):flags;mode=typeof mode==="undefined"?438:mode;if(flags&64){mode=mode&4095|32768}else{mode=0}var node;if(typeof path==="object"){node=path}else{path=PATH.normalize(path);try{var lookup=FS.lookupPath(path,{follow:!(flags&131072)});node=lookup.node}catch(e){}}var created=false;if(flags&64){if(node){if(flags&128){throw new FS.ErrnoError(20)}}else{node=FS.mknod(path,mode,0);created=true}}if(!node){throw new FS.ErrnoError(44)}if(FS.isChrdev(node.mode)){flags&=~512}if(flags&65536&&!FS.isDir(node.mode)){throw new FS.ErrnoError(54)}if(!created){var errCode=FS.mayOpen(node,flags);if(errCode){throw new FS.ErrnoError(errCode)}}if(flags&512){FS.truncate(node,0)}flags&=~(128|512|131072);var stream=FS.createStream({node:node,path:FS.getPath(node),flags:flags,seekable:true,position:0,stream_ops:node.stream_ops,ungotten:[],error:false},fd_start,fd_end);if(stream.stream_ops.open){stream.stream_ops.open(stream)}if(Module["logReadFiles"]&&!(flags&1)){if(!FS.readFiles)FS.readFiles={};if(!(path in FS.readFiles)){FS.readFiles[path]=1;err("FS.trackingDelegate error on read file: "+path)}}try{if(FS.trackingDelegate["onOpenFile"]){var trackingFlags=0;if((flags&2097155)!==1){trackingFlags|=FS.tracking.openFlags.READ}if((flags&2097155)!==0){trackingFlags|=FS.tracking.openFlags.WRITE}FS.trackingDelegate["onOpenFile"](path,trackingFlags)}}catch(e){err("FS.trackingDelegate['onOpenFile']('"+path+"', flags) threw an exception: "+e.message)}return stream},close:function(stream){if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if(stream.getdents)stream.getdents=null;try{if(stream.stream_ops.close){stream.stream_ops.close(stream)}}catch(e){throw e}finally{FS.closeStream(stream.fd)}stream.fd=null},isClosed:function(stream){return stream.fd===null},llseek:function(stream,offset,whence){if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if(!stream.seekable||!stream.stream_ops.llseek){throw new FS.ErrnoError(70)}if(whence!=0&&whence!=1&&whence!=2){throw new FS.ErrnoError(28)}stream.position=stream.stream_ops.llseek(stream,offset,whence);stream.ungotten=[];return stream.position},read:function(stream,buffer,offset,length,position){if(length<0||position<0){throw new FS.ErrnoError(28)}if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if((stream.flags&2097155)===1){throw new FS.ErrnoError(8)}if(FS.isDir(stream.node.mode)){throw new FS.ErrnoError(31)}if(!stream.stream_ops.read){throw new FS.ErrnoError(28)}var seeking=typeof position!=="undefined";if(!seeking){position=stream.position}else if(!stream.seekable){throw new FS.ErrnoError(70)}var bytesRead=stream.stream_ops.read(stream,buffer,offset,length,position);if(!seeking)stream.position+=bytesRead;return bytesRead},write:function(stream,buffer,offset,length,position,canOwn){if(length<0||position<0){throw new FS.ErrnoError(28)}if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if((stream.flags&2097155)===0){throw new FS.ErrnoError(8)}if(FS.isDir(stream.node.mode)){throw new FS.ErrnoError(31)}if(!stream.stream_ops.write){throw new FS.ErrnoError(28)}if(stream.seekable&&stream.flags&1024){FS.llseek(stream,0,2)}var seeking=typeof position!=="undefined";if(!seeking){position=stream.position}else if(!stream.seekable){throw new FS.ErrnoError(70)}var bytesWritten=stream.stream_ops.write(stream,buffer,offset,length,position,canOwn);if(!seeking)stream.position+=bytesWritten;try{if(stream.path&&FS.trackingDelegate["onWriteToFile"])FS.trackingDelegate["onWriteToFile"](stream.path)}catch(e){err("FS.trackingDelegate['onWriteToFile']('"+stream.path+"') threw an exception: "+e.message)}return bytesWritten},allocate:function(stream,offset,length){if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if(offset<0||length<=0){throw new FS.ErrnoError(28)}if((stream.flags&2097155)===0){throw new FS.ErrnoError(8)}if(!FS.isFile(stream.node.mode)&&!FS.isDir(stream.node.mode)){throw new FS.ErrnoError(43)}if(!stream.stream_ops.allocate){throw new FS.ErrnoError(138)}stream.stream_ops.allocate(stream,offset,length)},mmap:function(stream,address,length,position,prot,flags){if((prot&2)!==0&&(flags&2)===0&&(stream.flags&2097155)!==2){throw new FS.ErrnoError(2)}if((stream.flags&2097155)===1){throw new FS.ErrnoError(2)}if(!stream.stream_ops.mmap){throw new FS.ErrnoError(43)}return stream.stream_ops.mmap(stream,address,length,position,prot,flags)},msync:function(stream,buffer,offset,length,mmapFlags){if(!stream||!stream.stream_ops.msync){return 0}return stream.stream_ops.msync(stream,buffer,offset,length,mmapFlags)},munmap:function(stream){return 0},ioctl:function(stream,cmd,arg){if(!stream.stream_ops.ioctl){throw new FS.ErrnoError(59)}return stream.stream_ops.ioctl(stream,cmd,arg)},readFile:function(path,opts){opts=opts||{};opts.flags=opts.flags||"r";opts.encoding=opts.encoding||"binary";if(opts.encoding!=="utf8"&&opts.encoding!=="binary"){throw new Error('Invalid encoding type "'+opts.encoding+'"')}var ret;var stream=FS.open(path,opts.flags);var stat=FS.stat(path);var length=stat.size;var buf=new Uint8Array(length);FS.read(stream,buf,0,length,0);if(opts.encoding==="utf8"){ret=UTF8ArrayToString(buf,0)}else if(opts.encoding==="binary"){ret=buf}FS.close(stream);return ret},writeFile:function(path,data,opts){opts=opts||{};opts.flags=opts.flags||"w";var stream=FS.open(path,opts.flags,opts.mode);if(typeof data==="string"){var buf=new Uint8Array(lengthBytesUTF8(data)+1);var actualNumBytes=stringToUTF8Array(data,buf,0,buf.length);FS.write(stream,buf,0,actualNumBytes,undefined,opts.canOwn)}else if(ArrayBuffer.isView(data)){FS.write(stream,data,0,data.byteLength,undefined,opts.canOwn)}else{throw new Error("Unsupported data type")}FS.close(stream)},cwd:function(){return FS.currentPath},chdir:function(path){var lookup=FS.lookupPath(path,{follow:true});if(lookup.node===null){throw new FS.ErrnoError(44)}if(!FS.isDir(lookup.node.mode)){throw new FS.ErrnoError(54)}var errCode=FS.nodePermissions(lookup.node,"x");if(errCode){throw new FS.ErrnoError(errCode)}FS.currentPath=lookup.path},createDefaultDirectories:function(){FS.mkdir("/tmp");FS.mkdir("/home");FS.mkdir("/home/web_user")},createDefaultDevices:function(){FS.mkdir("/dev");FS.registerDevice(FS.makedev(1,3),{read:function(){return 0},write:function(stream,buffer,offset,length,pos){return length}});FS.mkdev("/dev/null",FS.makedev(1,3));TTY.register(FS.makedev(5,0),TTY.default_tty_ops);TTY.register(FS.makedev(6,0),TTY.default_tty1_ops);FS.mkdev("/dev/tty",FS.makedev(5,0));FS.mkdev("/dev/tty1",FS.makedev(6,0));var random_device;if(typeof crypto==="object"&&typeof crypto["getRandomValues"]==="function"){var randomBuffer=new Uint8Array(1);random_device=function(){crypto.getRandomValues(randomBuffer);return randomBuffer[0]}}else if(ENVIRONMENT_IS_NODE){try{var crypto_module=require("crypto");random_device=function(){return crypto_module["randomBytes"](1)[0]}}catch(e){}}else{}if(!random_device){random_device=function(){abort("random_device")}}FS.createDevice("/dev","random",random_device);FS.createDevice("/dev","urandom",random_device);FS.mkdir("/dev/shm");FS.mkdir("/dev/shm/tmp")},createSpecialDirectories:function(){FS.mkdir("/proc");FS.mkdir("/proc/self");FS.mkdir("/proc/self/fd");FS.mount({mount:function(){var node=FS.createNode("/proc/self","fd",16384|511,73);node.node_ops={lookup:function(parent,name){var fd=+name;var stream=FS.getStream(fd);if(!stream)throw new FS.ErrnoError(8);var ret={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:function(){return stream.path}}};ret.parent=ret;return ret}};return node}},{},"/proc/self/fd")},createStandardStreams:function(){if(Module["stdin"]){FS.createDevice("/dev","stdin",Module["stdin"])}else{FS.symlink("/dev/tty","/dev/stdin")}if(Module["stdout"]){FS.createDevice("/dev","stdout",null,Module["stdout"])}else{FS.symlink("/dev/tty","/dev/stdout")}if(Module["stderr"]){FS.createDevice("/dev","stderr",null,Module["stderr"])}else{FS.symlink("/dev/tty1","/dev/stderr")}var stdin=FS.open("/dev/stdin","r");var stdout=FS.open("/dev/stdout","w");var stderr=FS.open("/dev/stderr","w")},ensureErrnoError:function(){if(FS.ErrnoError)return;FS.ErrnoError=function ErrnoError(errno,node){this.node=node;this.setErrno=function(errno){this.errno=errno};this.setErrno(errno);this.message="FS error"};FS.ErrnoError.prototype=new Error;FS.ErrnoError.prototype.constructor=FS.ErrnoError;[44].forEach(function(code){FS.genericErrors[code]=new FS.ErrnoError(code);FS.genericErrors[code].stack="<generic error, no stack>"})},staticInit:function(){FS.ensureErrnoError();FS.nameTable=new Array(4096);FS.mount(MEMFS,{},"/");FS.createDefaultDirectories();FS.createDefaultDevices();FS.createSpecialDirectories();FS.filesystems={"MEMFS":MEMFS}},init:function(input,output,error){FS.init.initialized=true;FS.ensureErrnoError();Module["stdin"]=input||Module["stdin"];Module["stdout"]=output||Module["stdout"];Module["stderr"]=error||Module["stderr"];FS.createStandardStreams()},quit:function(){FS.init.initialized=false;var fflush=Module["_fflush"];if(fflush)fflush(0);for(var i=0;i<FS.streams.length;i++){var stream=FS.streams[i];if(!stream){continue}FS.close(stream)}},getMode:function(canRead,canWrite){var mode=0;if(canRead)mode|=292|73;if(canWrite)mode|=146;return mode},joinPath:function(parts,forceRelative){var path=PATH.join.apply(null,parts);if(forceRelative&&path[0]=="/")path=path.substr(1);return path},absolutePath:function(relative,base){return PATH_FS.resolve(base,relative)},standardizePath:function(path){return PATH.normalize(path)},findObject:function(path,dontResolveLastLink){var ret=FS.analyzePath(path,dontResolveLastLink);if(ret.exists){return ret.object}else{setErrNo(ret.error);return null}},analyzePath:function(path,dontResolveLastLink){try{var lookup=FS.lookupPath(path,{follow:!dontResolveLastLink});path=lookup.path}catch(e){}var ret={isRoot:false,exists:false,error:0,name:null,path:null,object:null,parentExists:false,parentPath:null,parentObject:null};try{var lookup=FS.lookupPath(path,{parent:true});ret.parentExists=true;ret.parentPath=lookup.path;ret.parentObject=lookup.node;ret.name=PATH.basename(path);lookup=FS.lookupPath(path,{follow:!dontResolveLastLink});ret.exists=true;ret.path=lookup.path;ret.object=lookup.node;ret.name=lookup.node.name;ret.isRoot=lookup.path==="/"}catch(e){ret.error=e.errno}return ret},createFolder:function(parent,name,canRead,canWrite){var path=PATH.join2(typeof parent==="string"?parent:FS.getPath(parent),name);var mode=FS.getMode(canRead,canWrite);return FS.mkdir(path,mode)},createPath:function(parent,path,canRead,canWrite){parent=typeof parent==="string"?parent:FS.getPath(parent);var parts=path.split("/").reverse();while(parts.length){var part=parts.pop();if(!part)continue;var current=PATH.join2(parent,part);try{FS.mkdir(current)}catch(e){}parent=current}return current},createFile:function(parent,name,properties,canRead,canWrite){var path=PATH.join2(typeof parent==="string"?parent:FS.getPath(parent),name);var mode=FS.getMode(canRead,canWrite);return FS.create(path,mode)},createDataFile:function(parent,name,data,canRead,canWrite,canOwn){var path=name?PATH.join2(typeof parent==="string"?parent:FS.getPath(parent),name):parent;var mode=FS.getMode(canRead,canWrite);var node=FS.create(path,mode);if(data){if(typeof data==="string"){var arr=new Array(data.length);for(var i=0,len=data.length;i<len;++i)arr[i]=data.charCodeAt(i);data=arr}FS.chmod(node,mode|146);var stream=FS.open(node,"w");FS.write(stream,data,0,data.length,0,canOwn);FS.close(stream);FS.chmod(node,mode)}return node},createDevice:function(parent,name,input,output){var path=PATH.join2(typeof parent==="string"?parent:FS.getPath(parent),name);var mode=FS.getMode(!!input,!!output);if(!FS.createDevice.major)FS.createDevice.major=64;var dev=FS.makedev(FS.createDevice.major++,0);FS.registerDevice(dev,{open:function(stream){stream.seekable=false},close:function(stream){if(output&&output.buffer&&output.buffer.length){output(10)}},read:function(stream,buffer,offset,length,pos){var bytesRead=0;for(var i=0;i<length;i++){var result;try{result=input()}catch(e){throw new FS.ErrnoError(29)}if(result===undefined&&bytesRead===0){throw new FS.ErrnoError(6)}if(result===null||result===undefined)break;bytesRead++;buffer[offset+i]=result}if(bytesRead){stream.node.timestamp=Date.now()}return bytesRead},write:function(stream,buffer,offset,length,pos){for(var i=0;i<length;i++){try{output(buffer[offset+i])}catch(e){throw new FS.ErrnoError(29)}}if(length){stream.node.timestamp=Date.now()}return i}});return FS.mkdev(path,mode,dev)},createLink:function(parent,name,target,canRead,canWrite){var path=PATH.join2(typeof parent==="string"?parent:FS.getPath(parent),name);return FS.symlink(target,path)},forceLoadFile:function(obj){if(obj.isDevice||obj.isFolder||obj.link||obj.contents)return true;var success=true;if(typeof XMLHttpRequest!=="undefined"){throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.")}else if(read_){try{obj.contents=intArrayFromString(read_(obj.url),true);obj.usedBytes=obj.contents.length}catch(e){success=false}}else{throw new Error("Cannot load without read() or XMLHttpRequest.")}if(!success)setErrNo(29);return success},createLazyFile:function(parent,name,url,canRead,canWrite){function LazyUint8Array(){this.lengthKnown=false;this.chunks=[]}LazyUint8Array.prototype.get=function LazyUint8Array_get(idx){if(idx>this.length-1||idx<0){return undefined}var chunkOffset=idx%this.chunkSize;var chunkNum=idx/this.chunkSize|0;return this.getter(chunkNum)[chunkOffset]};LazyUint8Array.prototype.setDataGetter=function LazyUint8Array_setDataGetter(getter){this.getter=getter};LazyUint8Array.prototype.cacheLength=function LazyUint8Array_cacheLength(){var xhr=new XMLHttpRequest;xhr.open("HEAD",url,false);xhr.send(null);if(!(xhr.status>=200&&xhr.status<300||xhr.status===304))throw new Error("Couldn't load "+url+". Status: "+xhr.status);var datalength=Number(xhr.getResponseHeader("Content-length"));var header;var hasByteServing=(header=xhr.getResponseHeader("Accept-Ranges"))&&header==="bytes";var usesGzip=(header=xhr.getResponseHeader("Content-Encoding"))&&header==="gzip";var chunkSize=1024*1024;if(!hasByteServing)chunkSize=datalength;var doXHR=function(from,to){if(from>to)throw new Error("invalid range ("+from+", "+to+") or no bytes requested!");if(to>datalength-1)throw new Error("only "+datalength+" bytes available! programmer error!");var xhr=new XMLHttpRequest;xhr.open("GET",url,false);if(datalength!==chunkSize)xhr.setRequestHeader("Range","bytes="+from+"-"+to);if(typeof Uint8Array!="undefined")xhr.responseType="arraybuffer";if(xhr.overrideMimeType){xhr.overrideMimeType("text/plain; charset=x-user-defined")}xhr.send(null);if(!(xhr.status>=200&&xhr.status<300||xhr.status===304))throw new Error("Couldn't load "+url+". Status: "+xhr.status);if(xhr.response!==undefined){return new Uint8Array(xhr.response||[])}else{return intArrayFromString(xhr.responseText||"",true)}};var lazyArray=this;lazyArray.setDataGetter(function(chunkNum){var start=chunkNum*chunkSize;var end=(chunkNum+1)*chunkSize-1;end=Math.min(end,datalength-1);if(typeof lazyArray.chunks[chunkNum]==="undefined"){lazyArray.chunks[chunkNum]=doXHR(start,end)}if(typeof lazyArray.chunks[chunkNum]==="undefined")throw new Error("doXHR failed!");return lazyArray.chunks[chunkNum]});if(usesGzip||!datalength){chunkSize=datalength=1;datalength=this.getter(0).length;chunkSize=datalength;out("LazyFiles on gzip forces download of the whole file when length is accessed")}this._length=datalength;this._chunkSize=chunkSize;this.lengthKnown=true};if(typeof XMLHttpRequest!=="undefined"){if(!ENVIRONMENT_IS_WORKER)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var lazyArray=new LazyUint8Array;Object.defineProperties(lazyArray,{length:{get:function(){if(!this.lengthKnown){this.cacheLength()}return this._length}},chunkSize:{get:function(){if(!this.lengthKnown){this.cacheLength()}return this._chunkSize}}});var properties={isDevice:false,contents:lazyArray}}else{var properties={isDevice:false,url:url}}var node=FS.createFile(parent,name,properties,canRead,canWrite);if(properties.contents){node.contents=properties.contents}else if(properties.url){node.contents=null;node.url=properties.url}Object.defineProperties(node,{usedBytes:{get:function(){return this.contents.length}}});var stream_ops={};var keys=Object.keys(node.stream_ops);keys.forEach(function(key){var fn=node.stream_ops[key];stream_ops[key]=function forceLoadLazyFile(){if(!FS.forceLoadFile(node)){throw new FS.ErrnoError(29)}return fn.apply(null,arguments)}});stream_ops.read=function stream_ops_read(stream,buffer,offset,length,position){if(!FS.forceLoadFile(node)){throw new FS.ErrnoError(29)}var contents=stream.node.contents;if(position>=contents.length)return 0;var size=Math.min(contents.length-position,length);if(contents.slice){for(var i=0;i<size;i++){buffer[offset+i]=contents[position+i]}}else{for(var i=0;i<size;i++){buffer[offset+i]=contents.get(position+i)}}return size};node.stream_ops=stream_ops;return node},createPreloadedFile:function(parent,name,url,canRead,canWrite,onload,onerror,dontCreateFile,canOwn,preFinish){Browser.init();var fullname=name?PATH_FS.resolve(PATH.join2(parent,name)):parent;var dep=getUniqueRunDependency("cp "+fullname);function processData(byteArray){function finish(byteArray){if(preFinish)preFinish();if(!dontCreateFile){FS.createDataFile(parent,name,byteArray,canRead,canWrite,canOwn)}if(onload)onload();removeRunDependency(dep)}var handled=false;Module["preloadPlugins"].forEach(function(plugin){if(handled)return;if(plugin["canHandle"](fullname)){plugin["handle"](byteArray,fullname,finish,function(){if(onerror)onerror();removeRunDependency(dep)});handled=true}});if(!handled)finish(byteArray)}addRunDependency(dep);if(typeof url=="string"){Browser.asyncLoad(url,function(byteArray){processData(byteArray)},onerror)}else{processData(url)}},indexedDB:function(){return window.indexedDB||window.mozIndexedDB||window.webkitIndexedDB||window.msIndexedDB},DB_NAME:function(){return"EM_FS_"+window.location.pathname},DB_VERSION:20,DB_STORE_NAME:"FILE_DATA",saveFilesToDB:function(paths,onload,onerror){onload=onload||function(){};onerror=onerror||function(){};var indexedDB=FS.indexedDB();try{var openRequest=indexedDB.open(FS.DB_NAME(),FS.DB_VERSION)}catch(e){return onerror(e)}openRequest.onupgradeneeded=function openRequest_onupgradeneeded(){out("creating db");var db=openRequest.result;db.createObjectStore(FS.DB_STORE_NAME)};openRequest.onsuccess=function openRequest_onsuccess(){var db=openRequest.result;var transaction=db.transaction([FS.DB_STORE_NAME],"readwrite");var files=transaction.objectStore(FS.DB_STORE_NAME);var ok=0,fail=0,total=paths.length;function finish(){if(fail==0)onload();else onerror()}paths.forEach(function(path){var putRequest=files.put(FS.analyzePath(path).object.contents,path);putRequest.onsuccess=function putRequest_onsuccess(){ok++;if(ok+fail==total)finish()};putRequest.onerror=function putRequest_onerror(){fail++;if(ok+fail==total)finish()}});transaction.onerror=onerror};openRequest.onerror=onerror},loadFilesFromDB:function(paths,onload,onerror){onload=onload||function(){};onerror=onerror||function(){};var indexedDB=FS.indexedDB();try{var openRequest=indexedDB.open(FS.DB_NAME(),FS.DB_VERSION)}catch(e){return onerror(e)}openRequest.onupgradeneeded=onerror;openRequest.onsuccess=function openRequest_onsuccess(){var db=openRequest.result;try{var transaction=db.transaction([FS.DB_STORE_NAME],"readonly")}catch(e){onerror(e);return}var files=transaction.objectStore(FS.DB_STORE_NAME);var ok=0,fail=0,total=paths.length;function finish(){if(fail==0)onload();else onerror()}paths.forEach(function(path){var getRequest=files.get(path);getRequest.onsuccess=function getRequest_onsuccess(){if(FS.analyzePath(path).exists){FS.unlink(path)}FS.createDataFile(PATH.dirname(path),PATH.basename(path),getRequest.result,true,true,true);ok++;if(ok+fail==total)finish()};getRequest.onerror=function getRequest_onerror(){fail++;if(ok+fail==total)finish()}});transaction.onerror=onerror};openRequest.onerror=onerror}};var SYSCALLS={mappings:{},DEFAULT_POLLMASK:5,umask:511,calculateAt:function(dirfd,path){if(path[0]!=="/"){var dir;if(dirfd===-100){dir=FS.cwd()}else{var dirstream=FS.getStream(dirfd);if(!dirstream)throw new FS.ErrnoError(8);dir=dirstream.path}path=PATH.join2(dir,path)}return path},doStat:function(func,path,buf){try{var stat=func(path)}catch(e){if(e&&e.node&&PATH.normalize(path)!==PATH.normalize(FS.getPath(e.node))){return-54}throw e}HEAP32[buf>>2]=stat.dev;HEAP32[buf+4>>2]=0;HEAP32[buf+8>>2]=stat.ino;HEAP32[buf+12>>2]=stat.mode;HEAP32[buf+16>>2]=stat.nlink;HEAP32[buf+20>>2]=stat.uid;HEAP32[buf+24>>2]=stat.gid;HEAP32[buf+28>>2]=stat.rdev;HEAP32[buf+32>>2]=0;tempI64=[stat.size>>>0,(tempDouble=stat.size,+Math_abs(tempDouble)>=1?tempDouble>0?(Math_min(+Math_floor(tempDouble/4294967296),4294967295)|0)>>>0:~~+Math_ceil((tempDouble-+(~~tempDouble>>>0))/4294967296)>>>0:0)],HEAP32[buf+40>>2]=tempI64[0],HEAP32[buf+44>>2]=tempI64[1];HEAP32[buf+48>>2]=4096;HEAP32[buf+52>>2]=stat.blocks;HEAP32[buf+56>>2]=stat.atime.getTime()/1e3|0;HEAP32[buf+60>>2]=0;HEAP32[buf+64>>2]=stat.mtime.getTime()/1e3|0;HEAP32[buf+68>>2]=0;HEAP32[buf+72>>2]=stat.ctime.getTime()/1e3|0;HEAP32[buf+76>>2]=0;tempI64=[stat.ino>>>0,(tempDouble=stat.ino,+Math_abs(tempDouble)>=1?tempDouble>0?(Math_min(+Math_floor(tempDouble/4294967296),4294967295)|0)>>>0:~~+Math_ceil((tempDouble-+(~~tempDouble>>>0))/4294967296)>>>0:0)],HEAP32[buf+80>>2]=tempI64[0],HEAP32[buf+84>>2]=tempI64[1];return 0},doMsync:function(addr,stream,len,flags,offset){var buffer=HEAPU8.slice(addr,addr+len);FS.msync(stream,buffer,offset,len,flags)},doMkdir:function(path,mode){path=PATH.normalize(path);if(path[path.length-1]==="/")path=path.substr(0,path.length-1);FS.mkdir(path,mode,0);return 0},doMknod:function(path,mode,dev){switch(mode&61440){case 32768:case 8192:case 24576:case 4096:case 49152:break;default:return-28}FS.mknod(path,mode,dev);return 0},doReadlink:function(path,buf,bufsize){if(bufsize<=0)return-28;var ret=FS.readlink(path);var len=Math.min(bufsize,lengthBytesUTF8(ret));var endChar=HEAP8[buf+len];stringToUTF8(ret,buf,bufsize+1);HEAP8[buf+len]=endChar;return len},doAccess:function(path,amode){if(amode&~7){return-28}var node;var lookup=FS.lookupPath(path,{follow:true});node=lookup.node;if(!node){return-44}var perms="";if(amode&4)perms+="r";if(amode&2)perms+="w";if(amode&1)perms+="x";if(perms&&FS.nodePermissions(node,perms)){return-2}return 0},doDup:function(path,flags,suggestFD){var suggest=FS.getStream(suggestFD);if(suggest)FS.close(suggest);return FS.open(path,flags,0,suggestFD,suggestFD).fd},doReadv:function(stream,iov,iovcnt,offset){var ret=0;for(var i=0;i<iovcnt;i++){var ptr=HEAP32[iov+i*8>>2];var len=HEAP32[iov+(i*8+4)>>2];var curr=FS.read(stream,HEAP8,ptr,len,offset);if(curr<0)return-1;ret+=curr;if(curr<len)break}return ret},doWritev:function(stream,iov,iovcnt,offset){var ret=0;for(var i=0;i<iovcnt;i++){var ptr=HEAP32[iov+i*8>>2];var len=HEAP32[iov+(i*8+4)>>2];var curr=FS.write(stream,HEAP8,ptr,len,offset);if(curr<0)return-1;ret+=curr}return ret},varargs:undefined,get:function(){SYSCALLS.varargs+=4;var ret=HEAP32[SYSCALLS.varargs-4>>2];return ret},getStr:function(ptr){var ret=UTF8ToString(ptr);return ret},getStreamFromFD:function(fd){var stream=FS.getStream(fd);if(!stream)throw new FS.ErrnoError(8);return stream},get64:function(low,high){return low}};function _fd_close(fd){try{var stream=SYSCALLS.getStreamFromFD(fd);FS.close(stream);return 0}catch(e){if(typeof FS==="undefined"||!(e instanceof FS.ErrnoError))abort(e);return e.errno}}function _fd_read(fd,iov,iovcnt,pnum){try{var stream=SYSCALLS.getStreamFromFD(fd);var num=SYSCALLS.doReadv(stream,iov,iovcnt);HEAP32[pnum>>2]=num;return 0}catch(e){if(typeof FS==="undefined"||!(e instanceof FS.ErrnoError))abort(e);return e.errno}}function _fd_seek(fd,offset_low,offset_high,whence,newOffset){try{var stream=SYSCALLS.getStreamFromFD(fd);var HIGH_OFFSET=4294967296;var offset=offset_high*HIGH_OFFSET+(offset_low>>>0);var DOUBLE_LIMIT=9007199254740992;if(offset<=-DOUBLE_LIMIT||offset>=DOUBLE_LIMIT){return-61}FS.llseek(stream,offset,whence);tempI64=[stream.position>>>0,(tempDouble=stream.position,+Math_abs(tempDouble)>=1?tempDouble>0?(Math_min(+Math_floor(tempDouble/4294967296),4294967295)|0)>>>0:~~+Math_ceil((tempDouble-+(~~tempDouble>>>0))/4294967296)>>>0:0)],HEAP32[newOffset>>2]=tempI64[0],HEAP32[newOffset+4>>2]=tempI64[1];if(stream.getdents&&offset===0&&whence===0)stream.getdents=null;return 0}catch(e){if(typeof FS==="undefined"||!(e instanceof FS.ErrnoError))abort(e);return e.errno}}function _fd_write(fd,iov,iovcnt,pnum){try{var stream=SYSCALLS.getStreamFromFD(fd);var num=SYSCALLS.doWritev(stream,iov,iovcnt);HEAP32[pnum>>2]=num;return 0}catch(e){if(typeof FS==="undefined"||!(e instanceof FS.ErrnoError))abort(e);return e.errno}}function _round(d){d=+d;return d>=+0?+Math_floor(d+ +.5):+Math_ceil(d-+.5)}var FSNode=function(parent,name,mode,rdev){if(!parent){parent=this}this.parent=parent;this.mount=parent.mount;this.mounted=null;this.id=FS.nextInode++;this.name=name;this.mode=mode;this.node_ops={};this.stream_ops={};this.rdev=rdev};var readMode=292|73;var writeMode=146;Object.defineProperties(FSNode.prototype,{read:{get:function(){return(this.mode&readMode)===readMode},set:function(val){val?this.mode|=readMode:this.mode&=~readMode}},write:{get:function(){return(this.mode&writeMode)===writeMode},set:function(val){val?this.mode|=writeMode:this.mode&=~writeMode}},isFolder:{get:function(){return FS.isDir(this.mode)}},isDevice:{get:function(){return FS.isChrdev(this.mode)}}});FS.FSNode=FSNode;FS.staticInit();function intArrayFromString(stringy,dontAddNull,length){var len=length>0?length:lengthBytesUTF8(stringy)+1;var u8array=new Array(len);var numBytesWritten=stringToUTF8Array(stringy,u8array,0,u8array.length);if(dontAddNull)u8array.length=numBytesWritten;return u8array}var asmLibraryArg={"emscripten_memcpy_big":_emscripten_memcpy_big,"emscripten_resize_heap":_emscripten_resize_heap,"fd_close":_fd_close,"fd_read":_fd_read,"fd_seek":_fd_seek,"fd_write":_fd_write,"memory":wasmMemory,"round":_round,"table":wasmTable};var asm=createWasm();var ___wasm_call_ctors=Module["___wasm_call_ctors"]=function(){return(___wasm_call_ctors=Module["___wasm_call_ctors"]=Module["asm"]["__wasm_call_ctors"]).apply(null,arguments)};var _FLAC__stream_decoder_new=Module["_FLAC__stream_decoder_new"]=function(){return(_FLAC__stream_decoder_new=Module["_FLAC__stream_decoder_new"]=Module["asm"]["FLAC__stream_decoder_new"]).apply(null,arguments)};var _FLAC__stream_decoder_delete=Module["_FLAC__stream_decoder_delete"]=function(){return(_FLAC__stream_decoder_delete=Module["_FLAC__stream_decoder_delete"]=Module["asm"]["FLAC__stream_decoder_delete"]).apply(null,arguments)};var _FLAC__stream_decoder_finish=Module["_FLAC__stream_decoder_finish"]=function(){return(_FLAC__stream_decoder_finish=Module["_FLAC__stream_decoder_finish"]=Module["asm"]["FLAC__stream_decoder_finish"]).apply(null,arguments)};var _FLAC__stream_decoder_init_stream=Module["_FLAC__stream_decoder_init_stream"]=function(){return(_FLAC__stream_decoder_init_stream=Module["_FLAC__stream_decoder_init_stream"]=Module["asm"]["FLAC__stream_decoder_init_stream"]).apply(null,arguments)};var _FLAC__stream_decoder_reset=Module["_FLAC__stream_decoder_reset"]=function(){return(_FLAC__stream_decoder_reset=Module["_FLAC__stream_decoder_reset"]=Module["asm"]["FLAC__stream_decoder_reset"]).apply(null,arguments)};var _FLAC__stream_decoder_init_ogg_stream=Module["_FLAC__stream_decoder_init_ogg_stream"]=function(){return(_FLAC__stream_decoder_init_ogg_stream=Module["_FLAC__stream_decoder_init_ogg_stream"]=Module["asm"]["FLAC__stream_decoder_init_ogg_stream"]).apply(null,arguments)};var _FLAC__stream_decoder_set_ogg_serial_number=Module["_FLAC__stream_decoder_set_ogg_serial_number"]=function(){return(_FLAC__stream_decoder_set_ogg_serial_number=Module["_FLAC__stream_decoder_set_ogg_serial_number"]=Module["asm"]["FLAC__stream_decoder_set_ogg_serial_number"]).apply(null,arguments)};var _FLAC__stream_decoder_set_md5_checking=Module["_FLAC__stream_decoder_set_md5_checking"]=function(){return(_FLAC__stream_decoder_set_md5_checking=Module["_FLAC__stream_decoder_set_md5_checking"]=Module["asm"]["FLAC__stream_decoder_set_md5_checking"]).apply(null,arguments)};var _FLAC__stream_decoder_set_metadata_respond=Module["_FLAC__stream_decoder_set_metadata_respond"]=function(){return(_FLAC__stream_decoder_set_metadata_respond=Module["_FLAC__stream_decoder_set_metadata_respond"]=Module["asm"]["FLAC__stream_decoder_set_metadata_respond"]).apply(null,arguments)};var _FLAC__stream_decoder_set_metadata_respond_application=Module["_FLAC__stream_decoder_set_metadata_respond_application"]=function(){return(_FLAC__stream_decoder_set_metadata_respond_application=Module["_FLAC__stream_decoder_set_metadata_respond_application"]=Module["asm"]["FLAC__stream_decoder_set_metadata_respond_application"]).apply(null,arguments)};var _FLAC__stream_decoder_set_metadata_respond_all=Module["_FLAC__stream_decoder_set_metadata_respond_all"]=function(){return(_FLAC__stream_decoder_set_metadata_respond_all=Module["_FLAC__stream_decoder_set_metadata_respond_all"]=Module["asm"]["FLAC__stream_decoder_set_metadata_respond_all"]).apply(null,arguments)};var _FLAC__stream_decoder_set_metadata_ignore=Module["_FLAC__stream_decoder_set_metadata_ignore"]=function(){return(_FLAC__stream_decoder_set_metadata_ignore=Module["_FLAC__stream_decoder_set_metadata_ignore"]=Module["asm"]["FLAC__stream_decoder_set_metadata_ignore"]).apply(null,arguments)};var _FLAC__stream_decoder_set_metadata_ignore_application=Module["_FLAC__stream_decoder_set_metadata_ignore_application"]=function(){return(_FLAC__stream_decoder_set_metadata_ignore_application=Module["_FLAC__stream_decoder_set_metadata_ignore_application"]=Module["asm"]["FLAC__stream_decoder_set_metadata_ignore_application"]).apply(null,arguments)};var _FLAC__stream_decoder_set_metadata_ignore_all=Module["_FLAC__stream_decoder_set_metadata_ignore_all"]=function(){return(_FLAC__stream_decoder_set_metadata_ignore_all=Module["_FLAC__stream_decoder_set_metadata_ignore_all"]=Module["asm"]["FLAC__stream_decoder_set_metadata_ignore_all"]).apply(null,arguments)};var _FLAC__stream_decoder_get_state=Module["_FLAC__stream_decoder_get_state"]=function(){return(_FLAC__stream_decoder_get_state=Module["_FLAC__stream_decoder_get_state"]=Module["asm"]["FLAC__stream_decoder_get_state"]).apply(null,arguments)};var _FLAC__stream_decoder_get_md5_checking=Module["_FLAC__stream_decoder_get_md5_checking"]=function(){return(_FLAC__stream_decoder_get_md5_checking=Module["_FLAC__stream_decoder_get_md5_checking"]=Module["asm"]["FLAC__stream_decoder_get_md5_checking"]).apply(null,arguments)};var _FLAC__stream_decoder_process_single=Module["_FLAC__stream_decoder_process_single"]=function(){return(_FLAC__stream_decoder_process_single=Module["_FLAC__stream_decoder_process_single"]=Module["asm"]["FLAC__stream_decoder_process_single"]).apply(null,arguments)};var _FLAC__stream_decoder_process_until_end_of_metadata=Module["_FLAC__stream_decoder_process_until_end_of_metadata"]=function(){return(_FLAC__stream_decoder_process_until_end_of_metadata=Module["_FLAC__stream_decoder_process_until_end_of_metadata"]=Module["asm"]["FLAC__stream_decoder_process_until_end_of_metadata"]).apply(null,arguments)};var _FLAC__stream_decoder_process_until_end_of_stream=Module["_FLAC__stream_decoder_process_until_end_of_stream"]=function(){return(_FLAC__stream_decoder_process_until_end_of_stream=Module["_FLAC__stream_decoder_process_until_end_of_stream"]=Module["asm"]["FLAC__stream_decoder_process_until_end_of_stream"]).apply(null,arguments)};var _FLAC__stream_encoder_new=Module["_FLAC__stream_encoder_new"]=function(){return(_FLAC__stream_encoder_new=Module["_FLAC__stream_encoder_new"]=Module["asm"]["FLAC__stream_encoder_new"]).apply(null,arguments)};var _FLAC__stream_encoder_delete=Module["_FLAC__stream_encoder_delete"]=function(){return(_FLAC__stream_encoder_delete=Module["_FLAC__stream_encoder_delete"]=Module["asm"]["FLAC__stream_encoder_delete"]).apply(null,arguments)};var _FLAC__stream_encoder_finish=Module["_FLAC__stream_encoder_finish"]=function(){return(_FLAC__stream_encoder_finish=Module["_FLAC__stream_encoder_finish"]=Module["asm"]["FLAC__stream_encoder_finish"]).apply(null,arguments)};var _FLAC__stream_encoder_init_stream=Module["_FLAC__stream_encoder_init_stream"]=function(){return(_FLAC__stream_encoder_init_stream=Module["_FLAC__stream_encoder_init_stream"]=Module["asm"]["FLAC__stream_encoder_init_stream"]).apply(null,arguments)};var _FLAC__stream_encoder_init_ogg_stream=Module["_FLAC__stream_encoder_init_ogg_stream"]=function(){return(_FLAC__stream_encoder_init_ogg_stream=Module["_FLAC__stream_encoder_init_ogg_stream"]=Module["asm"]["FLAC__stream_encoder_init_ogg_stream"]).apply(null,arguments)};var _FLAC__stream_encoder_set_ogg_serial_number=Module["_FLAC__stream_encoder_set_ogg_serial_number"]=function(){return(_FLAC__stream_encoder_set_ogg_serial_number=Module["_FLAC__stream_encoder_set_ogg_serial_number"]=Module["asm"]["FLAC__stream_encoder_set_ogg_serial_number"]).apply(null,arguments)};var _FLAC__stream_encoder_set_verify=Module["_FLAC__stream_encoder_set_verify"]=function(){return(_FLAC__stream_encoder_set_verify=Module["_FLAC__stream_encoder_set_verify"]=Module["asm"]["FLAC__stream_encoder_set_verify"]).apply(null,arguments)};var _FLAC__stream_encoder_set_channels=Module["_FLAC__stream_encoder_set_channels"]=function(){return(_FLAC__stream_encoder_set_channels=Module["_FLAC__stream_encoder_set_channels"]=Module["asm"]["FLAC__stream_encoder_set_channels"]).apply(null,arguments)};var _FLAC__stream_encoder_set_bits_per_sample=Module["_FLAC__stream_encoder_set_bits_per_sample"]=function(){return(_FLAC__stream_encoder_set_bits_per_sample=Module["_FLAC__stream_encoder_set_bits_per_sample"]=Module["asm"]["FLAC__stream_encoder_set_bits_per_sample"]).apply(null,arguments)};var _FLAC__stream_encoder_set_sample_rate=Module["_FLAC__stream_encoder_set_sample_rate"]=function(){return(_FLAC__stream_encoder_set_sample_rate=Module["_FLAC__stream_encoder_set_sample_rate"]=Module["asm"]["FLAC__stream_encoder_set_sample_rate"]).apply(null,arguments)};var _FLAC__stream_encoder_set_compression_level=Module["_FLAC__stream_encoder_set_compression_level"]=function(){return(_FLAC__stream_encoder_set_compression_level=Module["_FLAC__stream_encoder_set_compression_level"]=Module["asm"]["FLAC__stream_encoder_set_compression_level"]).apply(null,arguments)};var _FLAC__stream_encoder_set_blocksize=Module["_FLAC__stream_encoder_set_blocksize"]=function(){return(_FLAC__stream_encoder_set_blocksize=Module["_FLAC__stream_encoder_set_blocksize"]=Module["asm"]["FLAC__stream_encoder_set_blocksize"]).apply(null,arguments)};var _FLAC__stream_encoder_set_total_samples_estimate=Module["_FLAC__stream_encoder_set_total_samples_estimate"]=function(){return(_FLAC__stream_encoder_set_total_samples_estimate=Module["_FLAC__stream_encoder_set_total_samples_estimate"]=Module["asm"]["FLAC__stream_encoder_set_total_samples_estimate"]).apply(null,arguments)};var _FLAC__stream_encoder_set_metadata=Module["_FLAC__stream_encoder_set_metadata"]=function(){return(_FLAC__stream_encoder_set_metadata=Module["_FLAC__stream_encoder_set_metadata"]=Module["asm"]["FLAC__stream_encoder_set_metadata"]).apply(null,arguments)};var _FLAC__stream_encoder_get_state=Module["_FLAC__stream_encoder_get_state"]=function(){return(_FLAC__stream_encoder_get_state=Module["_FLAC__stream_encoder_get_state"]=Module["asm"]["FLAC__stream_encoder_get_state"]).apply(null,arguments)};var _FLAC__stream_encoder_get_verify_decoder_state=Module["_FLAC__stream_encoder_get_verify_decoder_state"]=function(){return(_FLAC__stream_encoder_get_verify_decoder_state=Module["_FLAC__stream_encoder_get_verify_decoder_state"]=Module["asm"]["FLAC__stream_encoder_get_verify_decoder_state"]).apply(null,arguments)};var _FLAC__stream_encoder_get_verify=Module["_FLAC__stream_encoder_get_verify"]=function(){return(_FLAC__stream_encoder_get_verify=Module["_FLAC__stream_encoder_get_verify"]=Module["asm"]["FLAC__stream_encoder_get_verify"]).apply(null,arguments)};var _FLAC__stream_encoder_process=Module["_FLAC__stream_encoder_process"]=function(){return(_FLAC__stream_encoder_process=Module["_FLAC__stream_encoder_process"]=Module["asm"]["FLAC__stream_encoder_process"]).apply(null,arguments)};var _FLAC__stream_encoder_process_interleaved=Module["_FLAC__stream_encoder_process_interleaved"]=function(){return(_FLAC__stream_encoder_process_interleaved=Module["_FLAC__stream_encoder_process_interleaved"]=Module["asm"]["FLAC__stream_encoder_process_interleaved"]).apply(null,arguments)};var ___errno_location=Module["___errno_location"]=function(){return(___errno_location=Module["___errno_location"]=Module["asm"]["__errno_location"]).apply(null,arguments)};var stackSave=Module["stackSave"]=function(){return(stackSave=Module["stackSave"]=Module["asm"]["stackSave"]).apply(null,arguments)};var stackRestore=Module["stackRestore"]=function(){return(stackRestore=Module["stackRestore"]=Module["asm"]["stackRestore"]).apply(null,arguments)};var stackAlloc=Module["stackAlloc"]=function(){return(stackAlloc=Module["stackAlloc"]=Module["asm"]["stackAlloc"]).apply(null,arguments)};var _malloc=Module["_malloc"]=function(){return(_malloc=Module["_malloc"]=Module["asm"]["malloc"]).apply(null,arguments)};var _free=Module["_free"]=function(){return(_free=Module["_free"]=Module["asm"]["free"]).apply(null,arguments)};var __growWasmMemory=Module["__growWasmMemory"]=function(){return(__growWasmMemory=Module["__growWasmMemory"]=Module["asm"]["__growWasmMemory"]).apply(null,arguments)};Module["ccall"]=ccall;Module["cwrap"]=cwrap;Module["setValue"]=setValue;Module["getValue"]=getValue;if(memoryInitializer){if(!isDataURI(memoryInitializer)){memoryInitializer=locateFile(memoryInitializer)}if(ENVIRONMENT_IS_NODE||ENVIRONMENT_IS_SHELL){var data=readBinary(memoryInitializer);HEAPU8.set(data,GLOBAL_BASE)}else{addRunDependency("memory initializer");var applyMemoryInitializer=function(data){if(data.byteLength)data=new Uint8Array(data);HEAPU8.set(data,GLOBAL_BASE);if(Module["memoryInitializerRequest"])delete Module["memoryInitializerRequest"].response;removeRunDependency("memory initializer")};var doBrowserLoad=function(){readAsync(memoryInitializer,applyMemoryInitializer,function(){var e=new Error("could not load memory initializer "+memoryInitializer);throw e})};if(Module["memoryInitializerRequest"]){var useRequest=function(){var request=Module["memoryInitializerRequest"];var response=request.response;if(request.status!==200&&request.status!==0){console.warn("a problem seems to have happened with Module.memoryInitializerRequest, status: "+request.status+", retrying "+memoryInitializer);doBrowserLoad();return}applyMemoryInitializer(response)};if(Module["memoryInitializerRequest"].response){setTimeout(useRequest,0)}else{Module["memoryInitializerRequest"].addEventListener("load",useRequest)}}else{doBrowserLoad()}}}var calledRun;dependenciesFulfilled=function runCaller(){if(!calledRun)run();if(!calledRun)dependenciesFulfilled=runCaller};function run(args){args=args||arguments_;if(runDependencies>0){return}preRun();if(runDependencies>0)return;function doRun(){if(calledRun)return;calledRun=true;Module["calledRun"]=true;if(ABORT)return;initRuntime();preMain();if(Module["onRuntimeInitialized"])Module["onRuntimeInitialized"]();postRun()}if(Module["setStatus"]){Module["setStatus"]("Running...");setTimeout(function(){setTimeout(function(){Module["setStatus"]("")},1);doRun()},1)}else{doRun()}}Module["run"]=run;if(Module["preInit"]){if(typeof Module["preInit"]=="function")Module["preInit"]=[Module["preInit"]];while(Module["preInit"].length>0){Module["preInit"].pop()()}}noExitRuntime=true;run();function _readStreamInfo(p_streaminfo){var min_blocksize=Module.getValue(p_streaminfo,"i32");var max_blocksize=Module.getValue(p_streaminfo+4,"i32");var min_framesize=Module.getValue(p_streaminfo+8,"i32");var max_framesize=Module.getValue(p_streaminfo+12,"i32");var sample_rate=Module.getValue(p_streaminfo+16,"i32");var channels=Module.getValue(p_streaminfo+20,"i32");var bits_per_sample=Module.getValue(p_streaminfo+24,"i32");var total_samples=Module.getValue(p_streaminfo+32,"i64");var md5sum=_readMd5(p_streaminfo+40);return{min_blocksize:min_blocksize,max_blocksize:max_blocksize,min_framesize:min_framesize,max_framesize:max_framesize,sampleRate:sample_rate,channels:channels,bitsPerSample:bits_per_sample,total_samples:total_samples,md5sum:md5sum}}function _readMd5(p_md5){var sb=[],v,str;for(var i=0,len=16;i<len;++i){v=Module.getValue(p_md5+i,"i8");if(v<0)v=256+v;str=v.toString(16);if(str.length<2)str="0"+str;sb.push(str)}return sb.join("")}function _readFrameHdr(p_frame,enc_opt){var blocksize=Module.getValue(p_frame,"i32");var sample_rate=Module.getValue(p_frame+4,"i32");var channels=Module.getValue(p_frame+8,"i32");var channel_assignment=Module.getValue(p_frame+12,"i32");var bits_per_sample=Module.getValue(p_frame+16,"i32");var number_type=Module.getValue(p_frame+20,"i32");var frame_number=Module.getValue(p_frame+24,"i32");var sample_number=Module.getValue(p_frame+24,"i64");var number=number_type===0?frame_number:sample_number;var numberType=number_type===0?"frames":"samples";var crc=Module.getValue(p_frame+36,"i8");var subframes;if(enc_opt&&enc_opt.analyseSubframes){var subOffset={offset:40};subframes=[];for(var i=0;i<channels;++i){subframes.push(_readSubFrameHdr(p_frame,subOffset,blocksize,enc_opt))}}return{blocksize:blocksize,sampleRate:sample_rate,channels:channels,channelAssignment:channel_assignment,bitsPerSample:bits_per_sample,number:number,numberType:numberType,crc:crc,subframes:subframes}}function _readSubFrameHdr(p_subframe,subOffset,block_size,enc_opt){var type=Module.getValue(p_subframe+subOffset.offset,"i32");subOffset.offset+=4;var data;switch(type){case 0:data={value:Module.getValue(p_subframe+subOffset.offset,"i32")};subOffset.offset+=284;break;case 1:data=Module.getValue(p_subframe+subOffset.offset,"i32");subOffset.offset+=284;break;case 2:data=_readSubFrameHdrFixedData(p_subframe,subOffset,block_size,false,enc_opt);break;case 3:data=_readSubFrameHdrFixedData(p_subframe,subOffset,block_size,true,enc_opt);break}var offset=subOffset.offset;var wasted_bits=Module.getValue(p_subframe+offset,"i32");subOffset.offset+=4;return{type:type,data:data,wastedBits:wasted_bits}}function _readSubFrameHdrFixedData(p_subframe_data,subOffset,block_size,is_lpc,enc_opt){var offset=subOffset.offset;var data={order:-1,contents:{parameters:[],rawBits:[]}};var entropyType=Module.getValue(p_subframe_data,"i32");offset+=4;var entropyOrder=Module.getValue(p_subframe_data+offset,"i32");data.order=entropyOrder;offset+=4;var partitions=1<<entropyOrder,params=data.contents.parameters,raws=data.contents.rawBits;var ppart=Module.getValue(p_subframe_data+offset,"i32");var pparams=Module.getValue(ppart,"i32");var praw=Module.getValue(ppart+4,"i32");data.contents.capacityByOrder=Module.getValue(ppart+8,"i32");for(var i=0;i<partitions;++i){params.push(Module.getValue(pparams+i*4,"i32"));raws.push(Module.getValue(praw+i*4,"i32"))}offset+=4;var order=Module.getValue(p_subframe_data+offset,"i32");offset+=4;var warmup=[],res;if(is_lpc){var qlp_coeff_precision=Module.getValue(p_subframe_data+offset,"i32");offset+=4;var quantization_level=Module.getValue(p_subframe_data+offset,"i32");offset+=4;var qlp_coeff=[];for(var i=0;i<order;++i){qlp_coeff.push(Module.getValue(p_subframe_data+offset,"i32"));offset+=4}data.qlp_coeff=qlp_coeff;data.qlp_coeff_precision=qlp_coeff_precision;data.quantization_level=quantization_level;offset=subOffset.offset+152;offset=_readSubFrameHdrWarmup(p_subframe_data,offset,warmup,order);if(enc_opt&&enc_opt.analyseResiduals){offset=subOffset.offset+280;res=_readSubFrameHdrResidual(p_subframe_data+offset,block_size,order)}}else{offset=_readSubFrameHdrWarmup(p_subframe_data,offset,warmup,order);offset=subOffset.offset+32;if(enc_opt&&enc_opt.analyseResiduals){res=_readSubFrameHdrResidual(p_subframe_data+offset,block_size,order)}}subOffset.offset+=284;return{partition:{type:entropyType,data:data},order:order,warmup:warmup,residual:res}}function _readSubFrameHdrWarmup(p_subframe_data,offset,warmup,order){for(var i=0;i<order;++i){warmup.push(Module.getValue(p_subframe_data+offset,"i32"));offset+=4}return offset}function _readSubFrameHdrResidual(p_subframe_data_res,block_size,order){var pres=Module.getValue(p_subframe_data_res,"i32");var res=[];for(var i=0,size=block_size-order;i<size;++i){res.push(Module.getValue(pres+i*4,"i32"))}return res}function _readConstChar(ptr,length,sb){sb.splice(0);var ch;for(var i=0;i<length;++i){ch=Module.getValue(ptr+i,"i8");if(ch===0){break}sb.push(String.fromCodePoint(ch))}return sb.join("")}function _readNullTerminatedChar(ptr,sb){sb.splice(0);var ch=1,i=0;while(ch>0){ch=Module.getValue(ptr+i++,"i8");if(ch===0){break}sb.push(String.fromCodePoint(ch))}return sb.join("")}function _readPaddingMetadata(p_padding_metadata){return{dummy:Module.getValue(p_padding_metadata,"i32")}}function _readSeekTableMetadata(p_seek_table_metadata){var num_points=Module.getValue(p_seek_table_metadata,"i32");var ptrPoints=Module.getValue(p_seek_table_metadata+4,"i32");var points=[];for(var i=0;i<num_points;++i){points.push({sample_number:Module.getValue(ptrPoints+i*24,"i64"),stream_offset:Module.getValue(ptrPoints+i*24+8,"i64"),frame_samples:Module.getValue(ptrPoints+i*24+16,"i32")})}return{num_points:num_points,points:points}}function _readVorbisComment(p_vorbiscomment){var length=Module.getValue(p_vorbiscomment,"i32");var entry=Module.getValue(p_vorbiscomment+4,"i32");var sb=[];var strEntry=_readConstChar(entry,length,sb);var num_comments=Module.getValue(p_vorbiscomment+8,"i32");var comments=[],clen,centry;var pc=Module.getValue(p_vorbiscomment+12,"i32");for(var i=0;i<num_comments;++i){clen=Module.getValue(pc+i*8,"i32");if(clen===0){continue}centry=Module.getValue(pc+i*8+4,"i32");comments.push(_readConstChar(centry,clen,sb))}return{vendor_string:strEntry,num_comments:num_comments,comments:comments}}function _readCueSheetMetadata(p_cue_sheet){var sb=[];var media_catalog_number=_readConstChar(p_cue_sheet,129,sb);var lead_in=Module.getValue(p_cue_sheet+136,"i64");var is_cd=Module.getValue(p_cue_sheet+144,"i8");var num_tracks=Module.getValue(p_cue_sheet+148,"i32");var ptrTrack=Module.getValue(p_cue_sheet+152,"i32");var tracks=[],trackOffset=ptrTrack;if(ptrTrack!==0){for(var i=0;i<num_tracks;++i){var tr=_readCueSheetMetadata_track(trackOffset,sb);tracks.push(tr);trackOffset+=32}}return{media_catalog_number:media_catalog_number,lead_in:lead_in,is_cd:is_cd,num_tracks:num_tracks,tracks:tracks}}function _readCueSheetMetadata_track(p_cue_sheet_track,sb){var typePremph=Module.getValue(p_cue_sheet_track+22,"i8");var num_indices=Module.getValue(p_cue_sheet_track+23,"i8");var indices=[];var track={offset:Module.getValue(p_cue_sheet_track,"i64"),number:Module.getValue(p_cue_sheet_track+8,"i8")&255,isrc:_readConstChar(p_cue_sheet_track+9,13,sb),type:typePremph&1?"NON_AUDIO":"AUDIO",pre_emphasis:!!(typePremph&2),num_indices:num_indices,indices:indices};var idx;if(num_indices>0){idx=Module.getValue(p_cue_sheet_track+24,"i32");for(var i=0;i<num_indices;++i){indices.push({offset:Module.getValue(idx+i*16,"i64"),number:Module.getValue(idx+i*16+8,"i8")})}}return track}function _readPictureMetadata(p_picture_metadata){var type=Module.getValue(p_picture_metadata,"i32");var mime=Module.getValue(p_picture_metadata+4,"i32");var sb=[];var mime_type=_readNullTerminatedChar(mime,sb);var desc=Module.getValue(p_picture_metadata+8,"i32");var description=_readNullTerminatedChar(desc,sb);var width=Module.getValue(p_picture_metadata+12,"i32");var height=Module.getValue(p_picture_metadata+16,"i32");var depth=Module.getValue(p_picture_metadata+20,"i32");var colors=Module.getValue(p_picture_metadata+24,"i32");var data_length=Module.getValue(p_picture_metadata+28,"i32");var data=Module.getValue(p_picture_metadata+32,"i32");var buffer=Uint8Array.from(Module.HEAPU8.subarray(data,data+data_length));return{type:type,mime_type:mime_type,description:description,width:width,height:height,depth:depth,colors:colors,data_length:data_length,data:buffer}}function __fix_write_buffer(heapOffset,newBuffer,applyFix){var dv=new DataView(newBuffer.buffer);var targetSize=newBuffer.length;var increase=!applyFix?1:2;var buffer=HEAPU8.subarray(heapOffset,heapOffset+targetSize*increase);var jump,isPrint;for(var i=0,j=0,size=buffer.length;i<size&&j<targetSize;++i,++j){if(i===size-1&&j<targetSize-1){buffer=HEAPU8.subarray(heapOffset,size+targetSize);size=buffer.length}if(applyFix&&(buffer[i]===0||buffer[i]===255)){jump=0;isPrint=true;if(i+1<size&&buffer[i]===buffer[i+1]){++jump;if(i+2<size){if(buffer[i]===buffer[i+2]){++jump}else{isPrint=false}}}if(isPrint){dv.setUint8(j,buffer[i]);if(jump===2&&i+3<size&&buffer[i]===buffer[i+3]){++jump;dv.setUint8(++j,buffer[i])}}else{--j}i+=jump}else{dv.setUint8(j,buffer[i])}}}var FLAC__STREAM_DECODER_READ_STATUS_CONTINUE=0;var FLAC__STREAM_DECODER_READ_STATUS_END_OF_STREAM=1;var FLAC__STREAM_DECODER_READ_STATUS_ABORT=2;var FLAC__STREAM_DECODER_WRITE_STATUS_CONTINUE=0;var FLAC__STREAM_DECODER_WRITE_STATUS_ABORT=1;var FLAC__STREAM_DECODER_INIT_STATUS_INVALID_CALLBACKS=2;var FLAC__STREAM_ENCODER_INIT_STATUS_INVALID_CALLBACKS=3;var FLAC__STREAM_ENCODER_WRITE_STATUS_OK=0;var FLAC__STREAM_ENCODER_WRITE_STATUS_FATAL_ERROR=1;var coders={};function getCallback(p_coder,func_type){if(coders[p_coder]){return coders[p_coder][func_type]}}function setCallback(p_coder,func_type,callback){if(!coders[p_coder]){coders[p_coder]={}}coders[p_coder][func_type]=callback}function _getOptions(p_coder){if(coders[p_coder]){return coders[p_coder]["options"]}}function _setOptions(p_coder,options){if(!coders[p_coder]){coders[p_coder]={}}coders[p_coder]["options"]=options}var enc_write_fn_ptr=addFunction(function(p_encoder,buffer,bytes,samples,current_frame,p_client_data){var retdata=new Uint8Array(bytes);retdata.set(HEAPU8.subarray(buffer,buffer+bytes));var write_callback_fn=getCallback(p_encoder,"write");try{write_callback_fn(retdata,bytes,samples,current_frame,p_client_data)}catch(err){console.error(err);return FLAC__STREAM_ENCODER_WRITE_STATUS_FATAL_ERROR}return FLAC__STREAM_ENCODER_WRITE_STATUS_OK},"iiiiiii");var dec_read_fn_ptr=addFunction(function(p_decoder,buffer,bytes,p_client_data){var len=Module.getValue(bytes,"i32");if(len===0){return FLAC__STREAM_DECODER_READ_STATUS_ABORT}var read_callback_fn=getCallback(p_decoder,"read");var readResult=read_callback_fn(len,p_client_data);var readLen=readResult.readDataLength;Module.setValue(bytes,readLen,"i32");if(readResult.error){return FLAC__STREAM_DECODER_READ_STATUS_ABORT}if(readLen===0){return FLAC__STREAM_DECODER_READ_STATUS_END_OF_STREAM}var readBuf=readResult.buffer;var dataHeap=new Uint8Array(Module.HEAPU8.buffer,buffer,readLen);dataHeap.set(new Uint8Array(readBuf));return FLAC__STREAM_DECODER_READ_STATUS_CONTINUE},"iiiii");var dec_write_fn_ptr=addFunction(function(p_decoder,p_frame,p_buffer,p_client_data){var dec_opts=_getOptions(p_decoder);var frameInfo=_readFrameHdr(p_frame,dec_opts);var channels=frameInfo.channels;var block_size=frameInfo.blocksize*(frameInfo.bitsPerSample/8);var isFix=frameInfo.bitsPerSample!==24;var padding=frameInfo.bitsPerSample/8%2;if(padding>0){block_size+=frameInfo.blocksize*padding}var data=[];var bufferOffset,_buffer;for(var i=0;i<channels;++i){bufferOffset=Module.getValue(p_buffer+i*4,"i32");_buffer=new Uint8Array(block_size);__fix_write_buffer(bufferOffset,_buffer,isFix);data.push(_buffer.subarray(0,block_size))}var write_callback_fn=getCallback(p_decoder,"write");var res=write_callback_fn(data,frameInfo);return res!==false?FLAC__STREAM_DECODER_WRITE_STATUS_CONTINUE:FLAC__STREAM_DECODER_WRITE_STATUS_ABORT},"iiiii");var DecoderErrorCode={0:"FLAC__STREAM_DECODER_ERROR_STATUS_LOST_SYNC",1:"FLAC__STREAM_DECODER_ERROR_STATUS_BAD_HEADER",2:"FLAC__STREAM_DECODER_ERROR_STATUS_FRAME_CRC_MISMATCH",3:"FLAC__STREAM_DECODER_ERROR_STATUS_UNPARSEABLE_STREAM"};var dec_error_fn_ptr=addFunction(function(p_decoder,err,p_client_data){var msg=DecoderErrorCode[err]||"FLAC__STREAM_DECODER_ERROR__UNKNOWN__";var error_callback_fn=getCallback(p_decoder,"error");error_callback_fn(err,msg,p_client_data)},"viii");var metadata_fn_ptr=addFunction(function(p_coder,p_metadata,p_client_data){var type=Module.getValue(p_metadata,"i32");var is_last=Module.getValue(p_metadata+4,"i32");var length=Module.getValue(p_metadata+8,"i64");var meta_data={type:type,isLast:is_last,length:length,data:void 0};var metadata_callback_fn=getCallback(p_coder,"metadata");if(type===0){meta_data.data=_readStreamInfo(p_metadata+16);metadata_callback_fn(meta_data.data,meta_data)}else{var data;switch(type){case 1:data=_readPaddingMetadata(p_metadata+16);break;case 2:data=readApplicationMetadata(p_metadata+16);break;case 3:data=_readSeekTableMetadata(p_metadata+16);break;case 4:data=_readVorbisComment(p_metadata+16);break;case 5:data=_readCueSheetMetadata(p_metadata+16);break;case 6:data=_readPictureMetadata(p_metadata+16);break;default:{var cod_opts=_getOptions(p_coder);if(cod_opts&&cod_opts.enableRawMetadata){var buffer=Uint8Array.from(HEAPU8.subarray(p_metadata+16,p_metadata+16+length));meta_data.raw=buffer}}}meta_data.data=data;metadata_callback_fn(void 0,meta_data)}},"viii");var listeners={};var persistedEvents=[];var add_event_listener=function(eventName,listener){var list=listeners[eventName];if(!list){list=[listener];listeners[eventName]=list}else{list.push(listener)}check_and_trigger_persisted_event(eventName,listener)};var check_and_trigger_persisted_event=function(eventName,listener){var activated;for(var i=persistedEvents.length-1;i>=0;--i){activated=persistedEvents[i];if(activated&&activated.event===eventName){listener.apply(null,activated.args);break}}};var remove_event_listener=function(eventName,listener){var list=listeners[eventName];if(list){for(var i=list.length-1;i>=0;--i){if(list[i]===listener){list.splice(i,1)}}}};var do_fire_event=function(eventName,args,isPersist){if(_exported["on"+eventName]){_exported["on"+eventName].apply(null,args)}var list=listeners[eventName];if(list){for(var i=0,size=list.length;i<size;++i){list[i].apply(null,args)}}if(isPersist){persistedEvents.push({event:eventName,args:args})}};var _exported={_module:Module,_clear_enc_cb:function(enc_ptr){delete coders[enc_ptr]},_clear_dec_cb:function(dec_ptr){delete coders[dec_ptr]},setOptions:_setOptions,getOptions:_getOptions,isReady:function(){return _flac_ready},onready:void 0,on:add_event_listener,off:remove_event_listener,FLAC__stream_encoder_set_verify:function(encoder,is_verify){is_verify=is_verify?1:0;Module.ccall("FLAC__stream_encoder_set_verify","number",["number","number"],[encoder,is_verify])},FLAC__stream_encoder_set_compression_level:Module.cwrap("FLAC__stream_encoder_set_compression_level","number",["number","number"]),FLAC__stream_encoder_set_blocksize:Module.cwrap("FLAC__stream_encoder_set_blocksize","number",["number","number"]),FLAC__stream_encoder_get_verify_decoder_state:Module.cwrap("FLAC__stream_encoder_get_verify_decoder_state","number",["number"]),FLAC__stream_encoder_get_verify:Module.cwrap("FLAC__stream_encoder_get_verify","number",["number"]),create_libflac_encoder:function(sample_rate,channels,bps,compression_level,total_samples,is_verify,block_size){is_verify=typeof is_verify==="undefined"?1:is_verify+0;total_samples=typeof total_samples==="number"?total_samples:0;block_size=typeof block_size==="number"?block_size:0;var ok=true;var encoder=Module.ccall("FLAC__stream_encoder_new","number",[],[]);ok&=Module.ccall("FLAC__stream_encoder_set_verify","number",["number","number"],[encoder,is_verify]);ok&=Module.ccall("FLAC__stream_encoder_set_compression_level","number",["number","number"],[encoder,compression_level]);ok&=Module.ccall("FLAC__stream_encoder_set_channels","number",["number","number"],[encoder,channels]);ok&=Module.ccall("FLAC__stream_encoder_set_bits_per_sample","number",["number","number"],[encoder,bps]);ok&=Module.ccall("FLAC__stream_encoder_set_sample_rate","number",["number","number"],[encoder,sample_rate]);ok&=Module.ccall("FLAC__stream_encoder_set_blocksize","number",["number","number"],[encoder,block_size]);ok&=Module.ccall("FLAC__stream_encoder_set_total_samples_estimate","number",["number","number"],[encoder,total_samples]);if(ok){do_fire_event("created",[{type:"created",target:{id:encoder,type:"encoder"}}],false);return encoder}return 0},init_libflac_encoder:function(){console.warn("Flac.init_libflac_encoder() is deprecated, use Flac.create_libflac_encoder() instead!");return this.create_libflac_encoder.apply(this,arguments)},create_libflac_decoder:function(is_verify){is_verify=typeof is_verify==="undefined"?1:is_verify+0;var ok=true;var decoder=Module.ccall("FLAC__stream_decoder_new","number",[],[]);ok&=Module.ccall("FLAC__stream_decoder_set_md5_checking","number",["number","number"],[decoder,is_verify]);if(ok){do_fire_event("created",[{type:"created",target:{id:decoder,type:"decoder"}}],false);return decoder}return 0},init_libflac_decoder:function(){console.warn("Flac.init_libflac_decoder() is deprecated, use Flac.create_libflac_decoder() instead!");return this.create_libflac_decoder.apply(this,arguments)},init_encoder_stream:function(encoder,write_callback_fn,metadata_callback_fn,ogg_serial_number,client_data){var is_ogg=ogg_serial_number===true;client_data=client_data|0;if(typeof write_callback_fn!=="function"){return FLAC__STREAM_ENCODER_INIT_STATUS_INVALID_CALLBACKS}setCallback(encoder,"write",write_callback_fn);var __metadata_callback_fn_ptr=0;if(typeof metadata_callback_fn==="function"){setCallback(encoder,"metadata",metadata_callback_fn);__metadata_callback_fn_ptr=metadata_fn_ptr}var func_name="FLAC__stream_encoder_init_stream";var args_types=["number","number","number","number","number","number"];var args=[encoder,enc_write_fn_ptr,0,0,__metadata_callback_fn_ptr,client_data];if(typeof ogg_serial_number==="number"){is_ogg=true}else if(is_ogg){ogg_serial_number=1}if(is_ogg){func_name="FLAC__stream_encoder_init_ogg_stream";args.unshift(args[0]);args[1]=0;args_types.unshift(args_types[0]);args_types[1]="number";Module.ccall("FLAC__stream_encoder_set_ogg_serial_number","number",["number","number"],[encoder,ogg_serial_number])}var init_status=Module.ccall(func_name,"number",args_types,args);return init_status},init_encoder_ogg_stream:function(encoder,write_callback_fn,metadata_callback_fn,ogg_serial_number,client_data){if(typeof ogg_serial_number!=="number"){ogg_serial_number=true}return this.init_encoder_stream(encoder,write_callback_fn,metadata_callback_fn,ogg_serial_number,client_data)},init_decoder_stream:function(decoder,read_callback_fn,write_callback_fn,error_callback_fn,metadata_callback_fn,ogg_serial_number,client_data){client_data=client_data|0;if(typeof read_callback_fn!=="function"){return FLAC__STREAM_DECODER_INIT_STATUS_INVALID_CALLBACKS}setCallback(decoder,"read",read_callback_fn);if(typeof write_callback_fn!=="function"){return FLAC__STREAM_DECODER_INIT_STATUS_INVALID_CALLBACKS}setCallback(decoder,"write",write_callback_fn);var __error_callback_fn_ptr=0;if(typeof error_callback_fn==="function"){setCallback(decoder,"error",error_callback_fn);__error_callback_fn_ptr=dec_error_fn_ptr}var __metadata_callback_fn_ptr=0;if(typeof metadata_callback_fn==="function"){setCallback(decoder,"metadata",metadata_callback_fn);__metadata_callback_fn_ptr=metadata_fn_ptr}var is_ogg=ogg_serial_number===true;if(typeof ogg_serial_number==="number"){is_ogg=true;Module.ccall("FLAC__stream_decoder_set_ogg_serial_number","number",["number","number"],[decoder,ogg_serial_number])}var init_func_name=!is_ogg?"FLAC__stream_decoder_init_stream":"FLAC__stream_decoder_init_ogg_stream";var init_status=Module.ccall(init_func_name,"number",["number","number","number","number","number","number","number","number","number","number"],[decoder,dec_read_fn_ptr,0,0,0,0,dec_write_fn_ptr,__metadata_callback_fn_ptr,__error_callback_fn_ptr,client_data]);return init_status},init_decoder_ogg_stream:function(decoder,read_callback_fn,write_callback_fn,error_callback_fn,metadata_callback_fn,ogg_serial_number,client_data){if(typeof ogg_serial_number!=="number"){ogg_serial_number=true}return this.init_decoder_stream(decoder,read_callback_fn,write_callback_fn,error_callback_fn,metadata_callback_fn,ogg_serial_number,client_data)},FLAC__stream_encoder_process_interleaved:function(encoder,buffer,num_of_samples){var numBytes=buffer.length*buffer.BYTES_PER_ELEMENT;var ptr=Module._malloc(numBytes);var heapBytes=new Uint8Array(Module.HEAPU8.buffer,ptr,numBytes);heapBytes.set(new Uint8Array(buffer.buffer,buffer.byteOffset,buffer.byteLength));var status=Module.ccall("FLAC__stream_encoder_process_interleaved","number",["number","number","number"],[encoder,heapBytes.byteOffset,num_of_samples]);Module._free(ptr);return status},FLAC__stream_encoder_process:function(encoder,channelBuffers,num_of_samples){var ptrInfo=this._create_pointer_array(channelBuffers);var pointerPtr=ptrInfo.pointerPointer;var status=Module.ccall("FLAC__stream_encoder_process","number",["number","number","number"],[encoder,pointerPtr,num_of_samples]);this._destroy_pointer_array(ptrInfo);return status},FLAC__stream_decoder_process_single:Module.cwrap("FLAC__stream_decoder_process_single","number",["number"]),FLAC__stream_decoder_process_until_end_of_stream:Module.cwrap("FLAC__stream_decoder_process_until_end_of_stream","number",["number"]),FLAC__stream_decoder_process_until_end_of_metadata:Module.cwrap("FLAC__stream_decoder_process_until_end_of_metadata","number",["number"]),FLAC__stream_decoder_get_state:Module.cwrap("FLAC__stream_decoder_get_state","number",["number"]),FLAC__stream_encoder_get_state:Module.cwrap("FLAC__stream_encoder_get_state","number",["number"]),FLAC__stream_decoder_set_metadata_respond:Module.cwrap("FLAC__stream_decoder_set_metadata_respond","number",["number","number"]),FLAC__stream_decoder_set_metadata_respond_application:Module.cwrap("FLAC__stream_decoder_set_metadata_respond_application","number",["number","number"]),FLAC__stream_decoder_set_metadata_respond_all:Module.cwrap("FLAC__stream_decoder_set_metadata_respond_all","number",["number"]),FLAC__stream_decoder_set_metadata_ignore:Module.cwrap("FLAC__stream_decoder_set_metadata_ignore","number",["number","number"]),FLAC__stream_decoder_set_metadata_ignore_application:Module.cwrap("FLAC__stream_decoder_set_metadata_ignore_application","number",["number","number"]),FLAC__stream_decoder_set_metadata_ignore_all:Module.cwrap("FLAC__stream_decoder_set_metadata_ignore_all","number",["number"]),FLAC__stream_encoder_set_metadata:function(encoder,metadataBuffersPointer,num_blocks){var status=Module.ccall("FLAC__stream_encoder_set_metadata","number",["number","number","number"],[encoder,metadataBuffersPointer.pointerPointer,num_blocks]);return status},_create_pointer_array:function(bufferArray){var size=bufferArray.length;var ptrs=[],ptrData=new Uint32Array(size);var ptrOffsets=new DataView(ptrData.buffer);var buffer,numBytes,heapBytes,ptr;for(var i=0,size;i<size;++i){buffer=bufferArray[i];numBytes=buffer.length*buffer.BYTES_PER_ELEMENT;ptr=Module._malloc(numBytes);ptrs.push(ptr);heapBytes=new Uint8Array(Module.HEAPU8.buffer,ptr,numBytes);heapBytes.set(new Uint8Array(buffer.buffer,buffer.byteOffset,buffer.byteLength));ptrOffsets.setUint32(i*4,ptr,true)}var nPointerBytes=ptrData.length*ptrData.BYTES_PER_ELEMENT;var pointerPtr=Module._malloc(nPointerBytes);var pointerHeap=new Uint8Array(Module.HEAPU8.buffer,pointerPtr,nPointerBytes);pointerHeap.set(new Uint8Array(ptrData.buffer));return{dataPointer:ptrs,pointerPointer:pointerPtr}},_destroy_pointer_array:function(pointerInfo){var pointerArray=pointerInfo.dataPointer;for(var i=0,size=pointerArray.length;i<size;++i){Module._free(pointerArray[i])}Module._free(pointerInfo.pointerPointer)},FLAC__stream_decoder_get_md5_checking:Module.cwrap("FLAC__stream_decoder_get_md5_checking","number",["number"]),FLAC__stream_decoder_set_md5_checking:function(decoder,is_verify){is_verify=is_verify?1:0;return Module.ccall("FLAC__stream_decoder_set_md5_checking","number",["number","number"],[decoder,is_verify])},FLAC__stream_encoder_finish:Module.cwrap("FLAC__stream_encoder_finish","number",["number"]),FLAC__stream_decoder_finish:Module.cwrap("FLAC__stream_decoder_finish","number",["number"]),FLAC__stream_decoder_reset:Module.cwrap("FLAC__stream_decoder_reset","number",["number"]),FLAC__stream_encoder_delete:function(encoder){this._clear_enc_cb(encoder);Module.ccall("FLAC__stream_encoder_delete","number",["number"],[encoder]);do_fire_event("destroyed",[{type:"destroyed",target:{id:encoder,type:"encoder"}}],false)},FLAC__stream_decoder_delete:function(decoder){this._clear_dec_cb(decoder);Module.ccall("FLAC__stream_decoder_delete","number",["number"],[decoder]);do_fire_event("destroyed",[{type:"destroyed",target:{id:decoder,type:"decoder"}}],false)}};if(typeof Object.defineProperty==="function"){_exported._onready=void 0;Object.defineProperty(_exported,"onready",{get(){return this._onready},set(newValue){this._onready=newValue;if(newValue&&this.isReady()){check_and_trigger_persisted_event("ready",newValue)}}})}else{console.warn("WARN: note that setting Flac.onready handler after Flac.isReady() is already true, will have no effect, that is, the handler function will not be triggered!")}if(expLib&&expLib.exports){expLib.exports=_exported}return _exported});


;


/* ============ 全局错误捕获（确保任何错误都有提示） ============ */
window.addEventListener('error', function(e){
  var msg = e.message || String(e.error || '未知错误');
  if(window.showToast) window.showToast('错误: ' + msg, true);
  console.error('GLOBAL ERROR:', e.error || e.message);
});
window.addEventListener('unhandledrejection', function(e){
  var msg = e.reason && e.reason.message ? e.reason.message : String(e.reason || '未知Promise错误');
  if(window.showToast) window.showToast('错误: ' + msg, true);
  console.error('UNHANDLED REJECTION:', e.reason);
});

/* ============ STATE ============ */
let audioCtx = null;
let originalBuffer = null;
let processedBuffer = null;   // 离线处理结果，用于波形显示和导出
let sourceNode = null;
let gainNode = null;
let inputGainNode = null;  // STABLE 1.17 新增：输入增益调节
let lowFilter = null, midFilter = null, highFilter = null;
let workletNode = null;
// STABLE 1.0 新增
let compressorNode = null;
let convolverNode = null, reverbGain = null, dryGain = null;
let delayNode = null, delayFeedback = null, delayWetGain = null, delaySendGain = null;
let fadeGainNode = null;
let analyserNode = null;
let pannerNode = null;  // STABLE 1.2 新增：声像调节
let reversedBuffer = null;
let isReversed = false;
let spectrumRaf = null;
let spectrumStyle = localStorage.getItem('spectrumStyle') || 'bars'; // bars / line / mirror
let peakHoldMode = localStorage.getItem('peakHoldMode') === 'true';
let peakValues = null;
const PEAK_DECAY = 0.003; // 每帧衰减量
let clipTimer = null;
let workletReady = false;
let isPlaying = false;
let startTime = 0;
let pausedAt = 0;
let rafId = null;
let processTimer = null;
let currentFileName = 'audio';
let isProcessing = false;
let audioStatsToken = 0;
// 选区状态
let selStart = -1, selEnd = -1;  // 秒
let selStatsTimer = null, selStatsToken = 0;
let isDragging = false;
let dragMode = null;  // 'new' | 'move-start' | 'move-end'
let progressTimer = null;
// 导出设置
let exportFormat = 'wav';
let wavBitDepth = parseInt(localStorage.getItem('wavBitDepth')) || 16;
if(![16, 24, 32].includes(wavBitDepth)) wavBitDepth = 16;
let exportChannelMode = localStorage.getItem('exportChannelMode') || 'stereo';
if(!['stereo', 'mono', 'left', 'right', 'side'].includes(exportChannelMode)) exportChannelMode = 'stereo';
let exportDither = localStorage.getItem('exportDither') === 'true';
let recMode = false;
let mediaRecorder = null;
let recordedChunks = [];
let currentBitrate = 128;
let exportSampleRate = parseInt(localStorage.getItem('exportSampleRate')) || 44100;
let currentTheme = localStorage.getItem('theme') || 'default';
let abLoopMode = false;
let waveZoom = 1;
let waveOffset = 0;
let followPlayhead = true;   // 缩放播放时自动跟随播放头
let markerDragGuard = 0;
let markers = [];
// STABLE 1.58：选区剪贴板
let clipboardBuffer = null;
// 播放列表
let playlist = [];
let currentPlaylistIndex = -1;
let shuffleMode = localStorage.getItem('shuffleMode') === 'true';
let repeatMode = localStorage.getItem('repeatMode') || 'all'; // none / one / all
// 加载取消
let loadAbortController = null;
let loadCancelled = false;
let cancelShowTimer = null;
// STABLE 1.53：麦克风录音
let micRecorder = null;
let micStream = null;
let micChunks = [];
let micRecording = false;
let micDecoding = false;
let micStartedAt = 0;
let micTimer = null;
let micElapsed = 0;
let micSessionToken = 0;
const MIC_MAX_SECONDS = 600;

/* 示例音频由 Web Audio API 动态生成 */

/* AudioWorklet 处理器代码：实时 bitcrush + noise gate */
const WORKLET_CODE = `
class BitCrushProcessor extends AudioWorkletProcessor {
  constructor(){
    super();
    this.bits=8; this.downsample=1; this.noiseThreshold=0; this.dither=0; this.stereoWidth=1.0;
    this.swapChannels=false; this.invertL=false; this.invertR=false; this.vocalRemove=false;
    this.hold=[]; this.counter=[];
    this.env=[]; this.noiseFloor=[]; this.gateGain=[]; this.lpState=[];
    this.port.onmessage=(e)=>{
      const d=e.data;
      if(d.bits!==undefined) this.bits=d.bits;
      if(d.downsample!==undefined) this.downsample=d.downsample;
      if(d.noiseThreshold!==undefined) this.noiseThreshold=d.noiseThreshold;
      if(d.dither!==undefined) this.dither=d.dither;
      if(d.stereoWidth!==undefined) this.stereoWidth=d.stereoWidth;
      if(d.swapChannels!==undefined) this.swapChannels=d.swapChannels;
      if(d.invertL!==undefined) this.invertL=d.invertL;
      if(d.invertR!==undefined) this.invertR=d.invertR;
      if(d.vocalRemove!==undefined) this.vocalRemove=d.vocalRemove;
    };
  }
  process(inputs,outputs){
    const input=inputs[0], output=outputs[0];
    if(!input||!input.length) return true;
    const bits=this.bits, down=this.downsample, threshold=this.noiseThreshold, ditherAmt=this.dither;
    const step=bits>1?1/Math.pow(2,bits-1):0;
    for(let c=0;c<output.length;c++){
      const inp=input[c]||[], out=output[c];
      if(this.hold[c]===undefined){
        this.hold[c]=0;this.counter[c]=0;this.env[c]=0;
        this.noiseFloor[c]=0.001;this.gateGain[c]=1;this.lpState[c]=0;
      }
      let hold=this.hold[c], counter=this.counter[c], env=this.env[c];
      let noiseFloor=this.noiseFloor[c], gateGain=this.gateGain[c], lp=this.lpState[c];

      // 块RMS用于自适应底噪估计
      let blockRms=0;
      for(let i=0;i<out.length;i++){ const s=inp[i]||0; blockRms+=s*s; }
      blockRms=Math.sqrt(blockRms/out.length);
      if(blockRms<noiseFloor) noiseFloor=blockRms;
      else noiseFloor=noiseFloor*0.9995+blockRms*0.0005;
      const effThreshold=threshold+noiseFloor*0.8;

      for(let i=0;i<out.length;i++){
        let s=inp[i]||0;
        if(threshold>0.0001){
          const abs=s<0?-s:s;
          if(abs>env) env+=(abs-env)*0.06; else env+=(abs-env)*0.01;
          // 扩展器：低于阈值时强力衰减（四次方），而非简单静音
          let targetGain;
          if(env>effThreshold){ targetGain=1; }
          else{
            const r=env/(effThreshold+0.0001);
            targetGain=Math.max(0.005, r*r*r*r);
          }
          if(targetGain>gateGain) gateGain+=(targetGain-gateGain)*0.25;
          else gateGain+=(targetGain-gateGain)*0.04;
          s*=gateGain;
          // 高频衰减：降噪时同步压制高频嘶声
          const lpCoef=Math.min(0.85, 0.25+threshold*3);
          lp=lp+(s-lp)*lpCoef;
          s=s*0.55+lp*0.45;
        }
        if(counter%down===0){
          if(bits===1) hold=s>=0?0.8:-0.8;
          else{
            // STABLE 1.3 新增：Dither 抖动（TPDF噪声），减少低比特量化失真
            if(ditherAmt>0 && bits<8){
              s += (Math.random()-Math.random()) * step * ditherAmt;
            }
            hold=Math.round(s/step)*step; if(hold>1)hold=1; else if(hold<-1)hold=-1;
          }
        }
        out[i]=hold; counter++;
      }
      this.hold[c]=hold; this.counter[c]=counter; this.env[c]=env;
      this.noiseFloor[c]=noiseFloor; this.gateGain[c]=gateGain; this.lpState[c]=lp;
    }
    // STABLE 1.27: 声道交换 + 反相
    if(output.length>=2){
      if(this.swapChannels){
        const tmp=output[0]; output[0]=output[1]; output[1]=tmp;
      }
      if(this.invertL){
        const L=output[0];
        for(let i=0;i<L.length;i++) L[i]=-L[i];
      }
      if(this.invertR){
        const R=output[1];
        for(let i=0;i<R.length;i++) R[i]=-R[i];
      }
    }
    // STABLE 1.29: 人声消除（去除居中声道，只保留 Side）
    if(output.length>=2 && this.vocalRemove){
      const L=output[0], R=output[1];
      for(let i=0;i<L.length;i++){
        const side = (L[i]-R[i])*0.5;
        L[i]=side; R[i]=-side;
      }
    }
    // STABLE 1.26: 立体声宽度（Mid-Side 处理）
    if(output.length>=2 && this.stereoWidth!==1.0){
      const w=this.stereoWidth;
      const L=output[0], R=output[1];
      const len=Math.min(L.length,R.length);
      for(let i=0;i<len;i++){
        const mid=(L[i]+R[i])*0.5;
        const side=(L[i]-R[i])*0.5;
        L[i]=mid+side*w;
        R[i]=mid-side*w;
      }
    }
    return true;
  }
}
registerProcessor('bitcrush',BitCrushProcessor);
`;

const $ = id => document.getElementById(id);
const dropzone = $('dropzone');
const fileInput = $('fileInput');
const urlInput = $('urlInput');
const urlLoadBtn = $('urlLoadBtn');
const demoBtn = $('demoBtn');
const demoBar = $('demoBar');
const workspace = $('workspace');
const fileNameEl = $('fileName');
const fileMetaEl = $('fileMeta');
const playlistPanel = $('playlistPanel');
const playlistItems = $('playlistItems');
const playlistCount = $('playlistCount');
const playlistTotal = $('playlistTotal');
const playlistZipBtn = $('playlistZipBtn');
const playlistMp3ZipBtn = $('playlistMp3ZipBtn');
const playlistFxZipBtn = $('playlistFxZipBtn');
const playlistSplitBtn = $('playlistSplitBtn');
const playlistLrcBtn = $('playlistLrcBtn');
const markerListLrcImport = $('markerListLrcImport');
const markerListLrcExport = $('markerListLrcExport');
const playlistMatchBtn = $('playlistMatchBtn');
const playlistMergeBtn = $('playlistMergeBtn');
const playlistXfadeBtn = $('playlistXfadeBtn');
const playlistSortBtn = $('playlistSortBtn');
const playlistM3uBtn = $('playlistM3uBtn');
const playlistDupBtn = $('playlistDupBtn');
const playlistRenameBtn = $('playlistRenameBtn');
const bitSlider = $('bitSlider');
const downSlider = $('downSlider');
const noiseSlider = $('noiseSlider');
const speedSlider = $('speedSlider');
const panSlider = $('panSlider');  // STABLE 1.2 新增
const speedVal = $('speedVal');
const panVal = $('panVal');  // STABLE 1.2 新增
const ditherToggleBtn = $('ditherToggleBtn');  // STABLE 1.3 新增
const ditherVal = $('ditherVal');
const eqLowSlider = $('eqLowSlider');
const eqMidSlider = $('eqMidSlider');
const eqHighSlider = $('eqHighSlider');
const bitVal = $('bitVal');
const downVal = $('downVal');
const noiseVal = $('noiseVal');
const eqLowVal = $('eqLowVal');
const eqMidVal = $('eqMidVal');
const eqHighVal = $('eqHighVal');
const playBtn = $('playBtn');
const stopBtn = $('stopBtn');
const prevBtn = $('prevBtn');
const nextBtn = $('nextBtn');
const reloadBtn = $('reloadBtn');
const bypassToggle = $('bypassToggle');
const normalizeToggleEl = $('normalizeToggle');
const trimSilenceToggleEl = $('trimSilenceToggle');
const tagNameToggleEl = $('tagNameToggle');
const exportBtn = $('exportBtn');
const exportHint = $('exportHint');
const waveform = $('waveform');
const timeRuler = $('timeRuler');
const cropAdjust = $('cropAdjust');
const playhead = $('playhead');
const toast = $('toast');
const waveformWrap = $('waveformWrap');
const selectionEl = $('selection');
const cropBar = $('cropBar');
const cropInfo = $('cropInfo');
const cropStats = $('cropStats');
const cropKeepBtn = $('cropKeepBtn');
const cropPartBtn = $('cropPartBtn');
const cropDeleteBtn = $('cropDeleteBtn');
const cropDupBtn = $('cropDupBtn');
const cropCopyBtn = $('cropCopyBtn');
const pasteClipBtn = $('pasteClipBtn');
const cropMuteBtn = $('cropMuteBtn');
const cropRevBtn = $('cropRevBtn');
const cropGainBtn = $('cropGainBtn');
const cropNormBtn = $('cropNormBtn');
const cropCutBtn = $('cropCutBtn');
const cropSwapBtn = $('cropSwapBtn');
const cropPhaseBtn = $('cropPhaseBtn');
const fadeSelBtn = $('fadeSelBtn');
const selFadeIn = $('selFadeIn');
const selFadeOut = $('selFadeOut');
const cropClearBtn = $('cropClearBtn');
const selStartInput = $('selStartInput');
const selEndInput = $('selEndInput');
const selApplyBtn = $('selApplyBtn');
const selLoopBtn = $('selLoopBtn');
const normalizeModeSelect = $('normalizeMode');
const exportChannelModeSelect = $('exportChannelMode');
const progressModal = $('progressModal');
const progressTitle = $('progressTitle');
const progressBar = $('progressBar');
const progressPct = $('progressPct');
const formatBtn = $('formatBtn');
const formatMenu = $('formatMenu');
const recBtn = $('recBtn');
const micRecBtn = $('micRecBtn');
const micDropBtn = $('micDropBtn');
const pitchBtn = $('pitchBtn');
const pitchMenu = $('pitchMenu');
const pitchHzVal = $('pitchHzVal');
const pitchNoteVal = $('pitchNoteVal');
const pitchCentsVal = $('pitchCentsVal');
const pitchConfVal = $('pitchConfVal');
const cancelLoadBtn = $('cancelLoadBtn');
const exportModal = $('exportModal');
const exportOriginalBtn = $('exportOriginalBtn');
const exportRecordingBtn = $('exportRecordingBtn');
const exportCancelBtn = $('exportCancelBtn');
const exportModalHint = $('exportModalHint');

/* ============ AUDIO SETUP ============ */
function ensureCtx(){
  if(!audioCtx){
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    lowFilter = audioCtx.createBiquadFilter();
    lowFilter.type = 'lowshelf'; lowFilter.frequency.value = 200; lowFilter.gain.value = 0;
    midFilter = audioCtx.createBiquadFilter();
    midFilter.type = 'peaking'; midFilter.frequency.value = 1000; midFilter.Q.value = 1.0; midFilter.gain.value = 0;
    highFilter = audioCtx.createBiquadFilter();
    highFilter.type = 'highshelf'; highFilter.frequency.value = 4000; highFilter.gain.value = 0;
    // 压缩器
    compressorNode = audioCtx.createDynamicsCompressor();
    compressorNode.threshold.value = -24; compressorNode.knee.value = 30;
    compressorNode.ratio.value = 12; compressorNode.attack.value = 0.003; compressorNode.release.value = 0.25;
    // 混响
    convolverNode = audioCtx.createConvolver();
    convolverNode.buffer = createReverbIR(audioCtx, 2.5, 2.5);
    reverbGain = audioCtx.createGain(); reverbGain.gain.value = 0;
    dryGain = audioCtx.createGain(); dryGain.gain.value = 1;
    // 延迟
    delayNode = audioCtx.createDelay(2.0); delayNode.delayTime.value = 0.3;
    delayFeedback = audioCtx.createGain(); delayFeedback.gain.value = 0.35;
    delayWetGain = audioCtx.createGain(); delayWetGain.gain.value = 0;
    delaySendGain = audioCtx.createGain(); delaySendGain.gain.value = 1;
    // 淡入淡出
    fadeGainNode = audioCtx.createGain(); fadeGainNode.gain.value = 1;
    // 频谱仪
    analyserNode = audioCtx.createAnalyser(); analyserNode.fftSize = 256;
    // 主输出
    gainNode = audioCtx.createGain(); gainNode.gain.value = 0.9;
    // STABLE 1.17 新增：输入增益
    inputGainNode = audioCtx.createGain(); inputGainNode.gain.value = 1;
    // STABLE 1.2 新增：声像调节（左右声道平衡）
    pannerNode = audioCtx.createStereoPanner(); pannerNode.pan.value = 0;
    // 连接链
    lowFilter.connect(midFilter); midFilter.connect(highFilter); highFilter.connect(compressorNode);
    compressorNode.connect(dryGain); dryGain.connect(fadeGainNode);
    compressorNode.connect(convolverNode); convolverNode.connect(reverbGain); reverbGain.connect(fadeGainNode);
    compressorNode.connect(delaySendGain); delaySendGain.connect(delayNode);
    delayNode.connect(delayFeedback); delayFeedback.connect(delayNode);
    delayNode.connect(delayWetGain); delayWetGain.connect(fadeGainNode);
    fadeGainNode.connect(analyserNode); analyserNode.connect(gainNode); gainNode.connect(pannerNode); pannerNode.connect(audioCtx.destination);
  }
  return audioCtx;
}


async function initWorklet(){
  if(workletNode) return workletNode;
  const ctx = ensureCtx();
  // 优先用 AudioWorklet（安全检测属性是否存在）
  let useWorklet = false;
  try{ useWorklet = !!(ctx.audioWorklet && ctx.audioWorklet.addModule); }catch(e){ useWorklet = false; }
  if(useWorklet){
    try{
      const blob = new Blob([WORKLET_CODE], {type:'application/javascript'});
      const url = URL.createObjectURL(blob);
      try{
        // 内部超时：addModule 超过1.5秒未完成则降级
        const addPromise = ctx.audioWorklet.addModule(url);
        const timeoutPromise = new Promise((_,rej)=>setTimeout(()=>rej(new Error('addModule timeout')), 1500));
        await Promise.race([addPromise, timeoutPromise]);
        workletNode = new AudioWorkletNode(ctx, 'bitcrush');
        workletNode.connect(lowFilter);
        workletReady = true;
        sendParams();
        return workletNode;
      }finally{
        URL.revokeObjectURL(url);
      }
    }catch(e){
      console.warn('AudioWorklet init failed, fallback:', e);
    }
  }
  // 降级：ScriptProcessorNode
  try{
    workletNode = createScriptProcessorFallback(ctx);
    workletNode.connect(lowFilter);
    workletReady = true;
    sendParams();
    return workletNode;
  }catch(e){
    console.warn('ScriptProcessor also failed, will use bypass mode:', e);
    workletNode = null;
    workletReady = true;
    showToast('当前浏览器不支持实时音效，已切换为直通模式');
    return null;
  }
}

/* ScriptProcessorNode 降级方案（不支持 AudioWorklet 时用） */
function createScriptProcessorFallback(ctx){
  const bufferSize = 4096;
  const processor = ctx.createScriptProcessor(bufferSize, 2, 2);
  let curParams = {bits:8, downsample:1, noisePct:0, dither:0};
  processor.onaudioprocess = (e)=>{
    const bits = curParams.bits;
    const down = curParams.downsample;
    const threshold = curParams.noisePct / 100 * 0.05;
    const useDither = curParams.dither && bits < 8;
    const step = bits > 1 ? 1 / Math.pow(2, bits - 1) : 0;
    const ditherAmp = useDither ? step * 0.5 : 0;
    for(let c = 0; c < e.outputBuffer.numberOfChannels; c++){
      const input = e.inputBuffer.getChannelData(c);
      const output = e.outputBuffer.getChannelData(c);
      let hold = 0, counter = 0;
      for(let i = 0; i < input.length; i++){
        let s = Math.abs(input[i]) < threshold ? 0 : input[i];
        if(useDither) s += (Math.random() + Math.random() - 1) * ditherAmp;
        if(counter % down === 0){
          if(bits === 1) hold = s >= 0 ? 0.8 : -0.8;
          else{ hold = Math.round(s / step) * step; hold = Math.max(-1, Math.min(1, hold)); }
        }
        output[i] = hold;
        counter++;
      }
    }
  };
  processor.port = { postMessage: (p)=>{ curParams = Object.assign(curParams, p); } };
  return processor;
}

/* 发送实时参数给 worklet（秒响应） */
function sendParams(){
  if(!workletNode) return;
  workletNode.port.postMessage({
    bits: Math.round(parseFloat(bitSlider.value)),
    downsample: parseInt(downSlider.value, 10),
    noiseThreshold: parseInt(noiseSlider.value, 10) / 100 * 0.05,
    dither: ditherOn ? 1 : 0,
    stereoWidth: parseInt(widthSlider.value, 10) / 100,
    swapChannels: swapOn,
    invertL: invertLOn,
    invertR: invertROn,
    vocalRemove: vocalOn
  });
}

function showToast(msg, isErr){
  toast.textContent = msg;
  toast.className = 'toast show' + (isErr ? ' err' : '');
  clearTimeout(toast._t);
  toast._t = setTimeout(()=>{ toast.className = 'toast'; }, 2200);
}

/* ============ PROGRESS MODAL ============ */
function showProgress(title, pct, showCancel){
  progressTitle.textContent = title;
  progressBar.style.width = (pct || 0) + '%';
  progressPct.textContent = Math.round(pct || 0) + '%';
  progressModal.classList.remove('hidden');
  clearTimeout(cancelShowTimer);
  if(showCancel){
    loadCancelled = false;
    cancelLoadBtn.classList.remove('hidden');
    cancelLoadBtn.classList.add('disabled');
    cancelLoadBtn.disabled = true;
    cancelShowTimer = setTimeout(()=>{
      if(!progressModal.classList.contains('hidden')){
        cancelLoadBtn.classList.remove('disabled');
        cancelLoadBtn.disabled = false;
      }
    }, 2000);
  }else{
    cancelLoadBtn.classList.add('hidden');
    cancelLoadBtn.classList.remove('disabled');
    cancelLoadBtn.disabled = false;
  }
}
function updateProgress(pct){
  progressBar.style.width = pct + '%';
  progressPct.textContent = Math.round(pct) + '%';
}
function hideProgress(){
  progressModal.classList.add('hidden');
  clearInterval(progressTimer);
  progressTimer = null;
  clearTimeout(cancelShowTimer);
  cancelShowTimer = null;
  cancelLoadBtn.classList.add('hidden');
  cancelLoadBtn.classList.remove('disabled');
  cancelLoadBtn.disabled = false;
}
/* 取消加载 */
cancelLoadBtn.addEventListener('click', ()=>{
  if(cancelLoadBtn.disabled) return;
  loadCancelled = true;
  if(loadAbortController) loadAbortController.abort();
  hideProgress();
  showToast('已取消加载');
});
/* 解码没有进度回调，用模拟进度（到85%停住，完成后关闭） */
function startFakeProgress(title, showCancel){
  showProgress(title, 0, showCancel);
  let pct = 0;
  clearInterval(progressTimer);
  progressTimer = setInterval(()=>{
    let step;
    if(pct < 30) step = 0.8 + Math.random() * 1.5;
    else if(pct < 55) step = 0.5 + Math.random() * 1.0;
    else if(pct < 75) step = 0.3 + Math.random() * 0.6;
    else if(pct < 85) step = 0.15 + Math.random() * 0.35;
    else step = 0.05 + Math.random() * 0.1;
    pct += step;
    if(pct > 88) pct = 88;
    updateProgress(pct);
  }, 300);
}

function isSafeUrl(url){
  try{
    const u = new URL(url, window.location.href);
    // 只允许 http/https，禁止内网和本地
    if(u.protocol !== 'http:' && u.protocol !== 'https:') return false;
    const host = u.hostname.toLowerCase();
    // 禁止 localhost 和内网 IP
    if(host === 'localhost' || host.endsWith('.local')) return false;
    if(/^127\./.test(host) || /^192\.168\./.test(host) || /^10\./.test(host)) return false;
    if(/^172\.(1[6-9]|2[0-9]|3[01])\./.test(host)) return false;
    if(/^169\.254\./.test(host)) return false;
    // 禁止 IPv6 本地/内网地址
    if(host.startsWith('[') && host.endsWith(']')){
      const ipv6 = host.slice(1, -1).toLowerCase();
      if(ipv6 === '::1' || ipv6 === 'localhost') return false;
      if(ipv6.startsWith('fc') || ipv6.startsWith('fd')) return false; // ULA 唯一本地地址
      if(ipv6.startsWith('fe80')) return false; // 链路本地地址
      if(ipv6.startsWith('::ffff:')){
        // IPv4 映射地址，检查内嵌 IPv4
        const mapped = ipv6.replace('::ffff:', '');
        if(/^127\./.test(mapped) || /^192\.168\./.test(mapped) || /^10\./.test(mapped)) return false;
        if(/^172\.(1[6-9]|2[0-9]|3[01])\./.test(mapped)) return false;
      }
    }
    return true;
  }catch(e){ return false; }
}
function sanitizeFilename(name){
  return name.replace(/[\\/:*?"<>|]/g, '_').replace(/\.\.+/g, '.').substring(0, 200) || 'audio';
}
function fmtTime(s){
  s = Math.max(0, Number(s) || 0);
  let m = Math.floor(s/60), sec = s - m*60;
  if(sec >= 59.95){ m += 1; sec = 0; }
  return m + ':' + (sec<10?'0':'') + sec.toFixed(1);
}
function fmtTimePrecise(s){
  s = Math.max(0, Number(s) || 0);
  let m = Math.floor(s/60), sec = s - m*60;
  if(sec >= 59.995){ m += 1; sec = 0; }
  return m + ':' + (sec<10?'0':'') + sec.toFixed(2);
}

/* ============ STABLE 1.52：波形时间刻度 ============ */
function fmtRulerTime(t, step){
  t = Math.max(0, Number(t) || 0);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const pad = n => String(n).padStart(2, '0');
  if(h > 0){
    const sec = Math.floor(t % 60);
    return h + ':' + pad(m) + ':' + pad(sec);
  }
  if(step < 0.1) return fmtTimePrecise(t);
  if(step < 1) return fmtTime(t);
  const total = Math.round(t);
  return Math.floor(total / 60) + ':' + pad(total % 60);
}

function niceRulerStep(span, maxTicks){
  const target = span / Math.max(1, maxTicks);
  const steps = [0.005,0.01,0.02,0.05,0.1,0.2,0.5,1,2,5,10,15,30,60,120,300,600,900,1800,3600,7200];
  for(const s of steps){ if(s >= target) return s; }
  return 14400;
}

function renderTimeRuler(){
  if(!timeRuler) return;
  if(!originalBuffer){
    timeRuler.innerHTML = '<span class="ruler-empty">—</span>';
    return;
  }
  const dur = originalBuffer.duration || 0;
  const w = timeRuler.clientWidth || waveformWrap.clientWidth || 0;
  if(!dur || !w){ timeRuler.innerHTML = ''; return; }
  const span = dur / waveZoom;
  const start = Math.max(0, Math.min(dur - span, waveOffset * dur));
  const end = Math.min(dur, start + span);
  const maxTicks = Math.max(2, Math.floor(w / 72));
  const step = niceRulerStep(span, maxTicks);
  const frag = document.createDocumentFragment();
  let first = Math.ceil((start - 1e-9) / step) * step;
  for(let t = first; t <= end + 1e-6; t += step){
    const left = ((t - start) / span) * 100;
    if(left < -0.01 || left > 100.01) continue;
    const tick = document.createElement('div');
    tick.className = 'ruler-tick major';
    tick.style.left = left + '%';
    frag.appendChild(tick);
    const label = document.createElement('span');
    label.className = 'ruler-label' + (left < 6 ? ' edge-left' : left > 94 ? ' edge-right' : '');
    label.style.left = left + '%';
    label.textContent = fmtRulerTime(t, step);
    frag.appendChild(label);
  }
  timeRuler.innerHTML = '';
  timeRuler.appendChild(frag);
}

/* 计算音频统计信息用于详情面板（分块异步，避免大音频卡顿） */
async function computeAudioStats(buffer){
  if(!buffer) return;
  const token = ++audioStatsToken;
  const ch = buffer.numberOfChannels;
  const STATS_CHUNK = 524288; // 每块 512k 样本
  let peak = 0, sumSq = 0, sum = 0, totalSamples = 0;

  for(let c = 0; c < ch; c++){
    const data = buffer.getChannelData(c);
    const len = data.length;
    for(let start = 0; start < len; start += STATS_CHUNK){
      const end = Math.min(start + STATS_CHUNK, len);
      for(let i = start; i < end; i++){
        const s = data[i];
        const abs = s < 0 ? -s : s;
        if(abs > peak) peak = abs;
        sumSq += s * s;
        sum += s;
        totalSamples++;
      }
      // 每块后让出主线程
      if(end < len){
        await new Promise(r => setTimeout(r, 0));
        if(token !== audioStatsToken || buffer !== originalBuffer) return;
      }
    }
  }

  const rms = Math.sqrt(sumSq / totalSamples);
  const dc = sum / totalSamples;
  const dr = peak > 0 ? 20 * Math.log10(peak / (rms || 0.0001)) : 0;
  const peakDb = peak > 0 ? 20 * Math.log10(peak) : -Infinity;
  const rmsDb = rms > 0 ? 20 * Math.log10(rms) : -Infinity;
  const dcDb = dc !== 0 ? 20 * Math.log10(dc < 0 ? -dc : dc) : -Infinity;
  await new Promise(r => setTimeout(r, 0));
  if(token !== audioStatsToken || buffer !== originalBuffer) return;
  const lufs = measureLufs(buffer);

  const set = (id, val) => { const el = document.getElementById(id); if(el) el.textContent = val; };
  set('detailDuration', fmtTime(buffer.duration));
  set('detailSampleRate', buffer.sampleRate + ' Hz');
  set('detailChannels', ch === 1 ? '单声道' : ch === 2 ? '立体声' : ch + '声道');
  set('detailSamples', buffer.length.toLocaleString());
  set('detailPeak', isFinite(peakDb) ? peakDb.toFixed(1) + ' dB' : '-inf');
  set('detailRMS', isFinite(rmsDb) ? rmsDb.toFixed(1) + ' dB' : '-inf');
  set('detailLUFS', lufs && isFinite(lufs.integrated) ? lufs.integrated.toFixed(1) + ' LUFS' : '--');
  set('detailDC', isFinite(dcDb) ? dcDb.toFixed(1) + ' dB' : '0 dB');
  set('detailDR', isFinite(dr) ? dr.toFixed(1) + ' dB' : '--');
}

/* ============ FILE LOAD ============ */
dropzone.addEventListener('click', e=>{
  if(e.target.closest('button, input, .url-bar')) return;
  fileInput.click();
});
fileInput.addEventListener('change', e => {
  const files = Array.from(e.target.files || []);
  fileInput.value = '';
  if(files.length === 1) loadFile(files[0]);
  else if(files.length > 1) loadFiles(files);
});
['dragover','dragenter'].forEach(ev=> dropzone.addEventListener(ev, e=>{
  e.preventDefault(); dropzone.classList.add('drag');
}));
['dragleave','drop'].forEach(ev=> dropzone.addEventListener(ev, e=>{
  e.preventDefault(); dropzone.classList.remove('drag');
}));
dropzone.addEventListener('drop', e=>{
  const files = Array.from(e.dataTransfer.files || []);
  if(files.length === 1) loadFile(files[0]);
  else if(files.length > 1) loadFiles(files);
});

function showWorkspace(){
  dropzone.classList.add('hidden');
  workspace.classList.remove('hidden');
}
function hideWorkspace(){
  if(micRecording || micRecorder || micStream) cancelMicRecording();
  stop();
  originalBuffer = null; processedBuffer = null;
  if(timeRuler) timeRuler.innerHTML = '<span class="ruler-empty">—</span>';
  workspace.classList.add('hidden');
  dropzone.classList.remove('hidden');
  fileInput.value = '';
  urlInput.value = '';
}

/* ============ 播放列表 ============ */
// STABLE 1.70：逐轨标记记忆、复制/重命名与选区剪入
// STABLE 1.71：合并参数条、多格式合并与按标记批量切段
// STABLE 1.72：LRC 歌词互操作与切片格式
// STABLE 1.74：播放列表逐轨 MP3 导出
// STABLE 1.75.1：瞬态检测自动标记与切片
const PLAYLIST_MAX = 20; // 播放列表最大项数，防止内存累积
function createPlaylistItem(name, buffer, meta){
  return {
    name: name,
    buffer: buffer,
    meta: meta || '',
    trimDb: 0,
    muted: false,
    markers: [],
    beatInfo: null
  };
}

function uniquePlaylistName(base){
  const wanted = String(base || 'track').trim() || 'track';
  const existing = new Set(playlist.map(p => p.name));
  if(!existing.has(wanted)) return wanted;
  let n = 2;
  while(existing.has(wanted + ' (' + n + ')')) n++;
  return wanted + ' (' + n + ')';
}

function addToPlaylist(name, buffer, meta){
  if(!buffer) return;
  // 新曲目载入前，把当前曲目的标记与节拍状态留在原条目上
  if(currentPlaylistIndex >= 0 && playlist[currentPlaylistIndex] && playlist[currentPlaylistIndex].buffer !== buffer){
    savePlaylistItemAnnotations(currentPlaylistIndex);
  }
  // 检查是否已存在同名同时长的项
  const exists = playlist.findIndex(p => p.name === name && Math.abs(p.buffer.duration - buffer.duration) < 0.1);
  if(exists >= 0){
    // 同名同时长的曲目已经在列表里，切到已有条目而不是把新 buffer 塞进去
    if(exists !== currentPlaylistIndex && playlist[exists].buffer !== buffer){
      currentPlaylistIndex = -1;
      switchPlaylistItem(exists);
    }else{
      currentPlaylistIndex = exists;
      applyPlaylistTrimGain();
      renderPlaylist();
    }
    return exists;
  }
  // 超过上限时移除最旧的非当前播放项
  if(playlist.length >= PLAYLIST_MAX){
    const removeIdx = playlist.findIndex((_, i) => i !== currentPlaylistIndex);
    if(removeIdx >= 0){
      playlist.splice(removeIdx, 1);
      if(removeIdx < currentPlaylistIndex) currentPlaylistIndex--;
      showToast('播放列表已满，已移除最旧项');
    }
  }
  playlist.push(createPlaylistItem(name, buffer, meta));
  currentPlaylistIndex = playlist.length - 1;
  applyPlaylistTrimGain();
  renderPlaylist();
  return currentPlaylistIndex;
}

function clonePlaylistMarkers(list){
  return (list || []).map(m => ({...m}));
}

function savePlaylistItemAnnotations(idx){
  const item = playlist[idx];
  if(!item) return;
  item.markers = clonePlaylistMarkers(markers);
  item.beatInfo = {
    positions: Array.isArray(beatPositions) ? beatPositions.slice() : [],
    bpm: beatBpm || 0,
    confidence: beatConfidence || 0
  };
}

function loadPlaylistItemAnnotations(item){
  markers = clonePlaylistMarkers(item && item.markers);
  const info = item && item.beatInfo;
  beatPositions = info && Array.isArray(info.positions) ? info.positions.slice() : [];
  beatBpm = info && Number.isFinite(info.bpm) ? info.bpm : 0;
  beatConfidence = info && Number.isFinite(info.confidence) ? info.confidence : 0;
  if(beatBpmVal) beatBpmVal.textContent = beatBpm > 0 ? beatBpm + ' BPM' : '--';
  if(beatCountVal) beatCountVal.textContent = beatBpm > 0 ? beatPositions.length : '--';
  if(beatConfVal) beatConfVal.textContent = beatBpm > 0 ? Math.round(beatConfidence * 100) + '%' : '--';
  renderMarkers();
  updateMarkerCount();
  updateExportHint();
}

function syncActivePlaylistItem(){
  if(currentPlaylistIndex < 0 || !originalBuffer) return;
  const item = playlist[currentPlaylistIndex];
  if(!item) return;
  item.buffer = originalBuffer;
  savePlaylistItemAnnotations(currentPlaylistIndex);
  renderPlaylist();
}

function playlistTrimDb(item){
  return item && isFinite(item.trimDb) ? item.trimDb : 0;
}

function isPlaylistItemMuted(item){
  return !!(item && item.muted);
}

function playlistAudibleItems(){
  return playlist.filter(item => !isPlaylistItemMuted(item));
}

function applyPlaylistTrimGain(){
  if(!inputGainNode) return;
  const item = playlist[currentPlaylistIndex];
  if(isPlaylistItemMuted(item)){
    inputGainNode.gain.value = 0;
    return;
  }
  const master = parseFloat(gainSlider && gainSlider.value) || 0;
  const trim = playlistTrimDb(item);
  inputGainNode.gain.value = Math.pow(10, (master + trim) / 20);
}

function togglePlaylistMute(idx){
  const item = playlist[idx];
  if(!item) return;
  item.muted = !item.muted;
  if(item.muted && idx === currentPlaylistIndex && isPlaying){
    stop();
  }
  renderPlaylist();
  if(idx === currentPlaylistIndex) applyPlaylistTrimGain();
  showToast((item.muted ? '已静音：' : '已取消静音：') + item.name, item.muted);
}

function resetPlaylistTrim(idx){
  const item = playlist[idx];
  if(!item) return;
  item.trimDb = 0;
  renderPlaylist();
  if(idx === currentPlaylistIndex) applyPlaylistTrimGain();
  showToast('已重置增益补偿: ' + item.name);
}

function renderPlaylist(){
  if(!playlistItems) return;
  if(playlistCount) playlistCount.textContent = playlist.length;
  if(playlist.length === 0){
    if(playlistTotal) playlistTotal.textContent = '--';
    playlistPanel.classList.add('hidden');
    updateMixEstimate();
    return;
  }
  let totalDur = 0;
  let mutedCount = 0;
  playlist.forEach(p => {
    totalDur += p.buffer.duration;
    if(isPlaylistItemMuted(p)) mutedCount++;
  });
  if(playlistTotal) playlistTotal.textContent = '总时长 ' + fmtTime(totalDur) + (mutedCount ? ' · 静音 ' + mutedCount : '');
  playlistPanel.classList.remove('hidden');
  playlistItems.innerHTML = '';
  playlist.forEach((item, idx) => {
    const div = document.createElement('div');
    const muted = isPlaylistItemMuted(item);
    div.className = 'playlist-item' + (idx === currentPlaylistIndex ? ' active' : '') + (muted ? ' muted' : '');
    const trim = playlistTrimDb(item);
    const trimText = (trim > 0 ? '+' : '') + trim.toFixed(1);
    const markCount = idx === currentPlaylistIndex
      ? (Array.isArray(markers) ? markers.length : 0)
      : (Array.isArray(item.markers) ? item.markers.length : 0);
    div.innerHTML =
      '<span class="pl-index">' + (idx + 1) + '</span>' +
      '<span class="pl-mute' + (muted ? ' on' : '') + '" data-idx="' + idx + '" title="' + (muted ? '取消静音' : '静音这首（不参与播放和批量导出）') + '">M</span>' +
      '<span class="pl-name">' + escapeHtml(item.name) + '</span>' +
      '<span class="pl-dur">' + fmtTime(item.buffer.duration) + '</span>' +
      (markCount ? '<span class="pl-mark" title="该曲目有 ' + markCount + ' 个标记点，可用于 SPLIT ZIP 与 LRC 导出">&#9873;' + markCount + '</span>' : '') +
      '<span class="pl-trim' + (Math.abs(trim) < 0.05 ? ' zero' : '') + '" data-idx="' + idx + '" title="增益补偿，点击归零">' + trimText + '</span>' +
      '<span class="pl-move pl-up' + (idx === 0 ? ' off' : '') + '" data-dir="-1" title="上移">&#9650;</span>' +
      '<span class="pl-move pl-down' + (idx === playlist.length - 1 ? ' off' : '') + '" data-dir="1" title="下移">&#9660;</span>' +
      '<span class="pl-remove" data-idx="' + idx + '" title="移除">&#10005;</span>';
    div.addEventListener('click', e => {
      if(e.target.closest('.pl-remove, .pl-move, .pl-trim, .pl-mute')) return;
      switchPlaylistItem(idx);
    });
    div.querySelectorAll('.pl-move').forEach(el => {
      el.addEventListener('click', e => {
        e.stopPropagation();
        movePlaylistItem(idx, parseInt(el.dataset.dir, 10));
      });
    });
    div.querySelector('.pl-trim').addEventListener('click', e => {
      e.stopPropagation();
      resetPlaylistTrim(idx);
    });
    div.querySelector('.pl-mute').addEventListener('click', e => {
      e.stopPropagation();
      togglePlaylistMute(idx);
    });
    div.querySelector('.pl-remove').addEventListener('click', e => {
      e.stopPropagation();
      removeFromPlaylist(idx);
    });
    playlistItems.appendChild(div);
  });
  updateMixEstimate();
}

function movePlaylistItem(idx, dir){
  const target = idx + dir;
  if(target < 0 || target >= playlist.length) return;
  const item = playlist.splice(idx, 1)[0];
  playlist.splice(target, 0, item);
  if(currentPlaylistIndex === idx) currentPlaylistIndex = target;
  else if(currentPlaylistIndex === target) currentPlaylistIndex = idx;
  renderPlaylist();
  showToast((dir < 0 ? '已上移：' : '已下移：') + item.name);
}

function renameCurrentPlaylistItem(){
  if(currentPlaylistIndex < 0 || !playlist[currentPlaylistIndex]){
    showToast('请先选择一首曲目', true);
    return;
  }
  const item = playlist[currentPlaylistIndex];
  const input = prompt('曲目名称', item.name);
  if(input === null) return;
  const name = String(input).replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
  if(!name){ showToast('名称不能为空', true); return; }
  if(name === item.name) return;
  item.name = uniquePlaylistName(name);
  currentFileName = item.name.replace(/\.[^.]+$/, '');
  fileNameEl.textContent = item.name;
  renderPlaylist();
  showToast('曲目已重命名: ' + item.name);
}

function duplicateCurrentPlaylistItem(){
  if(currentPlaylistIndex < 0 || !playlist[currentPlaylistIndex]){
    showToast('请先选择一首曲目', true);
    return;
  }
  if(playlist.length >= PLAYLIST_MAX){
    showToast('播放列表最多 ' + PLAYLIST_MAX + ' 首，先移除一首再复制', true);
    return;
  }
  savePlaylistItemAnnotations(currentPlaylistIndex);
  const src = playlist[currentPlaylistIndex];
  const extMatch = String(src.name || '').match(/\.[^.]+$/);
  const ext = extMatch ? extMatch[0] : '';
  const base = String(src.name || 'track').replace(/\.[^.]+$/, '');
  const name = uniquePlaylistName(base + ' copy' + ext);
  const item = createPlaylistItem(name, sliceBuffer(src.buffer, 0, src.buffer.duration), '副本');
  item.trimDb = playlistTrimDb(src);
  item.markers = clonePlaylistMarkers(src.markers);
  item.beatInfo = src.beatInfo ? {
    positions: Array.isArray(src.beatInfo.positions) ? src.beatInfo.positions.slice() : [],
    bpm: src.beatInfo.bpm || 0,
    confidence: src.beatInfo.confidence || 0
  } : null;
  playlist.splice(currentPlaylistIndex + 1, 0, item);
  if(src.muted) showToast('已复制: ' + name + '（原曲目静音，副本保持可播放）');
  else showToast('已复制: ' + name);
  currentPlaylistIndex = -1;
  switchPlaylistItem(playlist.indexOf(item));
}

function playlistBaseName(){
  const item = currentPlaylistIndex >= 0 ? playlist[currentPlaylistIndex] : null;
  const source = (item && item.name) || currentFileName || 'audio';
  return String(source).replace(/\.[^.]+$/, '');
}

function addSelectionToPlaylist(){
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  if(selStart < 0 || selEnd < 0){ showToast('请先在波形上拖选一段', true); return; }
  if(playlist.length >= PLAYLIST_MAX){
    showToast('播放列表最多 ' + PLAYLIST_MAX + ' 首，先移除一首再加入', true);
    return;
  }
  const s = Math.min(selStart, selEnd);
  const e = Math.max(selStart, selEnd);
  if(e - s < 0.02){ showToast('选区太短，无法加入列表', true); return; }
  const part = s.toFixed(1) + 's-' + e.toFixed(1) + 's';
  const name = uniquePlaylistName(playlistBaseName() + ' ' + part + '.wav');
  savePlaylistItemAnnotations(currentPlaylistIndex);
  const idx = addToPlaylist(name, sliceBuffer(originalBuffer, s, e), '选区');
  currentPlaylistIndex = -1;
  switchPlaylistItem(idx);
  showToast('选区已加入列表: ' + name + '（' + fmtTime(e - s) + '）');
}

function addMarkerRangesToPlaylist(){
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  const sorted = (markers || []).slice().sort((a, b) => a.time - b.time);
  if(sorted.length < 1){ showToast('没有标记点可以分段', true); return; }
  if(playlist.length >= PLAYLIST_MAX){
    showToast('播放列表最多 ' + PLAYLIST_MAX + ' 首，先移除一首再加入', true);
    return;
  }
  const dur = originalBuffer.duration;
  const ranges = [];
  if(sorted[0].time > 0.02){
    ranges.push({start: 0, end: sorted[0].time, label: 'INTRO'});
  }
  for(let i = 0; i < sorted.length; i++){
    const start = sorted[i].time;
    const end = i + 1 < sorted.length ? sorted[i + 1].time : dur;
    if(end - start < 0.02) continue;
    ranges.push({start: start, end: end, label: cleanMarkerName(sorted[i].name) || ('PART ' + String(i + 1).padStart(2, '0'))});
  }
  if(ranges.length === 0){ showToast('标记之间没有足够长的区间', true); return; }
  const capacity = PLAYLIST_MAX - playlist.length;
  const selected = ranges.slice(0, capacity);
  savePlaylistItemAnnotations(currentPlaylistIndex);
  const base = playlistBaseName();
  const created = [];
  selected.forEach(range => {
    const name = uniquePlaylistName(base + '_' + range.label + '.wav');
    const item = createPlaylistItem(name, sliceBuffer(originalBuffer, range.start, range.end), '标记区间');
    playlist.push(item);
    created.push(playlist.length - 1);
  });
  renderPlaylist();
  currentPlaylistIndex = -1;
  switchPlaylistItem(created[0]);
  let note = '已加入 ' + created.length + ' 段，当前切到第一段';
  if(ranges.length > selected.length) note += '；列表上限 ' + PLAYLIST_MAX + ' 首，剩余 ' + (ranges.length - selected.length) + ' 段未加入';
  showToast(note);
}

if(playlistDupBtn) playlistDupBtn.addEventListener('click', duplicateCurrentPlaylistItem);
if(playlistRenameBtn) playlistRenameBtn.addEventListener('click', renameCurrentPlaylistItem);

async function exportPlaylistWavZip(){
  if(playlist.length === 0){ showToast('播放列表为空', true); return; }
  const audible = playlistAudibleItems();
  if(audible.length === 0){ showToast('播放列表里的曲目都已静音', true); return; }
  const estimatedBytes = audible.reduce((sum, p) =>
    sum + 44 + p.buffer.length * Math.max(1, p.buffer.numberOfChannels) * (wavBitDepth / 8), 0);
  const maxBytes = 80 * 1024 * 1024;
  if(estimatedBytes > maxBytes){
    showToast('列表原档约 ' + (estimatedBytes / 1024 / 1024).toFixed(0) + 'MB，超过 80MB 上限，请分批导出', true);
    return;
  }
  showProgress('打包播放列表…', 0);
  try{
    const files = [];
    const total = audible.length;
    for(let i = 0; i < total; i++){
      const item = audible[i];
      updateProgress((i / total) * 100);
      const base = (item.name || 'track').replace(/\.[^.]+$/, '');
      const blob = encodeWav(item.buffer, wavBitDepth, exportDither);
      const bytes = new Uint8Array(await blob.arrayBuffer());
      const idx = String(i + 1).padStart(2, '0');
      files.push({name: idx + '_' + sanitizeFilename(base) + '.wav', data: bytes});
      await new Promise(r => setTimeout(r, 0));
    }
    updateProgress(100);
    const zipBlob = buildStoreZip(files);
    const d = new Date();
    const stamp = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(zipBlob);
    a.download = 'BIT-AUDIO-PLAYLIST_' + stamp + '.zip';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    hideProgress();
    showToast('已打包 ' + files.length + ' 首原档，' + (zipBlob.size / 1024 / 1024).toFixed(1) + 'MB' + (playlist.length > files.length ? '，跳过 ' + (playlist.length - files.length) + ' 首静音' : ''));
  }catch(e){
    console.error('playlist zip error:', e);
    hideProgress();
    showToast('打包失败: ' + (e.message || '未知错误'), true);
  }
}

if(playlistZipBtn) playlistZipBtn.addEventListener('click', exportPlaylistWavZip);

/* ============ STABLE 1.74：播放列表逐轨 MP3 ============ */
function playlistMp3Tags(item, index, total){
  const fallback = readId3Tags();
  const base = (item && item.name ? item.name : 'track').replace(/\.[^.]+$/, '');
  return {
    title: base || ('TRACK ' + String(index + 1).padStart(2, '0')),
    artist: fallback.artist,
    album: fallback.album,
    year: fallback.year,
    genre: fallback.genre,
    track: String(index + 1).padStart(2, '0') + '/' + String(total).padStart(2, '0')
  };
}
function playlistMp3Chapters(item){
  if(id3ChapterToggle && !id3ChapterToggle.checked) return null;
  if(!item || !item.buffer) return null;
  const dur = item.buffer.duration;
  const list = (Array.isArray(item.markers) ? item.markers : [])
    .filter(m => m && Number.isFinite(m.time) && m.time >= 0 && m.time < dur - 0.005)
    .map(m => ({time: m.time, name: m.name}));
  return list.length ? list : null;
}
async function exportPlaylistMp3Zip(){
  if(playlist.length === 0){ showToast('播放列表为空', true); return; }
  const audible = playlistAudibleItems();
  if(audible.length === 0){ showToast('播放列表里的曲目都已静音', true); return; }
  savePlaylistItemAnnotations(currentPlaylistIndex);
  const cover = getCoverForExport();
  const coverBytes = cover && cover.bytes ? cover.bytes.length : 0;
  const bitrate = Math.max(64, currentBitrate || 128);
  const maxBytes = 80 * 1024 * 1024;
  const estimatedBytes = audible.reduce((sum, item) => {
    const audio = Math.ceil(item.buffer.duration * bitrate * 1000 / 8);
    const chapterBytes = playlistMp3Chapters(item) ? (playlistMp3Chapters(item).length * 110 + 256) : 0;
    return sum + audio + chapterBytes + coverBytes + 512;
  }, 0);
  if(estimatedBytes > maxBytes){
    showToast('MP3 导出约 ' + (estimatedBytes / 1024 / 1024).toFixed(0) + 'MB，超过 80MB 上限，请分批导出或降低比特率', true);
    return;
  }
  showProgress('逐轨导出 MP3…', 0);
  try{
    const files = [];
    const usedNames = new Set();
    let totalBytes = 0;
    const total = audible.length;
    for(let i = 0; i < total; i++){
      const item = audible[i];
      updateProgress((i / total) * 100);
      const base = (item.name || 'track').replace(/\.[^.]+$/, '');
      const tags = playlistMp3Tags(item, i, total);
      const chapters = playlistMp3Chapters(item);
      const blob = await encodeMp3(item.buffer, {tags: tags, chapters: chapters, cover: cover});
      const bytes = new Uint8Array(await blob.arrayBuffer());
      totalBytes += bytes.length;
      if(totalBytes > maxBytes) throw new Error('生成结果超过 80MB，请分批导出');
      let fileName = String(i + 1).padStart(2, '0') + '_' + sanitizeFilename(base || ('TRACK ' + (i + 1))) + '.mp3';
      let suffix = 2;
      while(usedNames.has(fileName)){
        fileName = String(i + 1).padStart(2, '0') + '_' + sanitizeFilename(base || ('TRACK ' + (i + 1))) + ' (' + suffix + ').mp3';
        suffix++;
      }
      usedNames.add(fileName);
      files.push({name: fileName, data: bytes});
      updateProgress(((i + 1) / total) * 100);
      await new Promise(r => setTimeout(r, 0));
    }
    const zipBlob = buildStoreZip(files);
    const d = new Date();
    const stamp = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(zipBlob);
    a.download = 'BIT-AUDIO-MP3_' + stamp + '.zip';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    updateProgress(100);
    hideProgress();
    showToast('已导出 ' + files.length + ' 首 MP3，' + (zipBlob.size / 1024 / 1024).toFixed(1) + 'MB @ ' + bitrate + 'kbps' + (cover ? ' · 带封面' : '') + (playlist.length > files.length ? '，跳过 ' + (playlist.length - files.length) + ' 首静音' : ''));
  }catch(e){
    console.error('playlist mp3 zip error:', e);
    hideProgress();
    showToast('MP3 导出失败: ' + (e.message || '未知错误'), true);
  }
}

if(playlistMp3ZipBtn) playlistMp3ZipBtn.addEventListener('click', exportPlaylistMp3Zip);

/* ============ STABLE 1.71：按各曲目标记批量切段 ============ */
function markerSegmentsForBuffer(buffer, list){
  const dur = buffer.duration;
  const sorted = (list || [])
    .filter(m => m && Number.isFinite(m.time))
    .map(m => ({time: Math.max(0, Math.min(dur, m.time)), name: m.name}))
    .sort((a, b) => a.time - b.time);
  const ranges = [];
  if(sorted.length === 0) return ranges;
  if(sorted[0].time > 0.02) ranges.push({start: 0, end: sorted[0].time, label: 'INTRO'});
  for(let i = 0; i < sorted.length; i++){
    const start = sorted[i].time;
    const end = i + 1 < sorted.length ? sorted[i + 1].time : dur;
    if(end - start < 0.02) continue;
    const label = cleanMarkerName(sorted[i].name) || ('PART ' + String(i + 1).padStart(2, '0'));
    ranges.push({start: start, end: end, label: label});
  }
  return ranges;
}

async function exportPlaylistSplitZip(){
  if(playlist.length === 0){ showToast('播放列表为空', true); return; }
  const audible = playlistAudibleItems();
  if(audible.length === 0){ showToast('播放列表里的曲目都已静音', true); return; }
  // 当前曲目正在编辑的标记先同步回条目
  if(currentPlaylistIndex >= 0) savePlaylistItemAnnotations(currentPlaylistIndex);
  const splitFormat = readMixOptions(false).format;
  const plan = [];
  let totalSegments = 0;
  let estimatedBytes = 0;
  audible.forEach(item => {
    const segs = markerSegmentsForBuffer(item.buffer, item.markers);
    if(!segs.length) return;
    plan.push({item: item, segs: segs});
    totalSegments += segs.length;
    segs.forEach(seg => {
      estimatedBytes += estimateMixBytes(seg.end - seg.start, splitFormat) + 96;
    });
  });
  if(totalSegments === 0){
    showToast('列表里的曲目还没有标记点，先给曲目打标记再切分', true);
    return;
  }
  if(totalSegments > 400){
    showToast('切分后共 ' + totalSegments + ' 段，超过 400 段上限，请先减少标记点', true);
    return;
  }
  const maxBytes = 80 * 1024 * 1024;
  if(estimatedBytes > maxBytes){
    showToast('切分结果约 ' + (estimatedBytes / 1024 / 1024).toFixed(0) + 'MB，超过 80MB 上限，请分批处理', true);
    return;
  }
  showProgress('按标记切分播放列表…', 0);
  try{
    const files = [];
    let done = 0;
    for(let t = 0; t < plan.length; t++){
      const entry = plan[t];
      const base = sanitizeFilename((entry.item.name || 'track').replace(/\.[^.]+$/, '')).slice(0, 40) || 'track';
      for(let sIdx = 0; sIdx < entry.segs.length; sIdx++){
        const seg = entry.segs[sIdx];
        const part = sliceBuffer(entry.item.buffer, seg.start, seg.end);
        const out = await encodeAudio(part, splitFormat, splitFormat === 'wav' ? {} : {skipTags: true});
        const bytes = new Uint8Array(await out.blob.arrayBuffer());
        const trackNo = String(t + 1).padStart(2, '0');
        const segNo = String(sIdx + 1).padStart(2, '0');
        const label = sanitizeFilename(seg.label).slice(0, 24) || ('PART' + segNo);
        files.push({name: trackNo + '_' + base + '_' + segNo + '_' + label + '.' + out.ext, data: bytes});
        done++;
        updateProgress((done / totalSegments) * 100);
        if(done % 4 === 0) await new Promise(r => setTimeout(r, 0));
      }
    }
    const zipBlob = buildStoreZip(files);
    const d = new Date();
    const stamp = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(zipBlob);
    a.download = 'BIT-AUDIO-SPLIT_' + stamp + '.zip';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    hideProgress();
    const skipped = audible.length - plan.length;
    showToast('已切分 ' + plan.length + ' 首为 ' + files.length + ' 段 · ' + splitFormat.toUpperCase() +
      (skipped ? '，跳过 ' + skipped + ' 首无标记' : '') + ' · ' + (zipBlob.size / 1024 / 1024).toFixed(1) + 'MB');
  }catch(e){
    console.error('playlist split error:', e);
    hideProgress();
    showToast('切分失败: ' + (e.message || '未知错误'), true);
  }
}

if(playlistSplitBtn) playlistSplitBtn.addEventListener('click', exportPlaylistSplitZip);

/* ============ STABLE 1.72：播放列表歌词批量导出 ============ */
function exportPlaylistLrcZip(){
  if(playlist.length === 0){ showToast('播放列表为空', true); return; }
  const audible = playlistAudibleItems();
  if(audible.length === 0){ showToast('播放列表里的曲目都已静音', true); return; }
  // 当前曲目正在编辑的标记先同步回条目
  if(currentPlaylistIndex >= 0 && playlist[currentPlaylistIndex]) savePlaylistItemAnnotations(currentPlaylistIndex);
  const files = [];
  let skipped = 0;
  audible.forEach(item => {
    const list = Array.isArray(item.markers) ? item.markers : [];
    if(!list.length){ skipped++; return; }
    const idx = playlist.indexOf(item) + 1;
    const base = sanitizeFilename((item.name || 'track').replace(/\.[^.]+$/, '')).slice(0, 40) || 'track';
    const title = (item.name || '').replace(/\.[^.]+$/, '') || ('TRACK ' + String(idx).padStart(2, '0'));
    const text = buildLrcText(title, list, item.buffer.duration, {});
    files.push({
      name: String(idx).padStart(2, '0') + '_' + base + '.lrc',
      data: new TextEncoder().encode(text)
    });
  });
  if(!files.length){
    showToast('列表里的曲目还没有标记点，先给曲目打标记再导出歌词', true);
    return;
  }
  try{
    const zipBlob = buildStoreZip(files);
    const d = new Date();
    const stamp = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(zipBlob);
    a.download = 'BIT-AUDIO-LRC_' + stamp + '.zip';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    const size = zipBlob.size < 1024 ? zipBlob.size + 'B' : (zipBlob.size / 1024).toFixed(1) + 'KB';
    showToast('已导出 ' + files.length + ' 首歌词' + (skipped ? '，跳过 ' + skipped + ' 首无标记' : '') + ' · ' + size);
  }catch(e){
    console.error('playlist lrc error:', e);
    showToast('导出歌词失败: ' + (e.message || '未知错误'), true);
  }
}

if(playlistLrcBtn) playlistLrcBtn.addEventListener('click', exportPlaylistLrcZip);

/* STABLE 1.67：播放列表效果链批量导出 */
async function processBufferWithSettings(buffer, onProgress){
  const bits = Math.round(parseFloat(bitSlider.value));
  const down = parseInt(downSlider.value, 10);
  const noisePct = parseInt(noiseSlider.value, 10);
  const threshold = noisePct / 100 * 0.05;
  const ch = buffer.numberOfChannels;
  const len = buffer.length;
  const sr = buffer.sampleRate;
  const CHUNK = 262144;
  const ctx = ensureCtx();
  const gated = ctx.createBuffer(ch, len, sr);
  for(let c = 0; c < ch; c++){
    const src = buffer.getChannelData(c);
    const dst = gated.getChannelData(c);
    for(let start = 0; start < len; start += CHUNK){
      const end = Math.min(start + CHUNK, len);
      applyNoiseGate(src.subarray(start, end), dst.subarray(start, end), end - start, threshold);
      if(len > CHUNK * 2) await new Promise(r => setTimeout(r, 0));
    }
    if(onProgress) onProgress((c + 0.6) / ch * 0.45);
  }
  const out = ctx.createBuffer(ch, len, sr);
  const step = bits > 1 ? 1 / Math.pow(2, bits - 1) : 0;
  for(let c = 0; c < ch; c++){
    const input = gated.getChannelData(c);
    const output = out.getChannelData(c);
    let hold = 0;
    let counter = 0;
    for(let start = 0; start < len; start += CHUNK){
      const end = Math.min(start + CHUNK, len);
      for(let i = start; i < end; i++){
        if(counter % down === 0){
          const s = input[i];
          if(bits === 1){
            hold = s >= 0 ? 0.8 : -0.8;
          }else{
            hold = Math.round(s / step) * step;
            if(hold > 1) hold = 1;
            else if(hold < -1) hold = -1;
          }
        }
        output[i] = hold;
        counter++;
      }
      if(len > CHUNK * 2) await new Promise(r => setTimeout(r, 0));
    }
    if(onProgress) onProgress(0.45 + (c + 1) / ch * 0.55);
  }
  return out;
}

async function exportPlaylistFxZip(){
  if(playlist.length === 0){ showToast('播放列表为空', true); return; }
  const audible = playlistAudibleItems();
  if(audible.length === 0){ showToast('播放列表里的曲目都已静音', true); return; }
  const speed = Math.max(0.25, parseFloat(speedSlider.value));
  const sr = exportSampleRate || ensureCtx().sampleRate;
  const bytesPerSample = (wavBitDepth === 32 ? 4 : wavBitDepth === 24 ? 3 : 2);
  const outCh = exportChannelMode === 'stereo' ? 2 : 1;
  const estimatedBytes = audible.reduce((sum, p) => {
    const frames = Math.ceil((p.buffer.duration / speed) * sr);
    return sum + 44 + frames * outCh * bytesPerSample;
  }, 0);
  const maxBytes = 80 * 1024 * 1024;
  if(estimatedBytes > maxBytes){
    showToast('效果链导出约 ' + (estimatedBytes / 1024 / 1024).toFixed(0) + 'MB，超过 80MB 上限，请缩短列表或降低导出采样率', true);
    return;
  }
  showProgress('按效果链渲染播放列表…', 0);
  try{
    const files = [];
    let totalBytes = 0;
    const total = audible.length;
    for(let i = 0; i < total; i++){
      const item = audible[i];
      const base = (item.name || 'track').replace(/\.[^.]+$/, '');
      let src = item.buffer;
      if(!bypassToggle.checked){
        src = await processBufferWithSettings(item.buffer, frac => {
          updateProgress(((i + frac * 0.35) / total) * 100);
        });
      }
      updateProgress(((i + 0.4) / total) * 100);
      let finalBuf = await renderFullFX(src, exportSampleRate, playlistTrimDb(item));
      finalBuf = applyExportChannelMode(finalBuf, exportChannelMode);
      if(normalizeToggleEl && normalizeToggleEl.checked){
        finalBuf = normalizeBuffer(finalBuf, normalizeModeSelect ? normalizeModeSelect.value : 'peak');
      }
      updateProgress(((i + 0.85) / total) * 100);
      const blob = encodeWav(finalBuf, wavBitDepth, exportDither);
      const bytes = new Uint8Array(await blob.arrayBuffer());
      totalBytes += bytes.length;
      if(totalBytes > maxBytes) throw new Error('生成结果超过 80MB，请分批导出');
      const idx = String(i + 1).padStart(2, '0');
      files.push({name: idx + '_' + sanitizeFilename(base) + '_FX' + channelModeFileSuffix(exportChannelMode) + '.wav', data: bytes});
      updateProgress(((i + 1) / total) * 100);
      await new Promise(r => setTimeout(r, 0));
    }
    const zipBlob = buildStoreZip(files);
    const d = new Date();
    const stamp = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(zipBlob);
    a.download = 'BIT-AUDIO-PLAYLIST_FX_' + stamp + '.zip';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    updateProgress(100);
    hideProgress();
    showToast('已按当前效果链导出 ' + files.length + ' 首，' + (zipBlob.size / 1024 / 1024).toFixed(1) + 'MB' + (playlist.length > files.length ? '，跳过 ' + (playlist.length - files.length) + ' 首静音' : ''));
  }catch(e){
    console.error('playlist fx zip error:', e);
    hideProgress();
    showToast('效果链导出失败: ' + (e.message || '未知错误'), true);
  }
}

if(playlistFxZipBtn) playlistFxZipBtn.addEventListener('click', exportPlaylistFxZip);

/* STABLE 1.68：播放列表响度匹配与逐轨增益补偿 */
function bufferPeakLevel(buffer){
  let peak = 0;
  for(let c = 0; c < buffer.numberOfChannels; c++){
    const data = buffer.getChannelData(c);
    for(let i = 0; i < data.length; i++){
      const v = data[i] < 0 ? -data[i] : data[i];
      if(v > peak) peak = v;
    }
  }
  return peak;
}

function playlistLufsTarget(){
  const mode = normalizeModeSelect ? normalizeModeSelect.value : 'peak';
  if(mode === 'lufs14') return -14;
  if(mode === 'lufs16') return -16;
  if(mode === 'lufs23') return -23;
  return -16;
}

async function matchPlaylistLoudness(){
  if(playlist.length === 0){ showToast('播放列表为空', true); return; }
  const target = playlistLufsTarget();
  showProgress('分析播放列表响度…', 0);
  let matched = 0, skipped = 0, limited = 0;
  let minTrim = Infinity, maxTrim = -Infinity;
  try{
    for(let i = 0; i < playlist.length; i++){
      const item = playlist[i];
      const lu = measureLufs(item.buffer);
      if(!lu || !isFinite(lu.integrated)){
        item.trimDb = 0;
        skipped++;
      }else{
        let trim = target - lu.integrated;
        const peak = bufferPeakLevel(item.buffer);
        if(peak > 0.001){
          const peakLimit = 20 * Math.log10(0.99 / peak);
          if(trim > peakLimit){
            trim = peakLimit;
            limited++;
          }
        }
        trim = Math.max(-24, Math.min(24, trim));
        item.trimDb = Math.round(trim * 10) / 10;
        if(item.trimDb < minTrim) minTrim = item.trimDb;
        if(item.trimDb > maxTrim) maxTrim = item.trimDb;
        matched++;
      }
      updateProgress(((i + 1) / playlist.length) * 100);
      await new Promise(r => setTimeout(r, 0));
    }
    renderPlaylist();
    applyPlaylistTrimGain();
    hideProgress();
    if(matched === 0){
      showToast('列表中没有可测量的音频，响度匹配未执行', true);
      return;
    }
    let note = '已匹配 ' + matched + ' 首到 ' + target + ' LUFS，补偿 ' +
      minTrim.toFixed(1) + ' ~ ' + maxTrim.toFixed(1) + ' dB';
    if(limited > 0) note += '，' + limited + ' 首受峰值限制';
    if(skipped > 0) note += '，' + skipped + ' 首无可测信号跳过';
    showToast(note);
  }catch(e){
    console.error('playlist match error:', e);
    hideProgress();
    showToast('响度匹配失败: ' + (e.message || '未知错误'), true);
  }
}

if(playlistMatchBtn) playlistMatchBtn.addEventListener('click', matchPlaylistLoudness);

/* STABLE 1.69：播放列表排序与 M3U 交接 */
function sortPlaylist(){
  if(playlist.length < 2){ showToast('至少需要两首音频才能排序', true); return; }
  const raw = prompt('排序方式：name / time / trim，前缀 - 表示倒序', 'name');
  if(raw === null) return;
  let key = raw.trim().toLowerCase();
  let reverse = false;
  if(key.charAt(0) === '-'){ reverse = true; key = key.slice(1).trim(); }
  if(key !== 'name' && key !== 'time' && key !== 'trim'){
    showToast('排序方式只支持 name、time 或 trim', true);
    return;
  }
  const active = playlist[currentPlaylistIndex] || null;
  const compare = (a, b) => {
    if(key === 'time') return a.buffer.duration - b.buffer.duration;
    if(key === 'trim') return playlistTrimDb(a) - playlistTrimDb(b);
    return String(a.name || '').localeCompare(String(b.name || ''), 'zh-CN', {numeric: true, sensitivity: 'base'});
  };
  playlist.sort(compare);
  if(reverse) playlist.reverse();
  if(active){
    currentPlaylistIndex = playlist.indexOf(active);
    applyPlaylistTrimGain();
  }
  renderPlaylist();
  const label = key === 'name' ? '名称' : key === 'time' ? '时长' : '增益补偿';
  showToast('已按' + label + (reverse ? '倒序' : '升序') + '重排 ' + playlist.length + ' 首');
}
if(playlistSortBtn) playlistSortBtn.addEventListener('click', sortPlaylist);

function exportPlaylistM3u(){
  const audible = playlistAudibleItems();
  if(audible.length === 0){ showToast('播放列表里没有可导出的曲目', true); return; }
  const lines = ['#EXTM3U'];
  audible.forEach(item => {
    const rawName = String(item.name || 'track').replace(/[\r\n]+/g, ' ').trim() || 'track';
    const label = rawName.replace(/\.[^.]+$/, '');
    lines.push('#EXTINF:' + Math.max(0, Math.round(item.buffer.duration)) + ',' + label);
    lines.push(rawName);
  });
  const content = '\uFEFF' + lines.join('\n') + '\n';
  const blob = new Blob([content], {type: 'audio/x-mpegurl;charset=utf-8'});
  const d = new Date();
  const stamp = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'BIT-AUDIO-PLAYLIST_' + stamp + '.m3u8';
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  const skipped = playlist.length - audible.length;
  showToast('已导出 ' + audible.length + ' 首为 M3U8' + (skipped ? '，跳过 ' + skipped + ' 首静音' : ''));
}
if(playlistM3uBtn) playlistM3uBtn.addEventListener('click', exportPlaylistM3u);


/* ============ STABLE 1.71：合并参数条 ============ */
const MIX_OPT_KEY = 'bitMixOptions';
const MIX_FORMATS = ['wav', 'mp3', 'flac'];
const mixGapEl = $('mixGap');
const mixFadeInEl = $('mixFadeIn');
const mixFadeOutEl = $('mixFadeOut');
const mixFormatEl = $('mixFormat');
const mixEstimateEl = $('mixEstimate');

function mixClamp(value, min, max, dflt){
  const n = parseFloat(value);
  if(!isFinite(n)) return dflt;
  return Math.max(min, Math.min(max, n));
}
function loadMixOptions(){
  let saved = {};
  try{ saved = JSON.parse(localStorage.getItem(MIX_OPT_KEY) || '{}') || {}; }catch(e){ saved = {}; }
  if(mixGapEl) mixGapEl.value = mixClamp(saved.gap, 0, 10, 0);
  if(mixFadeInEl) mixFadeInEl.value = mixClamp(saved.fadeIn, 0, 5, 0);
  if(mixFadeOutEl) mixFadeOutEl.value = mixClamp(saved.fadeOut, 0, 5, 0);
  if(mixFormatEl && MIX_FORMATS.indexOf(saved.format) >= 0) mixFormatEl.value = saved.format;
}
function readMixOptions(writeBack){
  const opts = {
    gap: mixClamp(mixGapEl && mixGapEl.value, 0, 10, 0),
    fadeIn: mixClamp(mixFadeInEl && mixFadeInEl.value, 0, 5, 0),
    fadeOut: mixClamp(mixFadeOutEl && mixFadeOutEl.value, 0, 5, 0),
    format: mixFormatEl && MIX_FORMATS.indexOf(mixFormatEl.value) >= 0 ? mixFormatEl.value : 'wav'
  };
  if(writeBack !== false){
    if(mixGapEl) mixGapEl.value = opts.gap;
    if(mixFadeInEl) mixFadeInEl.value = opts.fadeIn;
    if(mixFadeOutEl) mixFadeOutEl.value = opts.fadeOut;
    if(mixFormatEl) mixFormatEl.value = opts.format;
  }
  return opts;
}
function saveMixOptions(opts){
  try{ localStorage.setItem(MIX_OPT_KEY, JSON.stringify(opts)); }catch(e){}
}
function mixOutputSampleRate(){
  // 尚未创建音频上下文时按 48k 估，避免低估体积
  return audioCtx ? audioCtx.sampleRate : Math.max(exportSampleRate, 48000);
}
function mixBytesPerSecond(format, sampleRate){
  if(format === 'mp3') return (currentBitrate || 128) * 1000 / 8 * 1.03;
  if(format === 'flac') return sampleRate * 2 * 2 * 0.62;
  const bps = wavBitDepth === 32 ? 4 : wavBitDepth === 24 ? 3 : 2;
  return sampleRate * 2 * bps;
}
function estimateMixBytes(duration, format){
  return Math.max(0, duration) * mixBytesPerSecond(format, mixOutputSampleRate());
}
function updateMixEstimate(){
  if(!mixEstimateEl) return;
  const audible = playlistAudibleItems();
  if(!audible.length){ mixEstimateEl.textContent = '预计 --'; return; }
  const opts = readMixOptions(false);
  const totalDur = audible.reduce((sum, p) => sum + p.buffer.duration, 0) + opts.gap * (audible.length - 1);
  const bytes = estimateMixBytes(totalDur, opts.format);
  const sizeText = bytes >= 1024 * 1024
    ? (bytes / 1024 / 1024).toFixed(1) + 'MB'
    : Math.max(1, Math.round(bytes / 1024)) + 'KB';
  mixEstimateEl.textContent = 'MERGE ' + fmtTime(totalDur) + ' · ' + opts.format.toUpperCase() + ' ' + sizeText;
}
function trackChapterName(item, idx){
  const base = (item && item.name ? item.name.replace(/\.[^.]+$/, '') : '').trim();
  return (base || ('TRACK ' + String(idx + 1).padStart(2, '0'))).slice(0, 60);
}
[mixGapEl, mixFadeInEl, mixFadeOutEl].forEach(el => {
  if(!el) return;
  el.addEventListener('input', updateMixEstimate);
  el.addEventListener('change', ()=>{ saveMixOptions(readMixOptions()); updateMixEstimate(); });
});
if(mixFormatEl){
  mixFormatEl.addEventListener('change', ()=>{ saveMixOptions(readMixOptions()); updateMixEstimate(); });
}
loadMixOptions();

async function mergePlaylistToFile(){
  if(playlist.length === 0){ showToast('播放列表为空', true); return; }
  const audible = playlistAudibleItems();
  if(audible.length === 0){ showToast('播放列表里的曲目都已静音', true); return; }
  const opts = readMixOptions();
  saveMixOptions(opts);
  const gap = opts.gap;
  const format = opts.format;
  // 淡入淡出不能超过最短曲目的一半，避免两段包络撞在一起
  const shortest = Math.min(...audible.map(p => p.buffer.duration));
  const maxFade = Math.max(0, Math.min(5, shortest / 2 - 0.01));
  let fadeIn = Math.min(opts.fadeIn, maxFade);
  let fadeOut = Math.min(opts.fadeOut, maxFade);
  let fadeNote = '';
  if(fadeIn < opts.fadeIn || fadeOut < opts.fadeOut){
    fadeNote = ' · 淡入淡出已限制为 ' + maxFade.toFixed(2) + 's';
    showToast('有曲目较短，淡入淡出已限制为 ' + maxFade.toFixed(2) + 's');
  }
  const sr = ensureCtx().sampleRate;
  const totalDur = audible.reduce((sum, p) => sum + p.buffer.duration, 0) + gap * (audible.length - 1);
  const estBytes = estimateMixBytes(totalDur, format);
  const maxBytes = 80 * 1024 * 1024;
  if(estBytes > maxBytes){
    showToast('合并结果约 ' + (estBytes / 1024 / 1024).toFixed(0) + 'MB，超过 80MB 上限，请缩短列表或减少间隔', true);
    return;
  }
  // 当前曲目的标记先落回条目，WAV 章节才能用上最新内容
  if(currentPlaylistIndex >= 0) savePlaylistItemAnnotations(currentPlaylistIndex);
  showProgress('合并播放列表…', 0);
  try{
    const offline = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, Math.max(1, Math.ceil(totalDur * sr)), sr);
    let offset = 0;
    const total = audible.length;
    const cues = [];
    for(let i = 0; i < total; i++){
      const item = audible[i];
      const dur = item.buffer.duration;
      const source = offline.createBufferSource();
      source.buffer = item.buffer;
      const trimGain = offline.createGain();
      trimGain.gain.value = Math.pow(10, playlistTrimDb(item) / 20);
      const fadeGain = offline.createGain();
      fadeGain.gain.setValueAtTime(1, 0);
      source.connect(trimGain); trimGain.connect(fadeGain); fadeGain.connect(offline.destination);
      if(fadeIn > 0.001) scheduleCrossfadeCurve(fadeGain.gain, offset, fadeIn, true);
      if(fadeOut > 0.001) scheduleCrossfadeCurve(fadeGain.gain, offset + Math.max(0, dur - fadeOut), fadeOut, false);
      source.start(Math.max(0, offset));
      cues.push({time: offset, name: trackChapterName(item, i)});
      offset += dur + gap;
      updateProgress((i / total) * 40);
      if(i % 4 === 3) await new Promise(r => setTimeout(r, 0));
    }
    const rendered = await offline.startRendering();
    updateProgress(70);
    const tags = readId3Tags();
    if(!($('id3Title') && $('id3Title').value.trim())) tags.title = 'BIT-AUDIO MIX';
    const mp3Chapters = cues.map(c => ({time: c.time, name: c.name}));
    const audioOptions = format === 'wav'
      ? {tags, cues: cues}
      : (format === 'mp3' ? {tags, chapters: mp3Chapters, cover: getCoverForExport()} : {skipTags: true});
    const result = await encodeAudio(rendered, format, audioOptions || {});
    const d = new Date();
    const stamp = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(result.blob);
    a.download = 'BIT-AUDIO-MIX_' + stamp + '.' + result.ext;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    updateProgress(100);
    hideProgress();
    let note = '已合并 ' + total + ' 首 · ' + result.ext.toUpperCase() + ' · 时长 ' + fmtTime(rendered.duration);
    if(gap > 0) note += ' · 间隔 ' + gap.toFixed(1) + 's';
    if(fadeIn > 0.001 || fadeOut > 0.001) note += ' · 淡入 ' + fadeIn.toFixed(1) + 's / 淡出 ' + fadeOut.toFixed(1) + 's';
    if(format === 'wav') note += ' · ' + cues.length + ' 个章节';
    if(format === 'mp3'){
      const chapterCount = normalizeChapterPoints(mp3Chapters, rendered.duration).length;
      if(chapterCount) note += ' · ' + chapterCount + ' 章节';
      if(coverArt) note += ' · 封面';
    }
    showToast(note + fadeNote);
  }catch(e){
    console.error('playlist merge error:', e);
    hideProgress();
    showToast('合并失败: ' + (e.message || '未知错误'), true);
  }
}

if(playlistMergeBtn) playlistMergeBtn.addEventListener('click', mergePlaylistToFile);


/* STABLE 1.68：等功率交叉淡化合并 */
function scheduleCrossfadeCurve(param, start, duration, fadeIn){
  const n = 64;
  const curve = new Float32Array(n);
  for(let i = 0; i < n; i++){
    const t = i / (n - 1);
    curve[i] = fadeIn ? Math.sin(t * Math.PI / 2) : Math.cos(t * Math.PI / 2);
  }
  param.setValueCurveAtTime(curve, start, Math.max(0.001, duration));
}

async function mergePlaylistWithCrossfade(){
  if(playlist.length === 0){ showToast('播放列表为空', true); return; }
  const audible = playlistAudibleItems();
  if(audible.length === 0){ showToast('播放列表里的曲目都已静音', true); return; }
  if(audible.length === 1){ showToast('XFADE 至少需要两首音频', true); return; }
  const input = prompt('交叉淡化秒数（0.05~5）', '0.5');
  if(input === null) return;
  let xfade = parseFloat(input);
  if(!isFinite(xfade) || xfade <= 0){
    showToast('交叉淡化需要在 0.05~5 秒之间', true);
    return;
  }
  const shortest = Math.min(...audible.map(p => p.buffer.duration));
  const maxXfade = Math.min(5, shortest / 2);
  if(maxXfade < 0.05){ showToast('有曲目太短，无法做交叉淡化', true); return; }
  if(xfade > maxXfade){
    xfade = Math.max(0.05, Math.round(maxXfade * 100) / 100);
    showToast('交叉时长超过最短曲目的一半，已调整为 ' + xfade.toFixed(2) + 's');
  }
  const sr = ensureCtx().sampleRate;
  const totalDur = audible.reduce((sum, p) => sum + p.buffer.duration, 0) - xfade * (audible.length - 1);
  if(totalDur <= 0){ showToast('交叉时长过长，无法合并', true); return; }
  const xfadeFormat = readMixOptions(false).format;
  const wavBytes = estimateMixBytes(totalDur, xfadeFormat);
  const maxBytes = 80 * 1024 * 1024;
  if(wavBytes > maxBytes){
    showToast('交叉合并结果约 ' + (wavBytes / 1024 / 1024).toFixed(0) + 'MB，超过 80MB 上限，请缩短列表或减少交叉时长', true);
    return;
  }
  showProgress('交叉淡化合并播放列表…', 0);
  try{
    const offline = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, Math.max(1, Math.ceil(totalDur * sr)), sr);
    let offset = 0;
    const total = audible.length;
    const starts = [];
    for(let i = 0; i < total; i++){
      const item = audible[i];
      const source = offline.createBufferSource();
      source.buffer = item.buffer;
      const trimGain = offline.createGain();
      trimGain.gain.value = Math.pow(10, playlistTrimDb(item) / 20);
      const fadeGain = offline.createGain();
      source.connect(trimGain); trimGain.connect(fadeGain); fadeGain.connect(offline.destination);
      const dur = item.buffer.duration;
      if(i > 0){
        scheduleCrossfadeCurve(fadeGain.gain, offset, xfade, true);
      }else{
        fadeGain.gain.setValueAtTime(1, 0);
      }
      if(i < total - 1){
        scheduleCrossfadeCurve(fadeGain.gain, offset + dur - xfade, xfade, false);
      }
      source.start(offset);
      starts.push({time: offset, name: trackChapterName(item, i)});
      offset += dur - (i < total - 1 ? xfade : 0);
      updateProgress((i / total) * 30);
      if(i % 3 === 2) await new Promise(r => setTimeout(r, 0));
    }
    updateProgress(55);
    const rendered = await offline.startRendering();
    updateProgress(75);
    const tags = readId3Tags();
    if(!($('id3Title') && $('id3Title').value.trim())) tags.title = 'BIT-AUDIO XFADE';
    const chapters = starts.map(s => ({time: s.time, name: s.name}));
    const audioOptions = xfadeFormat === 'wav'
      ? {tags, cues: starts}
      : (xfadeFormat === 'mp3' ? {tags, chapters, cover: getCoverForExport()} : {skipTags: true});
    const xfadeResult = await encodeAudio(rendered, xfadeFormat, audioOptions || {});
    const d = new Date();
    const stamp = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(xfadeResult.blob);
    a.download = 'BIT-AUDIO-XFADE_' + stamp + '.' + xfadeResult.ext;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    updateProgress(100);
    hideProgress();
    let xfadeNote = '已交叉合并 ' + total + ' 首 · ' + xfadeResult.ext.toUpperCase() + '，交叉 ' + xfade.toFixed(2) + 's，时长 ' + fmtTime(rendered.duration);
    if(xfadeFormat === 'wav' || xfadeFormat === 'mp3'){
      const chapterCount = normalizeChapterPoints(chapters, rendered.duration).length;
      if(chapterCount) xfadeNote += ' · ' + chapterCount + ' 章节';
    }
    if(xfadeFormat === 'mp3' && coverArt) xfadeNote += ' · 封面';
    showToast(xfadeNote);
  }catch(e){
    console.error('playlist xfade error:', e);
    hideProgress();
    showToast('交叉合并失败: ' + (e.message || '未知错误'), true);
  }
}

if(playlistXfadeBtn) playlistXfadeBtn.addEventListener('click', mergePlaylistWithCrossfade);

function switchPlaylistItem(idx){
  if(idx < 0 || idx >= playlist.length) return;
  if(micRecording){ showToast('请先结束麦克风录音', true); return; }
  if(idx === currentPlaylistIndex) return;
  if(currentPlaylistIndex >= 0) savePlaylistItemAnnotations(currentPlaylistIndex);
  stop();
  const item = playlist[idx];
  currentPlaylistIndex = idx;
  applyPlaylistTrimGain();
  clearEditHistory();
  originalBuffer = item.buffer;
  originalChannelBuffer = null;
  updateClipboardButtons();
  currentFileName = item.name.replace(/\.[^.]+$/, '');
  fileNameEl.textContent = item.name;
  fileMetaEl.textContent =
    originalBuffer.numberOfChannels + 'ch · ' +
    originalBuffer.sampleRate + 'Hz · ' +
    fmtTime(originalBuffer.duration) + ' · ' + (item.meta || '播放列表');
  loadPlaylistItemAnnotations(item);
  clearSelection();
  computeAudioStats(originalBuffer);
  invalidateWaveformCache();
  processAudio().then(() => {
    drawWaveform();
  });
  renderPlaylist();
  showToast('已切换: ' + item.name);
}

function removeFromPlaylist(idx){
  if(idx < 0 || idx >= playlist.length) return;
  const wasActive = (idx === currentPlaylistIndex);
  playlist.splice(idx, 1);
  if(wasActive){
    if(playlist.length > 0){
      const newIdx = Math.min(idx, playlist.length - 1);
      currentPlaylistIndex = -1;  // 重置索引，避免 switchPlaylistItem 早退
      switchPlaylistItem(newIdx);
    } else {
      currentPlaylistIndex = -1;
      renderPlaylist();
      hideWorkspace();
    }
  } else {
    if(idx < currentPlaylistIndex) currentPlaylistIndex--;
    renderPlaylist();
  }
}

function escapeHtml(str){
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// 播放列表上一曲/下一曲
function playlistAudibleIndexes(){
  const list = [];
  playlist.forEach((p, i) => { if(!isPlaylistItemMuted(p)) list.push(i); });
  return list;
}
function getNextIndex(){
  const audible = playlistAudibleIndexes();
  if(audible.length === 0) return -1;
  if(shuffleMode){
    const candidates = audible.filter(i => i !== currentPlaylistIndex);
    if(candidates.length === 0) return -1;
    return candidates[Math.floor(Math.random() * candidates.length)];
  }
  for(let step = 1; step <= playlist.length; step++){
    const idx = (currentPlaylistIndex + step) % playlist.length;
    if(!isPlaylistItemMuted(playlist[idx])) return idx;
  }
  return -1;
}
function getPrevIndex(){
  if(playlist.length < 2) return -1;
  for(let step = 1; step <= playlist.length; step++){
    const idx = (currentPlaylistIndex - step + playlist.length) % playlist.length;
    if(!isPlaylistItemMuted(playlist[idx])) return idx;
  }
  return -1;
}
function hasAudibleAfterCurrent(){
  for(let i = currentPlaylistIndex + 1; i < playlist.length; i++){
    if(!isPlaylistItemMuted(playlist[i])) return true;
  }
  return false;
}
function playPrev(){
  if(playlist.length < 2) return;
  const prevIdx = getPrevIndex();
  if(prevIdx < 0){ showToast('没有可播放的上一首', true); return; }
  switchPlaylistItem(prevIdx);
  showToast('上一曲: ' + playlist[prevIdx].name);
}
function playNext(){
  if(playlist.length < 2) return;
  const nextIdx = getNextIndex();
  if(nextIdx < 0){ showToast('没有可播放的下一首', true); return; }
  switchPlaylistItem(nextIdx);
  showToast('下一曲: ' + playlist[nextIdx].name);
}
if(prevBtn) prevBtn.addEventListener('click', playPrev);
if(nextBtn) nextBtn.addEventListener('click', playNext);

/* 随机播放和重复模式 */
const shuffleBtn = $('shuffleBtn');
const repeatBtn = $('repeatBtn');
function updateShuffleBtn(){
  if(shuffleBtn) shuffleBtn.classList.toggle('active', shuffleMode);
}
function updateRepeatBtn(){
  if(repeatBtn){
    const labels = {none:'OFF', one:'ONE', all:'ALL'};
    repeatBtn.textContent = '\u21BB ' + labels[repeatMode];
    repeatBtn.classList.toggle('active', repeatMode !== 'none');
  }
}
updateShuffleBtn();
updateRepeatBtn();
if(shuffleBtn){
  shuffleBtn.addEventListener('click', ()=>{
    shuffleMode = !shuffleMode;
    localStorage.setItem('shuffleMode', shuffleMode);
    updateShuffleBtn();
    showToast(shuffleMode ? '随机播放已开启' : '随机播放已关闭');
  });
}
if(repeatBtn){
  repeatBtn.addEventListener('click', ()=>{
    const modes = ['all', 'one', 'none'];
    const curIdx = modes.indexOf(repeatMode);
    repeatMode = modes[(curIdx + 1) % modes.length];
    localStorage.setItem('repeatMode', repeatMode);
    updateRepeatBtn();
    const labels = {all:'列表循环', one:'单曲循环', none:'不循环'};
    showToast('重复模式: ' + labels[repeatMode]);
  });
}

async function loadFile(file){
  if(!file) return;
  if(!file.type.startsWith('audio/') && !/\.(mp3|wav|ogg|m4a|flac|aac|webm)$/i.test(file.name)){
    showToast('不支持的文件格式', true); return;
  }
  stop();
  if(currentPlaylistIndex >= 0) savePlaylistItemAnnotations(currentPlaylistIndex);
  const prevPlaylistIndex = currentPlaylistIndex;
  let loadedNewItem = false;
  loadCancelled = false;
  startFakeProgress('解码中…', true);
  try{
    const ctx = ensureCtx();
    const ab = await file.arrayBuffer();
    // 先把内嵌标签和 WAV 标记读出来，等解码成功后回填
    const isMp3 = /\.mp3$/i.test(file.name) || file.type === 'audio/mpeg';
    const isWav = /\.wav$/i.test(file.name) || /audio\/(x-)?wav/i.test(file.type);
    const embeddedTags = isMp3 ? readId3v2FromBuffer(ab) : (isWav ? readWavInfoFromBuffer(ab) : null);
    const embeddedCues = isWav
      ? readWavCuePointsFromBuffer(ab)
      : (isMp3 && embeddedTags && embeddedTags.chapters && embeddedTags.chapters.length ? embeddedTags.chapters : null);
    if(loadCancelled) return;
    updateProgress(95);
    clearEditHistory();
    originalBuffer = await ctx.decodeAudioData(ab.slice(0));
    originalChannelBuffer = null;
    currentPlaylistIndex = -1;
        resetBeatInfo();
    clearMarkers();
    let importedCues = 0;
    if(embeddedCues && embeddedCues.length && originalBuffer){
      markers = embeddedCues
        .filter(c=>Number.isFinite(c.time) && c.time >= 0 && c.time <= originalBuffer.duration + 0.01)
        .map((c, idx)=>({time: Math.min(originalBuffer.duration, c.time), name: c.name || ('M' + (idx + 1)), customName: true}));
      markers.sort((a, b)=>a.time - b.time);
      importedCues = markers.length;
      renderMarkers();
      updateMarkerCount();
      if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
    }
    if(loadCancelled) return;
    currentFileName = file.name.replace(/\.[^.]+$/, '');
    currentFileSize = file.size;
    fileNameEl.textContent = file.name;
    fileMetaEl.textContent =
      originalBuffer.numberOfChannels + 'ch · ' +
      originalBuffer.sampleRate + 'Hz · ' +
      fmtTime(originalBuffer.duration) + ' · ' +
      (file.size/1024/1024).toFixed(2) + 'MB';
    computeAudioStats(originalBuffer);
    let embeddedCoverLoaded = false;
    if(embeddedTags){
      applyEmbeddedTags(embeddedTags);
      embeddedCoverLoaded = applyEmbeddedCover(embeddedTags.cover);
    }
    clearSelection();
    const loadedPlaylistIdx = addToPlaylist(file.name, originalBuffer);
    loadedNewItem = true;
    if(loadedPlaylistIdx >= 0 && playlist[loadedPlaylistIdx] && playlist[loadedPlaylistIdx].buffer === originalBuffer){
      savePlaylistItemAnnotations(loadedPlaylistIdx);
    }
    showWorkspace();
    await processAudio();
    drawWaveform();
    hideProgress();
    let loadedMsg = '加载完成';
    if(embeddedTags) loadedMsg += ' · 已读取音频标签';
    if(embeddedCoverLoaded) loadedMsg += ' · 已读取封面';
    if(importedCues) loadedMsg += ' · 导入 ' + importedCues + ' 个标记';
    showToast(loadedMsg);
  }catch(err){
    if(loadCancelled){ if(!loadedNewItem) currentPlaylistIndex = prevPlaylistIndex; hideProgress(); return; }
    if(!loadedNewItem) currentPlaylistIndex = prevPlaylistIndex;
    console.error(err);
    hideProgress();
    showToast('解码失败：' + (err.message||'未知错误'), true);
  }
}

/* STABLE 1.54：一次选择或拖入多个文件，解码后依次放入播放列表 */
async function loadFiles(files){
  const supported = Array.from(files || []).filter(f =>
    f && (f.type.startsWith('audio/') || /\.(mp3|wav|ogg|m4a|flac|aac|webm)$/i.test(f.name))
  );
  if(supported.length === 0){ showToast('没有可导入的音频文件', true); return; }
  if(supported.length === 1){ loadFile(supported[0]); return; }
  let list = supported;
  if(list.length > PLAYLIST_MAX){
    list = list.slice(0, PLAYLIST_MAX);
    showToast('一次最多导入 ' + PLAYLIST_MAX + ' 首，已取前 ' + PLAYLIST_MAX + ' 首', true);
  }
  stop();
  if(currentPlaylistIndex >= 0) savePlaylistItemAnnotations(currentPlaylistIndex);
  currentPlaylistIndex = -1;
  loadCancelled = false;
  const ctx = ensureCtx();
  let firstBuffer = null, loaded = 0;
  const failed = [];
  try{
    for(let i = 0; i < list.length; i++){
      if(loadCancelled) break;
      const f = list[i];
      startFakeProgress('批量解码 ' + (i+1) + '/' + list.length + '…', true);
      try{
        const ab = await f.arrayBuffer();
        if(loadCancelled) break;
        updateProgress(92);
        const buf = await ctx.decodeAudioData(ab.slice(0));
        if(!buf || buf.duration < 0.02) throw new Error('音频太短');
        addToPlaylist(f.name, buf, '批量导入');
        if(!firstBuffer) firstBuffer = buf;
        loaded++;
        updateProgress(100);
      }catch(err){
        console.error('batch decode failed:', f.name, err);
        failed.push(f.name);
      }
    }
  }finally{
    hideProgress();
  }
  if(loaded === 0){
    showToast(loadCancelled ? '已取消批量导入' : '批量导入失败，请检查音频文件', true);
    return;
  }
  showWorkspace();
  const firstIdx = playlist.findIndex(p => p.buffer === firstBuffer);
  currentPlaylistIndex = -1;
  if(firstIdx >= 0) switchPlaylistItem(firstIdx);
  else if(playlist.length > 0) switchPlaylistItem(playlist.length - 1);
  let msg = '已批量导入 ' + loaded + ' 首';
  if(failed.length) msg += '，' + failed.length + ' 个失败';
  if(loadCancelled) msg += '（已取消剩余文件）';
  showToast(msg, failed.length > 0);
}

reloadBtn.addEventListener('click', hideWorkspace);

/* ============ URL LOAD（带下载进度 + 取消 + 自动重试） ============ */
async function loadFromUrl(url){
  url = url.trim();
  if(!url) return;
  stop();
  if(currentPlaylistIndex >= 0) savePlaylistItemAnnotations(currentPlaylistIndex);
  loadCancelled = false;
  loadAbortController = new AbortController();
  const maxRetries = 2;
  for(let attempt = 0; attempt <= maxRetries; attempt++){
    showProgress(attempt > 0 ? '重试下载 (' + attempt + '/' + maxRetries + ')…' : '下载中…', 0, true);
    try{
      if(typeof isSafeUrl === 'function' && !isSafeUrl(url)){
        throw new Error('不支持的 URL 协议或地址（禁止内网/本地）');
      }
      const resp = await fetch(url, {mode:'cors', signal: loadAbortController.signal});
      if(!resp.ok) throw new Error('HTTP ' + resp.status);
      const total = parseInt(resp.headers.get('content-length')) || 0;
      let loaded = 0;
      const chunks = [];
      const reader = resp.body.getReader();
      while(true){
        const {done, value} = await reader.read();
        if(done) break;
        chunks.push(value);
        loaded += value.length;
        if(total > 0) updateProgress(loaded / total * 100);
        else updateProgress(Math.min(90, loaded / 1000000 * 10));
      }
      const ab = new Uint8Array(loaded);
      let off = 0;
      for(const c of chunks){ ab.set(c, off); off += c.length; }
      if(loadCancelled) return;
      // 先把内嵌标签和 WAV 标记读出来
      const cleanUrl = url.split('?')[0];
      const isMp3 = /\.mp3$/i.test(cleanUrl);
      const isWav = /\.wav$/i.test(cleanUrl);
      const embeddedTags = isMp3 ? readId3v2FromBuffer(ab.buffer) : (isWav ? readWavInfoFromBuffer(ab.buffer) : null);
      const embeddedCues = isWav
        ? readWavCuePointsFromBuffer(ab.buffer)
        : (isMp3 && embeddedTags && embeddedTags.chapters && embeddedTags.chapters.length ? embeddedTags.chapters : null);
      // 解码
      startFakeProgress('解码中…', true);
      const ctx = ensureCtx();
      clearEditHistory();
      originalBuffer = await ctx.decodeAudioData(ab.buffer);
      originalChannelBuffer = null;
      currentPlaylistIndex = -1;
            resetBeatInfo();
      clearMarkers();
      let importedCues = 0;
      if(embeddedCues && embeddedCues.length && originalBuffer){
        markers = embeddedCues
          .filter(c=>Number.isFinite(c.time) && c.time >= 0 && c.time <= originalBuffer.duration + 0.01)
          .map((c, idx)=>({time: Math.min(originalBuffer.duration, c.time), name: c.name || ('M' + (idx + 1)), customName: true}));
        markers.sort((a, b)=>a.time - b.time);
        importedCues = markers.length;
        renderMarkers();
        updateMarkerCount();
        if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
      }
      if(loadCancelled) return;
      const name = url.split('/').pop().split('?')[0] || 'stream';
      currentFileName = name.replace(/\.[^.]+$/, '') || 'audio';
      fileNameEl.textContent = name;
      fileMetaEl.textContent =
        originalBuffer.numberOfChannels + 'ch · ' +
        originalBuffer.sampleRate + 'Hz · ' +
        fmtTime(originalBuffer.duration) + ' · URL';
      computeAudioStats(originalBuffer);
      let embeddedCoverLoaded = false;
      if(embeddedTags){
        applyEmbeddedTags(embeddedTags);
        embeddedCoverLoaded = applyEmbeddedCover(embeddedTags.cover);
      }
      clearSelection();
      const loadedPlaylistIdx = addToPlaylist(name, originalBuffer);
      if(loadedPlaylistIdx >= 0 && playlist[loadedPlaylistIdx] && playlist[loadedPlaylistIdx].buffer === originalBuffer){
        savePlaylistItemAnnotations(loadedPlaylistIdx);
      }
      showWorkspace();
      await processAudio();
      drawWaveform();
      hideProgress();
      let loadedMsg = '加载完成';
      if(embeddedTags) loadedMsg += ' · 已读取音频标签';
      if(embeddedCoverLoaded) loadedMsg += ' · 已读取封面';
      if(importedCues) loadedMsg += ' · 导入 ' + importedCues + ' 个标记';
      showToast(loadedMsg);
      return;
    }catch(err){
      if(loadCancelled || err.name === 'AbortError'){ hideProgress(); return; }
      if(attempt < maxRetries){
        await new Promise(r => setTimeout(r, 800));
        continue;
      }
      console.error(err);
      hideProgress();
      let msg = err.message || '未知错误';
      if(msg.indexOf('Failed to fetch') >= 0 || msg.indexOf('NetworkError') >= 0){
        msg = '下载失败：可能是 CORS 跨域限制或 URL 不可达';
      }
      showToast('加载失败：' + msg, true);
      return;
    }
  }
}

/* ============ STABLE 1.53：麦克风录音 ============ */
function fmtMicClock(seconds){
  const total = Math.max(0, Math.floor(seconds));
  const m = Math.floor(total / 60);
  const sec = total % 60;
  return String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
}
function updateMicButton(){
  const buttons = [micRecBtn, micDropBtn].filter(Boolean);
  for(const btn of buttons){
    btn.classList.toggle('on', micRecording);
    btn.disabled = micDecoding;
    btn.textContent = micDecoding ? '… MIC' : (micRecording ? '■ MIC ' + fmtMicClock(micElapsed) : (btn === micDropBtn ? '● MIC 录音' : '● MIC'));
    btn.title = micRecording ? '再次点击结束录音' : '录制麦克风，结束后作为新曲目载入';
  }
}
function releaseMicStream(){
  if(micStream){
    micStream.getTracks().forEach(track => { try{ track.stop(); }catch(e){} });
    micStream = null;
  }
}
function stopMicTimer(){
  if(micTimer){ clearInterval(micTimer); micTimer = null; }
}
function cancelMicRecording(){
  micSessionToken++;
  micRecording = false;
  micDecoding = false;
  stopMicTimer();
  if(micRecorder){
    micRecorder.onstop = null;
    try{ if(micRecorder.state !== 'inactive') micRecorder.stop(); }catch(e){}
    micRecorder = null;
  }
  micChunks = [];
  releaseMicStream();
  updateMicButton();
}
async function finishMicRecording(session, mimeType){
  releaseMicStream();
  stopMicTimer();
  micRecording = false;
  micRecorder = null;
  const chunks = micChunks.slice();
  micChunks = [];
  if(session !== micSessionToken){
    micDecoding = false;
    updateMicButton();
    return;
  }
  if(chunks.length === 0){
    micDecoding = false;
    updateMicButton();
    showToast('没有录到声音，请检查麦克风权限', true);
    return;
  }
  micDecoding = true;
  updateMicButton();
  try{
    const blob = new Blob(chunks, {type: mimeType || 'audio/webm'});
    const ab = await blob.arrayBuffer();
    const ctx = ensureCtx();
    const buf = await ctx.decodeAudioData(ab.slice(0));
    if(session !== micSessionToken) return;
    if(!buf || buf.duration < 0.05) throw new Error('录音太短');
    const d = new Date();
    const stamp = String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '-' + String(d.getHours()).padStart(2, '0') + String(d.getMinutes()).padStart(2, '0');
    const name = 'MIC ' + stamp;
    const beforeLen = playlist.length;
    addToPlaylist(name, buf, '麦克风录音');
    let idx = playlist.length - 1;
    if(playlist.length === beforeLen) idx = currentPlaylistIndex;
    currentPlaylistIndex = -1;
    switchPlaylistItem(idx);
    showWorkspace();
    showToast('麦克风录音已载入：' + fmtTime(buf.duration));
  }catch(err){
    console.error(err);
    showToast('麦克风录音解码失败：' + (err.message || '未知错误'), true);
  }finally{
    micDecoding = false;
    updateMicButton();
  }
}
async function startMicRecording(){
  if(micRecording || micDecoding) return;
  if(!window.isSecureContext){
    showToast('麦克风录音需要 HTTPS 或 localhost 环境', true);
    return;
  }
  if(!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function'){
    showToast('当前浏览器不支持麦克风录音', true);
    return;
  }
  if(typeof MediaRecorder === 'undefined'){
    showToast('当前浏览器不支持录音编码', true);
    return;
  }
  let stream = null;
  try{
    stream = await navigator.mediaDevices.getUserMedia({
      audio: {channelCount: 1, echoCancellation: false, noiseSuppression: false, autoGainControl: false}
    });
    micStream = stream;
    const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4'];
    let mimeType = '';
    for(const t of candidates){
      try{ if(MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)){ mimeType = t; break; } }catch(e){}
    }
    micRecorder = mimeType ? new MediaRecorder(stream, {mimeType}) : new MediaRecorder(stream);
    micChunks = [];
    micStartedAt = performance.now();
    micElapsed = 0;
    micRecording = true;
    micDecoding = false;
    updateMicButton();
    stop();
    const session = micSessionToken;
    micRecorder.ondataavailable = e => { if(e.data && e.data.size) micChunks.push(e.data); };
    micRecorder.onstop = () => finishMicRecording(session, mimeType || micRecorder.mimeType || 'audio/webm');
    micRecorder.start(250);
    micTimer = setInterval(() => {
      if(!micRecording) return;
      micElapsed = (performance.now() - micStartedAt) / 1000;
      if(micElapsed >= MIC_MAX_SECONDS){
        micElapsed = MIC_MAX_SECONDS;
        stopMicRecording();
        showToast('已达到 10 分钟录音上限，录音自动结束', true);
        return;
      }
      updateMicButton();
    }, 500);
    showToast('麦克风录音开始，再次点击 MIC 结束');
  }catch(err){
    if(stream){ stream.getTracks().forEach(track => { try{ track.stop(); }catch(e){} }); }
    micStream = null;
    micRecorder = null;
    micRecording = false;
    micDecoding = false;
    stopMicTimer();
    updateMicButton();
    const msg = err && err.name === 'NotAllowedError'
      ? '麦克风权限被拒绝，请在浏览器里允许麦克风'
      : (err && err.name === 'NotFoundError' ? '没有找到可用的麦克风' : (err.message || '未知错误'));
    showToast('无法开始麦克风录音：' + msg, true);
  }
}
function stopMicRecording(){
  if(!micRecording || !micRecorder) return;
  micRecording = false;
  micDecoding = true;
  micElapsed = (performance.now() - micStartedAt) / 1000;
  stopMicTimer();
  updateMicButton();
  try{
    if(micRecorder.state !== 'inactive') micRecorder.stop();
    else finishMicRecording(micSessionToken, micRecorder.mimeType || 'audio/webm');
  }catch(err){
    console.error(err);
    micDecoding = false;
    updateMicButton();
    showToast('结束录音失败：' + (err.message || '未知错误'), true);
  }
}
[micRecBtn, micDropBtn].filter(Boolean).forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    if(micDecoding) return;
    if(micRecording) stopMicRecording();
    else startMicRecording();
  });
});
updateMicButton();

/* ============ DEMO LOAD ============ */
/* 代码生成随机示例音乐：6乐器 + 28调式 + 丰富编曲 */
async function generateDemoAudio(){
  const sr = 44100;
  // ===== 12个根音（含升降号）=====
  const roots = [261.63,277.18,293.66,311.13,329.63,349.23,369.99,392.00,415.30,440.00,466.16,493.88];
  const root = roots[Math.floor(Math.random()*roots.length)];
  // ===== 10种调式 =====
  const modes = [
    {name:'major', scale:[0,2,4,5,7,9,11]},
    {name:'natural_minor', scale:[0,2,3,5,7,8,10]},
    {name:'harmonic_minor', scale:[0,2,3,5,7,8,11]},
    {name:'melodic_minor', scale:[0,2,3,5,7,9,11]},
    {name:'dorian', scale:[0,2,3,5,7,9,10]},
    {name:'phrygian', scale:[0,1,3,5,7,8,10]},
    {name:'mixolydian', scale:[0,2,4,5,7,9,10]},
    {name:'lydian', scale:[0,2,4,6,7,9,11]},
    {name:'blues', scale:[0,3,5,6,7,10]},
    {name:'pentatonic_major', scale:[0,2,4,7,9]},
  ];
  const mode = modes[Math.floor(Math.random()*modes.length)];
  // 和弦生成函数（基于调式音阶）
  function getChord(degree, seventh=false){
    const s = mode.scale;
    const rootSemi = s[degree % s.length];
    const octave = Math.floor(degree / s.length);
    const third = s[(degree+2) % s.length] + 12*Math.floor((degree+2)/s.length);
    const fifth = s[(degree+4) % s.length] + 12*Math.floor((degree+4)/s.length);
    if(seventh){
      const seventhN = s[(degree+6) % s.length] + 12*Math.floor((degree+6)/s.length);
      return [rootSemi, third-rootSemi, fifth-rootSemi, seventhN-rootSemi];
    }
    return [rootSemi, third-rootSemi, fifth-rootSemi];
  }
  // ===== 40种和弦进行（4-8小节）=====
  const progressions = [
    [0,4,5,3],[0,5,3,4],[5,3,0,4],[0,3,4,4],[0,5,4,0],[3,4,0,5],
    [0,2,3,4],[4,5,3,0],[0,3,0,4],[0,4,3,4],[5,0,3,4],[0,5,6,4],
    [3,0,4,5],[0,2,4,5],[4,0,5,3],[0,4,1,4],[0,5,1,4],[1,4,0,5],
    [0,3,6,4],[0,6,4,5],[6,4,0,5],[0,4,6,5],[2,5,1,4],[0,2,5,1],
    [0,5,6,3],[3,6,2,5],[0,3,6,2,5,1],[0,4,5,6,5,4],[0,5,3,6,2,5,1,4],
    [0,0,4,4],[5,5,1,1],[4,4,0,0],[0,5,0,5],[1,1,4,4],[5,1,4,5],
  ];
  const prog = progressions[Math.floor(Math.random()*progressions.length)];
  // ===== BPM 60-180 =====
  const bpm = 60 + Math.floor(Math.random()*121);
  const beat = 60 / bpm;
  // ===== 6种编曲风格 =====
  const arrStyles = ['full_rock','piano_ballad','electronic','jazz_trio','guitar_solo','funk'];
  const arrStyle = arrStyles[Math.floor(Math.random()*arrStyles.length)];
  // 每小节拍数
  const beatsPerBar = 4;
  // 段落结构：前奏(2) + 主歌(4) + 副歌(4) + 桥段(2) + 副歌(4) = 16小节
  const sections = [
    {name:'intro', bars:2, intensity:0.3},
    {name:'verse', bars:4, intensity:0.5},
    {name:'chorus', bars:4, intensity:1.0},
    {name:'bridge', bars:2, intensity:0.7},
    {name:'chorus2', bars:4, intensity:1.0},
  ];
  const totalBars = sections.reduce((s,sec)=>s+sec.bars, 0);
  const dur = totalBars * beatsPerBar * beat + 1;
  const ctx = new OfflineAudioContext(2, Math.ceil(sr * dur), sr);
  function note(semi, oct=4){ return root * Math.pow(2, oct-4) * Math.pow(2, semi/12); }
  // ===== 25种鼓点 =====
  const drumPatterns = [
    {kick:[0,2], snare:[1,3], hat:[0,0.5,1,1.5,2,2.5,3,3.5]},
    {kick:[0,1.5,2], snare:[1,3], hat:[0,0.5,1,1.5,2,2.5,3,3.5]},
    {kick:[0,2], snare:[1,3], hat:[0,0.25,0.5,0.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3,3.25,3.5,3.75]},
    {kick:[0,0.5,2,2.5], snare:[1,3], hat:[0,0.5,1,1.5,2,2.5,3,3.5]},
    {kick:[0,2,3], snare:[1,3], hat:[0,0.5,1,1.5,2,2.5,3,3.5]},
    {kick:[0,0.5,2], snare:[1,3], hat:[0,0.25,0.5,0.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3,3.25,3.5,3.75]},
    {kick:[0,2], snare:[1,3], hat:[0,1,2,3], ride:[0,0.5,1,1.5,2,2.5,3,3.5]},
    {kick:[0,1.75,2,3.75], snare:[1,3], hat:[0,0.5,1,1.5,2,2.5,3,3.5]},
    {kick:[0,2], snare:[1,3], hat:[0,0.5,1,1.5,2,2.5,3,3.5], tom:[1.5]},
    {kick:[0,0.25,0.5,2,2.25,2.5], snare:[1,3], hat:[0,0.5,1,1.5,2,2.5,3,3.5]},
    {kick:[0,2], snare:[1,3], hat:[]}, // 极简
    {kick:[0,1,2,3], snare:[], hat:[0,0.5,1,1.5,2,2.5,3,3.5]}, // 四 on floor
    {kick:[0,2], snare:[0.5,1.5,2.5,3.5], hat:[0,0.5,1,1.5,2,2.5,3,3.5]}, // 反拍
    {kick:[0,0.75,2,2.75], snare:[1,3], hat:[0,0.5,1,1.5,2,2.5,3,3.5]},
    {kick:[0,2], snare:[1,3], hat:[0,1,2,3], tom:[0.5,1.5,2.5,3.5]},
    {kick:[0,1.5,2], snare:[0.5,2.5], hat:[0,0.5,1,1.5,2,2.5,3,3.5]},
    {kick:[0,2,3.5], snare:[1,3], hat:[0,0.5,1,1.5,2,2.5,3,3.5]},
    {kick:[0,0.5,1.5,2,2.5,3.5], snare:[1,3], hat:[0,0.25,0.5,0.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3,3.25,3.5,3.75]},
    {kick:[0,2], snare:[1,3], hat:[0.25,0.75,1.25,1.75,2.25,2.75,3.25,3.75]}, //  offbeat hat
    {kick:[0,1,2,3], snare:[0.5,1.5,2.5,3.5], hat:[0,0.5,1,1.5,2,2.5,3,3.5]},
    {kick:[0,2], snare:[1,3], hat:[0,0.5,1,1.5,2,2.5,3,3.5], crash:[0]},
    {kick:[0,2], snare:[1,3], hat:[0,0.5,1,1.5,2,2.5,3,3.5], crash:[0,2]},
    {kick:[0.5,2.5], snare:[0,2], hat:[0,0.5,1,1.5,2,2.5,3,3.5]}, // 雷鬼
    {kick:[0,2], snare:[1,3], hat:[0,1,2,3], ride:[0.5,1.5,2.5,3.5]},
    {kick:[0,1,2,3], snare:[1,3], hat:[0,0.5,1,1.5,2,2.5,3,3.5]},
  ];
  const drumPat = drumPatterns[Math.floor(Math.random()*drumPatterns.length)];
  // ===== 失真曲线（随机强度）=====
  const distAmt = 3 + Math.random()*5;
  const dist = new Float32Array(512);
  for(let i=0;i<512;i++){ const x=(i/256)-1; dist[i]=Math.tanh(x*distAmt); }
  const softDistAmt = 1.5 + Math.random()*2;
  const softDist = new Float32Array(512);
  for(let i=0;i<512;i++){ const x=(i/256)-1; softDist[i]=Math.tanh(x*softDistAmt); }
  // ===== 乐器函数 =====
  function kick(t, vol=0.45){
    const o=ctx.createOscillator(); o.type='sine';
    o.frequency.setValueAtTime(160,t); o.frequency.exponentialRampToValueAtTime(35,t+0.12);
    const g=ctx.createGain(); g.gain.setValueAtTime(vol,t);
    g.gain.exponentialRampToValueAtTime(0.001,t+0.18);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+0.2);
  }
  function snare(t, vol=0.35){
    const n=ctx.createBufferSource(); const b=ctx.createBuffer(1,sr*0.25,sr); const d=b.getChannelData(0);
    for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; n.buffer=b;
    const f=ctx.createBiquadFilter(); f.type='bandpass'; f.frequency.value=1800; f.Q.value=0.8;
    const g=ctx.createGain(); g.gain.setValueAtTime(vol,t);
    g.gain.exponentialRampToValueAtTime(0.001,t+0.18);
    n.connect(f); f.connect(g); g.connect(ctx.destination); n.start(t); n.stop(t+0.25);
    const o=ctx.createOscillator(); o.type='triangle'; o.frequency.value=180;
    const og=ctx.createGain(); og.gain.setValueAtTime(vol*0.5,t);
    og.gain.exponentialRampToValueAtTime(0.001,t+0.1);
    o.connect(og); og.connect(ctx.destination); o.start(t); o.stop(t+0.12);
  }
  function hihat(t, vol=0.09){
    const n=ctx.createBufferSource(); const b=ctx.createBuffer(1,sr*0.06,sr); const d=b.getChannelData(0);
    for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; n.buffer=b;
    const f=ctx.createBiquadFilter(); f.type='highpass'; f.frequency.value=8000;
    const g=ctx.createGain(); g.gain.setValueAtTime(vol,t);
    g.gain.exponentialRampToValueAtTime(0.001,t+0.05);
    n.connect(f); f.connect(g); g.connect(ctx.destination); n.start(t); n.stop(t+0.06);
  }
  function ride(t, vol=0.08){
    const n=ctx.createBufferSource(); const b=ctx.createBuffer(1,sr*0.3,sr); const d=b.getChannelData(0);
    for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; n.buffer=b;
    const f=ctx.createBiquadFilter(); f.type='bandpass'; f.frequency.value=5000; f.Q.value=2;
    const g=ctx.createGain(); g.gain.setValueAtTime(vol,t);
    g.gain.exponentialRampToValueAtTime(0.001,t+0.25);
    n.connect(f); f.connect(g); g.connect(ctx.destination); n.start(t); n.stop(t+0.3);
  }
  function tom(t, vol=0.25){
    const o=ctx.createOscillator(); o.type='sine';
    o.frequency.setValueAtTime(200,t); o.frequency.exponentialRampToValueAtTime(80,t+0.2);
    const g=ctx.createGain(); g.gain.setValueAtTime(vol,t);
    g.gain.exponentialRampToValueAtTime(0.001,t+0.25);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+0.3);
  }
  function crash(t, vol=0.2){
    const n=ctx.createBufferSource(); const b=ctx.createBuffer(1,sr*1.0,sr); const d=b.getChannelData(0);
    for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*(1-i/d.length); n.buffer=b;
    const f=ctx.createBiquadFilter(); f.type='highpass'; f.frequency.value=4000;
    const g=ctx.createGain(); g.gain.setValueAtTime(vol,t);
    g.gain.exponentialRampToValueAtTime(0.001,t+0.8);
    n.connect(f); f.connect(g); g.connect(ctx.destination); n.start(t); n.stop(t+1.0);
  }
  function bass(freq, t, d, vol=0.18){
    const o=ctx.createOscillator(); o.type=Math.random()<0.5?'triangle':'sawtooth'; o.frequency.value=freq;
    const f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=600+Math.random()*400;
    const g=ctx.createGain();
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(vol,t+0.01);
    g.gain.setValueAtTime(vol*0.8,t+d*0.5);
    g.gain.exponentialRampToValueAtTime(0.001,t+d);
    o.connect(f); f.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+d+0.05);
  }
  function piano(freq, t, d, vol=0.16){
    [[1,1],[2,0.5],[3,0.25],[4,0.12]].forEach(([mult,v])=>{
      const o=ctx.createOscillator(); o.type='sine'; o.frequency.value=freq*mult;
      const g=ctx.createGain();
      g.gain.setValueAtTime(0,t);
      g.gain.linearRampToValueAtTime(vol*v,t+0.003);
      g.gain.exponentialRampToValueAtTime(0.001,t+d);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+d+0.05);
    });
  }
  function guitar(freq, t, d, vol=0.13){
    const o=ctx.createOscillator(); o.type=Math.random()<0.5?'square':'sawtooth'; o.frequency.value=freq;
    const s=ctx.createWaveShaper(); s.curve=softDist;
    const f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=2000+Math.random()*1500;
    const g=ctx.createGain();
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(vol,t+0.006);
    g.gain.setValueAtTime(vol*0.7,t+d*0.3);
    g.gain.exponentialRampToValueAtTime(0.001,t+d);
    o.connect(s); s.connect(f); f.connect(g); g.connect(ctx.destination);
    o.start(t); o.stop(t+d+0.05);
  }
  function elecGuitar(freq, t, d, vol=0.16){
    const o=ctx.createOscillator(); o.type='sawtooth'; o.frequency.value=freq;
    const lfo=ctx.createOscillator(); lfo.type='sine'; lfo.frequency.value=4+Math.random()*4;
    const lfoGain=ctx.createGain(); lfoGain.gain.value=freq*(0.01+Math.random()*0.03);
    lfo.connect(lfoGain); lfoGain.connect(o.frequency);
    const s=ctx.createWaveShaper(); s.curve=dist;
    const f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=1200+Math.random()*1000;
    const g=ctx.createGain();
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(vol,t+0.03);
    g.gain.setValueAtTime(vol,t+d*0.65);
    g.gain.exponentialRampToValueAtTime(0.001,t+d);
    o.connect(s); s.connect(f); f.connect(g); g.connect(ctx.destination);
    o.start(t); o.stop(t+d+0.1);
    lfo.start(t); lfo.stop(t+d+0.1);
  }
  function synthPad(freq, t, d, vol=0.07){
    [1, 1.005, 0.995].forEach(det=>{
      const o=ctx.createOscillator(); o.type=Math.random()<0.5?'sawtooth':'square'; o.frequency.value=freq*det;
      const f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=800+Math.random()*800;
      const g=ctx.createGain();
      g.gain.setValueAtTime(0,t);
      g.gain.linearRampToValueAtTime(vol,t+d*0.2);
      g.gain.setValueAtTime(vol,t+d*0.8);
      g.gain.linearRampToValueAtTime(0,t+d);
      o.connect(f); f.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t+d+0.05);
    });
  }
  function pluck(freq, t, d, vol=0.12){
    const o=ctx.createOscillator(); o.type='triangle'; o.frequency.value=freq;
    const g=ctx.createGain();
    g.gain.setValueAtTime(vol,t);
    g.gain.exponentialRampToValueAtTime(0.001,t+d);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+d+0.05);
  }
  // ===== 改进的旋律生成 =====
  function genMelody(totalBeats){
    const mel = [];
    const scaleLen = mode.scale.length;
    let cur = Math.floor(Math.random()*scaleLen);
    let remaining = totalBeats;
    // 旋律轮廓：随机选择
    const contours = ['up','down','wave','repeat','random'];
    const contour = contours[Math.floor(Math.random()*contours.length)];
    let contourDir = 1;
    while(remaining > 0){
      // 节奏型：八分、四分、附点、二分、十六分、休止
      const r = Math.random();
      let len;
      if(r < 0.15) len = 0.5;        // 八分
      else if(r < 0.25) len = 0.25;  // 十六分
      else if(r < 0.35) len = 1.5;   // 附点四分
      else if(r < 0.45) len = 2;     // 二分
      else if(r < 0.55) len = 0;     // 休止
      else len = 1;                  // 四分
      const actualLen = Math.min(len, remaining);
      if(actualLen <= 0){ remaining -= 0.25; continue; }
      // 旋律轮廓控制
      let step;
      if(contour === 'up') step = Math.floor(Math.random()*3);
      else if(contour === 'down') step = -Math.floor(Math.random()*3);
      else if(contour === 'wave'){ step = contourDir * (Math.floor(Math.random()*3)-1); if(Math.random()<0.2) contourDir *= -1; }
      else if(contour === 'repeat') step = Math.random()<0.7 ? 0 : Math.floor(Math.random()*3)-1;
      else step = Math.floor(Math.random()*7)-3; // 大跳
      // 偶尔大跳
      if(Math.random() < 0.1) step = Math.floor(Math.random()*9)-4;
      cur += step;
      cur = Math.max(0, Math.min(scaleLen*3-1, cur));
      const octave = 4 + Math.floor(cur / scaleLen);
      const degree = cur % scaleLen;
      if(len === 0){
        mel.push([0, actualLen]); // 休止
      }else{
        mel.push([note(mode.scale[degree], octave), actualLen]);
      }
      remaining -= actualLen;
    }
    return mel;
  }
  // ===== 编曲：按段落和风格 =====
  function playSection(section, startT){
    let t = startT;
    const intensity = section.intensity;
    const useDrums = arrStyle !== 'piano_ballad' || intensity > 0.4;
    const useBass = intensity > 0.2;
    const usePiano = arrStyle === 'piano_ballad' || arrStyle === 'full_rock' || arrStyle === 'jazz_trio' || intensity > 0.5;
    const useGuitar = arrStyle === 'full_rock' || arrStyle === 'guitar_solo' || arrStyle === 'funk' || (intensity > 0.6 && Math.random()<0.5);
    const useElecGuitar = arrStyle === 'full_rock' || arrStyle === 'guitar_solo' || (intensity > 0.7 && Math.random()<0.5);
    const useSynth = arrStyle === 'electronic' || (intensity > 0.5 && Math.random()<0.3);
    const usePluck = arrStyle === 'funk' || arrStyle === 'electronic';
    for(let bar=0; bar<section.bars; bar++){
      const ci = (bar + Math.floor(startT/(beatsPerBar*beat))) % prog.length;
      const chord = getChord(prog[ci], Math.random()<0.3);
      const chordNotes = chord.map(s => note(s, 4));
      const rootNote = note(chord[0], 3);
      const barVol = intensity;
      // 鼓
      if(useDrums){
        for(let b=0;b<beatsPerBar;b++){
          const bt=t+b*beat;
          (drumPat.kick||[]).forEach(k=>{ if(k===b) kick(bt, 0.4*barVol); });
          (drumPat.snare||[]).forEach(s=>{ if(s===b) snare(bt, 0.3*barVol); });
          (drumPat.hat||[]).forEach(h=>hihat(bt+h*beat, 0.07*barVol));
          (drumPat.ride||[]).forEach(r=>ride(bt+r*beat, 0.06*barVol));
          (drumPat.tom||[]).forEach(tm=>{ if(tm===b) tom(bt, 0.2*barVol); });
          (drumPat.crash||[]).forEach(c=>{ if(c===b && bar===0) crash(bt, 0.15*barVol); });
        }
      }
      // 贝斯
      if(useBass){
        const bassPattern = Math.floor(Math.random()*3);
        if(bassPattern===0){ // 每拍根音
          for(let b=0;b<beatsPerBar;b++) bass(rootNote, t+b*beat, beat*0.9, 0.15*barVol);
        }else if(bassPattern===1){ // 根五根五
          bass(rootNote, t, beat*0.9, 0.16*barVol);
          bass(note(chord[0]+7, 3), t+beat, beat*0.9, 0.14*barVol);
          bass(rootNote, t+beat*2, beat*0.9, 0.16*barVol);
          bass(note(chord[0]+7, 3), t+beat*3, beat*0.9, 0.14*barVol);
        }else{ //  walking bass
          for(let b=0;b<beatsPerBar;b++){
            const semi = chord[0] + (b%2===0 ? 0 : (b===1?4:7));
            bass(note(semi, 3), t+b*beat, beat*0.85, 0.14*barVol);
          }
        }
      }
      // 钢琴/和弦垫
      if(usePiano){
        if(Math.random()<0.5){ // 柱式和弦
          for(let b=0;b<beatsPerBar;b+=2){
            chordNotes.forEach(n=>piano(n, t+b*beat, beat*1.8, (b===0?0.15:0.1)*barVol));
          }
        }else{ // 分解和弦
          const pat = [chordNotes[0],chordNotes[1],chordNotes[2],chordNotes[1],chordNotes[0],chordNotes[2],chordNotes[1],chordNotes[2]];
          for(let i=0;i<8;i++) piano(pat[i], t+i*beat*0.5, beat*0.4, 0.1*barVol);
        }
      }
      // 合成器垫音
      if(useSynth){
        synthPad(chordNotes[0], t, beat*beatsPerBar, 0.05*barVol);
        if(chordNotes.length>2) synthPad(chordNotes[2], t, beat*beatsPerBar, 0.04*barVol);
      }
      // 吉他
      if(useGuitar){
        if(arrStyle==='funk'){ // 放克切音
          for(let b=0;b<beatsPerBar;b++){
            if(Math.random()<0.7) guitar(chordNotes[b%chordNotes.length], t+b*beat+beat*0.1, beat*0.3, 0.1*barVol);
          }
        }else{ // 普通分解
          const pat=[chordNotes[0],chordNotes[1],chordNotes[2],chordNotes[1]];
          for(let i=0;i<4;i++) guitar(pat[i], t+i*beat, beat*0.45, 0.1*barVol);
        }
      }
      // 拨弦
      if(usePluck){
        for(let b=0;b<beatsPerBar;b++){
          if(Math.random()<0.6) pluck(chordNotes[Math.floor(Math.random()*chordNotes.length)], t+b*beat+beat*0.25, beat*0.3, 0.09*barVol);
        }
      }
      t += beat*beatsPerBar;
    }
    return t;
  }
  // 播放所有段落
  let curT = 0;
  for(const sec of sections){
    curT = playSection(sec, curT);
  }
  // ===== 主旋律（电吉他/钢琴，按段落变化）=====
  const melody = genMelody(totalBars * beatsPerBar);
  let mt = 0;
  let melodyBar = 0;
  for(let loop=0; loop<1; loop++){
    for(let i=0;i<melody.length;i++){
      if(melody[i][0] > 0){
        // 主歌用钢琴，副歌用电吉他
        const curSec = sections.find(s => {
          const start = sections.slice(0, sections.indexOf(s)).reduce((a,b)=>a+b.bars,0);
          return melodyBar >= start && melodyBar < start + s.bars;
        });
        if(curSec && curSec.intensity > 0.6){
          elecGuitar(melody[i][0], mt, beat*melody[i][1]*0.92, 0.13);
        }else{
          piano(melody[i][0], mt, beat*melody[i][1]*0.9, 0.12);
        }
      }
      mt += beat*melody[i][1];
      melodyBar = Math.floor(mt / (beatsPerBar*beat));
    }
  }
  return await ctx.startRendering();
}

demoBtn.addEventListener('click', ()=>{
  stop();
  if(currentPlaylistIndex >= 0) savePlaylistItemAnnotations(currentPlaylistIndex);
  currentPlaylistIndex = -1;
  startFakeProgress('生成随机示例中…', true);
  setTimeout(async ()=>{
    try{
      clearEditHistory();
      originalBuffer = await generateDemoAudio();
      originalChannelBuffer = null;
            resetBeatInfo();
      clearMarkers();
      if(loadCancelled) return;
      updateProgress(90);
      currentFileName = 'demo';
      fileNameEl.textContent = 'demo.mp3';
      fileMetaEl.textContent =
        originalBuffer.numberOfChannels + 'ch · ' +
        originalBuffer.sampleRate + 'Hz · ' +
        fmtTime(originalBuffer.duration) + ' · 随机示例';
      computeAudioStats(originalBuffer);
      clearSelection();
      addToPlaylist('demo.mp3', originalBuffer);
      showWorkspace();
      await processAudio();
      drawWaveform();
      updateProgress(100);
      hideProgress();
      showToast('随机示例加载完成');
    }catch(e){
      console.error('demo load error:', e);
      hideProgress();
      showToast('示例加载失败: ' + (e.message || e), true);
    }
  }, 100);
});

/* ============ 噪声生成器 ============ */
function generateNoise(type, duration, sampleRate){
  const sr = sampleRate || 44100;
  const len = Math.floor(duration * sr);
  const ctx = ensureCtx();
  const buf = ctx.createBuffer(2, len, sr);
  for(let ch=0; ch<2; ch++){
    const data = buf.getChannelData(ch);
    if(type === 'white'){
      for(let i=0;i<len;i++) data[i] = Math.random()*2-1;
    }else if(type === 'pink'){
      // Paul Kellet 粉噪声算法
      let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
      for(let i=0;i<len;i++){
        const white = Math.random()*2-1;
        b0 = 0.99886*b0 + white*0.0555179;
        b1 = 0.99332*b1 + white*0.0750759;
        b2 = 0.96900*b2 + white*0.1538520;
        b3 = 0.86650*b3 + white*0.3104856;
        b4 = 0.55000*b4 + white*0.5329522;
        b5 = -0.7616*b5 - white*0.0168980;
        data[i] = (b0+b1+b2+b3+b4+b5+b6+white*0.5362)*0.11;
        b6 = white*0.115926;
      }
    }else if(type === 'brown'){
      // 棕色噪声（布朗噪声）
      let last = 0;
      for(let i=0;i<len;i++){
        const white = Math.random()*2-1;
        last = (last + 0.02*white)/1.02;
        data[i] = last*3.5;
      }
    }
  }
  return buf;
}
const noiseBtn = $('noiseBtn');
const noiseMenu = $('noiseMenu');
if(noiseBtn){
  noiseBtn.addEventListener('click', e=>{
    e.stopPropagation();
    silenceMenu.classList.add('hidden');
    channelMenu.classList.add('hidden');
    noiseMenu.classList.toggle('hidden');
  });
}
document.querySelectorAll('.dropdown-item[data-noise]').forEach(item=>{
  item.addEventListener('click', ()=>{
    const val = item.dataset.noise;
    noiseMenu.classList.add('hidden');
    stop();
    if(currentPlaylistIndex >= 0) savePlaylistItemAnnotations(currentPlaylistIndex);
    currentPlaylistIndex = -1;
    startFakeProgress('生成噪声中…', true);
    setTimeout(()=>{
      try{
        let type = val, dur = 10;
        if(val.includes('-')){
          const parts = val.split('-');
          type = parts[0];
          dur = parseInt(parts[1]);
        }
        const typeNames = {white:'白噪声', pink:'粉噪声', brown:'棕噪声'};
        clearEditHistory();
        originalBuffer = generateNoise(type, dur);
        originalChannelBuffer = null;
                resetBeatInfo();
        clearMarkers();
        currentFileName = type + '-' + dur + 's';
        fileNameEl.textContent = type + '-' + dur + 's.wav';
        fileMetaEl.textContent = '2ch · 44100Hz · ' + dur + 's · ' + typeNames[type];
        computeAudioStats(originalBuffer);
        clearSelection();
        addToPlaylist(type + '-' + dur + 's.wav', originalBuffer);
        showWorkspace();
        processAudio().then(()=>{
          drawWaveform();
          updateProgress(100);
          hideProgress();
          showToast(typeNames[type] + ' 生成完成');
        });
      }catch(e){
        console.error('noise gen error:', e);
        hideProgress();
        showToast('噪声生成失败: ' + (e.message || e), true);
      }
    }, 100);
  });
});

// STABLE 1.18 新增：静音检测与去除
let silenceRegions = [];  // [{start, end}] 静音区域（秒）
let silenceStats = null;  // {totalSilence, silenceRatio, regionCount}

function detectSilence(buffer, thresholdDb, minDurationMs){
  const sr = buffer.sampleRate;
  const ch = buffer.numberOfChannels;
  const threshold = Math.pow(10, thresholdDb / 20);
  const minSamples = Math.floor(sr * minDurationMs / 1000);
  const regions = [];
  // 分块检测，每块 10ms
  const blockSize = Math.max(1, Math.floor(sr * 0.01));
  const totalBlocks = Math.floor(buffer.length / blockSize);
  let inSilence = false;
  let silenceStart = 0;
  let totalSilenceSamples = 0;

  for(let b = 0; b < totalBlocks; b++){
    const start = b * blockSize;
    const end = Math.min(start + blockSize, buffer.length);
    let peak = 0;
    for(let c = 0; c < ch; c++){
      const data = buffer.getChannelData(c);
      for(let i = start; i < end; i++){
        const v = Math.abs(data[i]);
        if(v > peak) peak = v;
      }
    }
    const isSilent = peak < threshold;
    if(isSilent && !inSilence){
      inSilence = true;
      silenceStart = start;
    }else if(!isSilent && inSilence){
      inSilence = false;
      const dur = start - silenceStart;
      if(dur >= minSamples){
        regions.push({start: silenceStart / sr, end: start / sr});
        totalSilenceSamples += dur;
      }
    }
  }
  // 处理文件末尾的静音
  if(inSilence){
    const dur = buffer.length - silenceStart;
    if(dur >= minSamples){
      regions.push({start: silenceStart / sr, end: buffer.length / sr});
      totalSilenceSamples += dur;
    }
  }
  return {
    regions,
    totalSilence: totalSilenceSamples / sr,
    silenceRatio: totalSilenceSamples / buffer.length,
    regionCount: regions.length
  };
}

function removeSilence(buffer, regions){
  if(!regions || regions.length === 0) return buffer;
  const sr = buffer.sampleRate;
  const ch = buffer.numberOfChannels;
  // 计算非静音片段
  const keepRanges = [];
  let lastEnd = 0;
  for(const r of regions){
    const startSample = Math.floor(r.start * sr);
    if(startSample > lastEnd){
      keepRanges.push({start: lastEnd, end: startSample});
    }
    lastEnd = Math.floor(r.end * sr);
  }
  if(lastEnd < buffer.length){
    keepRanges.push({start: lastEnd, end: buffer.length});
  }
  // 计算新长度
  let newLen = 0;
  for(const r of keepRanges) newLen += r.end - r.start;
  if(newLen <= 0) return buffer;
  const ctx = ensureCtx();
  const newBuf = ctx.createBuffer(ch, newLen, sr);
  for(let c = 0; c < ch; c++){
    const src = buffer.getChannelData(c);
    const dst = newBuf.getChannelData(c);
    let offset = 0;
    for(const r of keepRanges){
      dst.set(src.subarray(r.start, r.end), offset);
      offset += r.end - r.start;
    }
  }
  return newBuf;
}

// STABLE 1.66：静音分段导出
function getNonSilentSegments(buffer, regions){
  const sr = buffer.sampleRate;
  const minSamples = Math.max(1, Math.floor(sr * 0.05));
  const keep = [];
  let lastEnd = 0;
  for(const r of regions){
    const start = Math.max(0, Math.min(buffer.length, Math.floor(r.start * sr)));
    const end = Math.max(0, Math.min(buffer.length, Math.floor(r.end * sr)));
    if(start > lastEnd) keep.push({start: lastEnd, end: start});
    lastEnd = Math.max(lastEnd, end);
  }
  if(lastEnd < buffer.length) keep.push({start: lastEnd, end: buffer.length});
  return keep.filter(r => r.end - r.start >= minSamples);
}

function segmentName(startSec, idx){
  const m = Math.floor(startSec / 60);
  const s = Math.floor(startSec % 60);
  return 'segment_' + String(idx).padStart(2, '0') + '_' + m + 'm' + String(s).padStart(2, '0') + 's.wav';
}

async function exportSilenceSegmentsByZip(){
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  if(originalBuffer.duration > 1800){ showToast('音频太长，分段导出容易吃满内存，建议先裁剪到 30 分钟内', true); return; }
  try{
    const result = detectSilence(originalBuffer,
      parseInt(silenceThreshold.value),
      parseInt(silenceMinDur.value));
    silenceRegions = result.regions;
    silenceStats = result;
    drawWaveform();
    if(result.regions.length === 0){
      showToast('未检测到静音，无法分段', true);
      return;
    }
    const segments = getNonSilentSegments(originalBuffer, result.regions);
    if(segments.length === 0){
      showToast('没有可导出的非静音片段', true);
      return;
    }
    if(segments.length > 200){
      showToast('非静音片段超过 200 段，建议提高静音阈值或延长最小时长', true);
      return;
    }
    const bytesPerSample = originalBuffer.numberOfChannels * (wavBitDepth === 32 ? 4 : wavBitDepth === 24 ? 3 : 2);
    const estimatedBytes = segments.reduce((sum, r) => sum + (r.end - r.start) * bytesPerSample, 0);
    if(estimatedBytes > 80 * 1024 * 1024){
      showToast('分段原档约 ' + (estimatedBytes / 1024 / 1024).toFixed(0) + 'MB，超过 80MB 上限，请先裁剪音频', true);
      return;
    }
    startFakeProgress('按静音分段导出…', false);
    const files = [];
    for(let i = 0; i < segments.length; i++){
      const r = segments[i];
      const part = sliceBuffer(originalBuffer, r.start / originalBuffer.sampleRate, r.end / originalBuffer.sampleRate);
      const blob = encodeWav(part, wavBitDepth, exportDither);
      const bytes = new Uint8Array(await blob.arrayBuffer());
      files.push({name: segmentName(r.start / originalBuffer.sampleRate, i + 1), data: bytes});
      updateProgress((i + 1) / segments.length * 100);
      await new Promise(r => setTimeout(r, 0));
    }
    const zipBlob = buildStoreZip(files);
    const d = new Date();
    const stamp = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    const base = (currentFileName || 'audio').replace(/\.[^.]+$/, '');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(zipBlob);
    link.download = sanitizeFilename(base) + '_segments_' + stamp + '.zip';
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(link.href), 2000);
    hideProgress();
    showToast('已按静音切成 ' + files.length + ' 段，打包为 ZIP');
  }catch(e){
    console.error('silence split zip error:', e);
    hideProgress();
    showToast('分段导出失败：' + (e.message || '内存不足'), true);
  }
}

/* STABLE 1.67：把静音切出来的非静音段变成可编辑的章节标记 */
function createSilenceSegmentMarkers(){
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  if(originalBuffer.duration > 1800){ showToast('音频太长，建议先裁剪到 30 分钟内再生成段落标记', true); return; }
  const result = detectSilence(originalBuffer,
    parseInt(silenceThreshold.value),
    parseInt(silenceMinDur.value));
  silenceRegions = result.regions;
  silenceStats = result;
  drawWaveform();
  if(result.regions.length === 0){
    showToast('未检测到静音，无法生成段落标记', true);
    return;
  }
  const segments = getNonSilentSegments(originalBuffer, result.regions);
  if(segments.length === 0){
    showToast('没有可标记的非静音片段', true);
    return;
  }
  if(segments.length > 200){
    showToast('非静音片段超过 200 段，建议提高静音阈值或延长最小时长', true);
    return;
  }
  const usedNames = new Set(markers.map(m => String(m.name || '')));
  let added = 0, skipped = 0;
  for(const seg of segments){
    const t = seg.start / originalBuffer.sampleRate;
    if(markers.some(m => Math.abs(m.time - t) < 0.02)){
      skipped++;
      continue;
    }
    let n = added + 1;
    let name = 'SEG ' + String(n).padStart(2, '0');
    while(usedNames.has(name)){
      n++;
      name = 'SEG ' + String(n).padStart(2, '0');
    }
    usedNames.add(name);
    markers.push({time: t, name: name, customName: true});
    added++;
  }
  if(added === 0){
    showToast('没有新增标记：这些段落起点附近已经存在标记', true);
    return;
  }
  markers.sort((a, b) => a.time - b.time);
  renderMarkers();
  updateMarkerCount();
  updateExportHint();
  if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
  showToast('已生成 ' + added + ' 个段落标记' + (skipped ? '，跳过 ' + skipped + ' 个重复点' : ''));
}

function trimEdgeSilence(buffer, thresholdDb, minDurationMs){
  const stats = detectSilence(buffer, thresholdDb, minDurationMs);
  let trimStart = 0;
  let trimEnd = buffer.duration;
  if(stats.regions.length > 0){
    const first = stats.regions[0];
    const last = stats.regions[stats.regions.length - 1];
    if(first.start < 0.02) trimStart = first.end;
    if(buffer.duration - last.end < 0.02) trimEnd = last.start;
  }
  if(trimEnd - trimStart < 0.05 || (trimStart === 0 && trimEnd === buffer.duration)) return null;
  return {
    buffer: sliceBuffer(buffer, trimStart, trimEnd),
    trimStart: trimStart,
    trimEnd: trimEnd,
    regions: stats.regions
  };
}

const silenceBtn = $('silenceBtn');
const silenceMenu = $('silenceMenu');
const silenceThreshold = $('silenceThreshold');
const silenceThresholdVal = $('silenceThresholdVal');
const silenceMinDur = $('silenceMinDur');
const silenceMinDurVal = $('silenceMinDurVal');

if(silenceBtn){
  silenceBtn.addEventListener('click', e=>{
    e.stopPropagation();
    noiseMenu.classList.add('hidden');
    channelMenu.classList.add('hidden');
    silenceMenu.classList.toggle('hidden');
  });
}
if(silenceThreshold){
  silenceThreshold.addEventListener('input', ()=>{
    silenceThresholdVal.textContent = silenceThreshold.value + 'dB';
  });
}
if(silenceMinDur){
  silenceMinDur.addEventListener('input', ()=>{
    silenceMinDurVal.textContent = silenceMinDur.value + 'ms';
  });
}
document.querySelectorAll('.dropdown-item[data-silence]').forEach(item=>{
  item.addEventListener('click', ()=>{
    const action = item.dataset.silence;
    silenceMenu.classList.add('hidden');
    if(!originalBuffer){ showToast('请先加载音频', true); return; }

    if(action === 'detect'){
      startFakeProgress('检测静音中…', true);
      setTimeout(()=>{
        try{
          const result = detectSilence(originalBuffer,
            parseInt(silenceThreshold.value),
            parseInt(silenceMinDur.value));
          silenceRegions = result.regions;
          silenceStats = result;
          drawWaveform();
          updateProgress(100);
          hideProgress();
          showToast(`检测到 ${result.regionCount} 处静音，共 ${result.totalSilence.toFixed(1)}s (${(result.silenceRatio*100).toFixed(1)}%)`);
        }catch(e){
          console.error('silence detect error:', e);
          hideProgress();
          showToast('静音检测失败', true);
        }
      }, 100);
    }else if(action === 'trimedges'){
      startFakeProgress('裁剪首尾静音…', true);
      setTimeout(()=>{
        try{
          const th = parseInt(silenceThreshold.value);
          const md = parseInt(silenceMinDur.value);
          const res = trimEdgeSilence(originalBuffer, th, md);
          if(!res){
            hideProgress();
            showToast('首尾没有可裁的静音', true);
            return;
          }
          stop();
          pushEditHistory('裁剪首尾静音');
          const oldDur = originalBuffer.duration;
          markers = markers
            .filter(m => m.time >= res.trimStart && m.time <= res.trimEnd)
            .map(m => ({...m, time: m.time - res.trimStart}));
          originalBuffer = res.buffer;
          originalChannelBuffer = null;
          silenceRegions = [];
          silenceStats = null;
          resetBeatInfo();
          invalidateWaveformCache();
          fileMetaEl.textContent =
            originalBuffer.numberOfChannels + 'ch · ' +
            originalBuffer.sampleRate + 'Hz · ' +
            fmtTime(originalBuffer.duration) + ' · 首尾静音已裁';
          computeAudioStats(originalBuffer);
          clearSelection();
          processAudio().then(()=>{
            drawWaveform();
            updateProgress(100);
            hideProgress();
            showToast(`首尾静音已裁：${oldDur.toFixed(1)}s → ${originalBuffer.duration.toFixed(1)}s`);
          });
        }catch(e){
          console.error('silence trim error:', e);
          hideProgress();
          showToast('裁剪首尾静音失败', true);
        }
      }, 100);
    }else if(action === 'remove'){
      if(!silenceRegions || silenceRegions.length === 0){
        // 先检测再去除
        const result = detectSilence(originalBuffer,
          parseInt(silenceThreshold.value),
          parseInt(silenceMinDur.value));
        silenceRegions = result.regions;
      }
      if(silenceRegions.length === 0){
        showToast('未检测到静音', true);
        return;
      }
      startFakeProgress('去除静音中…', true);
      setTimeout(()=>{
        try{
          stop();
          pushEditHistory('去除静音');
          const newBuf = removeSilence(originalBuffer, silenceRegions);
          const oldDur = originalBuffer.duration;
          originalBuffer = newBuf;
          silenceRegions = [];
          silenceStats = null;
                    resetBeatInfo();
          clearMarkers();
          invalidateWaveformCache();
          fileMetaEl.textContent =
            originalBuffer.numberOfChannels + 'ch · ' +
            originalBuffer.sampleRate + 'Hz · ' +
            fmtTime(originalBuffer.duration);
          computeAudioStats(originalBuffer);
          clearSelection();
          processAudio().then(()=>{
            drawWaveform();
            updateProgress(100);
            hideProgress();
            showToast(`静音已去除：${oldDur.toFixed(1)}s → ${newBuf.duration.toFixed(1)}s`);
          });
        }catch(e){
          console.error('silence remove error:', e);
          hideProgress();
          showToast('去除静音失败', true);
        }
      }, 100);
    }else if(action === 'splitzip'){
      exportSilenceSegmentsByZip();
    }else if(action === 'markers'){
      createSilenceSegmentMarkers();
    }else if(action === 'clear'){
      silenceRegions = [];
      silenceStats = null;
      drawWaveform();
      showToast('静音标记已清除');
    }
  });
});

// STABLE 1.19 新增：音频声道处理
let originalChannelBuffer = null;  // 保存原始声道 buffer 用于恢复

function processChannels(buffer, mode){
  const sr = buffer.sampleRate;
  const len = buffer.length;
  const ch = buffer.numberOfChannels;
  if(ch < 2) return buffer;  // 单声道无需处理
  const ctx = ensureCtx();
  const left = buffer.getChannelData(0);
  const right = buffer.getChannelData(1);
  let newBuf;

  switch(mode){
    case 'swap': {
      newBuf = ctx.createBuffer(2, len, sr);
      newBuf.copyToChannel(right, 0);
      newBuf.copyToChannel(left, 1);
      break;
    }
    case 'mono': {
      newBuf = ctx.createBuffer(1, len, sr);
      const mono = newBuf.getChannelData(0);
      for(let i = 0; i < len; i++){
        mono[i] = (left[i] + right[i]) * 0.5;
      }
      break;
    }
    case 'left': {
      newBuf = ctx.createBuffer(2, len, sr);
      newBuf.copyToChannel(left, 0);
      newBuf.copyToChannel(left, 1);
      break;
    }
    case 'right': {
      newBuf = ctx.createBuffer(2, len, sr);
      newBuf.copyToChannel(right, 0);
      newBuf.copyToChannel(right, 1);
      break;
    }
    case 'phase': {
      newBuf = ctx.createBuffer(2, len, sr);
      const newLeft = newBuf.getChannelData(0);
      const newRight = newBuf.getChannelData(1);
      for(let i = 0; i < len; i++){
        newLeft[i] = -left[i];
        newRight[i] = -right[i];
      }
      break;
    }
    default:
      return buffer;
  }
  return newBuf;
}

const channelBtn = $('channelBtn');
const channelMenu = $('channelMenu');
if(channelBtn){
  channelBtn.addEventListener('click', e=>{
    e.stopPropagation();
    noiseMenu.classList.add('hidden');
    silenceMenu.classList.add('hidden');
    channelMenu.classList.toggle('hidden');
  });
}
document.querySelectorAll('.dropdown-item[data-channel]').forEach(item=>{
  item.addEventListener('click', ()=>{
    const mode = item.dataset.channel;
    channelMenu.classList.add('hidden');
    if(!originalBuffer){ showToast('请先加载音频', true); return; }

    if(mode === 'restore'){
      if(originalChannelBuffer){
        stop();
        clearEditHistory();
        originalBuffer = originalChannelBuffer;
        originalChannelBuffer = null;
                resetBeatInfo();
        invalidateWaveformCache();
        fileMetaEl.textContent =
          originalBuffer.numberOfChannels + 'ch · ' +
          originalBuffer.sampleRate + 'Hz · ' +
          fmtTime(originalBuffer.duration);
        computeAudioStats(originalBuffer);
        clearSelection();
        processAudio().then(()=>{
          drawWaveform();
          showToast('已恢复原始声道');
        });
      }else{
        showToast('当前已是原始声道', true);
      }
      return;
    }

    const modeNames = {swap:'左右交换', mono:'合并单声道', left:'仅左声道', right:'仅右声道', phase:'相位反转'};
    startFakeProgress('处理声道中…', true);
    setTimeout(()=>{
      try{
        stop();
        if(!originalChannelBuffer){
          originalChannelBuffer = originalBuffer;
        }
        const newBuf = processChannels(originalBuffer, mode);
        originalBuffer = newBuf;
                resetBeatInfo();
        invalidateWaveformCache();
        fileMetaEl.textContent =
          originalBuffer.numberOfChannels + 'ch · ' +
          originalBuffer.sampleRate + 'Hz · ' +
          fmtTime(originalBuffer.duration);
        computeAudioStats(originalBuffer);
        clearSelection();
        processAudio().then(()=>{
          drawWaveform();
          updateProgress(100);
          hideProgress();
          showToast(modeNames[mode] + ' 完成');
        });
      }catch(e){
        console.error('channel process error:', e);
        hideProgress();
        showToast('声道处理失败', true);
      }
    }, 100);
  });
});

// STABLE 1.20 新增：音频节拍检测；STABLE 1.55 增加置信度与节拍器联动
let beatPositions = [];  // 节拍位置（秒）
let beatBpm = 0;
let beatConfidence = 0;

function detectBeats(buffer){
  const sr = buffer.sampleRate;
  // 使用能量检测节拍（鼓点通常能量较高）
  const windowSize = Math.floor(sr * 0.05);  // 50ms 窗口
  const hopSize = Math.floor(sr * 0.01);  // 10ms 步长
  
  // 计算每个窗口的能量
  const energies = [];
  const data = buffer.getChannelData(0);
  const totalWindows = Math.floor((buffer.length - windowSize) / hopSize);
  for(let w = 0; w < totalWindows; w++){
    const start = w * hopSize;
    let energy = 0;
    for(let i = 0; i < windowSize; i += 4){  // 降采样加速
      const v = data[start + i];
      energy += v * v;
    }
    energies.push(energy / (windowSize / 4));
  }
  
  // 计算局部能量平均值
  const historySize = 43;  // 约 430ms 历史
  const beatTimes = [];
  
  for(let i = historySize; i < energies.length; i++){
    let avg = 0;
    for(let j = i - historySize; j < i; j++){
      avg += energies[j];
    }
    avg /= historySize;
    
    // 能量超过平均值的 C 倍则认为是节拍
    const C = 1.4;
    if(energies[i] > avg * C && energies[i] > energies[i-1]){
      const time = (i * hopSize) / sr;
      // 避免相邻节拍太近（最小间隔 200ms）
      if(beatTimes.length === 0 || time - beatTimes[beatTimes.length-1] > 0.2){
        beatTimes.push(time);
      }
    }
  }
  
  // 计算 BPM：节拍间隔的中位数；用中位绝对偏差估算稳定度
  let confidence = 0;
  if(beatTimes.length > 1){
    const intervals = [];
    for(let i = 1; i < beatTimes.length; i++){
      intervals.push(beatTimes[i] - beatTimes[i-1]);
    }
    const sorted = intervals.slice().sort((a, b) => a - b);
    const medianInterval = sorted[Math.floor(sorted.length / 2)];
    beatBpm = Math.round(60 / medianInterval);
    if(intervals.length >= 3 && medianInterval > 0){
      const deviations = intervals.map(v => Math.abs(v - medianInterval)).sort((a,b) => a-b);
      const mad = deviations[Math.floor(deviations.length / 2)];
      confidence = Math.max(0, Math.min(1, 1 - (mad / medianInterval) * 2.5));
    }
  }else{
    beatBpm = 0;
  }
  beatConfidence = confidence;
  return {beats: beatTimes, bpm: beatBpm, confidence: confidence};
}

function generateBeatMarkers(step){
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  if(!beatPositions || beatPositions.length === 0){
    showToast('还没有节拍数据，请先在 BEAT 菜单检测节拍', true);
    return;
  }
  const stride = Math.max(1, parseInt(step, 10) || 1);
  const cap = 200;
  const existing = new Set(markers.map(m => Math.round(m.time * 1000)));
  const usedNames = new Set(markers.map(m => String(m.name || '')));
  let added = 0, duplicate = 0, limited = false, seq = 0;
  for(let i = 0; i < beatPositions.length; i += stride){
    if(added >= cap){ limited = true; break; }
    const t = beatPositions[i];
    if(!Number.isFinite(t) || t < 0.001 || t > originalBuffer.duration - 0.001) continue;
    const ms = Math.round(t * 1000);
    if(existing.has(ms)){ duplicate++; continue; }
    existing.add(ms);
    added++;
    const prefix = stride >= 4 ? 'BAR ' : 'BT ';
    let name;
    do {
      seq++;
      name = prefix + String(seq).padStart(2, '0');
    } while(usedNames.has(name));
    usedNames.add(name);
    markers.push({
      time: t,
      name: name,
      customName: true,
      beatGenerated: true
    });
  }
  markers.sort((a, b) => a.time - b.time);
  renderMarkers();
  updateMarkerCount();
  updateExportHint();
  if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
  if(added === 0){
    showToast('没有新增标记' + (duplicate ? '，已有位置已跳过' : ''), true);
    return;
  }
  let note = '已生成 ' + added + ' 个标记（' + (stride >= 4 ? '每 4 拍' : '每拍') + '）';
  if(duplicate > 0) note += '，跳过 ' + duplicate + ' 个重复位置';
  if(limited) note += '；最多生成 200 个，已截断';
  showToast(note);
}

function clearBeatGeneratedMarkers(){
  const before = markers.length;
  markers = markers.filter(m => !m.beatGenerated);
  const removed = before - markers.length;
  if(removed > 0){
    renderMarkers();
    updateMarkerCount();
    updateExportHint();
    if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
  }
  return removed;
}

const beatBtn = $('beatBtn');
const beatMenu = $('beatMenu');
const beatBpmVal = $('beatBpmVal');
const beatCountVal = $('beatCountVal');
const beatConfVal = $('beatConfVal');
const beatApplyItem = $('beatApplyItem');
function resetBeatInfo(){
  beatPositions = [];
  beatBpm = 0;
  beatConfidence = 0;
  if(beatBpmVal) beatBpmVal.textContent = '--';
  if(beatCountVal) beatCountVal.textContent = '--';
  if(beatConfVal) beatConfVal.textContent = '--';
}
if(beatBtn){
  beatBtn.addEventListener('click', e=>{
    e.stopPropagation();
    noiseMenu.classList.add('hidden');
    silenceMenu.classList.add('hidden');
    channelMenu.classList.add('hidden');
    beatMenu.classList.toggle('hidden');
  });
}
document.querySelectorAll('.dropdown-item[data-beat]').forEach(item=>{
  item.addEventListener('click', ()=>{
    const action = item.dataset.beat;
    beatMenu.classList.add('hidden');
    if(!originalBuffer){ showToast('请先加载音频', true); return; }

    if(action === 'markbeat' || action === 'markbar'){
      generateBeatMarkers(action === 'markbar' ? 4 : 1);
      return;
    }

    if(action === 'clear'){
      const removed = clearBeatGeneratedMarkers();
      resetBeatInfo();
      drawWaveform();
      showToast(removed ? '已清除 ' + removed + ' 个节拍标记' : '节拍信息已清除');
      return;
    }

    startFakeProgress('检测节拍中…', true);
    setTimeout(()=>{
      try{
        const result = detectBeats(originalBuffer);
        beatPositions = result.beats;
        beatBpm = result.bpm;
        beatConfidence = result.confidence || 0;
        if(beatBpmVal) beatBpmVal.textContent = beatBpm > 0 ? beatBpm + ' BPM' : '--';
        if(beatCountVal) beatCountVal.textContent = beatPositions.length;
        if(beatConfVal) beatConfVal.textContent = beatBpm > 0 ? Math.round(beatConfidence * 100) + '%' : '--';
        drawWaveform();
        updateProgress(100);
        hideProgress();
        if(beatBpm > 0){
          showToast('检测完成：' + beatBpm + ' BPM，' + beatPositions.length + ' 个节拍');
        }else{
          showToast('未检测到明显节拍', true);
        }
      }catch(e){
        console.error('beat detect error:', e);
        hideProgress();
        showToast('节拍检测失败', true);
      }
    }, 100);
  });
});

// STABLE 1.21 新增：波形导出为图片
const exportWaveBtn = $('exportWaveBtn');
if(exportWaveBtn){
  exportWaveBtn.addEventListener('click', ()=>{
    if(!originalBuffer){ showToast('请先加载音频', true); return; }
    
    // 创建高分辨率导出 canvas
    const exportWidth = 1920;
    const exportHeight = 400;
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = exportWidth;
    exportCanvas.height = exportHeight;
    const ctx = exportCanvas.getContext('2d');
    
    // 背景
    ctx.fillStyle = '#0a0a0f';
    ctx.fillRect(0, 0, exportWidth, exportHeight);
    
    // 网格线
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for(let i = 0; i <= 10; i++){
      const x = (exportWidth / 10) * i;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, exportHeight);
      ctx.stroke();
    }
    for(let i = 0; i <= 4; i++){
      const y = (exportHeight / 4) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(exportWidth, y);
      ctx.stroke();
    }
    
    // 中心线
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.beginPath();
    ctx.moveTo(0, exportHeight / 2);
    ctx.lineTo(exportWidth, exportHeight / 2);
    ctx.stroke();
    
    // 静音区域标记
    if(silenceRegions && silenceRegions.length > 0){
      ctx.fillStyle = 'rgba(255,165,0,0.15)';
      for(const r of silenceRegions){
        const rx1 = (r.start / originalBuffer.duration) * exportWidth;
        const rx2 = (r.end / originalBuffer.duration) * exportWidth;
        ctx.fillRect(rx1, 0, rx2 - rx1, exportHeight);
      }
    }
    
    // 波形
    const data = originalBuffer.getChannelData(0);
    const barCount = exportWidth;
    const barWidth = exportWidth / barCount;
    const color = bypassToggle.checked ? '#6a8aff' : '#00ff88';
    ctx.fillStyle = color;
    
    for(let x = 0; x < barCount; x++){
      const start = Math.floor((x / barCount) * data.length);
      const end = Math.floor(((x + 1) / barCount) * data.length);
      let max = 0;
      for(let i = start; i < end; i += 4){
        const v = Math.abs(data[i]);
        if(v > max) max = v;
      }
      const barHeight = max * (exportHeight * 0.45);
      ctx.fillRect(x * barWidth, exportHeight / 2 - barHeight, Math.max(1, barWidth), barHeight * 2);
    }
    
    // 节拍标记
    if(beatPositions && beatPositions.length > 0){
      ctx.strokeStyle = 'rgba(255,0,255,0.7)';
      ctx.lineWidth = 2;
      for(const t of beatPositions){
        const x = (t / originalBuffer.duration) * exportWidth;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, exportHeight);
        ctx.stroke();
      }
    }
    
    // 标记点
    if(markers && markers.length > 0){
      for(const m of markers){
        const x = (m.time / originalBuffer.duration) * exportWidth;
        ctx.fillStyle = '#ffcc00';
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x - 6, 12);
        ctx.lineTo(x + 6, 12);
        ctx.closePath();
        ctx.fill();
      }
    }
    
    // 标题和信息
    ctx.fillStyle = '#ffffff';
    ctx.font = '16px "Press Start 2P", monospace';
    ctx.fillText(currentFileName || 'AUDIO', 16, 28);
    
    ctx.fillStyle = '#888888';
    ctx.font = '12px "VT323", monospace';
    const infoText = originalBuffer.numberOfChannels + 'ch · ' + originalBuffer.sampleRate + 'Hz · ' + fmtTime(originalBuffer.duration);
    ctx.fillText(infoText, 16, exportHeight - 12);
    
    // BPM 信息
    if(beatBpm > 0){
      ctx.fillStyle = '#ff00ff';
      ctx.fillText(beatBpm + ' BPM · ' + beatPositions.length + ' beats', exportWidth - 200, exportHeight - 12);
    }
    
    // 导出为 PNG
    const link = document.createElement('a');
    link.download = (currentFileName || 'waveform') + '_waveform.png';
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
    
    showToast('波形图片已导出');
  });
}

// STABLE 1.22 新增：标记点导出/导入
const markerBtn = $('markerBtn');
const markerMenu = $('markerMenu');
const markerFileInput = $('markerFileInput');
const markerCountVal = $('markerCountVal');
const markerListModal = $('markerListModal');
const markerListBody = $('markerListBody');
const markerListTitle = $('markerListTitle');
const markerListSearch = $('markerListSearch');
const markerListClose = $('markerListClose');
// STABLE 1.75：瞬态检测
const transientBtn = $('transientBtn');
const transientMenu = $('transientMenu');
const transientSens = $('transientSens');
const transientSensVal = $('transientSensVal');
const transientGap = $('transientGap');
const transientGapVal = $('transientGapVal');
const transientSelOnly = $('transientSelOnly');
const transientCountVal = $('transientCountVal');
// STABLE 1.76：变调与时间拉伸
const tuneBtn = $('tuneBtn');
const tuneMenu = $('tuneMenu');
const tunePitch = $('tunePitch');
const tunePitchVal = $('tunePitchVal');
const tuneStretch = $('tuneStretch');
const tuneStretchVal = $('tuneStretchVal');
const tuneSelOnly = $('tuneSelOnly');
const tuneRangeVal = $('tuneRangeVal');
const tuneOutDurVal = $('tuneOutDurVal');
// STABLE 1.77：音频修复与峰值限制
const repairBtn = $('repairBtn');
const repairMenu = $('repairMenu');
const repairSens = $('repairSens');
const repairSensVal = $('repairSensVal');
const repairCeiling = $('repairCeiling');
const repairCeilingVal = $('repairCeilingVal');
const repairSelOnly = $('repairSelOnly');
const repairClickVal = $('repairClickVal');
const repairPeakVal = $('repairPeakVal');
const repairRangeVal = $('repairRangeVal');
// STABLE 1.78：滤波与去电源哼声
const filterBtn = $('filterBtn');
const filterMenu = $('filterMenu');
const filterHumFreq = $('filterHumFreq');
const filterHpFreq = $('filterHpFreq');
const filterHpVal = $('filterHpVal');
const filterLpFreq = $('filterLpFreq');
const filterLpVal = $('filterLpVal');
const filterSelOnly = $('filterSelOnly');
const filterHumVal = $('filterHumVal');
const filterRangeVal = $('filterRangeVal');
// STABLE 1.79：立体声宽度与中侧处理
const widthBtn = $('widthBtn');
const widthMenu = $('widthMenu');
const widthPct = $('widthPct');
const widthPctVal = $('widthPctVal');
const widthSelOnly = $('widthSelOnly');
const widthCorrVal = $('widthCorrVal');
const widthSideVal = $('widthSideVal');
const widthRangeVal = $('widthRangeVal');
// STABLE 1.80：饱和染色
const satBtn = $('satBtn');
const satMenu = $('satMenu');
const satMode = $('satMode');
const satDrive = $('satDrive');
const satDriveVal = $('satDriveVal');
const satMix = $('satMix');
const satMixVal = $('satMixVal');
const satSelOnly = $('satSelOnly');
const satPeakVal = $('satPeakVal');
const satRmsVal = $('satRmsVal');
const satRangeVal = $('satRangeVal');

function updateMarkerCount(){
  if(markerCountVal){
    const total = markers ? markers.length : 0;
    const trans = (markers || []).filter(m => m && m.src === 'transient').length;
    markerCountVal.textContent = trans > 0 ? total + '（瞬态 ' + trans + '）' : String(total);
    if(transientCountVal) transientCountVal.textContent = trans > 0 ? trans + ' 个' : '--';
  }
  updateActivePlaylistMarkBadge();
}
// 当前曲目的标记数直接反映在列表行上，切轨后依然保留
function updateActivePlaylistMarkBadge(){
  if(!playlistItems || currentPlaylistIndex < 0) return;
  const row = playlistItems.children[currentPlaylistIndex];
  if(!row) return;
  const n = Array.isArray(markers) ? markers.length : 0;
  let badge = row.querySelector('.pl-mark');
  if(n <= 0){ if(badge) badge.remove(); return; }
  if(!badge){
    badge = document.createElement('span');
    badge.className = 'pl-mark';
    const dur = row.querySelector('.pl-dur');
    if(dur) row.insertBefore(badge, dur.nextSibling);
    else row.appendChild(badge);
  }
  badge.textContent = '\u2691' + n;
  badge.title = '该曲目有 ' + n + ' 个标记点，可用于 SPLIT ZIP 与 LRC 导出';
}

/* ============ STABLE 1.51：标记列表 ============ */
function closeMarkerList(){
  if(markerListModal) markerListModal.classList.add('hidden');
}

function openMarkerList(){
  if(!markerListModal) return;
  if(markerListSearch) markerListSearch.value = '';
  renderMarkerList();
  markerListModal.classList.remove('hidden');
}

function renderMarkerList(){
  if(!markerListBody) return;
  const sorted = (markers || []).slice().sort((a,b)=>a.time - b.time);
  const query = markerListSearch ? markerListSearch.value.trim().toLowerCase() : '';
  const visible = query
    ? sorted.filter(m => (m.name || '').toLowerCase().includes(query) || fmtTime(m.time).toLowerCase().includes(query) || m.time.toFixed(2).includes(query))
    : sorted;
  if(markerListTitle) markerListTitle.textContent = '标记列表 (' + (query ? visible.length + '/' + sorted.length : sorted.length) + ')';
  markerListBody.innerHTML = '';
  if(visible.length === 0){
    const empty = document.createElement('div');
    empty.className = 'marker-empty';
    empty.textContent = query ? '没有匹配的标记。' : '还没有标记点。双击波形，或在 MARKER 菜单里选择“在播放头打标记”。';
    markerListBody.appendChild(empty);
    return;
  }
  visible.forEach((m)=>{
    const fullIndex = sorted.indexOf(m);
    const row = document.createElement('div');
    row.className = 'marker-row';
    const jump = ()=>{
      jumpToTime(m.time);
      closeMarkerList();
      showToast('跳转到标记: ' + m.name);
    };
    row.addEventListener('click', jump);

    const time = document.createElement('span');
    time.className = 'marker-time';
    time.textContent = fmtTime(m.time);
    time.title = '点击跳转';
    row.appendChild(time);

    const name = document.createElement('span');
    name.className = 'marker-name';
    name.textContent = m.name;
    name.title = m.name + ' · 点击跳转';
    row.appendChild(name);

    const delta = document.createElement('span');
    delta.className = 'marker-delta';
    delta.textContent = fullIndex > 0 ? '+' + (m.time - sorted[fullIndex-1].time).toFixed(1) + 's' : '';
    row.appendChild(delta);

    const select = document.createElement('button');
    select.className = 'marker-row-btn sel';
    select.textContent = '选区';
    select.title = '从当前标记选到下一个标记';
    select.addEventListener('click', e=>{
      e.stopPropagation();
      if(!originalBuffer){ showToast('请先载入音频', true); return; }
      const start = m.time;
      const end = fullIndex + 1 < sorted.length ? sorted[fullIndex+1].time : originalBuffer.duration;
      if(end - start < 0.02){ showToast('这个标记后面没有足够长的区间', true); return; }
      selStart = Math.min(start, end);
      selEnd = Math.max(start, end);
      updateSelectionUI();
      closeMarkerList();
      jumpToTime(selStart);
      fitWaveToSelection();
      showToast('已按标记设选区：' + fmtTimePrecise(selStart) + ' → ' + fmtTimePrecise(selEnd));
    });
    row.appendChild(select);

    const loop = document.createElement('button');
    loop.className = 'marker-row-btn loop';
    loop.textContent = '循环';
    loop.title = '循环当前标记到下一标记的区间';
    loop.addEventListener('click', e=>{
      e.stopPropagation();
      if(!originalBuffer){ showToast('请先载入音频', true); return; }
      const start = m.time;
      const end = fullIndex + 1 < sorted.length ? sorted[fullIndex+1].time : originalBuffer.duration;
      if(end - start < 0.02){ showToast('这个标记后面没有足够长的区间', true); return; }
      selStart = Math.min(start, end);
      selEnd = Math.max(start, end);
      updateSelectionUI();
      closeMarkerList();
      loopSelection();
    });
    row.appendChild(loop);

    const rename = document.createElement('button');
    rename.className = 'marker-row-btn';
    rename.textContent = '改名';
    rename.addEventListener('click', e=>{
      e.stopPropagation();
      const nn = prompt('标记名称', m.name);
      if(nn === null) return;
      const trimmed = nn.trim().slice(0, 24);
      if(!trimmed){ showToast('名称不能为空', true); return; }
      m.name = trimmed;
      m.customName = true;
      renderMarkers();
      renderMarkerList();
      updateMarkerCount();
      showToast('标记已重命名: ' + trimmed);
    });
    row.appendChild(rename);

    const del = document.createElement('button');
    del.className = 'marker-row-btn del';
    del.textContent = '删除';
    del.addEventListener('click', e=>{
      e.stopPropagation();
      if(!confirm('删除标记 "' + m.name + '" ?')) return;
      const idx = markers.indexOf(m);
      if(idx >= 0) markers.splice(idx, 1);
      renderMarkers();
      renderMarkerList();
      updateMarkerCount();
      showToast('标记已删除');
    });
    row.appendChild(del);

    markerListBody.appendChild(row);
  });
}

if(markerListClose) markerListClose.addEventListener('click', closeMarkerList);
if(markerListLrcExport) markerListLrcExport.addEventListener('click', exportMarkerLrc);
if(markerListLrcImport) markerListLrcImport.addEventListener('click', ()=>{
  if(!originalBuffer){ showToast('请先载入音频再导入歌词', true); return; }
  if(markerFileInput) markerFileInput.click();
});
if(markerListSearch) markerListSearch.addEventListener('input', renderMarkerList);
if(markerListModal) markerListModal.addEventListener('click', e=>{
  if(e.target === markerListModal) closeMarkerList();
});


/* STABLE 1.64：标记点与字幕 / DAW 标签互操作 */
function markerBaseName(){
  return sanitizeFilename((currentFileName || 'audio').replace(/\.[^.]+$/, ''));
}
function cleanMarkerName(value){
  return String(value == null ? '' : value).replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 24);
}
function srtTime(t){
  t = Math.max(0, Number(t) || 0);
  const total = Math.round(t * 1000);
  const ms = total % 1000;
  const totalSec = Math.floor(total / 1000);
  const sec = totalSec % 60;
  const min = Math.floor(totalSec / 60) % 60;
  const hour = Math.floor(totalSec / 3600);
  return String(hour).padStart(2,'0') + ':' + String(min).padStart(2,'0') + ':' + String(sec).padStart(2,'0') + ',' + String(ms).padStart(3,'0');
}
function markerRegionEnd(list, i, dur, forSrt){
  const start = list[i].time;
  let end = i + 1 < list.length ? list[i + 1].time : dur;
  if(!Number.isFinite(end)) end = start + 0.5;
  if(end <= start + 0.01){
    end = forSrt ? start + 0.5 : start + 0.001;
  }
  if(!forSrt) end = Math.min(dur, end);
  return end;
}
function exportMarkerSrt(){
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  if(!markers || markers.length === 0){ showToast('没有标记点可导出', true); return; }
  const sorted = markers.slice().sort((a,b)=>a.time-b.time);
  const dur = originalBuffer.duration;
  let srt = '\uFEFF';
  sorted.forEach((m, i)=>{
    const end = markerRegionEnd(sorted, i, dur, true);
    srt += String(i + 1) + '\n' + srtTime(m.time) + ' --> ' + srtTime(end) + '\n' + cleanMarkerName(m.name) + '\n\n';
  });
  const blob = new Blob([srt], {type:'application/x-subrip;charset=utf-8'});
  const link = document.createElement('a');
  link.download = markerBaseName() + '_markers.srt';
  link.href = URL.createObjectURL(blob);
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href), 1000);
  showToast('已导出 SRT：' + sorted.length + ' 个章节');
}
function exportMarkerAudacity(){
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  if(!markers || markers.length === 0){ showToast('没有标记点可导出', true); return; }
  const sorted = markers.slice().sort((a,b)=>a.time-b.time);
  const dur = originalBuffer.duration;
  let labels = '';
  sorted.forEach((m, i)=>{
    const end = markerRegionEnd(sorted, i, dur, false);
    labels += Number(m.time).toFixed(6) + '\t' + Number(end).toFixed(6) + '\t' + cleanMarkerName(m.name) + '\n';
  });
  const blob = new Blob([labels], {type:'text/tab-separated-values;charset=utf-8'});
  const link = document.createElement('a');
  link.download = markerBaseName() + '_labels.txt';
  link.href = URL.createObjectURL(blob);
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href), 1000);
  showToast('已导出 Audacity 标签：' + sorted.length + ' 个区间');
}
/* ============ STABLE 1.72：LRC 歌词互操作 ============ */
// LRC 时间标签固定到百分秒：[mm:ss.xx]
function lrcTime(t){
  t = Math.max(0, Number(t) || 0);
  const cs = Math.round(t * 100);
  const totalSec = Math.floor(cs / 100);
  const cent = cs % 100;
  const sec = totalSec % 60;
  const min = Math.floor(totalSec / 60);
  return String(min).padStart(2,'0') + ':' + String(sec).padStart(2,'0') + '.' + String(cent).padStart(2,'0');
}
// LRC 头部的文本字段不能带方括号和换行，长度也比标记名宽松
function lrcSafe(value, max){
  return String(value == null ? '' : value)
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[\[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max || 60);
}
function lrcMetaForCurrent(){
  try{
    const tags = readId3Tags();
    return {title: tags.title || '', artist: tags.artist || '', album: tags.album || ''};
  }catch(e){
    return {title:'', artist:'', album:''};
  }
}
function buildLrcText(title, list, durationSec, meta){
  meta = meta || {};
  const sorted = (list || [])
    .filter(m => m && Number.isFinite(m.time))
    .map(m => ({time: Math.max(0, m.time), name: m.name}))
    .sort((a,b)=>a.time - b.time);
  const lines = ['[ti:' + lrcSafe(title || 'audio', 60) + ']'];
  if(meta.artist) lines.push('[ar:' + lrcSafe(meta.artist, 40) + ']');
  if(meta.album) lines.push('[al:' + lrcSafe(meta.album, 60) + ']');
  lines.push('[by:MengYou Studio]');
  lines.push('[re:BIT AUDIO WORKSTATION]');
  if(Number.isFinite(durationSec) && durationSec > 0) lines.push('[length:' + lrcTime(durationSec) + ']');
  lines.push('[offset:0]');
  lines.push('');
  sorted.forEach((m)=>{
    lines.push('[' + lrcTime(m.time) + ']' + (cleanMarkerName(m.name) || '\u266a'));
  });
  return lines.join('\n') + '\n';
}
function exportMarkerLrc(){
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  if(!markers || markers.length === 0){ showToast('没有标记点可导出', true); return; }
  const meta = lrcMetaForCurrent();
  const title = meta.title || markerBaseName() || 'audio';
  const text = buildLrcText(title, markers, originalBuffer.duration, meta);
  const blob = new Blob([text], {type:'text/plain;charset=utf-8'});
  const link = document.createElement('a');
  link.download = markerBaseName() + '_lyrics.lrc';
  link.href = URL.createObjectURL(blob);
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href), 1000);
  showToast('已导出 LRC：' + markers.length + ' 行歌词');
}
// LRC 的 [offset:+N] 表示歌词整体提前 N 毫秒，这里换算成时间轴上的减量
function parseLrcMarkers(text){
  const normalized = String(text || '').replace(/\r/g, '').replace(/^\uFEFF/, '');
  let offsetMs = 0;
  const om = normalized.match(/\[offset:\s*([+-]?\d+)\s*\]/i);
  if(om) offsetMs = parseInt(om[1], 10) || 0;
  const timeRe = /\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;
  const entries = [];
  const seen = new Set();
  for(const raw of normalized.split('\n')){
    const line = raw.trim();
    if(!line) continue;
    if(/^\[(ti|ar|al|by|re|offset|length|tool|ve):/i.test(line)) continue;
    const times = [];
    let m;
    timeRe.lastIndex = 0;
    while((m = timeRe.exec(line)) !== null){
      const min = parseInt(m[1], 10);
      const sec = parseInt(m[2], 10);
      const frac = m[3] != null ? parseInt(m[3].padEnd(3, '0'), 10) / 1000 : 0;
      times.push(min * 60 + sec + frac);
    }
    if(!times.length) continue;
    const label = line.replace(/\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g, '').trim();
    if(!label) continue;
    for(const t of times){
      const adj = t - offsetMs / 1000;
      if(adj < -0.001) continue;
      // 同一时间戳的多行（双语歌词很常见）只保留第一行，避免重叠标记
      const key = adj.toFixed(2);
      if(seen.has(key)) continue;
      seen.add(key);
      entries.push({time: Math.max(0, adj), name: label});
    }
  }
  return entries;
}

function parseMarkerSeconds(value){
  const text = String(value == null ? '' : value).trim().replace(',', '.');
  if(/^\d+(?::\d+){1,2}(?:\.\d+)?$/.test(text)){
    const parts = text.split(':');
    let sec = 0;
    for(const part of parts) sec = sec * 60 + (parseFloat(part) || 0);
    return sec;
  }
  const n = parseFloat(text);
  return Number.isFinite(n) ? n : NaN;
}
function parseSrtMarkers(text){
  const normalized = String(text || '').replace(/\r/g, '').replace(/^\uFEFF/, '');
  const blocks = normalized.split(/\n{2,}/);
  const entries = [];
  for(const block of blocks){
    const lines = block.split('\n');
    const timing = lines.find(line => line.includes('-->'));
    if(!timing) continue;
    const m = timing.match(/(\d{1,3}):(\d{2}):(\d{2})[,.](\d{1,3})/);
    if(!m) continue;
    const hour = parseInt(m[1], 10);
    const min = parseInt(m[2], 10);
    const sec = parseInt(m[3], 10);
    const ms = parseInt(m[4].padEnd(3, '0'), 10);
    const start = hour * 3600 + min * 60 + sec + ms / 1000;
    const name = lines.slice(lines.indexOf(timing) + 1)
      .join(' ').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    entries.push({time: start, name: name});
  }
  return entries;
}
function parseCueMarkers(text){
  const lines = String(text || '').replace(/\r/g, '').replace(/^\uFEFF/, '').split('\n');
  const entries = [];
  let inTrack = false, trackNo = 0, trackTitle = '';
  for(const raw of lines){
    const line = raw.trim();
    const track = line.match(/^TRACK\s+(\d+)/i);
    if(track){
      inTrack = true;
      trackNo = parseInt(track[1], 10);
      trackTitle = '';
      continue;
    }
    if(!inTrack) continue;
    const title = line.match(/^TITLE\s+(?:"([^"]*)"|(.+))$/i);
    if(title){
      trackTitle = (title[1] || title[2] || '').trim();
      continue;
    }
    const index = line.match(/^INDEX\s+01\s+(\d{1,3}):(\d{2}):(\d{2})$/i);
    if(index){
      const mm = parseInt(index[1], 10);
      const ss = parseInt(index[2], 10);
      const ff = parseInt(index[3], 10);
      entries.push({time: mm * 60 + ss + ff / 75, name: trackTitle || ('Track ' + String(trackNo).padStart(2, '0'))});
    }
  }
  return entries;
}
function parseAudacityMarkers(text){
  const lines = String(text || '').replace(/\r/g, '').replace(/^\uFEFF/, '').split('\n');
  const entries = [];
  for(const line of lines){
    if(!line.trim()) continue;
    const parts = line.split('\t');
    if(parts.length < 2) continue;
    const start = parseFloat(parts[0]);
    if(!Number.isFinite(start)) continue;
    entries.push({time: start, name: (parts[2] || '').trim()});
  }
  return entries;
}
function parseCsvMarkers(text){
  const lines = String(text || '').replace(/\r/g, '').replace(/^\uFEFF/, '').split('\n').filter(line => line.trim());
  const entries = [];
  for(let i = 0; i < lines.length; i++){
    if(i === 0 && lines[i].toLowerCase().includes('time')) continue;
    const parts = parseCsvLine(lines[i]);
    const start = parseMarkerSeconds(parts[0]);
    if(!Number.isFinite(start) || start < 0) continue;
    entries.push({time: start, name: (parts[1] || '').trim()});
  }
  return entries;
}
function parseMarkerImport(text, filename){
  const name = String(filename || '').toLowerCase();
  const raw = String(text || '');
  if(name.endsWith('.srt') || raw.includes('-->')) return parseSrtMarkers(text);
  if(name.endsWith('.lrc') || (/^\[\d{1,3}:\d{1,2}(?:[.:]\d{1,3})?\]/m.test(raw) && /\[(ti|ar|al|by|re|offset|length):/i.test(raw))) return parseLrcMarkers(text);
  if(name.endsWith('.cue') || /^\s*(REM|FILE|TRACK|INDEX)\b/im.test(String(text))) return parseCueMarkers(text);
  if(name.endsWith('.tsv') || name.endsWith('.labels') || name.endsWith('.lab') || String(text).includes('\t')) return parseAudacityMarkers(text);
  return parseCsvMarkers(text);
}
function importMarkerEntries(entries){
  if(!originalBuffer){ showToast('请先载入音频', true); return {imported:0, skipped:entries.length}; }
  const dur = originalBuffer.duration;
  const seen = new Set(markers.map(m => m.time.toFixed(3) + '\u0000' + m.name));
  let imported = 0, skipped = 0;
  for(const entry of entries){
    let t = parseMarkerSeconds(entry.time);
    if(!Number.isFinite(t) || t < 0 || t > dur + 0.001){ skipped++; continue; }
    t = Math.max(0, Math.min(dur, t));
    let name = cleanMarkerName(entry.name);
    if(seen.has(t.toFixed(3) + '\u0000' + name)){ skipped++; continue; }
    if(!name) name = nextMarkerName();
    markers.push({time:t, name:name, customName: !!name && !/^M\d+$/.test(name)});
    seen.add(t.toFixed(3) + '\u0000' + name);
    imported++;
  }
  if(imported > 0){
    markers.sort((a,b)=>a.time-b.time);
    renderMarkers();
    updateMarkerCount();
    updateExportHint();
    if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
  }
  return {imported, skipped};
}

/* STABLE 1.65：标记批量整理 */
function generateIntervalMarkers(){
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  if(!markers) markers = [];
  const raw = prompt('每隔多少秒生成一个标记？\n（至少 0.5 秒，第一个从 0:00 开始）', '60');
  if(raw === null) return;
  const gap = parseFloat(String(raw).trim().replace(',', '.'));
  if(!Number.isFinite(gap) || gap < 0.5){
    showToast('间隔至少 0.5 秒', true);
    return;
  }
  const dur = originalBuffer.duration;
  const estimated = Math.floor(dur / gap) + 1;
  if(estimated > 600){
    showToast('间隔太密，会生成超过 600 个标记，请输入更大的间隔', true);
    return;
  }
  let added = 0, skipped = 0, seq = 1;
  for(let i = 0; i < estimated; i++){
    const t = i * gap;
    if(t > dur - 0.01) break;
    if(markers.some(m => Math.abs(m.time - t) < 0.02)){ skipped++; continue; }
    markers.push({time: t, name: '段落 ' + String(seq).padStart(2, '0'), customName: false});
    added++;
    seq++;
  }
  if(added === 0){
    showToast('没有新增标记：间隔内已有标记点', true);
    return;
  }
  markers.sort((a,b)=>a.time-b.time);
  renderMarkers();
  updateMarkerCount();
  updateExportHint();
  if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
  showToast('已生成 ' + added + ' 个间隔标记' + (skipped ? '，跳过 ' + skipped + ' 个已有位置' : ''));
}

function offsetAllMarkers(){
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  if(!markers || markers.length === 0){ showToast('还没有标记点', true); return; }
  const raw = prompt('整体偏移秒数（负值向前，正值向后）', '0');
  if(raw === null) return;
  const delta = parseFloat(String(raw).trim().replace(',', '.'));
  if(!Number.isFinite(delta) || Math.abs(delta) < 0.001){
    showToast('请输入不为 0 的偏移秒数', true);
    return;
  }
  const dur = originalBuffer.duration;
  const next = [];
  let moved = 0, dropped = 0;
  for(const m of markers){
    const t = m.time + delta;
    if(t < -0.001 || t > dur + 0.001){ dropped++; continue; }
    m.time = Math.max(0, Math.min(dur, t));
    next.push(m);
    moved++;
  }
  if(moved === 0){
    showToast('所有标记都会移出音频范围', true);
    return;
  }
  markers = next;
  markers.sort((a,b)=>a.time-b.time);
  renderMarkers();
  updateMarkerCount();
  updateExportHint();
  if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
  showToast('已偏移 ' + moved + ' 个标记' + (dropped ? '，移除 ' + dropped + ' 个超出范围的标记' : '') + '：' + (delta > 0 ? '+' : '') + delta.toFixed(3) + 's');
}

/* ============ STABLE 1.75.1：瞬态检测与切片 ============ */
const TRANSIENT_PREFIX = 'HIT ';
function readTransientOptions(){
  const sens = transientSens ? parseInt(transientSens.value, 10) : 6;
  const gapMs = transientGap ? parseInt(transientGap.value, 10) : 120;
  return {
    sensitivity: Math.min(10, Math.max(1, Number.isFinite(sens) ? sens : 6)),
    minGap: Math.min(1, Math.max(0.05, (Number.isFinite(gapMs) ? gapMs : 120) / 1000)),
    selOnly: !!(transientSelOnly && transientSelOnly.checked)
  };
}
function nextTransientIndex(list){
  let max = 0;
  (list || []).forEach(m => {
    if(!m || m.src !== 'transient') return;
    const hit = String(m.name || '').match(/^HIT\s+(\d+)$/);
    if(hit) max = Math.max(max, parseInt(hit[1], 10) || 0);
  });
  return max + 1;
}
// 5ms 帧 RMS 包络 + 正向差分，局部均值/标准差自适应阈值
function detectTransientOnsets(buffer, options){
  const opts = options || {};
  const sr = buffer.sampleRate;
  const ch = buffer.numberOfChannels;
  const dur = buffer.duration;
  const start = Math.max(0, Math.min(dur, Number.isFinite(opts.start) ? opts.start : 0));
  const end = Math.max(start, Math.min(dur, Number.isFinite(opts.end) ? opts.end : dur));
  const sensitivity = Math.min(10, Math.max(1, opts.sensitivity || 6));
  const minGap = Math.max(0.03, opts.minGap || 0.12);
  const maxCount = Math.max(8, opts.maxCount || 400);
  const hop = Math.max(32, Math.round(sr * 0.005));
  const s0 = Math.floor(start * sr);
  const s1 = Math.min(buffer.length, Math.floor(end * sr));
  const frames = Math.floor((s1 - s0) / hop);
  if(frames < 8) return {times: [], total: 0};
  const channels = [];
  for(let c = 0; c < ch; c++) channels.push(buffer.getChannelData(c));
  const env = new Float32Array(frames);
  let peakEnv = 0;
  for(let f = 0; f < frames; f++){
    const a = s0 + f * hop;
    const b = Math.min(s1, a + hop);
    let sum = 0;
    for(let c = 0; c < ch; c++){
      const d = channels[c];
      for(let i = a; i < b; i++){ const v = d[i]; sum += v * v; }
    }
    env[f] = Math.sqrt(sum / Math.max(1, (b - a) * ch));
    if(env[f] > peakEnv) peakEnv = env[f];
  }
  const flux = new Float32Array(frames);
  for(let f = 1; f < frames; f++){
    const diff = env[f] - env[f - 1];
    flux[f] = diff > 0 ? diff : 0;
  }
  const prefix = new Float64Array(frames + 1);
  const prefixSq = new Float64Array(frames + 1);
  for(let f = 0; f < frames; f++){
    prefix[f + 1] = prefix[f] + flux[f];
    prefixSq[f + 1] = prefixSq[f] + flux[f] * flux[f];
  }
  const win = Math.max(4, Math.round(0.25 * sr / hop));
  const k = 2.6 - 0.2 * sensitivity;   // 灵敏度越高，阈值系数越低
  const absGate = peakEnv * Math.max(0.008, 0.11 - 0.01 * sensitivity);
  const ratioGate = Math.max(0.1, 0.12 + 0.022 * (10 - sensitivity));
  const floor = 1e-4;                  // 约 -80dB，静音段不参与
  const candidates = [];
  for(let f = 1; f < frames - 1; f++){
    if(env[f] < floor) continue;
    if(flux[f] <= flux[f - 1] || flux[f] < flux[f + 1]) continue;
    const lo = Math.max(0, f - win);
    const hi = Math.min(frames, f + win + 1);
    const n = Math.max(1, hi - lo - 1);
    const mean = ((prefix[hi] - prefix[lo]) - flux[f]) / n;
    const sqMean = ((prefixSq[hi] - prefixSq[lo]) - flux[f] * flux[f]) / n;
    const variance = Math.max(0, sqMean - mean * mean);
    const threshold = Math.max(mean + k * Math.sqrt(variance), mean * 1.5, 1e-5);
    if(flux[f] < threshold) continue;
    if(flux[f] < absGate) continue;
    // 真实瞬态要有明显的相对抬升，噪声的随机抖动不会越过这一关
    if(flux[f] < env[f - 1] * ratioGate) continue;
    const t = start + (f * hop) / sr;
    if(t <= 0.001) continue;
    candidates.push({time: t, strength: flux[f], sample: s0 + f * hop});
  }
  candidates.sort((a, b) => a.time - b.time);
  const picked = [];
  for(const c of candidates){
    const last = picked[picked.length - 1];
    if(last && c.time - last.time < minGap){
      if(c.strength > last.strength) picked[picked.length - 1] = c;
      continue;
    }
    picked.push(c);
  }
  let kept = picked;
  if(kept.length > maxCount){
    kept = kept.slice().sort((a, b) => b.strength - a.strength).slice(0, maxCount).sort((a, b) => a.time - b.time);
  }
  // 在命中帧内回找起音位置，把 5ms 量化误差压到采样级
  kept.forEach(c => {
    const a = c.sample;
    const b = Math.min(s1, a + hop);
    let peak = 0;
    for(let i = a; i < b; i++){
      for(let k2 = 0; k2 < ch; k2++){
        const v = Math.abs(channels[k2][i]);
        if(v > peak) peak = v;
      }
    }
    if(peak <= 1e-5) return;
    const gate = peak * 0.5;
    for(let i = a; i < b; i++){
      let amp = 0;
      for(let k2 = 0; k2 < ch; k2++){ const v = Math.abs(channels[k2][i]); if(v > amp) amp = v; }
      if(amp >= gate){ c.time = i / sr; break; }
    }
  });
  return {times: kept.map(c => c.time), total: candidates.length};
}
function mergeTransientMarkers(list, times, startIndex){
  const arr = Array.isArray(list) ? list : [];
  let idx = Number.isFinite(startIndex) ? startIndex : nextTransientIndex(arr);
  let added = 0;
  times.forEach(t => {
    if(arr.some(m => m && Math.abs((Number(m.time) || 0) - t) < 0.03)) return;
    arr.push({time: t, name: TRANSIENT_PREFIX + String(idx).padStart(2, '0'), customName: true, src: 'transient'});
    idx++;
    added++;
  });
  arr.sort((a, b) => a.time - b.time);
  return {added, next: idx};
}
function refreshAfterMarkers(){
  renderMarkers();
  updateMarkerCount();
  updateExportHint();
  if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
}
function autoMarkTransient(){
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  const dur = originalBuffer.duration;
  if(dur > 1800){ showToast('音频超过 30 分钟，瞬态检测容易卡住，建议先裁剪', true); return; }
  const opts = readTransientOptions();
  let start = 0, end = dur;
  if(opts.selOnly){
    if(selStart < 0 || selEnd < 0){ showToast('还没有选区，先拖选一段或取消“仅选区”', true); return; }
    start = Math.min(selStart, selEnd);
    end = Math.max(selStart, selEnd);
    if(end - start < 0.05){ showToast('选区太短，换个范围再试', true); return; }
  }
  const res = detectTransientOnsets(originalBuffer, {sensitivity: opts.sensitivity, minGap: opts.minGap, start, end});
  if(!res.times.length){ showToast('没有检出瞬态，试试调高灵敏度或缩小最小间隔', true); return; }
  const merged = mergeTransientMarkers(markers, res.times, nextTransientIndex(markers));
  refreshAfterMarkers();
  if(transientCountVal) transientCountVal.textContent = res.times.length + ' 个' + (opts.selOnly ? ' · 选区' : '');
  const detail = opts.selOnly ? '（选区 ' + fmtTime(start) + '–' + fmtTime(end) + '）' : '';
  const trimmed = res.total > res.times.length ? '，候选 ' + res.total + ' 个保留最强 ' + res.times.length + ' 个' : '';
  showToast('已标记 ' + merged.added + ' 个瞬态' + detail + ' · 灵敏度 ' + opts.sensitivity + ' · 间隔 ' + Math.round(opts.minGap * 1000) + 'ms' + trimmed + (merged.added < res.times.length ? '，' + (res.times.length - merged.added) + ' 个位置已有标记' : ''));
}
function autoMarkTransientPlaylist(){
  if(playlist.length === 0){ showToast('播放列表为空', true); return; }
  const audible = playlistAudibleItems();
  if(audible.length === 0){ showToast('播放列表里的曲目都已静音', true); return; }
  if(currentPlaylistIndex >= 0) savePlaylistItemAnnotations(currentPlaylistIndex);
  const opts = readTransientOptions();
  let total = 0, touched = 0, skipped = 0, capped = 0;
  audible.forEach(item => {
    if(!item || !item.buffer) return;
    if(item.buffer.duration > 1800 || item.buffer.duration < 0.1){ skipped++; return; }
    const res = detectTransientOnsets(item.buffer, {sensitivity: opts.sensitivity, minGap: opts.minGap, maxCount: 120});
    if(!res.times.length){ skipped++; return; }
    if(!Array.isArray(item.markers)) item.markers = [];
    const merged = mergeTransientMarkers(item.markers, res.times, nextTransientIndex(item.markers));
    total += merged.added;
    touched++;
    if(res.total > res.times.length) capped++;
  });
  if(currentPlaylistIndex >= 0 && playlist[currentPlaylistIndex]) loadPlaylistItemAnnotations(playlist[currentPlaylistIndex]);
  renderPlaylist();
  refreshAfterMarkers();
  if(transientCountVal) transientCountVal.textContent = total + ' 个 · ' + touched + ' 首';
  if(total === 0){ showToast('播放列表里没有检出瞬态', true); return; }
  showToast('已给 ' + touched + ' 首曲目标记 ' + total + ' 个瞬态' + (skipped ? '，跳过 ' + skipped + ' 首（静音或超过 30 分钟）' : '') + (capped ? '，部分曲目只保留最强 120 个' : ''));
}
async function chopTransientSegments(){
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  const dur = originalBuffer.duration;
  if(dur > 1800){ showToast('音频超过 30 分钟，切片打包容易吃满内存，建议先裁剪', true); return; }
  const opts = readTransientOptions();
  let start = 0, end = dur;
  if(opts.selOnly){
    if(selStart < 0 || selEnd < 0){ showToast('还没有选区，先拖选一段或取消“仅选区”', true); return; }
    start = Math.min(selStart, selEnd);
    end = Math.max(selStart, selEnd);
    if(end - start < 0.05){ showToast('选区太短，换个范围再试', true); return; }
  }
  const res = detectTransientOnsets(originalBuffer, {sensitivity: opts.sensitivity, minGap: opts.minGap, start, end});
  if(!res.times.length){ showToast('没有检出瞬态，试试调高灵敏度或缩小最小间隔', true); return; }
  const cutTimes = res.times.slice();
  const segs = [];
  if(cutTimes[0] > start + 0.02) segs.push({start, end: cutTimes[0]});
  for(let i = 0; i < cutTimes.length; i++){
    const s = cutTimes[i];
    const e = i + 1 < cutTimes.length ? cutTimes[i + 1] : end;
    if(e - s >= 0.02) segs.push({start: s, end: e});
  }
  if(segs.length < 2){ showToast('切点太少，无法切片', true); return; }
  if(segs.length > 300){ showToast('会切成 ' + segs.length + ' 段，超过 300 段上限，请调低灵敏度或加大最小间隔', true); return; }
  const bits = Math.max(8, Math.min(32, parseInt(wavBitDepth, 10) || 16));
  const estBytes = (end - start) * originalBuffer.sampleRate * originalBuffer.numberOfChannels * (bits / 8);
  if(estBytes > 150 * 1024 * 1024){ showToast('切片总大小约 ' + Math.round(estBytes / 1024 / 1024) + 'MB，超过 150MB 上限，请先裁剪', true); return; }
  mergeTransientMarkers(markers, cutTimes, nextTransientIndex(markers));
  refreshAfterMarkers();
  if(transientCountVal) transientCountVal.textContent = cutTimes.length + ' 个切点' + (opts.selOnly ? ' · 选区' : '');
  showProgress('按瞬态切片…', 0);
  try{
    const base = sanitizeFilename((currentFileName || 'audio').replace(/\.[^.]+$/, '')) || 'audio';
    const files = [];
    for(let i = 0; i < segs.length; i++){
      const seg = segs[i];
      const part = sliceBuffer(originalBuffer, seg.start, seg.end);
      const blob = encodeWav(part, wavBitDepth, exportDither);
      const bytes = new Uint8Array(await blob.arrayBuffer());
      files.push({name: String(i + 1).padStart(2, '0') + '_' + base + '_' + seg.start.toFixed(2) + '-' + seg.end.toFixed(2) + '.wav', data: bytes});
      updateProgress(((i + 1) / segs.length) * 100);
      if(i % 8 === 7) await new Promise(r => setTimeout(r, 0));
    }
    const zipBlob = buildStoreZip(files);
    const link = document.createElement('a');
    link.download = base + '_transient.zip';
    link.href = URL.createObjectURL(zipBlob);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 2000);
    hideProgress();
    showToast('已切成 ' + files.length + ' 段瞬态切片' + (opts.selOnly ? '（选区）' : '') + ' · ' + (zipBlob.size / 1024 / 1024).toFixed(1) + 'MB');
  }catch(err){
    console.error('transient chop error:', err);
    hideProgress();
    showToast('切片失败: ' + (err && err.message ? err.message : '内存不足'), true);
  }
}
function clearTransientMarkers(){
  if(!markers || !markers.length){ showToast('没有瞬态标记可清除', true); return; }
  const before = markers.length;
  markers = markers.filter(m => !m || m.src !== 'transient');
  const removed = before - markers.length;
  if(!removed){ showToast('没有瞬态标记可清除', true); return; }
  refreshAfterMarkers();
  if(transientCountVal) transientCountVal.textContent = '--';
  showToast('已清除 ' + removed + ' 个瞬态标记');
}
function clearTransientMarkersAll(){
  if(playlist.length === 0){ showToast('播放列表为空', true); return; }
  if(currentPlaylistIndex >= 0) savePlaylistItemAnnotations(currentPlaylistIndex);
  let removed = 0;
  playlist.forEach(item => {
    if(!item || !Array.isArray(item.markers)) return;
    const before = item.markers.length;
    item.markers = item.markers.filter(m => !m || m.src !== 'transient');
    removed += before - item.markers.length;
  });
  if(currentPlaylistIndex >= 0 && playlist[currentPlaylistIndex]) loadPlaylistItemAnnotations(playlist[currentPlaylistIndex]);
  renderPlaylist();
  refreshAfterMarkers();
  if(transientCountVal) transientCountVal.textContent = '--';
  if(removed) showToast('已清除播放列表里的 ' + removed + ' 个瞬态标记');
  else showToast('播放列表里没有瞬态标记', true);
}

if(markerBtn && markerMenu){
  markerBtn.addEventListener('click', (e)=>{
    e.stopPropagation();
    updateMarkerCount();
    // 关闭其他菜单
    if(noiseMenu) noiseMenu.classList.add('hidden');
    if(silenceMenu) silenceMenu.classList.add('hidden');
    if(channelMenu) channelMenu.classList.add('hidden');
    if(beatMenu) beatMenu.classList.add('hidden');
    markerMenu.classList.toggle('hidden');
  });

  markerMenu.addEventListener('click', (e)=>{
    e.stopPropagation();
    const item = e.target.closest('.dropdown-item');
    if(!item) return;
    const action = item.dataset.marker;
    markerMenu.classList.add('hidden');

    if(action === 'export'){
      if(!markers || markers.length === 0){ showToast('没有标记点可导出', true); return; }
      let csv = 'time_seconds,name\n';
      for(const m of markers){
        csv += m.time.toFixed(3) + ',' + csvEscape(m.name || '') + '\n';
      }
      const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'});
      const link = document.createElement('a');
      link.download = (currentFileName || 'markers') + '_markers.csv';
      link.href = URL.createObjectURL(blob);
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href), 1000);
      showToast('已导出 ' + markers.length + ' 个标记点');
    }
    else if(action === 'export-srt'){
      exportMarkerSrt();
    }
    else if(action === 'export-audacity'){
      exportMarkerAudacity();
    }
    else if(action === 'export-lrc'){
      exportMarkerLrc();
    }
    else if(action === 'import'){
      markerFileInput.click();
    }
    else if(action === 'interval'){
      generateIntervalMarkers();
    }
    else if(action === 'offset'){
      offsetAllMarkers();
    }
    else if(action === 'splitzip'){
      exportSegmentsByMarkers();
    }
    else if(action === 'addsel'){
      addSelectionToPlaylist();
    }
    else if(action === 'addranges'){
      addMarkerRangesToPlaylist();
    }
    else if(action === 'snapzero'){
      snapMarkersToZero();
    }
    else if(action === 'cue'){
      exportCueSheet();
    }
    else if(action === 'list'){
      openMarkerList();
    }
    else if(action === 'addhere'){
      if(!originalBuffer){ showToast('请先载入音频', true); return; }
      const t = currentPlayPos();
      if(t >= originalBuffer.duration){ showToast('播放头已在末尾', true); return; }
      if(markers.some(m => Math.abs(m.time - t) < 0.01)){ showToast('这个位置已经有标记了', true); return; }
      const m = addMarker(t);
      showToast('已在 ' + fmtTime(t) + ' 打点：' + m.name);
    }
    else if(action === 'prevmarker' || action === 'nextmarker'){
      const pos = currentPlayPos();
      const sorted = markers.slice().sort((a,b)=>a.time - b.time);
      if(sorted.length === 0){ showToast('没有标记点', true); return; }
      let target = null;
      if(action === 'prevmarker'){
        for(let i = sorted.length - 1; i >= 0; i--){ if(sorted[i].time < pos - 0.02){ target = sorted[i]; break; } }
        if(!target) target = sorted[sorted.length - 1]; // 环绕到末尾
      }else{
        for(let i = 0; i < sorted.length; i++){ if(sorted[i].time > pos + 0.02){ target = sorted[i]; break; } }
        if(!target) target = sorted[0]; // 环绕回首
      }
      jumpToTime(target.time);
      showToast('跳到标记：' + target.name + ' (' + fmtTime(target.time) + ')');
    }
    else if(action === 'clear'){
      if(markers.length === 0){ showToast('没有标记点', true); return; }
      clearMarkers();
      updateMarkerCount();
      showToast('已清除全部标记点');
    }
  });
}

if(markerFileInput){
  markerFileInput.addEventListener('change', (e)=>{
    const file = e.target.files[0];
    if(!file) return;
    if(!originalBuffer){ showToast('请先载入音频再导入标记点', true); markerFileInput.value = ''; return; }
    const reader = new FileReader();
    reader.onload = (ev)=>{
      let result = null;
      try{
        const entries = parseMarkerImport(ev.target.result, file.name);
        result = importMarkerEntries(entries);
      }catch(err){
        showToast('导入失败：文件格式错误', true);
      }
      markerFileInput.value = '';
      if(!result) return;
      if(result.imported === 0 && result.skipped === 0){
        showToast('文件里没有识别到可用的标记点', true);
      }else{
        showToast('已导入 ' + result.imported + ' 个标记点' + (result.skipped ? '，跳过 ' + result.skipped + ' 个重复或无效项' : ''));
      }
    };
    reader.onerror = ()=>{ showToast('读取文件失败', true); markerFileInput.value = ''; };
    reader.readAsText(file);
  });
}

/* ============ STABLE 1.42：标记切段导出 / 播放头打点 ============ */
// 当前播放头位置（播放中按 ctx 时间换算，暂停时用 pausedAt）
function currentPlayPos(){
  if(!originalBuffer) return 0;
  const dur = originalBuffer.duration;
  if(isPlaying && audioCtx && startTime){
    const spd = Math.max(0.25, parseFloat(speedSlider.value) || 1);
    return Math.min(dur, Math.max(0, (audioCtx.currentTime - startTime) * spd));
  }
  return Math.min(dur, Math.max(0, pausedAt || 0));
}

// 跳到指定时间（与点标记点的行为一致，缩放时按可见区间换算）
function jumpToTime(t){
  if(!originalBuffer) return;
  const dur = originalBuffer.duration;
  t = Math.max(0, Math.min(dur, t));
  if(isPlaying) stop(true);
  pausedAt = t;
  // 缩放状态下跳到视口外的标记时，自动把视图移过去
  if(waveZoom > 1){
    const span = 1 / waveZoom;
    const viewStart = waveOffset * dur;
    const viewEnd = viewStart + span * dur;
    if(t < viewStart || t > viewEnd){
      const next = Math.max(0, Math.min(1 - span, t / dur - span / 2));
      if(Math.abs(next - waveOffset) > 1e-9){
        waveOffset = next;
        updateZoom();
      }
    }
  }
  playhead.style.display = 'block';
  playhead.style.left = timeToViewPct(t) + '%';
}

// 最小 ZIP 打包器（仅存储不压缩，够放几段 WAV）
const ZIP_CRC_TABLE = (()=>{
  const t = new Uint32Array(256);
  for(let n = 0; n < 256; n++){
    let val = n;
    for(let k = 0; k < 8; k++) val = (val & 1) ? (0xEDB88320 ^ (val >>> 1)) : (val >>> 1);
    t[n] = val >>> 0;
  }
  return t;
})();

function zipCrc32(bytes){
  let crc = 0xFFFFFFFF;
  for(let i = 0; i < bytes.length; i++){
    crc = ZIP_CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function buildStoreZip(files){
  const enc = new TextEncoder();
  const now = new Date();
  const dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | ((now.getSeconds() / 2) & 31);
  const dosDate = (((now.getFullYear() - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);

  const prepared = files.map(f => ({
    nameBytes: enc.encode(f.name),
    data: f.data,
    crc: zipCrc32(f.data)
  }));

  let total = 22;
  for(const f of prepared){
    total += 30 + f.nameBytes.length + f.data.length;   // 本地头
    total += 46 + f.nameBytes.length;                    // 中央目录项
  }

  const buf = new Uint8Array(total);
  const dv = new DataView(buf.buffer);
  let off = 0;
  const central = [];

  for(const f of prepared){
    const localOffset = off;
    dv.setUint32(off, 0x04034b50, true); off += 4;
    dv.setUint16(off, 20, true); off += 2;
    dv.setUint16(off, 0x0800, true); off += 2;   // UTF-8 文件名
    dv.setUint16(off, 0, true); off += 2;        // 存储
    dv.setUint16(off, dosTime, true); off += 2;
    dv.setUint16(off, dosDate, true); off += 2;
    dv.setUint32(off, f.crc, true); off += 4;
    dv.setUint32(off, f.data.length, true); off += 4;
    dv.setUint32(off, f.data.length, true); off += 4;
    dv.setUint16(off, f.nameBytes.length, true); off += 2;
    dv.setUint16(off, 0, true); off += 2;
    buf.set(f.nameBytes, off); off += f.nameBytes.length;
    buf.set(f.data, off); off += f.data.length;
    central.push({f, localOffset});
  }

  const cdStart = off;
  for(const {f, localOffset} of central){
    dv.setUint32(off, 0x02014b50, true); off += 4;
    dv.setUint16(off, 20, true); off += 2;
    dv.setUint16(off, 20, true); off += 2;
    dv.setUint16(off, 0x0800, true); off += 2;
    dv.setUint16(off, 0, true); off += 2;
    dv.setUint16(off, dosTime, true); off += 2;
    dv.setUint16(off, dosDate, true); off += 2;
    dv.setUint32(off, f.crc, true); off += 4;
    dv.setUint32(off, f.data.length, true); off += 4;
    dv.setUint32(off, f.data.length, true); off += 4;
    dv.setUint16(off, f.nameBytes.length, true); off += 2;
    dv.setUint16(off, 0, true); off += 2;
    dv.setUint16(off, 0, true); off += 2;
    dv.setUint16(off, 0, true); off += 2;
    dv.setUint16(off, 0, true); off += 2;
    dv.setUint32(off, 0, true); off += 4;
    dv.setUint32(off, localOffset, true); off += 4;
    buf.set(f.nameBytes, off); off += f.nameBytes.length;
  }
  const cdSize = off - cdStart;

  dv.setUint32(off, 0x06054b50, true); off += 4;
  dv.setUint16(off, 0, true); off += 2;
  dv.setUint16(off, 0, true); off += 2;
  dv.setUint16(off, prepared.length, true); off += 2;
  dv.setUint16(off, prepared.length, true); off += 2;
  dv.setUint32(off, cdSize, true); off += 4;
  dv.setUint32(off, cdStart, true); off += 4;
  dv.setUint16(off, 0, true); off += 2;

  return new Blob([buf], {type: 'application/zip'});
}

// 按标记点把当前音频切成若干段，每段一个 WAV，打成一个 ZIP 下载
async function exportSegmentsByMarkers(){
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  if(!markers || markers.length === 0){ showToast('没有标记点，先双击波形打个点', true); return; }
  const dur = originalBuffer.duration;
  if(dur > 1800){ showToast('音频太长，切段打包容易吃满内存，建议先裁剪到 30 分钟内', true); return; }
  const MIN_SEG = 0.1;  // 短于 0.1 秒的碎片没有意义，直接并入相邻段
  const cuts = [0];
  const cutNames = [''];   // 与 cuts 对齐，记录切点对应的自定义标记名
  for(const m of markers.slice().sort((a,b)=>a.time - b.time)){
    const t = Math.max(0, Math.min(dur, m.time));
    if(t > MIN_SEG && t < dur - MIN_SEG && t - cuts[cuts.length - 1] > MIN_SEG){
      cuts.push(t);
      cutNames.push(m.customName ? m.name : '');
    }
  }
  cuts.push(dur);

  const segs = [];
  for(let i = 0; i < cuts.length - 1; i++){
    if(cuts[i+1] - cuts[i] >= MIN_SEG) segs.push({start: cuts[i], end: cuts[i+1]});
  }
  if(segs.length < 2){ showToast('相邻标记太近或没有有效切点', true); return; }

  const base = (currentFileName || 'audio').replace(/\.[^.]+$/, '');
  const files = [];
  try{
    for(let i = 0; i < segs.length; i++){
      const seg = segs[i];
      const part = sliceBuffer(originalBuffer, seg.start, seg.end);
      const blob = encodeWav(part, wavBitDepth, exportDither);
      const bytes = new Uint8Array(await blob.arrayBuffer());
      const idx = String(i + 1).padStart(2, '0');
      const label = (cutNames[i] || '').replace(/[\\/:*?"<>|]/g, '_').slice(0, 24);
      const namePart = label ? idx + '_' + label + '_' + base : idx + '_' + base + '_' + seg.start.toFixed(2) + '-' + seg.end.toFixed(2);
      files.push({name: namePart + '.wav', data: bytes});
    }
  }catch(err){
    showToast('切段失败：' + (err && err.message ? err.message : '内存不足'), true);
    return;
  }

  const zipBlob = buildStoreZip(files);
  const link = document.createElement('a');
  link.download = base + '_segments.zip';
  link.href = URL.createObjectURL(zipBlob);
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href), 2000);
  showToast('已切成 ' + files.length + ' 段，打包为 ZIP');
}

/* STABLE 1.56：标记吸附零交叉 / CUE 表导出 */
function snapMarkersToZero(){
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  if(!markers || markers.length === 0){ showToast('没有标记点', true); return; }
  const dur = originalBuffer.duration;
  let changed = 0, failed = 0;
  for(const m of markers){
    if(m.time <= 0.001 || m.time >= dur - 0.001) continue;
    const snapped = nearestZeroCrossingTime(m.time);
    if(snapped === null){ failed++; continue; }
    if(Math.abs(snapped - m.time) > 1e-6) changed++;
    m.time = snapped;
  }
  markers.sort((a,b)=>a.time - b.time);
  renderMarkers();
  if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
  updateMarkerCount();
  if(changed === 0){
    showToast(failed > 0 ? '标记附近没有零交叉，保持原位' : '标记已经在零交叉上', true);
  }else{
    showToast('已吸附 ' + changed + ' 个标记点' + (failed ? '，' + failed + ' 个保持原位' : ''));
  }
}

function cueTime(t){
  const framesTotal = Math.max(0, Math.round(t * 75));
  const frames = framesTotal % 75;
  const totalSec = Math.floor(framesTotal / 75);
  const sec = totalSec % 60;
  const min = Math.floor(totalSec / 60);
  return String(min).padStart(2,'0') + ':' + String(sec).padStart(2,'0') + ':' + String(frames).padStart(2,'0');
}

function cueEscape(text){
  return String(text || '').replace(/[\r\n]+/g, ' ').replace(/"/g, "'").slice(0, 120);
}

function exportCueSheet(){
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  if(!markers || markers.length === 0){ showToast('没有标记点，无法生成分轨 CUE', true); return; }
  const dur = originalBuffer.duration;
  const base = (currentFileName || 'audio').replace(/\.[^.]+$/, '');
  const sorted = markers.slice().sort((a,b)=>a.time - b.time);
  const tracks = [];
  if(sorted[0].time > 0.1) tracks.push({time: 0, title: base});
  for(const m of sorted){
    const t = Math.max(0, Math.min(dur, m.time));
    if(tracks.length > 0 && t - tracks[tracks.length - 1].time < 0.1) continue;
    const rawTitle = m.customName ? m.name : (m.name && !/^M\d+$/.test(m.name) ? m.name : '');
    tracks.push({time: t, title: rawTitle || (tracks.length === 0 ? base : 'Track ' + String(tracks.length + 1).padStart(2, '0'))});
  }
  if(tracks.length === 0){ showToast('标记点都挤在同一个位置，无法生成轨道', true); return; }
  let cue = '\uFEFFREM Generated by BIT AUDIO WORKSTATION\n';
  cue += 'TITLE "' + cueEscape(base) + '"\n';
  cue += 'PERFORMER "Unknown"\n';
  cue += 'FILE "' + cueEscape(base + '.wav') + '" WAVE\n';
  tracks.forEach((tr, i)=>{
    const num = String(i + 1).padStart(2, '0');
    cue += '  TRACK ' + num + ' AUDIO\n';
    cue += '    TITLE "' + cueEscape(tr.title || base) + '"\n';
    cue += '    INDEX 01 ' + cueTime(tr.time) + '\n';
  });
  const blob = new Blob([cue], {type: 'text/plain;charset=utf-8'});
  const link = document.createElement('a');
  link.download = sanitizeFilename(base) + '.cue';
  link.href = URL.createObjectURL(blob);
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href), 1000);
  showToast('已导出 CUE：' + tracks.length + ' 个轨道');
}

// 点击页面其他地方关闭菜单
document.addEventListener('click', ()=>{
  if(markerMenu) markerMenu.classList.add('hidden');
});

/* STABLE 1.75：瞬态检测菜单 */
if(transientBtn && transientMenu){
  // 页面容器带滤镜/变换，fixed 会被它当作定位参照，挂到 body 上才是真正的视口定位
  if(transientMenu.parentElement !== document.body) document.body.appendChild(transientMenu);
  const positionTransientMenu = ()=>{
    if(!transientMenu || !transientBtn) return;
    transientMenu.style.left = '0px';
    transientMenu.style.top = '0px';
    transientMenu.style.maxHeight = '';
    const b = transientBtn.getBoundingClientRect();
    const m = transientMenu.getBoundingClientRect();
    let left = b.left + b.width / 2 - m.width / 2;
    left = Math.max(8, Math.min(window.innerWidth - m.width - 8, left));
    let top = b.bottom + 8;
    if(top + m.height > window.innerHeight - 8) top = Math.max(8, b.top - m.height - 8);
    if(top + m.height > window.innerHeight - 8){
      top = 8;
      transientMenu.style.maxHeight = Math.max(160, window.innerHeight - 16) + 'px';
    }
    transientMenu.style.left = Math.round(left) + 'px';
    transientMenu.style.top = Math.round(top) + 'px';
  };
  const repositionTransientMenu = ()=>{
    if(transientMenu && !transientMenu.classList.contains('hidden')) positionTransientMenu();
  };
  window.addEventListener('scroll', repositionTransientMenu, {passive: true});
  window.addEventListener('resize', repositionTransientMenu);
  transientBtn.addEventListener('click', (e)=>{
    e.stopPropagation();
    [noiseMenu, silenceMenu, channelMenu, beatMenu, markerMenu, dcMenu, infoMenu, pitchMenu, metroMenu, tuneMenu].forEach(m => {
      if(m) m.classList.add('hidden');
    });
    const willOpen = transientMenu.classList.contains('hidden');
    transientMenu.classList.toggle('hidden');
    if(willOpen) positionTransientMenu();
  });
  transientMenu.addEventListener('click', (e)=>{
    e.stopPropagation();
    const item = e.target.closest('.dropdown-item');
    if(!item) return;
    const action = item.dataset.transient;
    transientMenu.classList.add('hidden');
    if(action === 'mark') autoMarkTransient();
    else if(action === 'markall') autoMarkTransientPlaylist();
    else if(action === 'chop') chopTransientSegments();
    else if(action === 'clear') clearTransientMarkers();
    else if(action === 'clearall') clearTransientMarkersAll();
  });
  document.addEventListener('click', (e)=>{
    if(transientMenu && !transientMenu.contains(e.target) && !transientBtn.contains(e.target)){
      transientMenu.classList.add('hidden');
    }
  }, true);
  if(transientSens){
    const savedSens = parseInt(localStorage.getItem('transientSens'), 10);
    if(Number.isFinite(savedSens)) transientSens.value = Math.min(10, Math.max(1, savedSens));
    if(transientSensVal) transientSensVal.textContent = transientSens.value;
    transientSens.addEventListener('input', ()=>{
      if(transientSensVal) transientSensVal.textContent = transientSens.value;
      localStorage.setItem('transientSens', transientSens.value);
    });
  }
  if(transientGap){
    const savedGap = parseInt(localStorage.getItem('transientGap'), 10);
    if(Number.isFinite(savedGap)) transientGap.value = Math.min(1000, Math.max(50, savedGap));
    if(transientGapVal) transientGapVal.textContent = transientGap.value + 'ms';
    transientGap.addEventListener('input', ()=>{
      if(transientGapVal) transientGapVal.textContent = transientGap.value + 'ms';
      localStorage.setItem('transientGap', transientGap.value);
    });
  }
  if(transientSelOnly){
    transientSelOnly.checked = localStorage.getItem('transientSelOnly') === 'true';
    transientSelOnly.addEventListener('change', ()=>{
      localStorage.setItem('transientSelOnly', transientSelOnly.checked ? 'true' : 'false');
    });
  }
}

/* ============ STABLE 1.76：变调与时间拉伸 ============ */
const TUNE_MAX_SECONDS = 600;   // 单次处理上限 10 分钟，避免移动端内存吃紧
function readTuneOptions(){
  const semi = tunePitch ? parseInt(tunePitch.value, 10) : 0;
  const pct = tuneStretch ? parseInt(tuneStretch.value, 10) : 100;
  return {
    semitones: Math.min(12, Math.max(-12, Number.isFinite(semi) ? semi : 0)),
    stretchPct: Math.min(200, Math.max(50, Number.isFinite(pct) ? pct : 100)),
    selOnly: !!(tuneSelOnly && tuneSelOnly.checked)
  };
}
function tuneRangeInfo(){
  if(!originalBuffer) return {error: '请先加载音频'};
  const opts = readTuneOptions();
  let s = 0, e = originalBuffer.duration;
  if(opts.selOnly){
    if(selStart < 0 || selEnd < 0) return {error: '请先在波形上拖选一段，再勾选「仅选区」'};
    s = Math.min(selStart, selEnd);
    e = Math.max(selStart, selEnd);
  }
  if(e - s < 0.1 - 1e-9) return {error: '范围太短，至少需要 0.1 秒'};
  return {s, e, selOnly: opts.selOnly};
}
function tuneSemiText(v){
  if(v > 0) return '+' + v + ' 半音';
  if(v < 0) return v + ' 半音';
  return '0 半音';
}
function refreshTuneInfo(){
  if(!tuneRangeVal && !tuneOutDurVal) return;
  const opts = readTuneOptions();
  const info = tuneRangeInfo();
  if(info.error){
    if(tuneRangeVal) tuneRangeVal.textContent = '--';
    if(tuneOutDurVal) tuneOutDurVal.textContent = '--';
    return;
  }
  if(tuneRangeVal) tuneRangeVal.textContent = fmtTime(info.e - info.s) + (info.selOnly ? ' · 选区' : '');
  if(tuneOutDurVal) tuneOutDurVal.textContent = fmtTime((info.e - info.s) * opts.stretchPct / 100);
}
// 线性插值重采样：把任意长度数组缩放到 outLen
function resampleChannelsLinear(chList, outLen){
  const inLen = chList[0].length;
  const step = inLen / outLen;
  const out = [];
  for(let c = 0; c < chList.length; c++){
    const src = chList[c], dst = new Float32Array(outLen);
    for(let i = 0; i < outLen; i++){
      const pos = i * step;
      const i0 = Math.floor(pos);
      const frac = pos - i0;
      const a = src[Math.min(i0, inLen - 1)];
      const b = src[Math.min(i0 + 1, inLen - 1)];
      dst[i] = a + (b - a) * frac;
    }
    out.push(dst);
  }
  return out;
}
// WSOLA 时间拉伸：50% 重叠 Hann 窗，按波形相似度在 ±8ms 内找对齐位置，所有声道共用同一组分析位置
function wsolaStretchChannels(chList, sampleRate, factor){
  const ch = chList.length;
  const inLen = chList[0].length;
  const outLen = Math.max(1, Math.round(inLen * factor));
  if(inLen < 64) return resampleChannelsLinear(chList, outLen);
  let winLen = Math.round(sampleRate * 0.046);
  if(winLen % 2) winLen++;
  if(inLen < winLen * 2) winLen = Math.max(32, (inLen >> 1) << 1);
  winLen = Math.max(32, winLen - (winLen % 2));
  const half = Math.max(1, winLen >> 1);
  const win = new Float32Array(winLen);
  for(let i = 0; i < winLen; i++) win[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / winLen);
  const out = [];
  for(let c = 0; c < ch; c++) out.push(new Float32Array(outLen));
  // 记录每个输出采样累积到的窗权重：首尾半窗缺少互补窗时用它把音量还原，避免淡入淡出
  const wsum = new Float32Array(outLen);
  const maxP = Math.max(0, inLen - winLen);
  // 对齐搜索用的降采样导引信号（4:1），只为找位置，不参与输出
  const D = 4;
  const gLen = Math.floor(inLen / D);
  const guide = new Float32Array(gLen);
  const g0 = chList[0];
  for(let j = 0; j < gLen; j++){
    let sum = 0;
    const base = j * D;
    for(let q = 0; q < D; q++) sum += g0[base + q];
    guide[j] = sum / D;
  }
  const halfG = Math.max(2, Math.floor(half / D));
  const searchG = Math.max(2, Math.round(sampleRate * 0.008 / D));
  // 候选偏移按 |off| 从小到大检查：静音段所有得分相同，此时保留 0 偏移，不会往左漂
  const offsetOrder = [0];
  for(let d = 1; d <= searchG; d++){ offsetOrder.push(d); offsetOrder.push(-d); }
  const hop = half;
  const Ha = half / factor;
  let prevP = 0;
  let k = 0;
  while(k * hop < outLen){
    let p;
    if(k === 0){
      p = 0;
    }else{
      const nomG = Math.round((k * Ha) / D);
      const targetStart = Math.round((prevP + half) / D);
      const cMin = Math.max(-searchG, -nomG);
      const cMax = Math.min(searchG, gLen - halfG - nomG);
      let bestScore = -Infinity, bestOff = 0;
      if(cMin <= cMax){
        for(let oi = 0; oi < offsetOrder.length; oi++){
          const off = offsetOrder[oi];
          if(off < cMin || off > cMax) continue;
          const cs = nomG + off;
          let dot = 0, en = 0;
          for(let i = 0; i < halfG; i++){
            const ti = targetStart + i;
            const tv = (ti >= 0 && ti < gLen) ? guide[ti] : 0;
            const cv = guide[cs + i];
            dot += tv * cv;
            en += cv * cv;
          }
          const score = dot / Math.sqrt(en + 1e-9);
          if(score > bestScore + 1e-12){ bestScore = score; bestOff = off; }
        }
      }
      p = (nomG + bestOff) * D;
      if(p < 0) p = 0;
    }
    if(p > maxP) p = maxP;   // 末尾帧完整读取窗口，避免超出输入导致尾巴被截成静音
    const outPos = k * hop;
    const n = Math.min(winLen, outLen - outPos);
    for(let i = 0; i < n; i++) wsum[outPos + i] += win[i];
    for(let c = 0; c < ch; c++){
      const src = chList[c], dst = out[c];
      for(let i = 0; i < n; i++){
        const si = p + i;
        if(si >= 0 && si < inLen) dst[outPos + i] += win[i] * src[si];
      }
    }
    prevP = p;
    k++;
  }
  // 50% 重叠 Hann 窗在中间区域求和为 1，但首尾只有半个窗，按实际权重归一化
  for(let i = 0; i < outLen; i++){
    const w = wsum[i];
    if(w > 1e-4){
      for(let c = 0; c < ch; c++) out[c][i] /= w;
    }else{
      for(let c = 0; c < ch; c++) out[c][i] = 0;
    }
  }
  return out;
}
function floatChannelsToBuffer(chList, sr){
  const ctx = ensureCtx();
  const nb = ctx.createBuffer(chList.length, chList[0].length, sr);
  for(let c = 0; c < chList.length; c++) nb.getChannelData(c).set(chList[c]);
  return nb;
}
// 变调 = 先按音高比拉伸（时长随之变长/变短），再按同一比例重采样把时长还原
function pitchShiftChannels(chList, sr, semitones){
  const inLen = chList[0].length;
  const ratio = Math.pow(2, semitones / 12);
  const stretched = wsolaStretchChannels(chList, sr, ratio);
  return resampleChannelsLinear(stretched, inLen);
}
// 时间拉伸后把标记点按同一比例映射：选区内按比例缩放，选区后的标记整体平移
function remapMarkersForStretch(s, e, factor, newDuration){
  const delta = (e - s) * (factor - 1);
  markers = markers.map(m => {
    let t = m.time;
    if(t > s + 0.0005 && t < e - 0.0005) t = s + (t - s) * factor;
    else if(t >= e - 0.0005) t = t + delta;
    t = Math.max(0, Math.min(newDuration, t));
    return {...m, time: t};
  });
  markers.sort((a, b) => a.time - b.time);
}
async function applyTunePitchShift(){
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  const opts = readTuneOptions();
  if(opts.semitones === 0){ showToast('变调为 0 半音，先拖动「变调」滑块', true); return; }
  const info = tuneRangeInfo();
  if(info.error){ showToast(info.error, true); return; }
  if(info.e - info.s > TUNE_MAX_SECONDS){ showToast('单次变调超过 10 分钟太吃内存，请先裁剪或分段处理', true); return; }
  stop();
  const sign = opts.semitones > 0 ? '+' : '';
  showToast('正在变调 ' + sign + opts.semitones + ' 半音…');
  await new Promise(r => setTimeout(r, 30));
  const sr = originalBuffer.sampleRate;
  const ch = originalBuffer.numberOfChannels;
  const a = Math.max(0, Math.floor(info.s * sr));
  const b = Math.min(originalBuffer.length, Math.ceil(info.e * sr));
  const len = b - a;
  if(len < 1024){ showToast('范围太短，无法变调', true); return; }
  const segs = [];
  for(let c = 0; c < ch; c++) segs.push(originalBuffer.getChannelData(c).slice(a, b));
  const shifted = pitchShiftChannels(segs, sr, opts.semitones);
  pushEditHistory('变调 ' + sign + opts.semitones + ' 半音');
  let nb;
  if(a === 0 && b === originalBuffer.length){
    nb = floatChannelsToBuffer(shifted, sr);
  }else{
    const ctx = ensureCtx();
    nb = ctx.createBuffer(ch, originalBuffer.length, sr);
    for(let c = 0; c < ch; c++){
      const d = nb.getChannelData(c);
      d.set(originalBuffer.getChannelData(c));
      d.set(shifted[c], a);
    }
  }
  originalBuffer = nb;
  resetBeatInfo();
  await afterCrop();
  fileMetaEl.textContent =
    nb.numberOfChannels + 'ch · ' + sr + 'Hz · ' +
    fmtTime(nb.duration) + ' · 已变调 ' + sign + opts.semitones;
  showToast('已变调 ' + sign + opts.semitones + ' 半音，时长不变');
  refreshTuneInfo();
}
async function applyTuneTimeStretch(){
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  const opts = readTuneOptions();
  if(opts.stretchPct === 100){ showToast('拉伸为 100%，先拖动「拉伸」滑块', true); return; }
  const info = tuneRangeInfo();
  if(info.error){ showToast(info.error, true); return; }
  if(info.e - info.s > TUNE_MAX_SECONDS){ showToast('单次拉伸超过 10 分钟太吃内存，请先裁剪或分段处理', true); return; }
  stop();
  showToast('正在拉伸到 ' + opts.stretchPct + '%…');
  await new Promise(r => setTimeout(r, 30));
  const sr = originalBuffer.sampleRate;
  const ch = originalBuffer.numberOfChannels;
  const a = Math.max(0, Math.floor(info.s * sr));
  const b = Math.min(originalBuffer.length, Math.ceil(info.e * sr));
  const segLen = b - a;
  if(segLen < 1024){ showToast('范围太短，无法拉伸', true); return; }
  const factor = opts.stretchPct / 100;
  const newLen = Math.max(1, Math.round(segLen * factor));
  const segs = [];
  for(let c = 0; c < ch; c++) segs.push(originalBuffer.getChannelData(c).slice(a, b));
  const stretched = wsolaStretchChannels(segs, sr, factor);
  pushEditHistory('时间拉伸 ' + opts.stretchPct + '%');
  let nb;
  if(a === 0 && b === originalBuffer.length){
    nb = floatChannelsToBuffer(stretched, sr);
  }else{
    const ctx = ensureCtx();
    nb = ctx.createBuffer(ch, originalBuffer.length - segLen + newLen, sr);
    for(let c = 0; c < ch; c++){
      const src = originalBuffer.getChannelData(c);
      const d = nb.getChannelData(c);
      d.set(src.subarray(0, a), 0);
      d.set(stretched[c], a);
      d.set(src.subarray(b), a + newLen);
    }
  }
  originalBuffer = nb;
  remapMarkersForStretch(info.s, info.e, factor, nb.duration);
  resetBeatInfo();
  await afterCrop();
  renderMarkers();
  fileMetaEl.textContent =
    nb.numberOfChannels + 'ch · ' + sr + 'Hz · ' +
    fmtTime(nb.duration) + ' · 已拉伸 ' + opts.stretchPct + '%';
  showToast('已拉伸到 ' + opts.stretchPct + '%，音高不变');
  refreshTuneInfo();
}

/* STABLE 1.76：TUNE 菜单 */
if(tuneBtn && tuneMenu){
  if(tuneMenu.parentElement !== document.body) document.body.appendChild(tuneMenu);
  const positionTuneMenu = ()=>{
    if(!tuneMenu || !tuneBtn) return;
    tuneMenu.style.left = '0px';
    tuneMenu.style.top = '0px';
    tuneMenu.style.maxHeight = '';
    const b = tuneBtn.getBoundingClientRect();
    const m = tuneMenu.getBoundingClientRect();
    let left = b.left + b.width / 2 - m.width / 2;
    left = Math.max(8, Math.min(window.innerWidth - m.width - 8, left));
    let top = b.bottom + 8;
    if(top + m.height > window.innerHeight - 8) top = Math.max(8, b.top - m.height - 8);
    if(top + m.height > window.innerHeight - 8){
      top = 8;
      tuneMenu.style.maxHeight = Math.max(160, window.innerHeight - 16) + 'px';
    }
    tuneMenu.style.left = Math.round(left) + 'px';
    tuneMenu.style.top = Math.round(top) + 'px';
  };
  const repositionTuneMenu = ()=>{
    if(tuneMenu && !tuneMenu.classList.contains('hidden')) positionTuneMenu();
  };
  window.addEventListener('scroll', repositionTuneMenu, {passive: true});
  window.addEventListener('resize', repositionTuneMenu);
  tuneBtn.addEventListener('click', (e)=>{
    e.stopPropagation();
    [noiseMenu, silenceMenu, channelMenu, beatMenu, markerMenu, dcMenu, infoMenu, pitchMenu, metroMenu, transientMenu].forEach(m => {
      if(m) m.classList.add('hidden');
    });
    const willOpen = tuneMenu.classList.contains('hidden');
    tuneMenu.classList.toggle('hidden');
    if(willOpen){
      refreshTuneInfo();
      positionTuneMenu();
    }
  });
  tuneMenu.addEventListener('click', (e)=>{
    e.stopPropagation();
    const item = e.target.closest('.dropdown-item');
    if(!item) return;
    const action = item.dataset.tune;
    tuneMenu.classList.add('hidden');
    if(action === 'pitch') applyTunePitchShift();
    else if(action === 'stretch') applyTuneTimeStretch();
  });
  document.addEventListener('click', (e)=>{
    if(tuneMenu && !tuneMenu.contains(e.target) && !tuneBtn.contains(e.target)){
      tuneMenu.classList.add('hidden');
    }
  }, true);
  if(tunePitch){
    const savedSemi = parseInt(localStorage.getItem('tuneSemitones'), 10);
    if(Number.isFinite(savedSemi)) tunePitch.value = Math.min(12, Math.max(-12, savedSemi));
    if(tunePitchVal) tunePitchVal.textContent = tuneSemiText(parseInt(tunePitch.value, 10));
    tunePitch.addEventListener('input', ()=>{
      const v = parseInt(tunePitch.value, 10) || 0;
      if(tunePitchVal) tunePitchVal.textContent = tuneSemiText(v);
      localStorage.setItem('tuneSemitones', String(v));
    });
  }
  if(tuneStretch){
    const savedPct = parseInt(localStorage.getItem('tuneStretchPct'), 10);
    if(Number.isFinite(savedPct)) tuneStretch.value = Math.min(200, Math.max(50, savedPct));
    if(tuneStretchVal) tuneStretchVal.textContent = tuneStretch.value + '%';
    tuneStretch.addEventListener('input', ()=>{
      if(tuneStretchVal) tuneStretchVal.textContent = tuneStretch.value + '%';
      localStorage.setItem('tuneStretchPct', tuneStretch.value);
      refreshTuneInfo();
    });
  }
  if(tuneSelOnly){
    tuneSelOnly.checked = localStorage.getItem('tuneSelOnly') === 'true';
    tuneSelOnly.addEventListener('change', ()=>{
      localStorage.setItem('tuneSelOnly', tuneSelOnly.checked ? 'true' : 'false');
      refreshTuneInfo();
    });
  }
}

/* ============ STABLE 1.77：音频修复与峰值限制 ============ */
const REPAIR_MAX_SECONDS = 600;
const REPAIR_CLICK_FLOOR = 0.01;   // 低于 -40dBFS 的偏差不算咔哒声
function repairCeilText(v){
  const n = Number(v);
  const s = Number.isInteger(n) ? String(n) : n.toFixed(1);
  return s + ' dB';
}
function readRepairOptions(){
  const sens = repairSens ? parseInt(repairSens.value, 10) : 6;
  const ceil = repairCeiling ? parseFloat(repairCeiling.value) : -1;
  return {
    sens: Math.min(10, Math.max(1, Number.isFinite(sens) ? sens : 6)),
    ceilingDb: Math.min(0, Math.max(-6, Number.isFinite(ceil) ? ceil : -1)),
    selOnly: !!(repairSelOnly && repairSelOnly.checked)
  };
}
function repairRangeInfo(){
  if(!originalBuffer) return {error: '请先加载音频'};
  const opts = readRepairOptions();
  let s = 0, e = originalBuffer.duration;
  if(opts.selOnly){
    if(selStart < 0 || selEnd < 0) return {error: '请先在波形上拖选一段，再勾选「仅选区」'};
    s = Math.min(selStart, selEnd);
    e = Math.max(selStart, selEnd);
  }
  if(e - s < 0.02 - 1e-9) return {error: '范围太短，至少需要 0.02 秒'};
  return {s, e, selOnly: opts.selOnly};
}
function updateRepairRangeText(){
  if(!repairRangeVal) return;
  const info = repairRangeInfo();
  repairRangeVal.textContent = info.error ? '--' : fmtTime(info.e - info.s) + (info.selOnly ? ' · 选区' : '');
}
function refreshRepairInfo(resetPeak){
  updateRepairRangeText();
  if(resetPeak !== false && repairPeakVal) repairPeakVal.textContent = '--';
  if(repairClickVal) repairClickVal.textContent = '--';
}
function repairRangePeak(buffer, s, e){
  if(!buffer) return 0;
  const sr = buffer.sampleRate;
  const a = Math.max(0, Math.floor(s * sr));
  const b = Math.min(buffer.length, Math.ceil(e * sr));
  let peak = 0;
  for(let c = 0; c < buffer.numberOfChannels; c++){
    const d = buffer.getChannelData(c);
    for(let i = a; i < b; i++){
      const v = d[i] < 0 ? -d[i] : d[i];
      if(v > peak) peak = v;
    }
  }
  return peak;
}
function repairDbText(linear){
  if(!(linear > 0)) return '静音';
  const db = 20 * Math.log10(linear);
  return (db > 0 ? '+' : '') + db.toFixed(1) + ' dB';
}
function scanRepairPeak(){
  if(!repairPeakVal) return;
  const info = repairRangeInfo();
  if(info.error){ repairPeakVal.textContent = '--'; return; }
  repairPeakVal.textContent = repairDbText(repairRangePeak(originalBuffer, info.s, info.e));
}
// 四点中值：只对孤立尖峰敏感，正常波形和鼓点起音会被中值吸收
function repairMedian4(a, b, c, d){
  let t;
  if(a > b){ t = a; a = b; b = t; }
  if(c > d){ t = c; c = d; d = t; }
  if(a > c){ t = a; a = c; c = t; }
  if(b > d){ t = b; b = d; d = t; }
  if(b > c){ t = b; b = c; c = t; }
  return (b + c) / 2;
}
// 扫描单声道里狭窄的咔哒声；只用局部 ±128 采样的残差 RMS 定阈值，避免把高频噪声当爆音
function findRepairClickRuns(data, sens, from, to){
  const n = data.length;
  if(n < 16 || from >= to) return {runs: [], maxDev: 0};
  const r = new Float32Array(n);
  for(let i = 2; i < n - 2; i++){
    r[i] = data[i] - repairMedian4(data[i - 2], data[i - 1], data[i + 1], data[i + 2]);
  }
  const halfWin = 128;
  const factor = 10 - 0.55 * sens;   // 1~10，越大越灵敏
  let lo = Math.max(0, 2 - halfWin);
  let hi = Math.min(n, 2 + halfWin + 1);
  let sum = 0;
  for(let j = lo; j < hi; j++){ const v = r[j]; sum += v * v; }
  const runs = [];
  let runStart = -1, runLast = -1, maxDev = 0;
  const flush = ()=>{
    if(runStart < 0) return;
    if(runStart >= 2 && runLast <= n - 3 && runLast - runStart + 1 <= 8){
      runs.push([runStart, runLast]);
    }
    runStart = -1; runLast = -1;
  };
  for(let i = 2; i < n - 2; i++){
    if(i > 2){
      const oldIdx = i - 1 - halfWin;
      if(oldIdx >= 0){ const v = r[oldIdx]; sum -= v * v; }
      const newIdx = i + halfWin;
      if(newIdx < n){ const v = r[newIdx]; sum += v * v; }
    }
    const cnt = Math.min(n - 1, i + halfWin) - Math.max(0, i - halfWin) + 1;
    const rms = Math.sqrt(sum > 0 ? sum / cnt : 0);
    const th = Math.max(REPAIR_CLICK_FLOOR, factor * rms);
    const dev = Math.abs(r[i]);
    const hit = i >= from && i < to && dev > th;
    if(hit){
      if(runStart < 0){ runStart = i; runLast = i; }
      else if(i - runLast <= 3){ runLast = i; }   // 中间最多隔 2 个点，合并成一簇
      else { flush(); runStart = i; runLast = i; }
      if(dev > maxDev) maxDev = dev;
    }else if(runStart >= 0 && i - runLast > 3){
      flush();
    }
  }
  flush();
  return {runs, maxDev};
}
function scanRepairClicks(buffer, sens, s, e){
  const sr = buffer.sampleRate;
  const from = Math.max(0, Math.floor(s * sr));
  const to = Math.min(buffer.length, Math.ceil(e * sr));
  let count = 0, maxDev = 0;
  for(let c = 0; c < buffer.numberOfChannels; c++){
    const res = findRepairClickRuns(buffer.getChannelData(c), sens, from, to);
    count += res.runs.length;
    if(res.maxDev > maxDev) maxDev = res.maxDev;
  }
  return {count, maxDev};
}
// 在干净锚点之间做三次 Hermite 插值，单采样咔哒声直接抹平，且不改变相邻波形
function repairClicksChannels(chList, sens, from, to){
  const out = [];
  let count = 0, maxDev = 0;
  for(let c = 0; c < chList.length; c++){
    const src = chList[c];
    const dst = new Float32Array(src);
    const res = findRepairClickRuns(src, sens, from, to);
    count += res.runs.length;
    if(res.maxDev > maxDev) maxDev = res.maxDev;
    for(let ri = 0; ri < res.runs.length; ri++){
      const a = res.runs[ri][0], b = res.runs[ri][1];
      const p0 = src[a - 2], p1 = src[a - 1], p2 = src[b + 1], p3 = src[b + 2];
      const span = b - a + 2;
      const m1 = ((p2 - p0) / 2) * span;
      const m2 = ((p3 - p1) / 2) * span;
      let nlo = Math.min(p0, p1, p2, p3);
      let nhi = Math.max(p0, p1, p2, p3);
      if(nlo < -1) nlo = -1;
      if(nhi > 1) nhi = 1;
      for(let i = a; i <= b; i++){
        const u = (i - a + 1) / span;
        const u2 = u * u, u3 = u2 * u;
        let v = (2 * u3 - 3 * u2 + 1) * p1 + (u3 - 2 * u2 + u) * m1 +
                (-2 * u3 + 3 * u2) * p2 + (u3 - u2) * m2;
        if(v < nlo) v = nlo; else if(v > nhi) v = nhi;
        dst[i] = v;
      }
    }
    out.push(dst);
  }
  return {channels: out, count, maxDev};
}
async function applyRepairScan(){
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  const opts = readRepairOptions();
  const info = repairRangeInfo();
  if(info.error){ showToast(info.error, true); return; }
  if(info.e - info.s > REPAIR_MAX_SECONDS){ showToast('单次修复检测超过 10 分钟，请先裁剪或分段处理', true); return; }
  showToast('正在检测咔哒声…');
  await new Promise(r => setTimeout(r, 30));
  const res = scanRepairClicks(originalBuffer, opts.sens, info.s, info.e);
  if(repairClickVal) repairClickVal.textContent = res.count > 0 ? res.count + ' 处' : '0 处';
  if(res.count > 0){
    showToast('检测到 ' + res.count + ' 处咔哒声（最大偏差 ' + repairDbText(res.maxDev) + '）');
  }else{
    showToast('未检测到咔哒声');
  }
}
async function applyRepairDeclick(){
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  const opts = readRepairOptions();
  const info = repairRangeInfo();
  if(info.error){ showToast(info.error, true); return; }
  if(info.e - info.s > REPAIR_MAX_SECONDS){ showToast('单次修复超过 10 分钟太吃内存，请先裁剪或分段处理', true); return; }
  stop();
  showToast('正在检测并去除咔哒声…');
  await new Promise(r => setTimeout(r, 30));
  const sr = originalBuffer.sampleRate;
  const a = Math.max(0, Math.floor(info.s * sr));
  const b = Math.min(originalBuffer.length, Math.ceil(info.e * sr));
  const chList = [];
  for(let c = 0; c < originalBuffer.numberOfChannels; c++){
    chList.push(originalBuffer.getChannelData(c));
  }
  const res = repairClicksChannels(chList, opts.sens, a, b);
  if(res.count === 0){
    if(repairClickVal) repairClickVal.textContent = '0 处';
    showToast('未检测到咔哒声，音频未改动');
    return;
  }
  pushEditHistory('去除咔哒声');
  originalBuffer = floatChannelsToBuffer(res.channels, sr);
  resetBeatInfo();
  await afterCrop();
  fileMetaEl.textContent =
    originalBuffer.numberOfChannels + 'ch · ' + sr + 'Hz · ' +
    fmtTime(originalBuffer.duration) + ' · 已修复咔哒声';
  updateRepairRangeText();
  scanRepairPeak();
  if(repairClickVal) repairClickVal.textContent = res.count + ' 处已修复';
  showToast('已修复 ' + res.count + ' 处咔哒声');
}
// 5ms 前瞻峰值限制：按各声道最大绝对值联动，先把未来 L 个采样的增益需求取最小，
// 再对最近 L+1 个目标增益做滑动平均，得到平滑且严格不超过上限的增益曲线
function limitBufferPeakLinked(srcBuffer, outBuffer, a, b, ceiling){
  const ch = srcBuffer.numberOfChannels;
  const srcs = [], dsts = [];
  for(let c = 0; c < ch; c++){
    srcs.push(srcBuffer.getChannelData(c));
    dsts.push(outBuffer.getChannelData(c));
  }
  const sr = srcBuffer.sampleRate;
  const look = Math.max(1, Math.round(sr * 0.005));
  const cap = look + 3;
  const dqIdx = new Int32Array(cap);
  const dqVal = new Float32Array(cap);
  let head = 0, tail = 0, dqCount = 0;
  const push = (idx, val)=>{
    while(dqCount > 0){
      const lastPos = (tail - 1 + cap) % cap;
      if(dqVal[lastPos] < val) break;
      tail = lastPos;
      dqCount--;
    }
    dqIdx[tail] = idx; dqVal[tail] = val;
    tail = (tail + 1) % cap;
    dqCount++;
  };
  const popFront = ()=>{
    if(dqCount > 0){ head = (head + 1) % cap; dqCount--; }
  };
  const reqAt = (i)=>{
    let m = 0;
    for(let c = 0; c < ch; c++){
      const v = srcs[c][i];
      const av = v < 0 ? -v : v;
      if(av > m) m = av;
    }
    return m > ceiling ? ceiling / m : 1;
  };
  const endInit = Math.min(b - 1, a + look);
  for(let j = a; j <= endInit; j++) push(j, reqAt(j));
  const ringLen = look + 1;
  const ring = new Float32Array(ringLen);
  let sum = 0, count = 0, minGain = 1;
  for(let i = a; i < b; i++){
    const target = dqVal[head];
    const slot = i % ringLen;
    if(count < ringLen){
      ring[slot] = target; sum += target; count++;
    }else{
      sum -= ring[slot]; ring[slot] = target; sum += target;
    }
    const g = sum / count;
    if(g < minGain) minGain = g;
    for(let c = 0; c < ch; c++) dsts[c][i] = srcs[c][i] * g;
    if(dqCount > 0 && dqIdx[head] <= i) popFront();
    const nextJ = i + look + 1;
    if(nextJ < b) push(nextJ, reqAt(nextJ));
  }
  return minGain;
}
function copyAudioBufferToNew(src){
  const ctx = ensureCtx();
  const nb = ctx.createBuffer(src.numberOfChannels, src.length, src.sampleRate);
  for(let c = 0; c < src.numberOfChannels; c++){
    nb.getChannelData(c).set(src.getChannelData(c));
  }
  return nb;
}
async function applyRepairLimiter(){
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  const opts = readRepairOptions();
  const info = repairRangeInfo();
  if(info.error){ showToast(info.error, true); return; }
  if(info.e - info.s > REPAIR_MAX_SECONDS){ showToast('单次修复超过 10 分钟太吃内存，请先裁剪或分段处理', true); return; }
  const sr = originalBuffer.sampleRate;
  const a = Math.max(0, Math.floor(info.s * sr));
  const b = Math.min(originalBuffer.length, Math.ceil(info.e * sr));
  const ceiling = Math.pow(10, opts.ceilingDb / 20);
  const beforePeak = repairRangePeak(originalBuffer, info.s, info.e);
  const ceilTxt = repairCeilText(opts.ceilingDb);
  if(beforePeak <= ceiling + 1e-7){
    scanRepairPeak();
    showToast('峰值已在 ' + ceilTxt + ' 以下，无需限制');
    return;
  }
  stop();
  showToast('正在把峰值限制到 ' + ceilTxt + '…');
  await new Promise(r => setTimeout(r, 30));
  const ch = originalBuffer.numberOfChannels;
  const ctx = ensureCtx();
  const nb = ctx.createBuffer(ch, originalBuffer.length, sr);
  if(a > 0 || b < originalBuffer.length){
    for(let c = 0; c < ch; c++) nb.getChannelData(c).set(originalBuffer.getChannelData(c));
  }
  limitBufferPeakLinked(originalBuffer, nb, a, b, ceiling);
  pushEditHistory('峰值限制 ' + ceilTxt);
  originalBuffer = nb;
  resetBeatInfo();
  await afterCrop();
  fileMetaEl.textContent =
    nb.numberOfChannels + 'ch · ' + sr + 'Hz · ' +
    fmtTime(nb.duration) + ' · 峰值限制 ' + ceilTxt;
  updateRepairRangeText();
  scanRepairPeak();
  if(repairClickVal) repairClickVal.textContent = '--';
  showToast('已把峰值从 ' + repairDbText(beforePeak) + ' 限制到 ' + ceilTxt);
}

/* STABLE 1.77：REPAIR 菜单 */
if(repairBtn && repairMenu){
  if(repairMenu.parentElement !== document.body) document.body.appendChild(repairMenu);
  const positionRepairMenu = ()=>{
    if(!repairMenu || !repairBtn) return;
    repairMenu.style.left = '0px';
    repairMenu.style.top = '0px';
    repairMenu.style.maxHeight = '';
    const b = repairBtn.getBoundingClientRect();
    const m = repairMenu.getBoundingClientRect();
    let left = b.left + b.width / 2 - m.width / 2;
    left = Math.max(8, Math.min(window.innerWidth - m.width - 8, left));
    let top = b.bottom + 8;
    if(top + m.height > window.innerHeight - 8) top = Math.max(8, b.top - m.height - 8);
    if(top + m.height > window.innerHeight - 8){
      top = 8;
      repairMenu.style.maxHeight = Math.max(160, window.innerHeight - 16) + 'px';
    }
    repairMenu.style.left = Math.round(left) + 'px';
    repairMenu.style.top = Math.round(top) + 'px';
  };
  const repositionRepairMenu = ()=>{
    if(repairMenu && !repairMenu.classList.contains('hidden')) positionRepairMenu();
  };
  window.addEventListener('scroll', repositionRepairMenu, {passive: true});
  window.addEventListener('resize', repositionRepairMenu);
  repairBtn.addEventListener('click', (e)=>{
    e.stopPropagation();
    [noiseMenu, silenceMenu, channelMenu, beatMenu, markerMenu, dcMenu, infoMenu, pitchMenu, metroMenu, transientMenu, tuneMenu].forEach(m => {
      if(m) m.classList.add('hidden');
    });
    const willOpen = repairMenu.classList.contains('hidden');
    repairMenu.classList.toggle('hidden');
    if(willOpen){
      updateRepairRangeText();
      scanRepairPeak();
      positionRepairMenu();
    }
  });
  repairMenu.addEventListener('click', (e)=>{
    e.stopPropagation();
    const item = e.target.closest('.dropdown-item');
    if(!item) return;
    const action = item.dataset.repair;
    repairMenu.classList.add('hidden');
    if(action === 'scan') applyRepairScan();
    else if(action === 'declik') applyRepairDeclick();
    else if(action === 'limit') applyRepairLimiter();
  });
  document.addEventListener('click', (e)=>{
    if(repairMenu && !repairMenu.contains(e.target) && !repairBtn.contains(e.target)){
      repairMenu.classList.add('hidden');
    }
  }, true);
  if(repairSens){
    const savedSens = parseInt(localStorage.getItem('repairSens'), 10);
    if(Number.isFinite(savedSens)) repairSens.value = Math.min(10, Math.max(1, savedSens));
    if(repairSensVal) repairSensVal.textContent = repairSens.value;
    repairSens.addEventListener('input', ()=>{
      if(repairSensVal) repairSensVal.textContent = repairSens.value;
      localStorage.setItem('repairSens', repairSens.value);
      if(repairClickVal) repairClickVal.textContent = '--';
    });
  }
  if(repairCeiling){
    const savedCeil = parseFloat(localStorage.getItem('repairCeilingDb'));
    if(Number.isFinite(savedCeil)) repairCeiling.value = String(Math.min(0, Math.max(-6, savedCeil)));
    if(repairCeilingVal) repairCeilingVal.textContent = repairCeilText(parseFloat(repairCeiling.value));
    repairCeiling.addEventListener('input', ()=>{
      if(repairCeilingVal) repairCeilingVal.textContent = repairCeilText(parseFloat(repairCeiling.value));
      localStorage.setItem('repairCeilingDb', repairCeiling.value);
    });
  }
  if(repairSelOnly){
    repairSelOnly.checked = localStorage.getItem('repairSelOnly') === 'true';
    repairSelOnly.addEventListener('change', ()=>{
      localStorage.setItem('repairSelOnly', repairSelOnly.checked ? 'true' : 'false');
      refreshRepairInfo();
      scanRepairPeak();
    });
  }
}

/* ============ STABLE 1.78：滤波与去电源哼声 ============ */
const FILTER_MAX_SECONDS = 600;
const FILTER_MIN_HUM_SECONDS = 0.5;
const FILTER_Q4A = 0.541196100146197;
const FILTER_Q4B = 1.3065629648763766;
const FILTER_NOTCH_Q = 16;

function fltHpText(v){
  return Math.round(Number(v)) + ' Hz';
}
function fltLpText(v){
  v = Number(v);
  if(v >= 1000){
    const k = v / 1000;
    return (Math.abs(k - Math.round(k)) < 1e-9 ? String(Math.round(k)) : k.toFixed(1)) + ' kHz';
  }
  return Math.round(v) + ' Hz';
}
function readFilterOptions(){
  const hum = filterHumFreq ? parseInt(filterHumFreq.value, 10) : 50;
  const hp = filterHpFreq ? parseFloat(filterHpFreq.value) : 80;
  const lp = filterLpFreq ? parseFloat(filterLpFreq.value) : 12000;
  return {
    humFreq: hum === 60 ? 60 : 50,
    hpFreq: Math.min(300, Math.max(20, Number.isFinite(hp) ? hp : 80)),
    lpFreq: Math.min(20000, Math.max(2000, Number.isFinite(lp) ? lp : 12000)),
    selOnly: !!(filterSelOnly && filterSelOnly.checked)
  };
}
function filterRangeInfo(){
  if(!originalBuffer) return {error: '请先加载音频'};
  const opts = readFilterOptions();
  let s = 0, e = originalBuffer.duration;
  if(opts.selOnly){
    if(selStart < 0 || selEnd < 0) return {error: '请先在波形上拖选一段，再勾选「仅选区」'};
    s = Math.min(selStart, selEnd);
    e = Math.max(selStart, selEnd);
  }
  if(e - s < 0.02 - 1e-9) return {error: '范围太短，至少需要 0.02 秒'};
  return {s, e, selOnly: opts.selOnly};
}
function updateFilterRangeText(){
  if(!filterRangeVal) return;
  const info = filterRangeInfo();
  filterRangeVal.textContent = info.error ? '--' : fmtTime(info.e - info.s) + (info.selOnly ? ' · 选区' : '');
}
function fltBiquadCoef(kind, f, q, sr){
  if(!(f > 0) || !(q > 0) || f >= sr * 0.48) return null;
  const w = 2 * Math.PI * f / sr;
  const cw = Math.cos(w), sw = Math.sin(w), alpha = sw / (2 * q);
  let b0, b1, b2, a0, a1, a2;
  if(kind === 'hp'){
    b0 = (1 + cw) / 2; b1 = -(1 + cw); b2 = (1 + cw) / 2;
    a0 = 1 + alpha; a1 = -2 * cw; a2 = 1 - alpha;
  }else if(kind === 'lp'){
    b0 = (1 - cw) / 2; b1 = 1 - cw; b2 = (1 - cw) / 2;
    a0 = 1 + alpha; a1 = -2 * cw; a2 = 1 - alpha;
  }else{
    b0 = 1; b1 = -2 * cw; b2 = 1;
    a0 = 1 + alpha; a1 = -2 * cw; a2 = 1 - alpha;
  }
  return {b0: b0 / a0, b1: b1 / a0, b2: b2 / a0, a1: a1 / a0, a2: a2 / a0};
}
// 4 阶巴特沃斯高低通（24dB/oct）；电源哼声用 6 个窄陷波同时压掉基频与 2~6 次谐波
function fltMakeStages(kind, opts, sr){
  const stages = [];
  const add = (c)=>{ if(c) stages.push(c); };
  const hpFreq = Math.min(opts.hpFreq, sr * 0.45);
  const lpFreq = Math.min(opts.lpFreq, sr * 0.45);
  if(kind === 'hp' || kind === 'band'){
    add(fltBiquadCoef('hp', hpFreq, FILTER_Q4A, sr));
    add(fltBiquadCoef('hp', hpFreq, FILTER_Q4B, sr));
  }
  if(kind === 'lp' || kind === 'band'){
    add(fltBiquadCoef('lp', lpFreq, FILTER_Q4A, sr));
    add(fltBiquadCoef('lp', lpFreq, FILTER_Q4B, sr));
  }
  if(kind === 'hum'){
    for(let h = 1; h <= 6; h++){
      add(fltBiquadCoef('notch', opts.humFreq * h, FILTER_NOTCH_Q, sr));
    }
  }
  return stages;
}
function fltProcessRange(chList, sr, a, b, stages){
  if(!stages.length || b <= a) return chList.map(src => new Float32Array(src));
  // 选区从 a 开始时，先让滤波器从 a 前 0.2s 处空跑，避免零状态瞬态
  const warm = Math.min(a, Math.max(256, Math.round(sr * 0.2)));
  const start = a - warm;
  const out = [];
  for(let c = 0; c < chList.length; c++){
    const src = chList[c];
    const dst = new Float32Array(src);
    const work = src.slice(start, b);
    for(let si = 0; si < stages.length; si++){
      const cf = stages[si];
      let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
      for(let k = 0; k < work.length; k++){
        const x = work[k];
        const y = cf.b0 * x + cf.b1 * x1 + cf.b2 * x2 - cf.a1 * y1 - cf.a2 * y2;
        x2 = x1; x1 = x; y2 = y1; y1 = y;
        work[k] = y;
      }
    }
    dst.set(work.subarray(a - start, b - start), a);
    out.push(dst);
  }
  return out;
}
function fltToneMag(data, sr, start, end, freq){
  const n = end - start;
  if(n < 8) return 0;
  const w = 2 * Math.PI * freq / sr;
  const coeff = 2 * Math.cos(w);
  let s1 = 0, s2 = 0, winSum = 0;
  const denom = Math.max(1, n - 1);
  for(let i = 0; i < n; i++){
    const win = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / denom);
    const x = data[start + i] * win;
    const s0 = x + coeff * s1 - s2;
    s2 = s1; s1 = s0;
    winSum += win;
  }
  if(winSum <= 0) return 0;
  const cw = Math.cos(w), sw = Math.sin(w);
  const re = s1 - s2 * cw;
  const im = s2 * sw;
  return 2 * Math.sqrt(re * re + im * im) / winSum;
}
function fltMedian(values){
  if(!values || values.length === 0) return 0;
  const a = values.slice().sort((x, y) => x - y);
  const m = a.length >> 1;
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
// 50/60Hz 窄带检测：目标频率要明显高出邻近频段，且不能只是整体底噪
function fltDetectHum(buffer, s, e){
  const sr = buffer.sampleRate;
  const from = Math.max(0, Math.floor(s * sr));
  const to = Math.min(buffer.length, Math.ceil(e * sr));
  const n = to - from;
  const empty = {score: 0, rel: -999, detected: false};
  if(n < 8 || buffer.numberOfChannels < 1) return {freq: 50, detected: false, scores: {50: empty, 60: empty}};
  const winLen = Math.min(n, Math.round(sr * 1.0));
  const starts = [];
  if(n <= Math.round(winLen * 1.5)){
    starts.push(from + Math.max(0, Math.floor((n - winLen) / 2)));
  }else{
    for(let k = 0; k < 3; k++){
      const c = from + Math.round(n * (0.15 + 0.35 * k));
      let st = c - Math.floor(winLen / 2);
      st = Math.max(from, Math.min(to - winLen, st));
      starts.push(st);
    }
  }
  const ch = buffer.numberOfChannels;
  const channels = [];
  for(let c = 0; c < ch; c++) channels.push(buffer.getChannelData(c));
  const segs = starts.map(st => {
    const data = new Float32Array(winLen);
    for(let c = 0; c < ch; c++){
      const d = channels[c];
      for(let i = 0; i < winLen; i++) data[i] += d[st + i] / ch;
    }
    let sum = 0;
    for(let i = 0; i < winLen; i++) sum += data[i] * data[i];
    return {data, rms: Math.sqrt(sum / winLen)};
  });
  const offsets = [-8, -7, -6, -5, -4, -3, 3, 4, 5, 6, 7, 8];
  const result = {};
  [50, 60].forEach(freq => {
    const mags = segs.map(seg => fltToneMag(seg.data, sr, 0, winLen, freq));
    const bases = segs.map(seg => fltMedian(offsets.map(o => fltToneMag(seg.data, sr, 0, winLen, freq + o))));
    const mag = fltMedian(mags);
    const base = fltMedian(bases);
    const rms = fltMedian(segs.map(seg => seg.rms));
    const floor = Math.max(rms * 1e-3, 1e-12);
    const score = 20 * Math.log10((mag + floor) / (base + floor));
    const rel = 20 * Math.log10((mag + 1e-12) / (rms + 1e-12));
    result[freq] = {score, rel, detected: score >= 6 && rel >= -48};
  });
  const freq = result[60].detected && result[60].score > result[50].score + 1 ? 60
    : (result[50].detected ? 50 : (result[60].detected ? 60 : (result[50].score >= result[60].score ? 50 : 60)));
  return {freq, detected: result[freq].detected, scores: result};
}
async function applyFilterHumScan(){
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  const info = filterRangeInfo();
  if(info.error){ showToast(info.error, true); return; }
  if(info.e - info.s < FILTER_MIN_HUM_SECONDS - 1e-9){
    showToast('检测电源哼声至少需要 0.5 秒的范围', true);
    return;
  }
  showToast('正在分析 50/60Hz 电源哼声…');
  await new Promise(r => setTimeout(r, 30));
  const res = fltDetectHum(originalBuffer, info.s, info.e);
  const best = res.scores[res.freq];
  if(res.detected){
    if(filterHumFreq){
      filterHumFreq.value = String(res.freq);
      localStorage.setItem('filterHumFreq', String(res.freq));
    }
    if(filterHumVal) filterHumVal.textContent = res.freq + 'Hz · +' + best.score.toFixed(1) + 'dB';
    showToast('检测到 ' + res.freq + 'Hz 电源哼声（高于邻近频段 ' + best.score.toFixed(1) + 'dB）');
  }else{
    if(filterHumVal) filterHumVal.textContent = '未检测到';
    showToast('未检测到明显电源哼声（50Hz ' + res.scores[50].score.toFixed(1) + 'dB / 60Hz ' + res.scores[60].score.toFixed(1) + 'dB）');
  }
}
async function applyFilterProcess(kind){
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  const opts = readFilterOptions();
  const info = filterRangeInfo();
  if(info.error){ showToast(info.error, true); return; }
  if(info.e - info.s > FILTER_MAX_SECONDS){
    showToast('单次滤波超过 10 分钟太吃内存，请先裁剪或分段处理', true);
    return;
  }
  const sr = originalBuffer.sampleRate;
  const a = Math.max(0, Math.floor(info.s * sr));
  const b = Math.min(originalBuffer.length, Math.ceil(info.e * sr));
  const stages = fltMakeStages(kind, opts, sr);
  if(!stages.length){
    showToast('当前滤波参数无效，请检查截止频率', true);
    return;
  }
  const hpEff = Math.min(opts.hpFreq, sr * 0.45);
  const lpEff = Math.min(opts.lpFreq, sr * 0.45);
  let label = '', metaTail = '', doneMsg = '';
  if(kind === 'hum'){
    label = '去除电源哼声 ' + opts.humFreq + 'Hz';
    metaTail = '去哼声 ' + opts.humFreq + 'Hz';
    doneMsg = '已去除 ' + opts.humFreq + 'Hz 电源哼声及其谐波';
  }else if(kind === 'hp'){
    label = '高通滤波 ' + Math.round(hpEff) + 'Hz';
    metaTail = '高通 ' + Math.round(hpEff) + 'Hz';
    doneMsg = '已应用高通滤波 ' + Math.round(hpEff) + 'Hz（24dB/oct）';
  }else if(kind === 'lp'){
    label = '低通滤波 ' + fltLpText(lpEff);
    metaTail = '低通 ' + fltLpText(lpEff);
    doneMsg = '已应用低通滤波 ' + fltLpText(lpEff) + '（24dB/oct）';
  }else{
    label = '高低频清理';
    metaTail = '高通 ' + Math.round(hpEff) + 'Hz + 低通 ' + fltLpText(lpEff);
    doneMsg = '已清理低频隆隆声与高频嘶声';
  }
  stop();
  showToast('正在处理：' + label + '…');
  await new Promise(r => setTimeout(r, 30));
  const chList = [];
  for(let c = 0; c < originalBuffer.numberOfChannels; c++){
    chList.push(originalBuffer.getChannelData(c));
  }
  const out = fltProcessRange(chList, sr, a, b, stages);
  pushEditHistory(label);
  originalBuffer = floatChannelsToBuffer(out, sr);
  resetBeatInfo();
  await afterCrop();
  fileMetaEl.textContent =
    originalBuffer.numberOfChannels + 'ch · ' + sr + 'Hz · ' +
    fmtTime(originalBuffer.duration) + ' · ' + metaTail;
  if(filterHumVal) filterHumVal.textContent = '--';
  updateFilterRangeText();
  showToast(doneMsg);
}

/* STABLE 1.78：FILTER 菜单 */
if(filterBtn && filterMenu){
  if(filterMenu.parentElement !== document.body) document.body.appendChild(filterMenu);
  const positionFilterMenu = ()=>{
    if(!filterMenu || !filterBtn) return;
    filterMenu.style.left = '0px';
    filterMenu.style.top = '0px';
    filterMenu.style.maxHeight = '';
    const b = filterBtn.getBoundingClientRect();
    const m = filterMenu.getBoundingClientRect();
    let left = b.left + b.width / 2 - m.width / 2;
    left = Math.max(8, Math.min(window.innerWidth - m.width - 8, left));
    let top = b.bottom + 8;
    if(top + m.height > window.innerHeight - 8) top = Math.max(8, b.top - m.height - 8);
    if(top + m.height > window.innerHeight - 8){
      top = 8;
      filterMenu.style.maxHeight = Math.max(160, window.innerHeight - 16) + 'px';
    }
    filterMenu.style.left = Math.round(left) + 'px';
    filterMenu.style.top = Math.round(top) + 'px';
  };
  const repositionFilterMenu = ()=>{
    if(filterMenu && !filterMenu.classList.contains('hidden')) positionFilterMenu();
  };
  window.addEventListener('scroll', repositionFilterMenu, {passive: true});
  window.addEventListener('resize', repositionFilterMenu);
  filterBtn.addEventListener('click', (e)=>{
    e.stopPropagation();
    [noiseMenu, silenceMenu, channelMenu, beatMenu, markerMenu, dcMenu, infoMenu, pitchMenu, metroMenu, transientMenu, tuneMenu, repairMenu].forEach(m => {
      if(m) m.classList.add('hidden');
    });
    const willOpen = filterMenu.classList.contains('hidden');
    filterMenu.classList.toggle('hidden');
    if(willOpen){
      updateFilterRangeText();
      positionFilterMenu();
    }
  });
  filterMenu.addEventListener('click', (e)=>{
    e.stopPropagation();
    const item = e.target.closest('.dropdown-item');
    if(!item) return;
    const action = item.dataset.filter;
    filterMenu.classList.add('hidden');
    if(action === 'humscan') applyFilterHumScan();
    else if(action === 'dehum') applyFilterProcess('hum');
    else if(action === 'hp') applyFilterProcess('hp');
    else if(action === 'lp') applyFilterProcess('lp');
    else if(action === 'band') applyFilterProcess('band');
  });
  document.addEventListener('click', (e)=>{
    if(filterMenu && !filterMenu.contains(e.target) && !filterBtn.contains(e.target)){
      filterMenu.classList.add('hidden');
    }
  }, true);
  if(filterHumFreq){
    const saved = localStorage.getItem('filterHumFreq');
    if(saved === '50' || saved === '60') filterHumFreq.value = saved;
    filterHumFreq.addEventListener('change', ()=>{
      localStorage.setItem('filterHumFreq', filterHumFreq.value);
      if(filterHumVal) filterHumVal.textContent = '--';
    });
  }
  if(filterHpFreq){
    const savedHp = parseFloat(localStorage.getItem('filterHpFreq'));
    if(Number.isFinite(savedHp)) filterHpFreq.value = String(Math.min(300, Math.max(20, savedHp)));
    if(filterHpVal) filterHpVal.textContent = fltHpText(filterHpFreq.value);
    filterHpFreq.addEventListener('input', ()=>{
      if(filterHpVal) filterHpVal.textContent = fltHpText(filterHpFreq.value);
      localStorage.setItem('filterHpFreq', filterHpFreq.value);
    });
  }
  if(filterLpFreq){
    const savedLp = parseFloat(localStorage.getItem('filterLpFreq'));
    if(Number.isFinite(savedLp)) filterLpFreq.value = String(Math.min(20000, Math.max(2000, savedLp)));
    if(filterLpVal) filterLpVal.textContent = fltLpText(filterLpFreq.value);
    filterLpFreq.addEventListener('input', ()=>{
      if(filterLpVal) filterLpVal.textContent = fltLpText(filterLpFreq.value);
      localStorage.setItem('filterLpFreq', filterLpFreq.value);
    });
  }
  if(filterSelOnly){
    filterSelOnly.checked = localStorage.getItem('filterSelOnly') === 'true';
    filterSelOnly.addEventListener('change', ()=>{
      localStorage.setItem('filterSelOnly', filterSelOnly.checked ? 'true' : 'false');
      updateFilterRangeText();
    });
  }
}

/* ============ STABLE 1.79：立体声宽度与中侧处理 ============ */
const WIDTH_MAX_SECONDS = 600;
function widthPctText(v){
  return Math.round(Number(v)) + '%';
}
function readWidthOptions(){
  const pct = widthPct ? parseFloat(widthPct.value) : 100;
  return {
    pct: Math.min(200, Math.max(0, Number.isFinite(pct) ? pct : 100)),
    selOnly: !!(widthSelOnly && widthSelOnly.checked)
  };
}
function widthRangeInfo(){
  if(!originalBuffer) return {error: '请先加载音频'};
  const opts = readWidthOptions();
  let s = 0, e = originalBuffer.duration;
  if(opts.selOnly){
    if(selStart < 0 || selEnd < 0) return {error: '请先在波形上拖选一段，再勾选「仅选区」'};
    s = Math.min(selStart, selEnd);
    e = Math.max(selStart, selEnd);
  }
  if(e - s < 0.02 - 1e-9) return {error: '范围太短，至少需要 0.02 秒'};
  return {s, e, selOnly: opts.selOnly};
}
function updateWidthRangeText(){
  if(!widthRangeVal) return;
  const info = widthRangeInfo();
  widthRangeVal.textContent = info.error ? '--' : fmtTime(info.e - info.s) + (info.selOnly ? ' · 选区' : '');
}
function stereoCorrTag(st){
  if(st.mono) return '单声道';
  if(st.silent) return '静音';
  if(st.sideRatio < 0.01) return '同相';
  if(st.corr < -0.2) return '反相';
  if(st.corr >= 0.85) return '偏窄';
  if(st.corr < 0.35) return '宽';
  return '自然';
}
function stereoCorrText(st){
  if(st.mono) return '单声道';
  if(st.silent) return '静音';
  return (st.corr >= 0 ? '+' : '') + st.corr.toFixed(2) + ' · ' + stereoCorrTag(st);
}
// 立体声诊断：计算左右声道皮尔逊相关度与侧/中能量比，长音频抽样计算
function stereoStats(buffer, s, e){
  if(!buffer || buffer.numberOfChannels < 2) return {mono: true, silent: true, corr: 1, sideRatio: 0};
  const sr = buffer.sampleRate;
  const from = Math.max(0, Math.floor(s * sr));
  const to = Math.min(buffer.length, Math.ceil(e * sr));
  const n = to - from;
  if(n < 2) return {mono: false, silent: true, corr: 1, sideRatio: 0};
  const L = buffer.getChannelData(0), R = buffer.getChannelData(1);
  const step = Math.max(1, Math.floor(n / 300000));
  let cnt = 0, sl = 0, sr2 = 0, sll = 0, srr = 0, slr = 0, sm2 = 0, ss2 = 0;
  for(let i = from; i < to; i += step){
    const l = L[i], r = R[i], m = (l + r) * 0.5, sd = (l - r) * 0.5;
    sl += l; sr2 += r; sll += l * l; srr += r * r; slr += l * r;
    sm2 += m * m; ss2 += sd * sd; cnt++;
  }
  if(!cnt) return {mono: false, silent: true, corr: 1, sideRatio: 0};
  const ml = sl / cnt, mr = sr2 / cnt;
  const vl = Math.max(0, sll / cnt - ml * ml), vr = Math.max(0, srr / cnt - mr * mr);
  const cov = slr / cnt - ml * mr;
  let corr = 1;
  if(vl > 1e-18 && vr > 1e-18) corr = Math.max(-1, Math.min(1, cov / Math.sqrt(vl * vr)));
  const rms = Math.sqrt((sll + srr) / (2 * cnt));
  const sideRatio = sm2 > 1e-18 ? Math.sqrt(ss2 / sm2) : 0;
  return {mono: false, silent: rms < 1e-7, corr, sideRatio};
}
function setStereoInfo(st){
  if(widthCorrVal) widthCorrVal.textContent = stereoCorrText(st);
  if(widthSideVal) widthSideVal.textContent = st.mono || st.silent ? '--' : st.sideRatio.toFixed(2);
}
function scanStereoInfo(showMsg){
  updateWidthRangeText();
  if(!originalBuffer){
    if(widthCorrVal) widthCorrVal.textContent = '--';
    if(widthSideVal) widthSideVal.textContent = '--';
    if(showMsg) showToast('请先加载音频', true);
    return null;
  }
  const info = widthRangeInfo();
  if(info.error){
    if(widthCorrVal) widthCorrVal.textContent = '--';
    if(widthSideVal) widthSideVal.textContent = '--';
    if(showMsg) showToast(info.error, true);
    return null;
  }
  const st = stereoStats(originalBuffer, info.s, info.e);
  setStereoInfo(st);
  if(showMsg){
    if(st.mono) showToast('当前是单声道音频，无法调整立体声宽度');
    else if(st.silent) showToast('当前范围接近静音，无法判断立体声相关度');
    else showToast('立体声相关度 ' + stereoCorrText(st) + '，侧/中比 ' + st.sideRatio.toFixed(2));
  }
  return st;
}
// 中侧宽度处理：M=(L+R)/2，S=(L-R)/2，调整 S 后还原；超过满刻度时对范围整体做峰值保护
function widthProcessRange(chList, a, b, pct){
  const out = chList.map(src => new Float32Array(src));
  if(chList.length < 2 || b <= a) return {out, peak: 0, scaled: 1};
  const L = chList[0], R = chList[1], w = pct / 100;
  let peak = 0;
  for(let i = a; i < b; i++){
    const l = L[i], r = R[i], m = (l + r) * 0.5, sd = (l - r) * 0.5 * w;
    const nl = m + sd, nr = m - sd;
    out[0][i] = nl; out[1][i] = nr;
    const pl = Math.abs(nl), pr = Math.abs(nr);
    if(pl > peak) peak = pl;
    if(pr > peak) peak = pr;
  }
  let scaled = 1;
  if(peak > 0.999){
    scaled = 0.999 / peak;
    for(let i = a; i < b; i++){
      out[0][i] *= scaled; out[1][i] *= scaled;
    }
    peak = 0.999;
  }
  return {out, peak, scaled};
}
async function applyStereoWidth(mode){
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  const opts = readWidthOptions();
  const pct = mode === 'mono' ? 0 : opts.pct;
  if(originalBuffer.numberOfChannels < 2){
    showToast('当前是单声道音频，无法调整立体声宽度', true);
    return;
  }
  if(mode !== 'mono' && pct === 100){
    showToast('当前宽度为 100%，无需处理');
    return;
  }
  const info = widthRangeInfo();
  if(info.error){ showToast(info.error, true); return; }
  if(info.e - info.s > WIDTH_MAX_SECONDS){
    showToast('单次立体声处理超过 10 分钟太吃内存，请先裁剪或分段处理', true);
    return;
  }
  const sr = originalBuffer.sampleRate;
  const a = Math.max(0, Math.floor(info.s * sr));
  const b = Math.min(originalBuffer.length, Math.ceil(info.e * sr));
  if(b - a < 2){ showToast('范围太短，至少需要 0.02 秒', true); return; }
  const L = originalBuffer.getChannelData(0), R = originalBuffer.getChannelData(1);
  let sideAbs = 0;
  for(let i = a; i < b; i++) sideAbs += Math.abs(L[i] - R[i]);
  if(sideAbs < 1e-9 * (b - a)){
    showToast('左右声道完全相同，调整宽度不会有变化');
    return;
  }
  const label = mode === 'mono' ? '单声道化（立体声宽度 0%）' : '立体声宽度 ' + Math.round(pct) + '%';
  const metaTail = mode === 'mono' ? '单声道化 · 宽度 0%' : '宽度 ' + Math.round(pct) + '%';
  stop();
  showToast('正在处理：' + label + '…');
  await new Promise(r => setTimeout(r, 30));
  const chList = [];
  for(let c = 0; c < originalBuffer.numberOfChannels; c++) chList.push(originalBuffer.getChannelData(c));
  const res = widthProcessRange(chList, a, b, pct);
  pushEditHistory(label);
  originalBuffer = floatChannelsToBuffer(res.out, sr);
  resetBeatInfo();
  await afterCrop();
  fileMetaEl.textContent =
    originalBuffer.numberOfChannels + 'ch · ' + sr + 'Hz · ' +
    fmtTime(originalBuffer.duration) + ' · ' + metaTail;
  scanStereoInfo(false);
  let msg = (mode === 'mono' || pct === 0) ? '已单声道化（宽度 0%，保留双声道）'
    : (pct < 100 ? '已收窄立体声宽度 ' + Math.round(pct) + '%' : '已加宽立体声宽度 ' + Math.round(pct) + '%');
  if(res.scaled < 1) msg += '（峰值保护 ' + (20 * Math.log10(res.scaled)).toFixed(1) + ' dB）';
  showToast(msg);
}

/* STABLE 1.79：WIDTH 菜单 */
if(widthBtn && widthMenu){
  if(widthMenu.parentElement !== document.body) document.body.appendChild(widthMenu);
  const positionWidthMenu = ()=>{
    if(!widthMenu || !widthBtn) return;
    widthMenu.style.left = '0px';
    widthMenu.style.top = '0px';
    widthMenu.style.maxHeight = '';
    const b = widthBtn.getBoundingClientRect();
    const m = widthMenu.getBoundingClientRect();
    let left = b.left + b.width / 2 - m.width / 2;
    left = Math.max(8, Math.min(window.innerWidth - m.width - 8, left));
    let top = b.bottom + 8;
    if(top + m.height > window.innerHeight - 8) top = Math.max(8, b.top - m.height - 8);
    if(top + m.height > window.innerHeight - 8){
      top = 8;
      widthMenu.style.maxHeight = Math.max(160, window.innerHeight - 16) + 'px';
    }
    widthMenu.style.left = Math.round(left) + 'px';
    widthMenu.style.top = Math.round(top) + 'px';
  };
  const repositionWidthMenu = ()=>{
    if(widthMenu && !widthMenu.classList.contains('hidden')) positionWidthMenu();
  };
  window.addEventListener('scroll', repositionWidthMenu, {passive: true});
  window.addEventListener('resize', repositionWidthMenu);
  widthBtn.addEventListener('click', (e)=>{
    e.stopPropagation();
    [noiseMenu, silenceMenu, channelMenu, beatMenu, markerMenu, dcMenu, infoMenu, pitchMenu, metroMenu, transientMenu, tuneMenu, repairMenu, filterMenu].forEach(m => {
      if(m) m.classList.add('hidden');
    });
    const willOpen = widthMenu.classList.contains('hidden');
    widthMenu.classList.toggle('hidden');
    if(willOpen){
      scanStereoInfo(false);
      positionWidthMenu();
    }
  });
  widthMenu.addEventListener('click', (e)=>{
    e.stopPropagation();
    const item = e.target.closest('.dropdown-item');
    if(!item) return;
    const action = item.dataset.width;
    widthMenu.classList.add('hidden');
    if(action === 'scan') scanStereoInfo(true);
    else if(action === 'apply') applyStereoWidth('apply');
    else if(action === 'mono') applyStereoWidth('mono');
  });
  document.addEventListener('click', (e)=>{
    if(widthMenu && !widthMenu.contains(e.target) && !widthBtn.contains(e.target)){
      widthMenu.classList.add('hidden');
    }
  }, true);
  if(widthPct){
    const saved = parseFloat(localStorage.getItem('stereoWidthPct'));
    if(Number.isFinite(saved)) widthPct.value = String(Math.min(200, Math.max(0, saved)));
    if(widthPctVal) widthPctVal.textContent = widthPctText(widthPct.value);
    widthPct.addEventListener('input', ()=>{
      if(widthPctVal) widthPctVal.textContent = widthPctText(widthPct.value);
      localStorage.setItem('stereoWidthPct', widthPct.value);
    });
  }
  if(widthSelOnly){
    widthSelOnly.checked = localStorage.getItem('stereoWidthSelOnly') === 'true';
    widthSelOnly.addEventListener('change', ()=>{
      localStorage.setItem('stereoWidthSelOnly', widthSelOnly.checked ? 'true' : 'false');
      scanStereoInfo(false);
    });
  }
}

/* ============ STABLE 1.80：饱和染色 ============ */
const SAT_MAX_SECONDS = 600;
const SAT_MODE_LABELS = {soft: '柔和', tape: '磁带', hard: '复古硬削波'};
function satDriveText(v){
  const n = Math.round(Number(v) * 10) / 10;
  return (Number.isFinite(n) ? n : 0) + ' dB';
}
function satModeLabel(mode){
  return SAT_MODE_LABELS[mode] || SAT_MODE_LABELS.soft;
}
function readSatOptions(){
  const mode = (satMode && SAT_MODE_LABELS[satMode.value]) ? satMode.value : 'soft';
  const drive = satDrive ? parseFloat(satDrive.value) : 9;
  const mix = satMix ? parseFloat(satMix.value) : 100;
  return {
    mode,
    drive: Math.min(48, Math.max(0, Number.isFinite(drive) ? drive : 9)),
    mix: Math.min(100, Math.max(0, Number.isFinite(mix) ? mix : 100)),
    selOnly: !!(satSelOnly && satSelOnly.checked)
  };
}
function satRangeInfo(){
  if(!originalBuffer) return {error: '请先加载音频'};
  const opts = readSatOptions();
  let s = 0, e = originalBuffer.duration;
  if(opts.selOnly){
    if(selStart < 0 || selEnd < 0) return {error: '请先在波形上拖选一段，再勾选「仅选区」'};
    s = Math.min(selStart, selEnd);
    e = Math.max(selStart, selEnd);
  }
  if(e - s < 0.02 - 1e-9) return {error: '范围太短，至少需要 0.02 秒'};
  return {s, e, selOnly: opts.selOnly};
}
function updateSatRangeText(){
  if(!satRangeVal) return;
  const info = satRangeInfo();
  satRangeVal.textContent = info.error ? '--' : fmtTime(info.e - info.s) + (info.selOnly ? ' · 选区' : '');
}
// 三种无记忆波形整形：小信号增益都归一为 1，便于用统一驱动量控制谐波
function satShape(x, mode, gain){
  const z = x * gain;
  if(mode === 'hard') return z >= 1 ? 1 : (z <= -1 ? -1 : z);
  if(mode === 'tape') return (2 / Math.PI) * Math.atan(z * Math.PI / 2);
  return Math.tanh(z);
}
function satRangeStats(buffer, s, e){
  if(!buffer) return {peak: 0, rms: 0, peakDb: -Infinity, rmsDb: -Infinity, silent: true};
  const sr = buffer.sampleRate;
  const from = Math.max(0, Math.floor(s * sr));
  const to = Math.min(buffer.length, Math.ceil(e * sr));
  if(to <= from) return {peak: 0, rms: 0, peakDb: -Infinity, rmsDb: -Infinity, silent: true};
  const step = Math.max(1, Math.floor((to - from) / 400000));
  let peak = 0, sum = 0, cnt = 0;
  for(let c = 0; c < buffer.numberOfChannels; c++){
    const d = buffer.getChannelData(c);
    for(let i = from; i < to; i += step){
      const v = d[i], av = Math.abs(v);
      if(av > peak) peak = av;
      sum += v * v; cnt++;
    }
  }
  const rms = cnt ? Math.sqrt(sum / cnt) : 0;
  return {
    peak, rms,
    peakDb: peak > 0 ? 20 * Math.log10(peak) : -Infinity,
    rmsDb: rms > 0 ? 20 * Math.log10(rms) : -Infinity,
    silent: rms < 1e-6
  };
}
function satRecommendedDrive(st){
  if(!st || st.silent) return 0;
  const target = -st.peakDb + 6;
  return Math.round(Math.min(48, Math.max(3, target)) * 2) / 2;
}
function setSatInfo(st){
  if(satPeakVal) satPeakVal.textContent = st.silent ? '静音' : st.peakDb.toFixed(1) + ' dBFS';
  if(satRmsVal) satRmsVal.textContent = st.silent ? '静音' : st.rmsDb.toFixed(1) + ' dBFS';
}
function scanSatInfo(showMsg){
  updateSatRangeText();
  if(!originalBuffer){
    if(satPeakVal) satPeakVal.textContent = '--';
    if(satRmsVal) satRmsVal.textContent = '--';
    if(showMsg) showToast('请先加载音频', true);
    return null;
  }
  const info = satRangeInfo();
  if(info.error){
    if(satPeakVal) satPeakVal.textContent = '--';
    if(satRmsVal) satRmsVal.textContent = '--';
    if(showMsg) showToast(info.error, true);
    return null;
  }
  const st = satRangeStats(originalBuffer, info.s, info.e);
  setSatInfo(st);
  const rec = satRecommendedDrive(st);
  if(showMsg){
    if(st.silent) showToast('当前范围接近静音，无法检测动态余量');
    else showToast('输入峰值 ' + st.peakDb.toFixed(1) + ' dBFS，RMS ' + st.rmsDb.toFixed(1) + ' dBFS，建议驱动 ' + satDriveText(rec));
  }
  return {info, stats: st, rec};
}
// 对范围做饱和并做等响度补偿；混合后若峰值超过满刻度再整体保护
function satProcessRange(chList, a, b, opts){
  const out = chList.map(src => new Float32Array(src));
  if(!chList.length || b <= a) return {out, peak: 0, scaled: 1, rmsIn: 0, rmsOut: 0};
  const g = Math.pow(10, opts.drive / 20);
  const m = opts.mix / 100;
  const chs = chList.length, total = (b - a) * chs;
  let sumIn = 0, sumWet = 0;
  for(let c = 0; c < chs; c++){
    const src = chList[c], dst = out[c];
    for(let i = a; i < b; i++){
      const x = src[i];
      const w = satShape(x, opts.mode, g);
      dst[i] = w;
      sumIn += x * x;
      sumWet += w * w;
    }
  }
  const rmsIn = Math.sqrt(sumIn / total);
  const rmsWet = Math.sqrt(sumWet / total);
  if(rmsWet < 1e-12){
    return {out, peak: 0, scaled: 1, rmsIn, rmsOut: rmsIn};
  }
  const comp = Math.max(0.001, Math.min(100, rmsIn / rmsWet));
  let sumMix = 0;
  for(let c = 0; c < chs; c++){
    const src = chList[c], dst = out[c];
    for(let i = a; i < b; i++){
      const v = src[i] * (1 - m) + dst[i] * comp * m;
      dst[i] = v;
      sumMix += v * v;
    }
  }
  const rmsMix = Math.sqrt(sumMix / total);
  const norm = rmsMix > 1e-12 ? rmsIn / rmsMix : 1;
  let peak = 0;
  for(let c = 0; c < chs; c++){
    const dst = out[c];
    for(let i = a; i < b; i++){
      const v = dst[i] * norm;
      dst[i] = v;
      const av = Math.abs(v);
      if(av > peak) peak = av;
    }
  }
  let scaled = 1;
  if(peak > 0.999){
    scaled = 0.999 / peak;
    for(let c = 0; c < chs; c++){
      const dst = out[c];
      for(let i = a; i < b; i++) dst[i] *= scaled;
    }
    peak = 0.999;
  }
  return {out, peak, scaled, rmsIn, rmsOut: rmsIn * scaled};
}
async function applySaturation(autoDrive){
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  let opts = readSatOptions();
  if(opts.mix <= 0){
    showToast('混合为 0%，不会改变音频', true);
    return;
  }
  const info = satRangeInfo();
  if(info.error){ showToast(info.error, true); return; }
  if(info.e - info.s > SAT_MAX_SECONDS){
    showToast('单次饱和处理超过 10 分钟太吃内存，请先裁剪或分段处理', true);
    return;
  }
  const stats = satRangeStats(originalBuffer, info.s, info.e);
  if(stats.silent){
    showToast('当前范围接近静音，无需饱和处理', true);
    return;
  }
  let autoPrefix = '';
  if(autoDrive){
    const rec = satRecommendedDrive(stats);
    opts = {...opts, drive: rec};
    if(satDrive) satDrive.value = String(rec);
    if(satDriveVal) satDriveVal.textContent = satDriveText(rec);
    localStorage.setItem('satDriveDb', String(rec));
    autoPrefix = '已匹配驱动 ' + satDriveText(rec) + '，';
  }
  const sr = originalBuffer.sampleRate;
  const a = Math.max(0, Math.floor(info.s * sr));
  const b = Math.min(originalBuffer.length, Math.ceil(info.e * sr));
  if(b - a < 2){ showToast('范围太短，至少需要 0.02 秒', true); return; }
  const label = '饱和 · ' + satModeLabel(opts.mode) + ' ' + satDriveText(opts.drive) + ' · 混合 ' + Math.round(opts.mix) + '%';
  const metaTail = '饱和 ' + satModeLabel(opts.mode) + ' ' + satDriveText(opts.drive);
  stop();
  showToast('正在处理：' + label + '…');
  await new Promise(r => setTimeout(r, 30));
  const chList = [];
  for(let c = 0; c < originalBuffer.numberOfChannels; c++) chList.push(originalBuffer.getChannelData(c));
  const res = satProcessRange(chList, a, b, opts);
  pushEditHistory(label);
  originalBuffer = floatChannelsToBuffer(res.out, sr);
  resetBeatInfo();
  await afterCrop();
  fileMetaEl.textContent =
    originalBuffer.numberOfChannels + 'ch · ' + sr + 'Hz · ' +
    fmtTime(originalBuffer.duration) + ' · ' + metaTail;
  scanSatInfo(false);
  let msg = autoPrefix + '已应用' + satModeLabel(opts.mode) + '饱和（驱动 ' + satDriveText(opts.drive) + '，混合 ' + Math.round(opts.mix) + '%）';
  if(res.scaled < 1) msg += '（峰值保护 ' + (20 * Math.log10(res.scaled)).toFixed(1) + ' dB）';
  showToast(msg);
}

/* STABLE 1.80：SATURATE 菜单 */
if(satBtn && satMenu){
  if(satMenu.parentElement !== document.body) document.body.appendChild(satMenu);
  const positionSatMenu = ()=>{
    if(!satMenu || !satBtn) return;
    satMenu.style.left = '0px';
    satMenu.style.top = '0px';
    satMenu.style.maxHeight = '';
    const b = satBtn.getBoundingClientRect();
    const m = satMenu.getBoundingClientRect();
    let left = b.left + b.width / 2 - m.width / 2;
    left = Math.max(8, Math.min(window.innerWidth - m.width - 8, left));
    let top = b.bottom + 8;
    if(top + m.height > window.innerHeight - 8) top = Math.max(8, b.top - m.height - 8);
    if(top + m.height > window.innerHeight - 8){
      top = 8;
      satMenu.style.maxHeight = Math.max(160, window.innerHeight - 16) + 'px';
    }
    satMenu.style.left = Math.round(left) + 'px';
    satMenu.style.top = Math.round(top) + 'px';
  };
  const repositionSatMenu = ()=>{
    if(satMenu && !satMenu.classList.contains('hidden')) positionSatMenu();
  };
  window.addEventListener('scroll', repositionSatMenu, {passive: true});
  window.addEventListener('resize', repositionSatMenu);
  satBtn.addEventListener('click', (e)=>{
    e.stopPropagation();
    [noiseMenu, silenceMenu, channelMenu, beatMenu, markerMenu, dcMenu, infoMenu, pitchMenu, metroMenu, transientMenu, tuneMenu, repairMenu, filterMenu, widthMenu].forEach(m => {
      if(m) m.classList.add('hidden');
    });
    const willOpen = satMenu.classList.contains('hidden');
    satMenu.classList.toggle('hidden');
    if(willOpen){
      scanSatInfo(false);
      positionSatMenu();
    }
  });
  satMenu.addEventListener('click', (e)=>{
    e.stopPropagation();
    const item = e.target.closest('.dropdown-item');
    if(!item) return;
    const action = item.dataset.sat;
    satMenu.classList.add('hidden');
    if(action === 'scan') scanSatInfo(true);
    else if(action === 'auto') applySaturation(true);
    else if(action === 'apply') applySaturation(false);
  });
  document.addEventListener('click', (e)=>{
    if(satMenu && !satMenu.contains(e.target) && !satBtn.contains(e.target)){
      satMenu.classList.add('hidden');
    }
  }, true);
  if(satMode){
    const savedMode = localStorage.getItem('satMode');
    if(savedMode && SAT_MODE_LABELS[savedMode]) satMode.value = savedMode;
    satMode.addEventListener('change', ()=>{
      localStorage.setItem('satMode', satMode.value);
    });
  }
  if(satDrive){
    const savedDrive = parseFloat(localStorage.getItem('satDriveDb'));
    if(Number.isFinite(savedDrive)) satDrive.value = String(Math.min(48, Math.max(0, savedDrive)));
    if(satDriveVal) satDriveVal.textContent = satDriveText(satDrive.value);
    satDrive.addEventListener('input', ()=>{
      if(satDriveVal) satDriveVal.textContent = satDriveText(satDrive.value);
      localStorage.setItem('satDriveDb', satDrive.value);
    });
  }
  if(satMix){
    const savedMix = parseFloat(localStorage.getItem('satMixPct'));
    if(Number.isFinite(savedMix)) satMix.value = String(Math.min(100, Math.max(0, savedMix)));
    if(satMixVal) satMixVal.textContent = Math.round(parseFloat(satMix.value)) + '%';
    satMix.addEventListener('input', ()=>{
      if(satMixVal) satMixVal.textContent = Math.round(parseFloat(satMix.value)) + '%';
      localStorage.setItem('satMixPct', satMix.value);
    });
  }
  if(satSelOnly){
    satSelOnly.checked = localStorage.getItem('satSelOnly') === 'true';
    satSelOnly.addEventListener('change', ()=>{
      localStorage.setItem('satSelOnly', satSelOnly.checked ? 'true' : 'false');
      scanSatInfo(false);
    });
  }
}

// STABLE 1.23 新增：频谱导出为图片
const exportSpectrumBtn = $('exportSpectrumBtn');
if(exportSpectrumBtn){
  exportSpectrumBtn.addEventListener('click', ()=>{
    const spectrumCanvas = $('spectrum');
    if(!spectrumCanvas){ showToast('频谱仪未就绪', true); return; }
    
    // 创建高分辨率导出 canvas
    const exportWidth = 1920;
    const exportHeight = 400;
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = exportWidth;
    exportCanvas.height = exportHeight;
    const ctx = exportCanvas.getContext('2d');
    
    // 背景
    ctx.fillStyle = '#0a0a0f';
    ctx.fillRect(0, 0, exportWidth, exportHeight);
    
    // 网格线
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for(let i = 0; i <= 10; i++){
      const x = (exportWidth / 10) * i;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, exportHeight);
      ctx.stroke();
    }
    for(let i = 0; i <= 4; i++){
      const y = (exportHeight / 4) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(exportWidth, y);
      ctx.stroke();
    }
    
    // 频率标签
    ctx.fillStyle = '#666';
    ctx.font = '11px "VT323", monospace';
    const freqLabels = ['60Hz', '100Hz', '200Hz', '500Hz', '1kHz', '2kHz', '5kHz', '10kHz', '16kHz'];
    for(let i = 0; i < freqLabels.length; i++){
      const x = (i / (freqLabels.length - 1)) * exportWidth;
      ctx.fillText(freqLabels[i], Math.min(x, exportWidth - 40), exportHeight - 6);
    }
    
    // 从当前频谱 canvas 复制内容并放大
    ctx.drawImage(spectrumCanvas, 0, 0, exportWidth, exportHeight - 20);
    
    // 标题和信息
    ctx.fillStyle = '#ffffff';
    ctx.font = '14px "Press Start 2P", monospace';
    ctx.fillText('SPECTRUM', 16, 24);
    
    ctx.fillStyle = '#888888';
    ctx.font = '12px "VT323", monospace';
    const styleText = spectrumStyle === 'bars' ? 'Bars' : spectrumStyle === 'line' ? 'Line' : 'Mirror';
    ctx.fillText('Style: ' + styleText + (peakHoldMode ? ' + Peak Hold' : ''), 16, exportHeight - 26);
    
    if(currentFileName){
      ctx.fillText(currentFileName, exportWidth - 300, 24);
    }
    
    // 导出为 PNG
    const link = document.createElement('a');
    link.download = (currentFileName || 'spectrum') + '_spectrum.png';
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
    
    showToast('频谱图片已导出');
  });
}

// STABLE 1.24 新增：直流偏移校正
const dcBtn = $('dcBtn');
const dcMenu = $('dcMenu');
const dcOffsetVal = $('dcOffsetVal');
let dcOffsetValue = 0;

function detectDCOffsets(buffer){
  if(!buffer) return [0];
  const out = [];
  const chunkSize = 256000;
  for(let ch = 0; ch < buffer.numberOfChannels; ch++){
    const data = buffer.getChannelData(ch);
    let sum = 0;
    let count = 0;
    for(let i = 0; i < data.length; i += chunkSize){
      const end = Math.min(i + chunkSize, data.length);
      for(let j = i; j < end; j++){
        sum += data[j];
        count++;
      }
    }
    out.push(count > 0 ? sum / count : 0);
  }
  return out.length ? out : [0];
}

function detectDCOffset(buffer){
  const list = detectDCOffsets(buffer);
  let sum = 0;
  for(const v of list) sum += v;
  return sum / list.length;
}

if(dcBtn && dcMenu){
  dcBtn.addEventListener('click', (e)=>{
    e.stopPropagation();
    // 关闭其他菜单
    if(noiseMenu) noiseMenu.classList.add('hidden');
    if(silenceMenu) silenceMenu.classList.add('hidden');
    if(channelMenu) channelMenu.classList.add('hidden');
    if(beatMenu) beatMenu.classList.add('hidden');
    if(markerMenu) markerMenu.classList.add('hidden');
    dcMenu.classList.toggle('hidden');
  });

  dcMenu.addEventListener('click', async (e)=>{
    e.stopPropagation();
    const item = e.target.closest('.dropdown-item');
    if(!item) return;
    const action = item.dataset.dc;
    dcMenu.classList.add('hidden');

    if(action === 'detect'){
      if(!originalBuffer){ showToast('请先加载音频', true); return; }
      const offsets = detectDCOffsets(originalBuffer);
      const maxAbs = Math.max(...offsets.map(v => Math.abs(v)));
      dcOffsetValue = maxAbs;
      const dbValue = 20 * Math.log10(maxAbs + 0.0001);
      if(offsets.length === 1){
        dcOffsetVal.textContent = offsets[0].toFixed(4) + ' (' + dbValue.toFixed(1) + 'dB)';
      } else {
        const peak = offsets.reduce((a, b) => Math.abs(b) > Math.abs(a) ? b : a);
        dcOffsetVal.textContent = '最大 ' + (peak >= 0 ? '+' : '') + peak.toFixed(4) + ' (' + dbValue.toFixed(1) + 'dB)';
      }
      if(maxAbs > 0.001){
        const detail = offsets.length === 1
          ? offsets[0].toFixed(4)
          : offsets.map((v, i) => (offsets.length === 2 ? (i === 0 ? 'L' : 'R') : 'CH' + (i + 1)) + ' ' + (v >= 0 ? '+' : '') + v.toFixed(4)).join(' / ');
        showToast('检测到直流偏移: ' + detail);
      } else {
        showToast('未检测到明显直流偏移');
      }
    }
    else if(action === 'correct'){
      if(!originalBuffer){ showToast('请先加载音频', true); return; }
      const offsets = detectDCOffsets(originalBuffer);
      const maxAbs = Math.max(...offsets.map(v => Math.abs(v)));
      if(maxAbs < 0.0001){
        showToast('无需校正：偏移量极小', true);
        return;
      }
      stop();
      pushEditHistory('校正直流偏移');
      // 逐声道减去各自均值：双声道偏移相反时不会互相抵消
      const newBuffer = ensureCtx().createBuffer(
        originalBuffer.numberOfChannels,
        originalBuffer.length,
        originalBuffer.sampleRate
      );
      for(let ch = 0; ch < originalBuffer.numberOfChannels; ch++){
        const offset = offsets[ch] || 0;
        const oldData = originalBuffer.getChannelData(ch);
        const newData = newBuffer.getChannelData(ch);
        for(let i = 0; i < oldData.length; i++){
          newData[i] = oldData[i] - offset;
        }
      }
      originalBuffer = newBuffer;
            resetBeatInfo();
      dcOffsetValue = 0;
      dcOffsetVal.textContent = '--';
      await afterCrop();
      showToast(offsets.length === 1
        ? '直流偏移已校正: ' + offsets[0].toFixed(4)
        : '已逐声道校正直流偏移');
    }
  });
}

// STABLE 1.30: 音频信息面板
const infoBtn = $('infoBtn');
const infoMenu = $('infoMenu');
const infoFileName = $('infoFileName');
const infoDuration = $('infoDuration');
const infoSampleRate = $('infoSampleRate');
const infoChannels = $('infoChannels');
const infoFileSize = $('infoFileSize');
const infoPeak = $('infoPeak');

let currentFileSize = 0;

function updateAudioInfo(){
  if(!originalBuffer) return;
  infoFileName.textContent = currentFileName || '(示例音频)';
  const dur = originalBuffer.duration;
  const min = Math.floor(dur / 60);
  const sec = (dur % 60).toFixed(1);
  infoDuration.textContent = min + ':' + sec.padStart(4, '0');
  infoSampleRate.textContent = originalBuffer.sampleRate + ' Hz';
  infoChannels.textContent = originalBuffer.numberOfChannels === 1 ? '单声道' : '立体声';
  if(currentFileSize > 0){
    const sizeKB = currentFileSize / 1024;
    const sizeMB = sizeKB / 1024;
    infoFileSize.textContent = sizeMB >= 1 ? sizeMB.toFixed(2) + ' MB' : sizeKB.toFixed(1) + ' KB';
  } else {
    // 估算 PCM 大小
    const pcmBytes = originalBuffer.length * originalBuffer.numberOfChannels * 4;
    infoFileSize.textContent = '~' + (pcmBytes / 1024 / 1024).toFixed(2) + ' MB (PCM)';
  }
  // 计算峰值
  let peak = 0;
  for(let ch = 0; ch < originalBuffer.numberOfChannels; ch++){
    const data = originalBuffer.getChannelData(ch);
    for(let i = 0; i < data.length; i++){
      const abs = Math.abs(data[i]);
      if(abs > peak) peak = abs;
    }
  }
  const peakDb = 20 * Math.log10(peak + 0.000001);
  infoPeak.textContent = peakDb.toFixed(1) + ' dBFS';
}

if(infoBtn && infoMenu){
  infoBtn.addEventListener('click', (e)=>{
    e.stopPropagation();
    if(noiseMenu) noiseMenu.classList.add('hidden');
    if(silenceMenu) silenceMenu.classList.add('hidden');
    if(channelMenu) channelMenu.classList.add('hidden');
    if(beatMenu) beatMenu.classList.add('hidden');
    if(markerMenu) markerMenu.classList.add('hidden');
    if(dcMenu) dcMenu.classList.add('hidden');
    updateAudioInfo();
    infoMenu.classList.toggle('hidden');
  });
  infoMenu.addEventListener('click', (e)=>{
    e.stopPropagation();
  });
}

/* STABLE 1.54：音高检测菜单 */
if(pitchBtn && pitchMenu){
  pitchBtn.addEventListener('click', (e)=>{
    e.stopPropagation();
    if(noiseMenu) noiseMenu.classList.add('hidden');
    if(silenceMenu) silenceMenu.classList.add('hidden');
    if(channelMenu) channelMenu.classList.add('hidden');
    if(beatMenu) beatMenu.classList.add('hidden');
    if(markerMenu) markerMenu.classList.add('hidden');
    if(dcMenu) dcMenu.classList.add('hidden');
    if(infoMenu) infoMenu.classList.add('hidden');
    if(metroMenu) metroMenu.classList.add('hidden');
    pitchMenu.classList.toggle('hidden');
  });
  pitchMenu.addEventListener('click', (e)=>{
    e.stopPropagation();
  });
  const detectItem = pitchMenu.querySelector('[data-pitch="detect"]');
  if(detectItem){
    detectItem.addEventListener('click', ()=>{
      pitchMenu.classList.add('hidden');
      detectPitch();
    });
  }
  document.addEventListener('click', (e)=>{
    if(pitchMenu && !pitchMenu.contains(e.target) && !pitchBtn.contains(e.target)){
      pitchMenu.classList.add('hidden');
    }
  }, true);
}

/* STABLE 1.33: 节拍器；STABLE 1.54 增加 TAP 测速、小节计数与菜单内启停 */
const metroBtn = $('metroBtn');
const metroMenu = $('metroMenu');
const metroBpm = $('metroBpm');
const metroBpmVal = $('metroBpmVal');
const metroBeats = $('metroBeats');
const metroBars = $('metroBars');
const metroBarsVal = $('metroBarsVal');
const metroToggleItem = $('metroToggleItem');
const metroTapItem = $('metroTapItem');
const metroPosVal = $('metroPosVal');
let metroTimer = null;
let metroBeatCount = 0;
let metroOn = false;
let metroTapTimes = [];

if(metroBtn && metroMenu){
  metroBtn.addEventListener('click', (e)=>{
    e.stopPropagation();
    if(noiseMenu) noiseMenu.classList.add('hidden');
    if(silenceMenu) silenceMenu.classList.add('hidden');
    if(channelMenu) channelMenu.classList.add('hidden');
    if(beatMenu) beatMenu.classList.add('hidden');
    if(markerMenu) markerMenu.classList.add('hidden');
    if(dcMenu) dcMenu.classList.add('hidden');
    if(infoMenu) infoMenu.classList.add('hidden');
    if(pitchMenu) pitchMenu.classList.add('hidden');
    metroMenu.classList.toggle('hidden');
  });
  metroMenu.addEventListener('click', (e)=>{
    e.stopPropagation();
  });
}

if(metroBpm){
  metroBpm.addEventListener('input', ()=>{
    metroBpmVal.textContent = metroBpm.value;
    if(metroOn) restartMetro();
  });
}

if(metroBars){
  metroBars.addEventListener('input', ()=>{
    const bars = parseInt(metroBars.value, 10) || 0;
    metroBarsVal.textContent = bars > 0 ? bars + ' 小节' : '∞';
    if(metroOn) restartMetro();
  });
}
if(metroBeats){
  metroBeats.addEventListener('change', ()=>{
    if(metroOn) restartMetro();
  });
}

function updateMetroToggleLabel(){
  if(metroToggleItem) metroToggleItem.textContent = metroOn ? '■ 停止节拍器' : '▶ 开始节拍器';
  if(metroBtn) metroBtn.classList.toggle('active', metroOn);
}

function playMetroClick(isDownbeat){
  if(!audioCtx) ensureCtx();
  if(!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.frequency.value = isDownbeat ? 1200 : 800;
  gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
  osc.start(audioCtx.currentTime);
  osc.stop(audioCtx.currentTime + 0.06);
}

function metroTick(){
  const beats = parseInt(metroBeats.value) || 4;
  const isDownbeat = (metroBeatCount % beats === 0);
  playMetroClick(isDownbeat);
  if(metroPosVal){
    const bar = Math.floor(metroBeatCount / beats) + 1;
    const beat = (metroBeatCount % beats) + 1;
    metroPosVal.textContent = '第 ' + bar + ' 小节 · 第 ' + beat + '/' + beats + ' 拍';
  }
  metroBeatCount++;
  const bars = parseInt(metroBars.value, 10) || 0;
  if(bars > 0 && metroBeatCount >= bars * beats){
    setTimeout(()=>{ if(metroOn) stopMetro(); }, 0);
  }
}

function startMetro(){
  if(metroOn) return;
  metroOn = true;
  metroBeatCount = 0;
  updateMetroToggleLabel();
  metroTick();
  const interval = 60000 / (parseInt(metroBpm.value) || 120);
  metroTimer = setInterval(metroTick, interval);
  showToast('节拍器开始: ' + metroBpm.value + ' BPM');
}

function stopMetro(){
  if(!metroOn) return;
  metroOn = false;
  if(metroTimer){ clearInterval(metroTimer); metroTimer = null; }
  metroBeatCount = 0;
  if(metroPosVal) metroPosVal.textContent = '--';
  updateMetroToggleLabel();
  showToast('节拍器停止');
}

function restartMetro(){
  if(!metroOn) return;
  if(metroTimer) clearInterval(metroTimer);
  metroBeatCount = 0;
  const interval = 60000 / (parseInt(metroBpm.value) || 120);
  metroTimer = setInterval(metroTick, interval);
}

function tapTempo(){
  const now = performance.now();
  if(metroTapTimes.length && now - metroTapTimes[metroTapTimes.length - 1] > 2000){
    metroTapTimes = [];
  }
  metroTapTimes.push(now);
  if(metroTapTimes.length > 5) metroTapTimes.shift();
  if(metroTapTimes.length < 2){
    showToast('继续点 TAP，至少两下');
    return;
  }
  let total = 0;
  for(let i = 1; i < metroTapTimes.length; i++) total += metroTapTimes[i] - metroTapTimes[i-1];
  const avg = total / (metroTapTimes.length - 1);
  let bpm = Math.round(60000 / avg);
  if(bpm < 40 || bpm > 240){
    showToast('TAP 速度超出 40~240 BPM 范围', true);
    return;
  }
  metroBpm.value = bpm;
  if(metroBpmVal) metroBpmVal.textContent = bpm;
  if(metroOn) restartMetro();
  showToast('TAP: ' + bpm + ' BPM');
}

if(metroToggleItem){
  metroToggleItem.addEventListener('click', (e)=>{
    e.stopPropagation();
    if(metroOn) stopMetro(); else startMetro();
  });
}
if(metroTapItem){
  metroTapItem.addEventListener('click', (e)=>{
    e.stopPropagation();
    tapTempo();
  });
}
if(beatApplyItem){
  beatApplyItem.addEventListener('click', (e)=>{
    e.stopPropagation();
    if(beatMenu) beatMenu.classList.add('hidden');
    if(beatBpm < 40 || beatBpm > 240){
      showToast('先检测节拍，或 BPM 超出节拍器范围', true);
      return;
    }
    metroBpm.value = beatBpm;
    if(metroBpmVal) metroBpmVal.textContent = beatBpm;
    if(metroOn) restartMetro();
    if(metroMenu) metroMenu.classList.add('hidden');
    showToast('节拍器已设为 ' + beatBpm + ' BPM');
  });
}

metroBtn.addEventListener('dblclick', ()=>{
  if(metroOn) stopMetro(); else startMetro();
});

// 点击页面其他地方关闭菜单
document.addEventListener('click', ()=>{
  if(dcMenu) dcMenu.classList.add('hidden');
  if(infoMenu) infoMenu.classList.add('hidden');
  if(pitchMenu) pitchMenu.classList.add('hidden');
});

urlLoadBtn.addEventListener('click', (e)=>{
  e.stopPropagation();
  if(urlInput.value.trim()){
    loadFromUrl(urlInput.value);
  }else{
    fileInput.click();
  }
});
urlInput.addEventListener('keydown', e=>{ if(e.key === 'Enter') loadFromUrl(urlInput.value); });
urlInput.addEventListener('click', e=> e.stopPropagation());

/* ============ PROCESSING PIPELINE: NOISE GATE -> BITCRUSH (EQ is real-time) ============ */

/* 导出时用：把 buffer 通过当前 EQ 设置离线渲染 */
/* 生成合成混响脉冲响应 */
function createReverbIR(ctx, duration, decay){
  const rate = ctx.sampleRate;
  const len = rate * duration;
  const ir = ctx.createBuffer(2, len, rate);
  for(let c = 0; c < 2; c++){
    const ch = ir.getChannelData(c);
    for(let i = 0; i < len; i++){
      ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
  }
  return ir;
}

/* 完整离线渲染：EQ + 压缩器 + 混响 + 延迟 + 淡入淡出 + 声像 + 速度 */
async function renderFullFX(buffer, targetSampleRate, inputTrimDb = 0){
  const low = parseFloat(eqLowSlider.value);
  const mid = parseFloat(eqMidSlider.value);
  const high = parseFloat(eqHighSlider.value);
  const fadeIn = parseFloat(fadeInSlider.value);
  const fadeOut = parseFloat(fadeOutSlider.value);
  const panVal = parseFloat(panSlider.value) / 100;
  const speed = Math.max(0.25, parseFloat(speedSlider.value));
  const reverbAmt = parseFloat(revSlider.value) / 100;
  const delayAmt = parseFloat(delaySlider.value) / 100;
  const delayTime = parseFloat(delayTimeSlider ? delayTimeSlider.value : 300) / 1000;
  const delayFb = 0.35;  // 与实时链一致
  // bypass 只跳过 bitcrush，压缩器/混响/延迟仍生效（与实时链一致）

  // 目标采样率（默认使用原音频采样率）
  const outSR = targetSampleRate || buffer.sampleRate;

  // 计算输出长度（考虑速度变化）
  const outDur = buffer.duration / speed;
  const outLen = Math.ceil(outDur * outSR);
  const ch = Math.max(2, buffer.numberOfChannels);
  const ctx = new OfflineAudioContext(ch, outLen, outSR);

  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.playbackRate.value = speed;

  // 输入增益（STABLE 1.17；1.68 支持逐轨补偿）
  const inputGain = ctx.createGain();
  const trimDb = isFinite(inputTrimDb) ? inputTrimDb : 0;
  inputGain.gain.value = Math.pow(10, (parseFloat(gainSlider.value) + trimDb) / 20);

  // EQ
  const lf = ctx.createBiquadFilter();
  lf.type = 'lowshelf'; lf.frequency.value = 200; lf.gain.value = low;
  const mf = ctx.createBiquadFilter();
  mf.type = 'peaking'; mf.frequency.value = 1000; mf.Q.value = 1.0; mf.gain.value = mid;
  const hf = ctx.createBiquadFilter();
  hf.type = 'highshelf'; hf.frequency.value = 4000; hf.gain.value = high;

  // 压缩器（参数与实时链一致：threshold=-24-v*30, ratio=4+v*16）
  const compAmt = compSlider ? parseFloat(compSlider.value) / 100 : 0;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -24 - compAmt * 30;
  comp.knee.value = 30;
  comp.ratio.value = 4 + compAmt * 16;
  comp.attack.value = 0.003; comp.release.value = 0.25;

  // 干/湿 混合
  const dryGain = ctx.createGain();
  dryGain.gain.value = 1;

  // 混响
  const convolver = ctx.createConvolver();
  convolver.buffer = createReverbIR(ctx, 2.5, 2.5);
  const reverbGain = ctx.createGain();
  reverbGain.gain.value = reverbAmt * 0.8;  // 与实时链一致

  // 延迟
  const delayNode = ctx.createDelay(5.0);
  delayNode.delayTime.value = delayTime;
  const delayFeedback = ctx.createGain();
  delayFeedback.gain.value = delayFb * 0.5;
  const delayWetGain = ctx.createGain();
  delayWetGain.gain.value = delayAmt * 0.6;  // 与实时链一致
  delayNode.connect(delayFeedback);
  delayFeedback.connect(delayNode);

  // 淡入淡出
  const fadeGain = ctx.createGain();
  fadeGain.gain.value = 1;
  const now = 0;
  if(fadeIn > 0){
    applyFadeCurve(fadeGain.gain, now, fadeIn, fadeInCurve, true);
  }
  if(fadeOut > 0){
    const fadeStart = Math.max(fadeIn, outDur - fadeOut);
    fadeGain.gain.setValueAtTime(1, fadeStart);
    applyFadeCurve(fadeGain.gain, fadeStart, fadeOut, fadeOutCurve, false);
  }

  // 声像
  const panner = ctx.createStereoPanner();
  panner.pan.value = panVal;

  // 连接：src → EQ → 压缩器 → (dry + reverb + delay) → fade → panner → dest
  src.connect(inputGain); inputGain.connect(lf); lf.connect(mf); mf.connect(hf);
  hf.connect(comp); comp.connect(dryGain); comp.connect(convolver); comp.connect(delayNode);
  convolver.connect(reverbGain);
  delayNode.connect(delayWetGain);
  dryGain.connect(fadeGain);
  reverbGain.connect(fadeGain);
  delayWetGain.connect(fadeGain);
  fadeGain.connect(panner);
  panner.connect(ctx.destination);

  src.start();
  const rendered = await ctx.startRendering();

  // STABLE 1.29: 人声消除后处理
  if(rendered.numberOfChannels >= 2 && vocalOn){
    const L = rendered.getChannelData(0);
    const R = rendered.getChannelData(1);
    const len = Math.min(L.length, R.length);
    for(let i = 0; i < len; i++){
      const side = (L[i]-R[i])*0.5;
      L[i] = side; R[i] = -side;
    }
  }

  // STABLE 1.27: 声道交换 + 反相后处理
  if(rendered.numberOfChannels >= 2){
    if(swapOn){
      const L = rendered.getChannelData(0);
      const R = rendered.getChannelData(1);
      const len = Math.min(L.length, R.length);
      for(let i = 0; i < len; i++){
        const tmp = L[i]; L[i] = R[i]; R[i] = tmp;
      }
    }
    if(invertLOn){
      const L = rendered.getChannelData(0);
      for(let i = 0; i < L.length; i++) L[i] = -L[i];
    }
    if(invertROn){
      const R = rendered.getChannelData(1);
      for(let i = 0; i < R.length; i++) R[i] = -R[i];
    }
  }

  // STABLE 1.26: 立体声宽度后处理（Mid-Side）
  const widthVal = parseInt(widthSlider.value, 10) / 100;
  if(widthVal !== 1.0 && rendered.numberOfChannels >= 2){
    const L = rendered.getChannelData(0);
    const R = rendered.getChannelData(1);
    const len = Math.min(L.length, R.length);
    for(let i = 0; i < len; i++){
      const mid = (L[i] + R[i]) * 0.5;
      const side = (L[i] - R[i]) * 0.5;
      L[i] = mid + side * widthVal;
      R[i] = mid - side * widthVal;
    }
  }
  return rendered;
}

/* 加强降噪：自适应底噪 + 扩展器（四次方衰减）+ 高频嘶声压制 */
function applyNoiseGate(input, output, len, threshold){
  if(threshold <= 0.0001){
    output.set(input);
    return;
  }
  let env = 0, noiseFloor = 0.001, gateGain = 1, lp = 0;
  const blockSize = 256;
  for(let i = 0; i < len; i++){
    // 每blockSize更新一次底噪估计
    if(i % blockSize === 0){
      let rms = 0;
      const end = Math.min(i + blockSize, len);
      for(let j = i; j < end; j++) rms += input[j]*input[j];
      rms = Math.sqrt(rms / (end - i));
      if(rms < noiseFloor) noiseFloor = rms;
      else noiseFloor = noiseFloor * 0.999 + rms * 0.001;
    }
    const s = input[i];
    const abs = s < 0 ? -s : s;
    if(abs > env) env += (abs - env) * 0.06;
    else env += (abs - env) * 0.01;
    const effThreshold = threshold + noiseFloor * 0.8;
    let targetGain;
    if(env > effThreshold){
      targetGain = 1;
    }else{
      const r = env / (effThreshold + 0.0001);
      targetGain = Math.max(0.005, r * r * r * r);
    }
    if(targetGain > gateGain) gateGain += (targetGain - gateGain) * 0.25;
    else gateGain += (targetGain - gateGain) * 0.04;
    let out = s * gateGain;
    // 高频衰减
    const lpCoef = Math.min(0.85, 0.25 + threshold * 3);
    lp += (out - lp) * lpCoef;
    out = out * 0.55 + lp * 0.45;
    output[i] = out;
  }
}

/* 主处理：降噪 + bitcrush（EQ 实时，不在此处理），大音频分块异步避免UI卡死 */
async function processAudio(){
  if(!originalBuffer || isProcessing) return;
  isProcessing = true;
  syncActivePlaylistItem();
  try{
    const bits = Math.round(parseFloat(bitSlider.value));
    const down = parseInt(downSlider.value, 10);
    const noisePct = parseInt(noiseSlider.value, 10);
    const threshold = noisePct / 100 * 0.05;

    const ctx = ensureCtx();
    const ch = originalBuffer.numberOfChannels;
    const len = originalBuffer.length;
    const sr = originalBuffer.sampleRate;
    const CHUNK = 262144; // 每块256k采样点，约6秒@44.1k

    // 降噪（分块）
    const gatedBuffer = ctx.createBuffer(ch, len, sr);
    for(let c = 0; c < ch; c++){
      const src = originalBuffer.getChannelData(c);
      const dst = gatedBuffer.getChannelData(c);
      for(let start = 0; start < len; start += CHUNK){
        const end = Math.min(start + CHUNK, len);
        applyNoiseGate(src.subarray(start, end), dst.subarray(start, end), end - start, threshold);
        if(len > CHUNK * 2) await new Promise(r => setTimeout(r, 0));
      }
    }

    // bitcrush（量化 + 降采样保持，分块）
    processedBuffer = ctx.createBuffer(ch, len, sr);
    const step = bits > 1 ? 1 / Math.pow(2, bits - 1) : 0;
    for(let c = 0; c < ch; c++){
      const input = gatedBuffer.getChannelData(c);
      const output = processedBuffer.getChannelData(c);
      let hold = 0;
      let counter = 0;
      for(let start = 0; start < len; start += CHUNK){
        const end = Math.min(start + CHUNK, len);
        for(let i = start; i < end; i++){
          if(counter % down === 0){
            const s = input[i];
            if(bits === 1){
              hold = s >= 0 ? 0.8 : -0.8;
            }else{
              hold = Math.round(s / step) * step;
              if(hold > 1) hold = 1;
              else if(hold < -1) hold = -1;
            }
          }
          output[i] = hold;
          counter++;
        }
        if(len > CHUNK * 2) await new Promise(r => setTimeout(r, 0));
      }
    }
    updateExportHint();
    invalidateWaveformCache();
  }finally{
    isProcessing = false;
    // 处理期间有新参数变化，再跑一次
    if(pendingProcess){
      pendingProcess = false;
      processAudio().then(()=>{ drawWaveform(); }).catch(()=>{});
    }
  }
}

/* 离线更新 processedBuffer（用于波形显示和导出），播放声音由 worklet 实时处理不中断 */
let pendingProcess = false;
function scheduleProcess(){
  pendingProcess = true;
  clearTimeout(processTimer);
  processTimer = setTimeout(async ()=>{
    if(isProcessing){ return; } // 正在处理，等完成后由 pending 触发
    pendingProcess = false;
    await processAudio();
    drawWaveform();
    // 处理期间有新参数变化，再跑一次
    if(pendingProcess){
      pendingProcess = false;
      await processAudio();
      drawWaveform();
    }
  }, 30);
}

/* ============ SLIDER EVENTS ============ */
// BIT / DOWNSAMPLE / 降噪：实时发 worklet（秒响应）+ debounce 更新波形
bitSlider.addEventListener('input', ()=>{
  // 顺滑拖动 + 整数顿感：实际值四舍五入到最近整数
  const rawVal = parseFloat(bitSlider.value);
  const steppedVal = Math.round(rawVal);
  bitVal.textContent = steppedVal;
  // 视觉上保持滑块位置顺滑，但参数用整数
  sendParams();
  scheduleProcess();
});
downSlider.addEventListener('input', ()=>{
  downVal.textContent = downSlider.value;
  sendParams();
  scheduleProcess();
});
noiseSlider.addEventListener('input', ()=>{
  noiseVal.textContent = noiseSlider.value;
  sendParams();
  scheduleProcess();
});
// 倍速：实时更新播放速率
speedSlider.addEventListener('input', ()=>{
  speedVal.textContent = parseFloat(speedSlider.value).toFixed(2);
  if(sourceNode && isPlaying){
    sourceNode.playbackRate.value = parseFloat(speedSlider.value);
  }
});
// STABLE 1.2 新增：声像调节（实时生效）
panSlider.addEventListener('input', ()=>{
  const v = parseInt(panSlider.value, 10);
  if(v === 0) panVal.textContent = 'C';
  else if(v < 0) panVal.textContent = 'L' + Math.abs(v);
  else panVal.textContent = 'R' + v;
  if(pannerNode) pannerNode.pan.value = v / 100;
});
// STABLE 1.26: 立体声宽度
const widthSlider = $('widthSlider'), widthVal = $('widthVal');
widthSlider.addEventListener('input', ()=>{
  widthVal.textContent = widthSlider.value;
  sendParams();
});
// STABLE 1.27: 声道交换 + 反相
let swapOn = false, invertLOn = false, invertROn = false, vocalOn = false;
const swapBtn = $('swapBtn'), invertLBtn = $('invertLBtn'), invertRBtn = $('invertRBtn'), vocalBtn = $('vocalBtn');
swapBtn.addEventListener('click', ()=>{
  swapOn = !swapOn;
  swapBtn.classList.toggle('active', swapOn);
  sendParams();
});
invertLBtn.addEventListener('click', ()=>{
  invertLOn = !invertLOn;
  invertLBtn.classList.toggle('active', invertLOn);
  sendParams();
});
invertRBtn.addEventListener('click', ()=>{
  invertROn = !invertROn;
  invertRBtn.classList.toggle('active', invertROn);
  sendParams();
});
vocalBtn.addEventListener('click', ()=>{
  vocalOn = !vocalOn;
  vocalBtn.classList.toggle('active', vocalOn);
  sendParams();
});
// STABLE 1.3 新增：Dither 抖动开关（按钮式）
let ditherOn = false;
ditherToggleBtn.addEventListener('click', ()=>{
  ditherOn = !ditherOn;
  ditherVal.textContent = ditherOn ? 'ON' : 'OFF';
  ditherToggleBtn.textContent = ditherOn ? '抖动 开' : '抖动 关';
  ditherToggleBtn.classList.toggle('active', ditherOn);
  sendParams();
  showToast(ditherOn ? 'Dither 已开启（低比特量化时添加抖动噪声）' : 'Dither 已关闭');
});
// EQ 实时生效：直接更新滤波器 gain
eqLowSlider.addEventListener('input', ()=>{
  eqLowVal.textContent = parseFloat(eqLowSlider.value).toFixed(1) + 'dB';
  if(lowFilter) lowFilter.gain.value = parseFloat(eqLowSlider.value);
  updateExportHint();
});
eqMidSlider.addEventListener('input', ()=>{
  eqMidVal.textContent = parseFloat(eqMidSlider.value).toFixed(1) + 'dB';
  if(midFilter) midFilter.gain.value = parseFloat(eqMidSlider.value);
  updateExportHint();
});
eqHighSlider.addEventListener('input', ()=>{
  eqHighVal.textContent = parseFloat(eqHighSlider.value).toFixed(1) + 'dB';
  if(highFilter) highFilter.gain.value = parseFloat(eqHighSlider.value);
  updateExportHint();
  // 手动调节时清除预设高亮
  document.querySelectorAll('.eq-preset-btn').forEach(b=>b.classList.remove('active'));
});

// EQ 预设
const EQ_PRESETS = {
  flat:      { low: 0,   mid: 0,   high: 0,   name: '平坦' },
  pop:       { low: 4,   mid: -1,  high: 3,   name: '流行' },
  rock:      { low: 5,   mid: 1,   high: 4,   name: '摇滚' },
  classical: { low: 4,   mid: 0,   high: 5,   name: '古典' },
  vocal:     { low: -2,  mid: 4,   high: 2,   name: '人声' },
  bass:      { low: 8,   mid: 2,   high: -1,  name: '低音' },
  treble:    { low: -2,  mid: 1,   high: 7,   name: '高音' }
};
document.querySelectorAll('.eq-preset-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const preset = EQ_PRESETS[btn.dataset.preset];
    if(!preset) return;
    eqLowSlider.value = preset.low;
    eqMidSlider.value = preset.mid;
    eqHighSlider.value = preset.high;
    eqLowVal.textContent = preset.low.toFixed(1) + 'dB';
    eqMidVal.textContent = preset.mid.toFixed(1) + 'dB';
    eqHighVal.textContent = preset.high.toFixed(1) + 'dB';
    if(lowFilter) lowFilter.gain.value = preset.low;
    if(midFilter) midFilter.gain.value = preset.mid;
    if(highFilter) highFilter.gain.value = preset.high;
    document.querySelectorAll('.eq-preset-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    updateExportHint();
    showToast('EQ 预设: ' + preset.name);
  });
});
bypassToggle.addEventListener('change', ()=>{
  drawWaveform();
  if(isPlaying){
    const pos = ensureCtx().currentTime - startTime;
    stop(true, false); pausedAt = pos; play();
  }
  scheduleAutosave();
});

/* STABLE 1.34: 自动保存工作状态 */
const autosaveToggle = $('autosaveToggle');
const AUTOSAVE_KEY = 'bitCrusherAutosave';
let autosaveTimer = null;

autosaveToggle.checked = localStorage.getItem(AUTOSAVE_KEY + '_enabled') === 'true';

function scheduleAutosave(){
  if(!autosaveToggle.checked) return;
  if(autosaveTimer) clearTimeout(autosaveTimer);
  autosaveTimer = setTimeout(()=>{
    try{
      localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(getCurrentParams()));
    }catch(e){}
  }, 500);
}

function restoreAutosave(){
  if(!autosaveToggle.checked) return;
  try{
    const saved = localStorage.getItem(AUTOSAVE_KEY);
    if(saved){
      const p = JSON.parse(saved);
      applyParams(p);
      showToast('已恢复上次的工作状态');
    }
  }catch(e){}
}

autosaveToggle.addEventListener('change', ()=>{
  localStorage.setItem(AUTOSAVE_KEY + '_enabled', autosaveToggle.checked);
  if(autosaveToggle.checked){
    scheduleAutosave();
    showToast('自动保存已开启，下次打开将恢复上次参数');
  } else {
    showToast('自动保存已关闭');
  }
});

// STABLE 1.17 新增：输入增益调节
const gainSlider = $('gainSlider'), gainVal = $('gainVal');
const applyGainBtn = $('applyGainBtn');
gainSlider.addEventListener('input', ()=>{
  gainVal.textContent = parseFloat(gainSlider.value).toFixed(1);
  applyPlaylistTrimGain();
});

/* ============ STABLE 1.47：烘焙增益 ============ */
applyGainBtn.addEventListener('click', async ()=>{
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  const db = parseFloat(gainSlider.value);
  if(Math.abs(db) < 0.05){ showToast('增益为 0，无需烘焙', true); return; }
  stop();
  const factor = Math.pow(10, db / 20);
  pushEditHistory('烘焙增益 ' + db.toFixed(1) + 'dB');
  const nb = ensureCtx().createBuffer(
    originalBuffer.numberOfChannels,
    originalBuffer.length,
    originalBuffer.sampleRate
  );
  let clipped = 0;
  for(let ch = 0; ch < originalBuffer.numberOfChannels; ch++){
    const src = originalBuffer.getChannelData(ch), d = nb.getChannelData(ch);
    for(let i = 0; i < src.length; i++){
      let v = src[i] * factor;
      if(v > 1){ v = 1; clipped++; }
      else if(v < -1){ v = -1; clipped++; }
      d[i] = v;
    }
  }
  originalBuffer = nb;
    resetBeatInfo();
  // 电平已写入缓冲，播放增益回到 0
  gainSlider.value = 0;
  gainSlider.dispatchEvent(new Event('input'));
  await afterCrop();
  if(clipped > 0){
    showToast(`已烘焙 ${db.toFixed(1)}dB，${clipped} 个样本超出峰值被削波`);
  }else{
    showToast(`已烘焙 ${db.toFixed(1)}dB`);
  }
});

// MP3 比特率按钮选择
const _mp3BrBtns = $('mp3BitrateBtns'); if(_mp3BrBtns){
  _mp3BrBtns.querySelectorAll('.br-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      _mp3BrBtns.querySelectorAll('.br-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      currentBitrate = parseInt(btn.dataset.br, 10);
      const hint = $('mp3BitrateHint');
      if(hint) hint.textContent = currentBitrate + 'kbps';
      updateMixEstimate();
    });
  });
}

function channelModeTag(mode){
  return {stereo:'ST', mono:'MONO', left:'L', right:'R', side:'SIDE'}[mode] || 'ST';
}

function channelModeFileSuffix(mode){
  return mode === 'stereo' ? '' : '_' + channelModeTag(mode);
}

function applyExportChannelMode(buffer, mode){
  if(!buffer || mode === 'stereo' || buffer.numberOfChannels < 2) return buffer;
  const len = buffer.length, sr = buffer.sampleRate;
  const nb = ensureCtx().createBuffer(1, len, sr);
  const dst = nb.getChannelData(0);
  const L = buffer.getChannelData(0);
  const R = buffer.getChannelData(1);
  for(let i = 0; i < len; i++){
    if(mode === 'left') dst[i] = L[i];
    else if(mode === 'right') dst[i] = R[i];
    else if(mode === 'side') dst[i] = (L[i] - R[i]) * 0.5;
    else dst[i] = (L[i] + R[i]) * 0.5;
  }
  return nb;
}

function updateExportHint(){
  if(!originalBuffer) return;
  let hint = Math.round(parseFloat(bitSlider.value)) + 'bit / ' + downSlider.value + 'x / 降噪' + noiseSlider.value + '%';
  hint += ' / EQ(' + eqLowSlider.value + ',' + eqMidSlider.value + ',' + eqHighSlider.value + ')dB';
  if(exportFormat === 'wav') hint += ' / WAV ' + (wavBitDepth === 32 ? '32f' : wavBitDepth + 'bit');
  else hint += ' / ' + exportFormat.toUpperCase();
  hint += ' / CH ' + channelModeTag(exportChannelMode);
  if(normalizeToggleEl && normalizeToggleEl.checked){
    const mode = normalizeModeSelect ? normalizeModeSelect.value : 'peak';
    const short = {peak:'-0.1dB', rms18:'RMS-18', rms20:'RMS-20', rms23:'RMS-23', lufs14:'LUFS-14', lufs16:'LUFS-16', lufs23:'LUFS-23'};
    hint += ' / NORM ' + (short[mode] || short.peak);
  }
  if(exportFormat === 'wav' && exportDither && wavBitDepth !== 32) hint += ' / DITHER';
  if(exportFormat === 'wav' && markers && markers.length) hint += ' / CUE ' + markers.length;
  if(recMode) hint += ' / 播放即录';
  exportHint.textContent = hint;
}

/* ============ PLAYBACK ============ */
function onSourceEnded(){
  if(isPlaying){
    // AB 循环：在选定区域内循环
    if(abLoopMode && selStart >= 0 && selEnd >= 0){
      const abStart = Math.min(selStart, selEnd);
      pausedAt = abStart;
      isPlaying = false;
      play();
      return;
    }
    // 重复模式：单曲循环
    if(repeatMode === 'one'){
      pausedAt = 0;
      isPlaying = false;
      play();
      return;
    }
    // 播放列表自动播放下一曲
    if(playlist.length > 1){
      const nextIdx = getNextIndex();
      // 不循环模式下，如果后面没有可播放曲目，则停止
      if(repeatMode === 'none' && !shuffleMode && !hasAudibleAfterCurrent()){
        isPlaying = false;
        playBtn.innerHTML = '&#9654; PLAY';
        cancelAnimationFrame(rafId);
        playhead.style.display = 'none';
        pausedAt = 0;
        if(isRecording) stopRecording();
        return;
      }
      if(nextIdx >= 0){
        isPlaying = false;
        playBtn.innerHTML = '&#9654; PLAY';
        cancelAnimationFrame(rafId);
        playhead.style.display = 'none';
        pausedAt = 0;
        if(isRecording) stopRecording();
        setTimeout(() => { switchPlaylistItem(nextIdx); play(); }, 300);
        return;
      }
    }
    isPlaying = false;
    playBtn.innerHTML = '&#9654; PLAY';
    cancelAnimationFrame(rafId);
    playhead.style.display = 'none';
    pausedAt = 0;
    if(isRecording) stopRecording();
  }
}

async function play(){
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  if(currentPlaylistIndex >= 0 && isPlaylistItemMuted(playlist[currentPlaylistIndex])){
    showToast('当前曲目已静音，按 M 取消静音后再播放', true); return;
  }
  followPlayhead = true;
  try{
    const ctx = ensureCtx();
    if(ctx.state === 'suspended'){ try{ await ctx.resume(); }catch(e){ console.warn('resume failed', e); } }
    // initWorklet 内部已有 1.5 秒超时保护，挂起会自动降级
    await initWorklet();
    applyPlaylistTrimGain();
    stop(true);
    sourceNode = ctx.createBufferSource();
    // 反向播放：使用 reversedBuffer
    sourceNode.buffer = isReversed && reversedBuffer ? reversedBuffer : originalBuffer;
    sourceNode.playbackRate.value = parseFloat(speedSlider.value);
    if(bypassToggle.checked || !workletNode){
      sourceNode.connect(inputGainNode); inputGainNode.connect(lowFilter);
    }else{
      try{ sourceNode.connect(inputGainNode); inputGainNode.connect(workletNode); }
      catch(e){ console.warn('worklet connect failed, bypass', e); inputGainNode.connect(lowFilter); }
    }
    sourceNode.onended = onSourceEnded;
    const buf = sourceNode.buffer;
    const offset = Math.min(pausedAt, buf.duration - 0.01);
    // 淡入淡出
    const fadeIn = parseFloat(fadeInSlider.value);
    const fadeOut = parseFloat(fadeOutSlider.value);
    const now = ctx.currentTime;
    fadeGainNode.gain.cancelScheduledValues(now);
    if(fadeIn > 0 && offset < 0.05){
      applyFadeCurve(fadeGainNode.gain, now, fadeIn, fadeInCurve, true);
    }else{
      fadeGainNode.gain.setValueAtTime(1, now);
    }
    if(fadeOut > 0){
      const safeRate = Math.max(0.25, parseFloat(speedSlider.value));
    const fadeStart = now + (buf.duration - offset) / safeRate - fadeOut;
      if(fadeStart > now) fadeGainNode.gain.setValueAtTime(1, fadeStart);
      applyFadeCurve(fadeGainNode.gain, fadeStart, fadeOut, fadeOutCurve, false);
    }
    sourceNode.start(0, Math.max(0, offset));
    const playRate = Math.max(0.25, parseFloat(speedSlider.value));
    startTime = ctx.currentTime - offset / playRate;
    isPlaying = true;
    playBtn.innerHTML = '&#10074;&#10074; PAUSE';
    playhead.style.display = 'block';
    tickPlayhead();
    startSpectrum();
    if(recMode && !isRecording) startRecording();
    else if(isRecordingPaused && mediaRecorder && mediaRecorder.state === 'paused'){
      mediaRecorder.resume();
      isRecordingPaused = false;
      recBtn.textContent = 'REC: \u25CF RECORDING';
    }
  }catch(e){
    console.error('play error:', e);
    showToast('播放失败: ' + (e.message || e), true);
    isPlaying = false;
    playBtn.innerHTML = '&#9654; PLAY';
  }
}

function stop(keepPos, hidePlayhead){
  if(isRecording) stopRecording();
  if(hidePlayhead === undefined) hidePlayhead = true;
  if(sourceNode){
    try{ sourceNode.onended = null; sourceNode.stop(); }catch(e){}
    sourceNode.disconnect();
    sourceNode = null;
  }
  cancelAnimationFrame(rafId);
  stopSpectrum();
  if(isPlaying && !keepPos){
    pausedAt = (ensureCtx().currentTime - startTime) * parseFloat(speedSlider.value);
  }
  isPlaying = false;
  playBtn.innerHTML = '&#9654; PLAY';
  if(hidePlayhead) playhead.style.display = 'none';
}

/* 滑块长按检测已移除：点击即可跳转指定位置 */

/* ============ 事件绑定 ============ */
playBtn.addEventListener('click', ()=>{
  if(!originalBuffer) return;
  if(isPlaying){
    // 暂停：记录位置，停止 source，但保持进度条可见
    pausedAt = (ensureCtx().currentTime - startTime) * parseFloat(speedSlider.value);
    // 录制中暂停：暂停录制而非停止，再播放时继续
    if(isRecording && mediaRecorder && mediaRecorder.state === 'recording'){
      mediaRecorder.pause();
      isRecordingPaused = true;
      recBtn.textContent = 'REC: PAUSED';
    }
    if(sourceNode){
      try{ sourceNode.onended = null; sourceNode.stop(); }catch(e){}
      sourceNode.disconnect();
      sourceNode = null;
    }
    cancelAnimationFrame(rafId);
    stopSpectrum();
    isPlaying = false;
    playBtn.innerHTML = '&#9654; PLAY';
    // 显式更新进度条位置并确保可见
    const pct = timeToViewPct(pausedAt);
    playhead.style.left = pct + '%';
    playhead.style.display = 'block';
  }else{
    if(pausedAt >= originalBuffer.duration) pausedAt = 0;
    play();
  }
});
stopBtn.addEventListener('click', ()=>{
  stop(); pausedAt = 0;
  playhead.style.left = '0%';
});

function tickPlayhead(){
  if(!isPlaying) return;
  const rate = Math.max(0.25, parseFloat(speedSlider.value));
  const t = (ensureCtx().currentTime - startTime) * rate;
  const dur = originalBuffer.duration;
  // AB 循环：到达选区结束时跳回选区开始
  if(abLoopMode && selStart >= 0 && selEnd >= 0){
    const abEnd = Math.max(selStart, selEnd);
    const abStart = Math.min(selStart, selEnd);
    if(t >= abEnd){
      pausedAt = abStart;
      isPlaying = false;
      play();
      return;
    }
  }
  let pct = timeToViewPct(t);
  if(ensureFollowView(t)) pct = timeToViewPct(t);
  playhead.style.left = pct + '%';
  if(t >= dur){ return; }
  rafId = requestAnimationFrame(tickPlayhead);
}

/* ============ STABLE 1.49：缩放播放跟随 ============ */
function ensureFollowView(t){
  if(waveZoom <= 1 || !followPlayhead || !originalBuffer) return false;
  const dur = originalBuffer.duration;
  const pct = timeToViewPct(t);
  if(pct <= 94 && pct >= 6) return false;
  const span = 1 / waveZoom;
  const next = Math.max(0, Math.min(1 - span, (t / dur) - span * 0.5));
  if(Math.abs(next - waveOffset) < 1e-9) return false;   // 已经贴边，不再重复重绘
  waveOffset = next;
  updateZoom();
  return true;
}

/* ============ STABLE 1.41：撤销栈与重做 ============ */
const undoBtn = $('undoBtn');
const redoBtn = $('redoBtn');
const UNDO_MAX_SAMPLES = 44100 * 300;     // 单份快照上限，约 5 分钟
const UNDO_BUDGET_SAMPLES = 44100 * 360;  // 栈内样本总预算，短音频可留三步
let undoStack = [];
let redoStack = [];

function updateUndoButtons(){
  if(undoBtn) undoBtn.disabled = undoStack.length === 0;
  if(redoBtn) redoBtn.disabled = redoStack.length === 0;
}

function snapshotState(label){
  return {
    buffer: originalBuffer,
    markers: markers.map(m => ({...m})),
    label: label
  };
}

function trimUndoStack(){
  let total = undoStack.reduce((n, s) => n + s.buffer.length, 0);
  while(undoStack.length > 1 && total > UNDO_BUDGET_SAMPLES){
    total -= undoStack[0].buffer.length;
    undoStack.shift();
  }
}

function pushEditHistory(label){
  if(!originalBuffer) return;
  if(originalBuffer.length > UNDO_MAX_SAMPLES) return;
  undoStack.push(snapshotState(label));
  trimUndoStack();
  redoStack = [];
  updateUndoButtons();
}

function clearEditHistory(){
  undoStack = [];
  redoStack = [];
  updateUndoButtons();
}

async function restoreSnapshot(snap, metaTail){
  stop();
  originalBuffer = snap.buffer;
  markers = clonePlaylistMarkers(snap.markers);
    resetBeatInfo();
  clearSelection();
  invalidateWaveformCache();
  if(isReversed){
    buildReversedBuffer();
  }else{
    reversedBuffer = null;
  }
  fileMetaEl.textContent =
    originalBuffer.numberOfChannels + 'ch · ' +
    originalBuffer.sampleRate + 'Hz · ' +
    fmtTime(originalBuffer.duration) + ' · ' + metaTail;
  renderMarkers();
  updateMarkerCount();
  updateExportHint();
  if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
  computeAudioStats(originalBuffer);
  syncActivePlaylistItem();
  await processAudio();
  drawWaveform();
}

async function undoLastEdit(){
  if(undoStack.length === 0){ showToast('没有可撤销的编辑', true); return; }
  const snap = undoStack.pop();
  redoStack.push(snapshotState(snap.label));
  await restoreSnapshot(snap, '已撤销');
  updateUndoButtons();
  showToast('已撤销：' + snap.label);
}

async function redoLastEdit(){
  if(redoStack.length === 0){ showToast('没有可重做的编辑', true); return; }
  const snap = redoStack.pop();
  undoStack.push(snapshotState(snap.label));
  trimUndoStack();
  await restoreSnapshot(snap, '已重做');
  updateUndoButtons();
  showToast('已重做：' + snap.label);
}

/* ============ SELECTION & CROP ============ */
function clearMarkers(){
  markers = [];
  if(markerContainer !== null && typeof markerContainer !== 'undefined') markerContainer.innerHTML = '';
  updateMarkerCount();
  updateExportHint();
  if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
}
function clearSelection(){
  selStart = -1; selEnd = -1;
  selectionEl.style.display = 'none';
  selectionEl.style.left = '0';
  selectionEl.style.width = '0';
  cropInfo.textContent = '拖拽波形选择区域';
  clearSelectionStats();
  clearPitchInfo();
  syncSelectionInputs(null, null);
  cropKeepBtn.disabled = true;
  cropPartBtn.disabled = true;
  cropDeleteBtn.disabled = true;
  cropDupBtn.disabled = true;
  cropCopyBtn.disabled = true;
  cropMuteBtn.disabled = true;
  cropRevBtn.disabled = true;
  cropGainBtn.disabled = true;
  if(cropNormBtn) cropNormBtn.disabled = true;
  if(cropCutBtn) cropCutBtn.disabled = true;
  if(cropSwapBtn) cropSwapBtn.disabled = true;
  if(cropPhaseBtn) cropPhaseBtn.disabled = true;
  if(fadeSelBtn) fadeSelBtn.disabled = true;
  cropClearBtn.disabled = true;
  cropBar.classList.add('hidden');
  refreshTuneInfo();
  refreshRepairInfo();
}

/* STABLE 1.56：选区时间输入与精确循环 */
function syncSelectionInputs(s, e){
  if(!selStartInput || !selEndInput) return;
  if(s === null || e === null){
    if(document.activeElement !== selStartInput) selStartInput.value = '';
    if(document.activeElement !== selEndInput) selEndInput.value = '';
    selStartInput.disabled = true;
    selEndInput.disabled = true;
    if(selApplyBtn) selApplyBtn.disabled = true;
    if(selLoopBtn) selLoopBtn.disabled = true;
    return;
  }
  selStartInput.disabled = false;
  selEndInput.disabled = false;
  selStartInput.max = originalBuffer ? originalBuffer.duration.toFixed(3) : '';
  selEndInput.max = originalBuffer ? originalBuffer.duration.toFixed(3) : '';
  if(document.activeElement !== selStartInput) selStartInput.value = s.toFixed(3);
  if(document.activeElement !== selEndInput) selEndInput.value = e.toFixed(3);
  if(selApplyBtn) selApplyBtn.disabled = false;
  if(selLoopBtn) selLoopBtn.disabled = false;
}

function applySelectionInputs(){
  if(!originalBuffer || !selStartInput || !selEndInput) return;
  const rawS = parseFloat(selStartInput.value);
  const rawE = parseFloat(selEndInput.value);
  if(!isFinite(rawS) || !isFinite(rawE)){
    showToast('请输入有效的选区秒数', true);
    syncSelectionInputs(selStart >= 0 ? Math.min(selStart, selEnd) : null, selEnd >= 0 ? Math.max(selStart, selEnd) : null);
    return;
  }
  const dur = originalBuffer.duration;
  const s = Math.max(0, Math.min(dur, rawS));
  const e = Math.max(0, Math.min(dur, rawE));
  if(e - s < 0.02){
    showToast('OUT 至少要比 IN 大 0.02 秒', true);
    syncSelectionInputs(Math.min(s, e), Math.max(s, e));
    return;
  }
  selStart = s;
  selEnd = e;
  updateSelectionUI();
  selStartInput.value = s.toFixed(3);
  selEndInput.value = e.toFixed(3);
  showToast('选区已设为 ' + fmtTimePrecise(s) + ' → ' + fmtTimePrecise(e));
}

function loopSelection(){
  if(!originalBuffer || selStart < 0 || selEnd < 0){
    showToast('请先设置选区', true);
    return;
  }
  const s = Math.min(selStart, selEnd);
  const e = Math.max(selStart, selEnd);
  if(e - s < 0.02){ showToast('选区太短，无法循环', true); return; }
  if(abLoopToggle){
    abLoopToggle.checked = true;
    abLoopMode = true;
  }
  pausedAt = s;
  if(isPlaying) stop(true);
  jumpToTime(s);
  play();
  showToast('AB 循环已开启：' + fmtTimePrecise(s) + ' → ' + fmtTimePrecise(e));
}

function updateSelectionUI(){
  if(selStart < 0 || selEnd < 0 || !originalBuffer){
    clearSelection();
    return;
  }
  clearPitchInfo();
  const dur = originalBuffer.duration;
  const s = Math.min(selStart, selEnd);
  const e = Math.max(selStart, selEnd);
  let leftPct = (s / dur) * 100;
  let widthPct = ((e - s) / dur) * 100;
  // 缩放状态下按可见窗口换算，选区框才会落在波形对应位置
  if(waveZoom > 1){
    leftPct = (leftPct - waveOffset * 100) * waveZoom;
    widthPct = widthPct * waveZoom;
  }
  selectionEl.style.display = 'block';
  selectionEl.style.left = leftPct + '%';
  selectionEl.style.width = widthPct + '%';
  cropInfo.textContent = '选区: ' + fmtTimePrecise(s) + ' → ' + fmtTimePrecise(e) + '  (' + fmtTimePrecise(e - s) + ')';
  syncSelectionInputs(s, e);
  scheduleSelectionStats(s, e);
  cropKeepBtn.disabled = false;
  cropPartBtn.disabled = false;
  cropDeleteBtn.disabled = false;
  cropDupBtn.disabled = false;
  cropCopyBtn.disabled = false;
  cropMuteBtn.disabled = false;
  cropRevBtn.disabled = false;
  cropGainBtn.disabled = false;
  if(cropNormBtn) cropNormBtn.disabled = false;
  if(cropCutBtn) cropCutBtn.disabled = false;
  if(cropSwapBtn) cropSwapBtn.disabled = !originalBuffer || originalBuffer.numberOfChannels < 2;
  if(cropPhaseBtn) cropPhaseBtn.disabled = false;
  if(fadeSelBtn) fadeSelBtn.disabled = false;
  cropClearBtn.disabled = false;
  cropBar.classList.remove('hidden');
  refreshTuneInfo();
  refreshRepairInfo();
}

/* ============ STABLE 1.52：选区边界精调 ============ */
function nearestZeroCrossingTime(t){
  if(!originalBuffer) return null;
  const data = originalBuffer.getChannelData(0);
  const sr = originalBuffer.sampleRate;
  const center = Math.round(t * sr);
  const radius = Math.max(1, Math.round(0.03 * sr));
  let best = -1, bestDist = Infinity;
  const from = Math.max(1, center - radius);
  const to = Math.min(data.length - 1, center + radius);
  for(let i = from; i <= to; i++){
    const a = data[i-1], b = data[i];
    if((a <= 0 && b >= 0) || (a >= 0 && b <= 0)){
      const d = Math.abs(i - center);
      if(d < bestDist){ bestDist = d; best = i; }
    }
  }
  if(best < 0) return null;
  const a = data[best-1], b = data[best];
  const denom = b - a;
  const frac = Math.abs(denom) > 1e-12 ? (-a / denom) : 0;
  return Math.max(0, Math.min(originalBuffer.duration, (best - 1 + frac) / sr));
}

function nudgeSelection(which, delta){
  if(!originalBuffer || selStart < 0 || selEnd < 0) return;
  const dur = originalBuffer.duration;
  let s = Math.min(selStart, selEnd), e = Math.max(selStart, selEnd);
  const MIN = 0.02;
  if(which === 'start') s = Math.max(0, Math.min(e - MIN, s + delta));
  else e = Math.min(dur, Math.max(s + MIN, e + delta));
  if(e - s < MIN) return;
  selStart = s; selEnd = e;
  updateSelectionUI();
}

function snapSelectionToZero(){
  if(!originalBuffer || selStart < 0 || selEnd < 0) return;
  const dur = originalBuffer.duration;
  let s = Math.min(selStart, selEnd), e = Math.max(selStart, selEnd);
  const ns = (s <= 0.001 || s >= dur - 0.001) ? s : nearestZeroCrossingTime(s);
  const ne = (e <= 0.001 || e >= dur - 0.001) ? e : nearestZeroCrossingTime(e);
  if(ns === null && ne === null){ showToast('选区边界附近没有零交叉，可以手动微调', true); return; }
  const newS = ns === null ? s : ns;
  const newE = ne === null ? e : ne;
  if(newE - newS < 0.02){ showToast('零交叉太近，选区会短于 20ms', true); return; }
  selStart = newS; selEnd = newE;
  updateSelectionUI();
  showToast('选区已吸附到零交叉');
}

/* STABLE 1.53：选区吸附到节拍网格 */
function nearestBeatTime(t){
  if(!beatPositions || beatPositions.length === 0) return null;
  let best = null, bestDist = 0.3; // 只吸附 300ms 内有节拍的边界
  for(const bt of beatPositions){
    const d = Math.abs(bt - t);
    if(d < bestDist){ bestDist = d; best = bt; }
  }
  return best;
}
function snapSelectionToBeat(){
  if(!originalBuffer || selStart < 0 || selEnd < 0) return;
  if(!beatPositions || beatPositions.length === 0){
    showToast('还没有节拍网格，请先在 BEAT 菜单检测节拍', true);
    return;
  }
  const dur = originalBuffer.duration;
  let s = Math.min(selStart, selEnd), e = Math.max(selStart, selEnd);
  const ns = (s <= 0.001 || s >= dur - 0.001) ? s : nearestBeatTime(s);
  const ne = (e <= 0.001 || e >= dur - 0.001) ? e : nearestBeatTime(e);
  if(ns === null && ne === null){
    showToast('选区边界附近没有节拍，可以换一段或手动微调', true);
    return;
  }
  const newS = ns === null ? s : ns;
  const newE = ne === null ? e : ne;
  if(newE - newS < 0.02){ showToast('节拍太近，选区会短于 20ms', true); return; }
  selStart = newS; selEnd = newE;
  updateSelectionUI();
  showToast('选区已吸附到节拍');
}

/* STABLE 1.56：选区吸附到标记点 */
function nearestMarkerTime(t){
  if(!markers || markers.length === 0) return null;
  let best = null, bestDist = 0.3;
  for(const m of markers){
    const d = Math.abs(m.time - t);
    if(d < bestDist){ bestDist = d; best = m.time; }
  }
  return best;
}
function snapSelectionToMarker(){
  if(!originalBuffer || selStart < 0 || selEnd < 0){
    showToast('请先设置选区', true);
    return;
  }
  if(!markers || markers.length === 0){
    showToast('还没有标记点，双击波形或在 MARKER 菜单打点', true);
    return;
  }
  const dur = originalBuffer.duration;
  let s = Math.min(selStart, selEnd), e = Math.max(selStart, selEnd);
  const ns = (s <= 0.001 || s >= dur - 0.001) ? s : nearestMarkerTime(s);
  const ne = (e <= 0.001 || e >= dur - 0.001) ? e : nearestMarkerTime(e);
  if(ns === null && ne === null){
    showToast('选区边界附近没有标记点', true);
    return;
  }
  const newS = ns === null ? s : ns;
  const newE = ne === null ? e : ne;
  if(newE - newS < 0.02){
    showToast('标记点太近，选区会短于 20ms', true);
    return;
  }
  selStart = newS; selEnd = newE;
  updateSelectionUI();
  showToast('选区已吸附到标记点');
}

/* ============ STABLE 1.54：音高检测 ============ */
function clearPitchInfo(){
  if(pitchHzVal) pitchHzVal.textContent = '--';
  if(pitchNoteVal) pitchNoteVal.textContent = '--';
  if(pitchCentsVal) pitchCentsVal.textContent = '--';
  if(pitchConfVal) pitchConfVal.textContent = '--';
}

function detectPitchYin(samples, sampleRate){
  const len = samples.length;
  const windowSize = Math.min(2048, len - 16);
  if(windowSize < 256) return null;
  const maxTau = Math.min(Math.floor(sampleRate / 50), len - windowSize - 1);
  if(maxTau < 3) return null;
  const diff = new Float32Array(maxTau + 1);
  for(let tau = 1; tau <= maxTau; tau++){
    let sum = 0;
    for(let i = 0; i < windowSize; i++){
      const d = samples[i] - samples[i + tau];
      sum += d * d;
    }
    diff[tau] = sum;
  }
  const cmnd = new Float32Array(maxTau + 1);
  cmnd[0] = 1;
  let running = 0;
  for(let tau = 1; tau <= maxTau; tau++){
    running += diff[tau];
    cmnd[tau] = running > 1e-12 ? diff[tau] * tau / running : 1;
  }
  let tauEst = -1;
  for(let tau = 2; tau <= maxTau; tau++){
    if(cmnd[tau] < 0.18){
      let t = tau;
      while(t + 1 <= maxTau && cmnd[t + 1] < cmnd[t]) t++;
      tauEst = t;
      break;
    }
  }
  if(tauEst < 0){
    let best = 2;
    for(let tau = 3; tau <= maxTau; tau++){
      if(cmnd[tau] < cmnd[best]) best = tau;
    }
    if(cmnd[best] < 0.35) tauEst = best;
  }
  if(tauEst < 1) return null;
  let refined = tauEst;
  if(tauEst > 1 && tauEst < maxTau){
    const a = cmnd[tauEst - 1], b = cmnd[tauEst], c = cmnd[tauEst + 1];
    const denom = a + c - 2 * b;
    if(Math.abs(denom) > 1e-12){
      const offset = (a - c) / (2 * denom);
      if(Math.abs(offset) < 0.5) refined = tauEst + offset;
    }
  }
  const freq = sampleRate / refined;
  const confidence = Math.max(0, Math.min(1, 1 - cmnd[tauEst]));
  return { freq, confidence };
}

function detectPitch(){
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  const dur = originalBuffer.duration;
  let s, e;
  if(selStart >= 0 && selEnd >= 0){
    s = Math.min(selStart, selEnd);
    e = Math.max(selStart, selEnd);
    if(e - s < 0.12){ showToast('请选择至少 0.12 秒的稳定音', true); return; }
  }else{
    if(dur < 0.12){ showToast('音频太短，无法检测音高', true); return; }
    const anchor = Math.max(0, Math.min(dur - 0.12, pausedAt));
    s = Math.max(0, Math.min(dur - 0.12, anchor - 0.25));
    e = Math.min(dur, s + 1.0);
  }
  const sr = originalBuffer.sampleRate;
  const start = Math.max(0, Math.floor(s * sr));
  const end = Math.min(originalBuffer.length, Math.ceil(e * sr));
  const take = Math.min(4096, end - start);
  if(take < 256){ showToast('选区太短，无法检测音高', true); return; }
  const from = start + Math.floor((end - start - take) / 2);
  const mono = new Float32Array(take);
  const channels = originalBuffer.numberOfChannels;
  for(let c = 0; c < channels; c++){
    const data = originalBuffer.getChannelData(c);
    for(let i = 0; i < take; i++) mono[i] += data[from + i] / channels;
  }
  let mean = 0;
  for(let i = 0; i < take; i++) mean += mono[i];
  mean /= take;
  let sumSq = 0;
  for(let i = 0; i < take; i++){
    mono[i] -= mean;
    sumSq += mono[i] * mono[i];
  }
  const rms = Math.sqrt(sumSq / take);
  if(rms < 0.005){
    clearPitchInfo();
    showToast('音量太低，听不清音高', true);
    return;
  }
  const result = detectPitchYin(mono, sr);
  if(!result || !isFinite(result.freq) || result.freq < 50 || result.freq > 1200){
    clearPitchInfo();
    showToast('没有检测到稳定的音高，换一段清晰的单音试试', true);
    return;
  }
  const midi = 69 + 12 * Math.log2(result.freq / 440);
  const nearest = Math.round(midi);
  const noteNames = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
  const note = noteNames[((nearest % 12) + 12) % 12] + (Math.floor(nearest / 12) - 1);
  const cents = Math.round((midi - nearest) * 100);
  const centsText = (cents > 0 ? '+' : '') + cents + ' cents';
  if(pitchHzVal) pitchHzVal.textContent = result.freq.toFixed(1) + ' Hz';
  if(pitchNoteVal) pitchNoteVal.textContent = note;
  if(pitchCentsVal) pitchCentsVal.textContent = centsText;
  if(pitchConfVal) pitchConfVal.textContent = Math.round(result.confidence * 100) + '%';
  showToast('音高: ' + note + ' · ' + result.freq.toFixed(1) + ' Hz · ' + centsText);
}

/* ============ STABLE 1.51：选区峰值 / RMS 统计 ============ */
function clearSelectionStats(){
  selStatsToken++;
  if(selStatsTimer){ clearTimeout(selStatsTimer); selStatsTimer = null; }
  if(cropStats) cropStats.textContent = '';
}

function scheduleSelectionStats(s, e){
  if(!cropStats || !originalBuffer || selStart < 0 || selEnd < 0) return;
  const token = ++selStatsToken;
  if(selStatsTimer) clearTimeout(selStatsTimer);
  cropStats.textContent = '统计中…';
  selStatsTimer = setTimeout(()=>{
    selStatsTimer = null;
    computeSelectionStats(s, e, token);
  }, 300);
}

async function computeSelectionStats(s, e, token){
  const buf = bypassToggle.checked ? originalBuffer : (processedBuffer || originalBuffer);
  if(!buf) return;
  const sr = buf.sampleRate;
  const start = Math.max(0, Math.floor(Math.min(s, e) * sr));
  const end = Math.min(buf.length, Math.ceil(Math.max(s, e) * sr));
  if(end <= start){
    if(token === selStatsToken && cropStats) cropStats.textContent = '选区太短';
    return;
  }
  let peak = 0, sumSq = 0, total = 0;
  const CHUNK = 262144;
  for(let c = 0; c < buf.numberOfChannels; c++){
    const data = buf.getChannelData(c);
    for(let i = start; i < end; i += CHUNK){
      const stop = Math.min(end, i + CHUNK);
      for(let j = i; j < stop; j++){
        const v = data[j];
        const a = v < 0 ? -v : v;
        if(a > peak) peak = a;
        sumSq += v * v;
      }
      total += stop - i;
      await new Promise(r => setTimeout(r, 0));
      if(token !== selStatsToken) return;
    }
  }
  if(token !== selStatsToken) return;
  const peakDb = peak > 0 ? 20 * Math.log10(peak) : -Infinity;
  const rmsDb = (total > 0 && sumSq > 0) ? 20 * Math.log10(Math.sqrt(sumSq / total)) : -Infinity;
  const fmtDb = v => isFinite(v) ? v.toFixed(1) + ' dB' : '-∞';
  const lufs = measureLufs(buf, start, end);
  const lufsText = lufs && isFinite(lufs.integrated) ? ' · LUFS ' + lufs.integrated.toFixed(1) : '';
  if(cropStats) cropStats.textContent = '峰值 ' + fmtDb(peakDb) + ' · RMS ' + fmtDb(rmsDb) + lufsText;
}

/* ============ STABLE 1.48.3：缩放视图坐标统一 ============ */
function timeToViewPct(t){
  if(!originalBuffer) return 0;
  const dur = originalBuffer.duration;
  let pct = (t / dur) * 100;
  if(waveZoom > 1) pct = (pct - waveOffset * 100) * waveZoom;
  return pct;
}
function posToTime(clientX){
  const rect = waveformWrap.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  const dur = originalBuffer.duration;
  // 缩放后画布只显示一个窗口，点击位置要换算回整段音频的时间
  if(waveZoom > 1){
    const span = dur / waveZoom;
    return Math.min(dur, waveOffset * dur + ratio * span);
  }
  return ratio * dur;
}

let downX = 0, downTime = 0, moved = false;

waveformWrap.addEventListener('mousedown', e=>{
  if(!originalBuffer) return;
  // 缩放状态下 Shift / 中键拖拽是平移视图，不建立选区
  if(waveZoom > 1 && (e.button === 1 || e.shiftKey)) return;
  const t = posToTime(e.clientX);
  downX = e.clientX;
  downTime = t;
  moved = false;
  // 检查是否点击在选区边缘（拖拽边缘）
  const dur = originalBuffer.duration;
  const pxPerSec = waveformWrap.clientWidth / (dur / waveZoom);
  if(selStart >= 0){
    const s = Math.min(selStart, selEnd);
    const en = Math.max(selStart, selEnd);
    if(Math.abs(t - s) * pxPerSec < 8){ dragMode = 'move-start'; isDragging = true; return; }
    if(Math.abs(t - en) * pxPerSec < 8){ dragMode = 'move-end'; isDragging = true; return; }
  }
  // 新建选区
  dragMode = 'new';
  selStart = t;
  selEnd = t;
  isDragging = true;
});

window.addEventListener('mousemove', e=>{
  if(!isDragging || !originalBuffer) return;
  if(Math.abs(e.clientX - downX) > 3) moved = true;
  const t = posToTime(e.clientX);
  if(dragMode === 'new'){
    selEnd = t;
  }else if(dragMode === 'move-start'){
    selStart = t;
  }else if(dragMode === 'move-end'){
    selEnd = t;
  }
  updateSelectionUI();
});

window.addEventListener('mouseup', e=>{
  if(!isDragging) return;
  isDragging = false;
  if(!moved && dragMode === 'new'){
    // 点击（无拖拽）：跳转播放位置，清除选区
    clearSelection();
    const t = downTime;
    if(isPlaying){
      stop(true, false);
      pausedAt = t;
      play();
    }else{
      pausedAt = t;
      playhead.style.display = 'block';
      playhead.style.left = timeToViewPct(t) + '%';
    }
  }else if(selStart === selEnd){
    clearSelection();
  }
});

// Touch 支持
waveformWrap.addEventListener('touchstart', e=>{
  if(!originalBuffer || !e.touches[0]) return;
  const t = posToTime(e.touches[0].clientX);
  downX = e.touches[0].clientX;
  downTime = t;
  moved = false;
  dragMode = 'new';
  selStart = t; selEnd = t;
  isDragging = true;
},{passive:true});
window.addEventListener('touchmove', e=>{
  if(!isDragging || !originalBuffer || !e.touches[0]) return;
  if(Math.abs(e.touches[0].clientX - downX) > 3) moved = true;
  selEnd = posToTime(e.touches[0].clientX);
  updateSelectionUI();
},{passive:true});
window.addEventListener('touchend', ()=>{
  if(!isDragging) return;
  isDragging = false;
  if(!moved){
    clearSelection();
    const t = downTime;
    if(isPlaying){ stop(true,false); pausedAt=t; play(); }
    else{ pausedAt=t; playhead.style.display='block'; playhead.style.left=timeToViewPct(t)+'%'; }
  }else if(selStart===selEnd) clearSelection();
});

/* 裁剪工具函数 */
function sliceBuffer(buffer, startSec, endSec){
  const ctx = ensureCtx();
  const sr = buffer.sampleRate;
  const s = Math.max(0, Math.floor(startSec * sr));
  const e = Math.min(buffer.length, Math.floor(endSec * sr));
  const len = Math.max(1, e - s);
  const nb = ctx.createBuffer(buffer.numberOfChannels, len, sr);
  for(let c = 0; c < buffer.numberOfChannels; c++){
    nb.getChannelData(c).set(buffer.getChannelData(c).subarray(s, e));
  }
  return nb;
}
function concatBuffers(b1, b2){
  const ctx = ensureCtx();
  const sr = b1.sampleRate, ch = b1.numberOfChannels;
  const nb = ctx.createBuffer(ch, b1.length + b2.length, sr);
  for(let c = 0; c < ch; c++){
    const d = nb.getChannelData(c);
    d.set(b1.getChannelData(c), 0);
    d.set(b2.getChannelData(c), b1.length);
  }
  return nb;
}
async function afterCrop(){
  pausedAt = 0;
  playhead.style.left = '0%';
  playhead.style.display = 'none';
  clearSelection();
  // 裁剪后重新构建反向 buffer，保持状态一致
  if(isReversed){
    buildReversedBuffer();
  }else{
    reversedBuffer = null;
  }
  fileMetaEl.textContent =
    originalBuffer.numberOfChannels + 'ch · ' +
    originalBuffer.sampleRate + 'Hz · ' +
    fmtTime(originalBuffer.duration) + ' · 已裁剪';
  computeAudioStats(originalBuffer);
  invalidateWaveformCache();
  syncActivePlaylistItem();
  updateMarkerCount();
  updateExportHint();
  if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
  await processAudio();
  drawWaveform();
  showToast('裁剪完成');
}

cropKeepBtn.addEventListener('click', async ()=>{
  if(selStart < 0) return;
  stop();
  const s = Math.min(selStart, selEnd);
  const e = Math.max(selStart, selEnd);
  pushEditHistory('裁剪保留');
  originalBuffer = sliceBuffer(originalBuffer, s, e);
  markers = markers
    .filter(m => m.time >= s - 0.001 && m.time <= e + 0.001)
    .map(m => ({...m, time: Math.max(0, m.time - s)}));
  resetBeatInfo();
  await afterCrop();
});

cropDeleteBtn.addEventListener('click', async ()=>{
  if(selStart < 0) return;
  stop();
  const s = Math.min(selStart, selEnd);
  const e = Math.max(selStart, selEnd);
  const dur = originalBuffer.duration;
  if(e - s >= dur - 0.01){ showToast('不能删除全部音频', true); return; }
  pushEditHistory('裁剪删除');
  let nb;
  if(s <= 0.001) nb = sliceBuffer(originalBuffer, e, dur);
  else if(e >= dur - 0.001) nb = sliceBuffer(originalBuffer, 0, s);
  else nb = concatBuffers(sliceBuffer(originalBuffer, 0, s), sliceBuffer(originalBuffer, e, dur));
  originalBuffer = nb;
    resetBeatInfo();
  const shifted = adjustMarkersForDelete(s, e);
  await afterCrop();
  if(shifted) showToast('裁剪完成，' + shifted + ' 个标记已前移');
});

cropClearBtn.addEventListener('click', clearSelection);
if(cropAdjust){
  cropAdjust.addEventListener('click', e=>{
    const btn = e.target.closest('[data-nudge]');
    if(!btn) return;
    const action = btn.dataset.nudge;
    if(action === 'start-down') nudgeSelection('start', -0.01);
    else if(action === 'start-up') nudgeSelection('start', 0.01);
    else if(action === 'end-down') nudgeSelection('end', -0.01);
    else if(action === 'end-up') nudgeSelection('end', 0.01);
    else if(action === 'snap') snapSelectionToZero();
    else if(action === 'beat') snapSelectionToBeat();
    else if(action === 'marker') snapSelectionToMarker();
  });
}
if(selApplyBtn) selApplyBtn.addEventListener('click', applySelectionInputs);
if(selLoopBtn) selLoopBtn.addEventListener('click', loopSelection);
[selStartInput, selEndInput].filter(Boolean).forEach(input => {
  input.addEventListener('change', applySelectionInputs);
  input.addEventListener('keydown', e => {
    if(e.key === 'Enter'){ e.preventDefault(); applySelectionInputs(); input.blur(); }
  });
});
if(undoBtn) undoBtn.addEventListener('click', undoLastEdit);
if(redoBtn) redoBtn.addEventListener('click', redoLastEdit);

/* STABLE 1.38：选区直接另存为片段，不改动原音频 */
cropPartBtn.addEventListener('click', ()=>{
  if(selStart < 0 || selEnd < 0){ showToast('请先在波形上拖选一段', true); return; }
  stop();
  doExportOriginal([selStart, selEnd]);
});

/* ============ STABLE 1.45：选区复制 / 选区静音 ============ */
cropDupBtn.addEventListener('click', async ()=>{
  if(selStart < 0) return;
  stop();
  const s = Math.min(selStart, selEnd);
  const e = Math.max(selStart, selEnd);
  const dur = originalBuffer.duration;
  if(e - s <= 0.001){ showToast('选区为空', true); return; }
  const region = sliceBuffer(originalBuffer, s, e);
  pushEditHistory('复制选区 ' + fmtTime(e - s));
  let nb = concatBuffers(sliceBuffer(originalBuffer, 0, s), region);
  nb = concatBuffers(nb, region);
  if(e < dur - 0.001) nb = concatBuffers(nb, sliceBuffer(originalBuffer, e, dur));
  originalBuffer = nb;
    resetBeatInfo();
  await afterCrop();
  showToast('已在选区后复制一份');
});

cropMuteBtn.addEventListener('click', async ()=>{
  if(selStart < 0) return;
  stop();
  const s = Math.min(selStart, selEnd);
  const e = Math.max(selStart, selEnd);
  const ctx = ensureCtx();
  const sr = originalBuffer.sampleRate, ch = originalBuffer.numberOfChannels;
  const a = Math.max(0, Math.floor(s * sr));
  const b = Math.min(originalBuffer.length, Math.floor(e * sr));
  if(b - a <= 0){ showToast('选区为空', true); return; }
  pushEditHistory('选区静音 ' + fmtTime(e - s));
  const nb = ctx.createBuffer(ch, originalBuffer.length, sr);
  for(let c = 0; c < ch; c++){
    const d = nb.getChannelData(c), src = originalBuffer.getChannelData(c);
    d.set(src);
    d.fill(0, a, b);
  }
  originalBuffer = nb;
    resetBeatInfo();
  await afterCrop();
  showToast('已将选区静音');
});

/* ============ STABLE 1.46：选区原位反向 ============ */
cropRevBtn.addEventListener('click', async ()=>{
  if(selStart < 0) return;
  stop();
  const s = Math.min(selStart, selEnd);
  const e = Math.max(selStart, selEnd);
  const ctx = ensureCtx();
  const sr = originalBuffer.sampleRate, ch = originalBuffer.numberOfChannels;
  const a = Math.max(0, Math.floor(s * sr));
  const b = Math.min(originalBuffer.length, Math.floor(e * sr));
  if(b - a <= 1){ showToast('选区为空', true); return; }
  pushEditHistory('选区反向 ' + fmtTime(e - s));
  const nb = ctx.createBuffer(ch, originalBuffer.length, sr);
  for(let c = 0; c < ch; c++){
    const src = originalBuffer.getChannelData(c), d = nb.getChannelData(c);
    d.set(src);
    for(let i = a; i < b; i++) d[i] = src[a + b - 1 - i];
  }
  originalBuffer = nb;
    resetBeatInfo();
  await afterCrop();
  showToast('已反向选区');
});

/* ============ STABLE 1.48：选区增益 ============ */
cropGainBtn.addEventListener('click', async ()=>{
  if(!originalBuffer || selStart < 0) return;
  const db = parseFloat(gainSlider.value);
  if(Math.abs(db) < 0.05){ showToast('增益为 0，无需调整', true); return; }
  stop();
  const s = Math.min(selStart, selEnd);
  const e = Math.max(selStart, selEnd);
  const ctx = ensureCtx();
  const sr = originalBuffer.sampleRate, ch = originalBuffer.numberOfChannels;
  const a = Math.max(0, Math.floor(s * sr));
  const b = Math.min(originalBuffer.length, Math.floor(e * sr));
  if(b - a <= 1){ showToast('选区为空', true); return; }
  const factor = Math.pow(10, db / 20);
  pushEditHistory('选区增益 ' + db.toFixed(1) + 'dB ' + fmtTime(e - s));
  const nb = ctx.createBuffer(ch, originalBuffer.length, sr);
  let clipped = 0;
  for(let c = 0; c < ch; c++){
    const src = originalBuffer.getChannelData(c), d = nb.getChannelData(c);
    d.set(src);
    for(let i = a; i < b; i++){
      let v = src[i] * factor;
      if(v > 1){ v = 1; clipped++; }
      else if(v < -1){ v = -1; clipped++; }
      d[i] = v;
    }
  }
  originalBuffer = nb;
    resetBeatInfo();
  // 电平已写入缓冲，播放增益回到 0，避免播放与导出重复叠加
  gainSlider.value = 0;
  gainSlider.dispatchEvent(new Event('input'));
  await afterCrop();
  if(clipped > 0){
    showToast(`选区已调整 ${db.toFixed(1)}dB，${clipped} 个样本超出峰值被削波`);
  }else{
    showToast(`选区已调整 ${db.toFixed(1)}dB`);
  }
});

/* STABLE 1.59：选区归一化与选区淡入淡出 */
function getNormalizeTargetInfo(mode){
  if(mode === 'rms18') return { targetDb: -18, label: 'RMS -18dB' };
  if(mode === 'rms20') return { targetDb: -20, label: 'RMS -20dB' };
  if(mode === 'rms23') return { targetDb: -23, label: 'RMS -23dB' };
  if(mode === 'lufs14') return { lufsTarget: -14, label: 'LUFS -14' };
  if(mode === 'lufs16') return { lufsTarget: -16, label: 'LUFS -16' };
  if(mode === 'lufs23') return { lufsTarget: -23, label: 'LUFS -23' };
  return { peak: 0.99, label: '峰值 -0.1dB' };
}

function measurePeakRmsInRange(buffer, a, b){
  let peak = 0, sumSq = 0, total = 0;
  for(let c = 0; c < buffer.numberOfChannels; c++){
    const d = buffer.getChannelData(c);
    for(let i = a; i < b; i++){
      const v = d[i];
      const abs = v < 0 ? -v : v;
      if(abs > peak) peak = abs;
      sumSq += v * v;
      total++;
    }
  }
  return { peak, rms: total ? Math.sqrt(sumSq / total) : 0 };
}

async function normalizeSelectionToTarget(){
  if(!originalBuffer || selStart < 0 || selEnd < 0){ showToast('请先设置选区', true); return; }
  const s = Math.min(selStart, selEnd), e = Math.max(selStart, selEnd);
  const sr = originalBuffer.sampleRate, ch = originalBuffer.numberOfChannels;
  const a = Math.max(0, Math.floor(s * sr));
  const b = Math.min(originalBuffer.length, Math.floor(e * sr));
  if(b - a <= 1){ showToast('选区为空', true); return; }
  const stats = measurePeakRmsInRange(originalBuffer, a, b);
  const mode = normalizeModeSelect ? normalizeModeSelect.value : 'peak';
  const info = getNormalizeTargetInfo(mode);
  if(info.lufsTarget == null && stats.peak < 0.001){ showToast('选区电平太低，无法归一化', true); return; }
  let gain;
  if(info.lufsTarget != null){
    const lu = measureLufs(originalBuffer, a, b);
    if(!lu || !isFinite(lu.integrated)){ showToast('选区太短或电平太低，无法测量 LUFS', true); return; }
    gain = Math.pow(10, (info.lufsTarget - lu.integrated) / 20);
  }else if(info.peak){
    gain = info.peak / stats.peak;
  }else{
    gain = Math.pow(10, info.targetDb / 20) / Math.max(0.0001, stats.rms);
  }
  let limited = false;
  if(stats.peak * gain > 0.99){
    gain = 0.99 / stats.peak;
    limited = true;
  }
  if(!isFinite(gain) || gain <= 0){ showToast('无法计算归一化增益', true); return; }
  if(Math.abs(gain - 1) < 1e-6){ showToast('选区电平已经接近 ' + info.label); return; }
  stop();
  pushEditHistory('选区归一化 ' + info.label + ' ' + fmtTime(e - s));
  const ctx = ensureCtx();
  const nb = ctx.createBuffer(ch, originalBuffer.length, sr);
  for(let c = 0; c < ch; c++){
    const src = originalBuffer.getChannelData(c), dst = nb.getChannelData(c);
    dst.set(src);
    for(let i = a; i < b; i++) dst[i] = Math.max(-1, Math.min(1, src[i] * gain));
  }
  originalBuffer = nb;
  resetBeatInfo();
  await afterCrop();
  selStart = s; selEnd = e;
  updateSelectionUI();
  showToast('选区已归一化到 ' + info.label + (limited ? '（受峰值 0.99 限制）' : ''));
}

function fadeCurveSample(type, t, isFadeIn){
  t = Math.max(0, Math.min(1, t));
  if(type === 'exp') return isFadeIn ? Math.pow(t, 2.5) : Math.pow(1 - t, 2.5);
  if(type === 'log') return isFadeIn ? Math.pow(t, 0.4) : Math.pow(1 - t, 0.4);
  if(type === 's'){
    return isFadeIn ? (t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t+2, 2)/2)
                    : (t < 0.5 ? 1 - 2*t*t : Math.pow(-2*t+2, 2)/2);
  }
  return isFadeIn ? t : 1 - t;
}

async function applyFadeToSelection(){
  if(!originalBuffer || selStart < 0 || selEnd < 0){ showToast('请先设置选区', true); return; }
  const fadeIn = Math.max(0, parseFloat(selFadeIn ? selFadeIn.value : 0) || 0);
  const fadeOut = Math.max(0, parseFloat(selFadeOut ? selFadeOut.value : 0) || 0);
  if(fadeIn <= 0 && fadeOut <= 0){ showToast('把选区 IN 或 OUT 设成大于 0', true); return; }
  const s = Math.min(selStart, selEnd), e = Math.max(selStart, selEnd);
  const sr = originalBuffer.sampleRate, ch = originalBuffer.numberOfChannels;
  const a = Math.max(0, Math.floor(s * sr));
  const b = Math.min(originalBuffer.length, Math.floor(e * sr));
  const len = b - a;
  if(len <= 1){ showToast('选区为空', true); return; }
  let inSamples = Math.min(len, Math.round(fadeIn * sr));
  let outSamples = Math.min(len, Math.round(fadeOut * sr));
  if(inSamples + outSamples > len){
    const scale = len / (inSamples + outSamples);
    inSamples = Math.floor(inSamples * scale);
    outSamples = Math.floor(outSamples * scale);
  }
  if(inSamples === 0 && fadeIn > 0) inSamples = 1;
  if(outSamples === 0 && fadeOut > 0) outSamples = 1;
  if(inSamples + outSamples > len) outSamples = Math.max(0, len - inSamples);
  stop();
  pushEditHistory('选区淡入淡出 ' + fadeIn.toFixed(1) + 's/' + fadeOut.toFixed(1) + 's ' + fmtTime(e - s));
  const ctx = ensureCtx();
  const nb = ctx.createBuffer(ch, originalBuffer.length, sr);
  for(let c = 0; c < ch; c++){
    const src = originalBuffer.getChannelData(c), dst = nb.getChannelData(c);
    dst.set(src);
    for(let i = 0; i < len; i++){
      let gain = 1;
      if(inSamples > 0 && i < inSamples){
        const t = inSamples === 1 ? 0.5 : i / (inSamples - 1);
        gain *= fadeCurveSample(fadeInCurve, t, true);
      }
      if(outSamples > 0 && i >= len - outSamples){
        const t = outSamples === 1 ? 0.5 : (i - (len - outSamples)) / (outSamples - 1);
        gain *= fadeCurveSample(fadeOutCurve, t, false);
      }
      dst[a + i] = src[a + i] * gain;
    }
  }
  originalBuffer = nb;
  resetBeatInfo();
  await afterCrop();
  selStart = s; selEnd = e;
  updateSelectionUI();
  showToast('已对选区应用淡入 ' + fadeIn.toFixed(1) + 's / 淡出 ' + fadeOut.toFixed(1) + 's');
}

cropNormBtn.addEventListener('click', e=>{
  e.stopPropagation();
  normalizeSelectionToTarget();
});
fadeSelBtn.addEventListener('click', e=>{
  e.stopPropagation();
  applyFadeToSelection();
});

/* ============ STABLE 1.60：选区剪切 / 声道处理 ============ */
function adjustMarkersForDelete(startSec, endSec){
  if(!markers || markers.length === 0) return 0;
  const s = Math.max(0, startSec);
  const e = Math.max(s, endSec);
  const delta = e - s;
  if(delta <= 0.0005) return 0;
  const before = markers.length;
  markers = markers.filter(m => m.time < s - 0.0005 || m.time > e + 0.0005);
  let shifted = 0;
  for(const m of markers){
    if(m.time > e + 0.0005){
      m.time = Math.max(0, m.time - delta);
      shifted++;
    }
  }
  if(before !== markers.length || shifted){
    markers.sort((a, b) => a.time - b.time);
    renderMarkers();
    updateMarkerCount();
    if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
  }
  return shifted;
}

async function cutSelection(){
  if(!originalBuffer || selStart < 0 || selEnd < 0){ showToast('请先设置选区', true); return; }
  const s = Math.min(selStart, selEnd), e = Math.max(selStart, selEnd);
  const dur = originalBuffer.duration;
  if(e - s <= 0.001){ showToast('选区为空', true); return; }
  if(e - s >= dur - 0.01){ showToast('不能剪切全部音频', true); return; }
  stop();
  clipboardBuffer = sliceBuffer(originalBuffer, s, e);
  updateClipboardButtons();
  pushEditHistory('剪切选区 ' + fmtTime(e - s));
  let nb;
  if(s <= 0.001) nb = sliceBuffer(originalBuffer, e, dur);
  else if(e >= dur - 0.001) nb = sliceBuffer(originalBuffer, 0, s);
  else nb = concatBuffers(sliceBuffer(originalBuffer, 0, s), sliceBuffer(originalBuffer, e, dur));
  originalBuffer = nb;
  resetBeatInfo();
  const shifted = adjustMarkersForDelete(s, e);
  await afterCrop();
  showToast('已剪切选区 ' + fmtTime(e - s) + '，PASTE 可插入到播放头' + (shifted ? '，' + shifted + ' 个标记已前移' : ''));
}

async function transformSelectionChannels(mode){
  if(!originalBuffer || selStart < 0 || selEnd < 0){ showToast('请先设置选区', true); return; }
  const ch = originalBuffer.numberOfChannels;
  if(mode === 'swap' && ch < 2){ showToast('单声道无法交换左右声道', true); return; }
  const s = Math.min(selStart, selEnd), e = Math.max(selStart, selEnd);
  const sr = originalBuffer.sampleRate;
  const a = Math.max(0, Math.floor(s * sr));
  const b = Math.min(originalBuffer.length, Math.floor(e * sr));
  if(b - a <= 1){ showToast('选区为空', true); return; }
  stop();
  const label = mode === 'swap' ? '选区声道交换 ' : '选区相位反转 ';
  pushEditHistory(label + fmtTime(e - s));
  const ctx = ensureCtx();
  const nb = ctx.createBuffer(ch, originalBuffer.length, sr);
  for(let c = 0; c < ch; c++) nb.getChannelData(c).set(originalBuffer.getChannelData(c));
  if(mode === 'swap'){
    const L = originalBuffer.getChannelData(0), R = originalBuffer.getChannelData(1);
    const nL = nb.getChannelData(0), nR = nb.getChannelData(1);
    for(let i = a; i < b; i++){
      nL[i] = R[i];
      nR[i] = L[i];
    }
  }else{
    for(let c = 0; c < ch; c++){
      const src = originalBuffer.getChannelData(c), dst = nb.getChannelData(c);
      for(let i = a; i < b; i++) dst[i] = -src[i];
    }
  }
  originalBuffer = nb;
  resetBeatInfo();
  await afterCrop();
  selStart = s; selEnd = e;
  updateSelectionUI();
  showToast(mode === 'swap' ? '已交换选区内左右声道' : '已反转选区内相位');
}

if(cropCutBtn) cropCutBtn.addEventListener('click', e=>{
  e.stopPropagation();
  cutSelection();
});
if(cropSwapBtn) cropSwapBtn.addEventListener('click', e=>{
  e.stopPropagation();
  transformSelectionChannels('swap');
});
if(cropPhaseBtn) cropPhaseBtn.addEventListener('click', e=>{
  e.stopPropagation();
  transformSelectionChannels('phase');
});

/* ============ STABLE 1.43：插入静音 / 追加音频 ============ */
const insSilBtn = $('insSilBtn');
const appendBtn = $('appendBtn');
const appendFileInput = $('appendFileInput');

function createSilenceBuffer(ch, sr, sec){
  const ctx = ensureCtx();
  return ctx.createBuffer(ch, Math.max(1, Math.round(sec * sr)), sr);
}

// 线性插值重采样到目标采样率
function resampleBuffer(buf, targetSr){
  if(buf.sampleRate === targetSr) return buf;
  const ratio = targetSr / buf.sampleRate;
  const newLen = Math.max(1, Math.round(buf.length * ratio));
  const ctx = ensureCtx();
  const nb = ctx.createBuffer(buf.numberOfChannels, newLen, targetSr);
  for(let c = 0; c < buf.numberOfChannels; c++){
    const src = buf.getChannelData(c), dst = nb.getChannelData(c);
    for(let i = 0; i < newLen; i++){
      const x = i / ratio;
      const i0 = Math.floor(x);
      const i1 = Math.min(src.length - 1, i0 + 1);
      const f = x - i0;
      dst[i] = src[i0] * (1 - f) + src[i1] * f;
    }
  }
  return nb;
}

// 声道对齐：单声道复制成双声道，双声道缩混成单声道
function matchChannels(buf, targetCh){
  if(buf.numberOfChannels === targetCh) return buf;
  const ctx = ensureCtx();
  const nb = ctx.createBuffer(targetCh, buf.length, buf.sampleRate);
  if(targetCh === 1){
    const l = buf.getChannelData(0);
    const r = buf.numberOfChannels > 1 ? buf.getChannelData(1) : l;
    const d = nb.getChannelData(0);
    for(let i = 0; i < buf.length; i++) d[i] = (l[i] + r[i]) * 0.5;
  }else{
    const l = buf.getChannelData(0);
    const r = buf.numberOfChannels > 1 ? buf.getChannelData(1) : l;
    nb.getChannelData(0).set(l);
    nb.getChannelData(1).set(r);
  }
  return nb;
}

/* STABLE 1.58：结构编辑后的标记顺延，以及选区剪贴板 */
function shiftMarkersForInsert(posSec, deltaSec){
  if(!markers || markers.length === 0 || deltaSec <= 0) return 0;
  const pos = Math.max(0, posSec);
  let shifted = 0;
  for(const m of markers){
    if(m.time >= pos - 0.0005){
      m.time += deltaSec;
      shifted++;
    }
  }
  if(shifted){
    markers.sort((a, b) => a.time - b.time);
    renderMarkers();
    updateMarkerCount();
    if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
  }
  return shifted;
}

function updateClipboardButtons(){
  if(!pasteClipBtn) return;
  const ready = !!(originalBuffer && clipboardBuffer);
  pasteClipBtn.disabled = !ready;
  pasteClipBtn.title = ready
    ? '在播放头处插入已复制的片段 ' + fmtTimePrecise(clipboardBuffer.duration)
    : '先用 COPY 复制一段选区';
}

function copySelectionToClipboard(){
  if(!originalBuffer || selStart < 0 || selEnd < 0){ showToast('请先在波形上拖选一段', true); return; }
  const s = Math.min(selStart, selEnd);
  const e = Math.max(selStart, selEnd);
  if(e - s < 0.001){ showToast('选区为空', true); return; }
  clipboardBuffer = sliceBuffer(originalBuffer, s, e);
  updateClipboardButtons();
  showToast('已复制选区 ' + fmtTimePrecise(e - s) + '，PASTE 将插入到播放头');
}

async function pasteClipboardAtPlayhead(){
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  if(!clipboardBuffer){ showToast('剪贴板为空，请先 COPY 选区', true); return; }
  stop();
  const pos = Math.min(currentPlayPos(), originalBuffer.duration);
  const fitted = matchChannels(resampleBuffer(clipboardBuffer, originalBuffer.sampleRate),
                              originalBuffer.numberOfChannels);
  const dur = fitted.duration;
  if(dur < 0.001){ showToast('片段为空', true); return; }
  pushEditHistory('粘贴片段 ' + fmtTime(dur));
  let nb;
  if(pos <= 0.001) nb = concatBuffers(fitted, originalBuffer);
  else if(pos >= originalBuffer.duration - 0.001) nb = concatBuffers(originalBuffer, fitted);
  else nb = concatBuffers(concatBuffers(sliceBuffer(originalBuffer, 0, pos), fitted),
                          sliceBuffer(originalBuffer, pos, originalBuffer.duration));
  originalBuffer = nb;
  resetBeatInfo();
  const shifted = shiftMarkersForInsert(pos, dur);
  await afterCrop();
  jumpToTime(Math.min(pos, originalBuffer.duration));
  selStart = Math.min(pos, originalBuffer.duration);
  selEnd = Math.min(originalBuffer.duration, selStart + dur);
  updateSelectionUI();
  if(selEnd - selStart >= 0.02) fitWaveToSelection();
  showToast('已粘贴 ' + fmtTimePrecise(dur) + ' 到 ' + fmtTimePrecise(pos) + (shifted ? '，' + shifted + ' 个标记已顺延' : ''));
}

if(cropCopyBtn) cropCopyBtn.addEventListener('click', e=>{
  e.stopPropagation();
  copySelectionToClipboard();
});
if(pasteClipBtn) pasteClipBtn.addEventListener('click', e=>{
  e.stopPropagation();
  pasteClipboardAtPlayhead();
});
updateClipboardButtons();

insSilBtn.addEventListener('click', async ()=>{
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  const raw = prompt('在播放头后插入几秒静音？', '1');
  if(raw === null) return;
  const sec = parseFloat(raw);
  if(isNaN(sec) || sec <= 0){ showToast('时长无效', true); return; }
  const clamped = Math.min(60, Math.max(0.1, sec));
  stop();
  const pos = Math.min(currentPlayPos(), originalBuffer.duration);
  pushEditHistory('插入静音 ' + clamped.toFixed(1) + 's');
  const sr = originalBuffer.sampleRate;
  const ch = originalBuffer.numberOfChannels;
  const sil = createSilenceBuffer(ch, sr, clamped);
  let nb;
  if(pos <= 0.001) nb = concatBuffers(sil, originalBuffer);
  else if(pos >= originalBuffer.duration - 0.001) nb = concatBuffers(originalBuffer, sil);
  else nb = concatBuffers(concatBuffers(sliceBuffer(originalBuffer, 0, pos), sil),
                          sliceBuffer(originalBuffer, pos, originalBuffer.duration));
  originalBuffer = nb;
    resetBeatInfo();
  const shifted = shiftMarkersForInsert(pos, clamped);
  await afterCrop();
  showToast('已在 ' + fmtTime(pos) + ' 插入 ' + clamped.toFixed(1) + 's 静音' + (shifted ? '，' + shifted + ' 个标记已顺延' : ''));
});

appendBtn.addEventListener('click', ()=>{
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  appendFileInput.click();
});

appendFileInput.addEventListener('change', async e=>{
  const file = e.target.files[0];
  appendFileInput.value = '';
  if(!file) return;
  if(!file.type.startsWith('audio/') && !/\.(mp3|wav|ogg|m4a|flac|aac|webm)$/i.test(file.name)){
    showToast('不支持的文件格式', true); return;
  }
  stop();
  try{
    const ctx = ensureCtx();
    const ab = await file.arrayBuffer();
    const extra = await ctx.decodeAudioData(ab.slice(0));
    const matched = matchChannels(resampleBuffer(extra, originalBuffer.sampleRate),
                                  originalBuffer.numberOfChannels);
    pushEditHistory('追加 ' + (file.name.replace(/\.[^.]+$/, '') || '音频'));
    originalBuffer = concatBuffers(originalBuffer, matched);
        resetBeatInfo();
    await afterCrop();
    showToast('已追加到末尾：' + file.name);
  }catch(err){
    console.error(err);
    showToast('解码失败：' + (err.message || '未知错误'), true);
  }
});

/* ============ STABLE 1.44：叠加混音 ============ */
const mixBtn = $('mixBtn');
const mixFileInput = $('mixFileInput');

// 把 extra 按 offsetSec 叠加到 base 上，level 为 0~1，结果限幅到 [-1, 1]
function mixOverlay(base, extra, offsetSec, level){
  const ctx = ensureCtx();
  const sr = base.sampleRate, ch = base.numberOfChannels;
  const off = Math.max(0, Math.round(offsetSec * sr));
  const total = Math.max(base.length, off + extra.length);
  const nb = ctx.createBuffer(ch, total, sr);
  for(let c = 0; c < ch; c++){
    const d = nb.getChannelData(c), b = base.getChannelData(c), x = extra.getChannelData(c);
    d.set(b, 0);
    for(let i = 0; i < x.length; i++){
      const idx = off + i;
      if(idx < total) d[idx] = Math.max(-1, Math.min(1, d[idx] + x[i] * level));
    }
  }
  return nb;
}

mixBtn.addEventListener('click', ()=>{
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  mixFileInput.click();
});

mixFileInput.addEventListener('change', async e=>{
  const file = e.target.files[0];
  mixFileInput.value = '';
  if(!file) return;
  if(!file.type.startsWith('audio/') && /\.(mp3|wav|ogg|m4a|flac|aac|webm)$/i.test(file.name) === false){
    showToast('不支持的文件格式', true); return;
  }
  const raw = prompt('叠加音量（0~100%）', '100');
  if(raw === null) return;
  let level = parseFloat(raw) / 100;
  if(isNaN(level)){ showToast('音量无效', true); return; }
  level = Math.min(1, Math.max(0, level));
  stop();
  try{
    const ctx = ensureCtx();
    const ab = await file.arrayBuffer();
    const extra = await ctx.decodeAudioData(ab.slice(0));
    const matched = matchChannels(resampleBuffer(extra, originalBuffer.sampleRate),
                                  originalBuffer.numberOfChannels);
    const pos = Math.min(currentPlayPos(), originalBuffer.duration);
    pushEditHistory('叠加 ' + (file.name.replace(/\.[^.]+$/, '') || '音频'));
    originalBuffer = mixOverlay(originalBuffer, matched, pos, level);
        resetBeatInfo();
    await afterCrop();
    showToast('已在 ' + fmtTime(pos) + ' 叠加 ' + file.name);
  }catch(err){
    console.error(err);
    showToast('解码失败：' + (err.message || '未知错误'), true);
  }
});


/* ============ WAVEFORM ============ */
/* 波形峰值缓存：避免缩放/resize 时重复计算全量样本 */
let _wfCacheBuf = null, _wfCacheMixed = null, _wfCachePeaks = null;
const WF_PEAK_BARS = 2048;
function invalidateWaveformCache(){ _wfCacheBuf = null; _wfCacheMixed = null; _wfCachePeaks = null; }
function getWaveformMixed(buf){
  if(_wfCacheBuf === buf && _wfCacheMixed) return _wfCacheMixed;
  const ch0 = buf.getChannelData(0);
  let data;
  if(buf.numberOfChannels > 1){
    const ch1 = buf.getChannelData(1);
    data = new Float32Array(ch0.length);
    for(let i = 0; i < ch0.length; i++) data[i] = (ch0[i] + ch1[i]) * 0.5;
  }else{
    data = ch0;
  }
  _wfCacheBuf = buf;
  _wfCacheMixed = data;
  _wfCachePeaks = null;
  return data;
}
function getWaveformPeaks(buf){
  if(_wfCacheBuf === buf && _wfCachePeaks) return _wfCachePeaks;
  const data = getWaveformMixed(buf);
  const peaks = new Float32Array(WF_PEAK_BARS * 2); // min,max 交替
  const block = Math.max(1, Math.floor(data.length / WF_PEAK_BARS));
  for(let b = 0; b < WF_PEAK_BARS; b++){
    let min = 1, max = -1;
    const start = b * block;
    const end = Math.min(data.length, start + block);
    for(let i = start; i < end; i++){
      const s = data[i];
      if(s < min) min = s;
      if(s > max) max = s;
    }
    peaks[b*2] = min;
    peaks[b*2+1] = max;
  }
  _wfCachePeaks = peaks;
  return peaks;
}

function drawWaveform(){
  if(!originalBuffer) return;
  const buf = bypassToggle.checked ? originalBuffer : processedBuffer;
  const dpr = window.devicePixelRatio || 1;
  const wrap = waveform.parentElement;
  const w = wrap.clientWidth;
  const h = wrap.clientHeight;
  waveform.width = w * dpr;
  waveform.height = h * dpr;
  const ctx2d = waveform.getContext('2d');
  ctx2d.setTransform(dpr,0,0,dpr,0,0);
  ctx2d.clearRect(0,0,w,h);

  const peaks = getWaveformPeaks(buf);
  const totalLen = buf.length;
  const mid = h / 2;
  
  // 缩放：只绘制可见范围
  const visibleStart = Math.floor(waveOffset * totalLen);
  const visibleLen = Math.floor(totalLen / waveZoom);
  const visibleEnd = Math.min(totalLen, visibleStart + visibleLen);
  const peakBlock = Math.max(1, Math.floor(totalLen / WF_PEAK_BARS));
  const peakStart = Math.floor(visibleStart / peakBlock);
  const peakEnd = Math.min(WF_PEAK_BARS, Math.ceil(visibleEnd / peakBlock));
  const peakCount = Math.max(1, peakEnd - peakStart);

  // grid
  ctx2d.strokeStyle = 'rgba(0,255,136,0.07)';
  ctx2d.lineWidth = 1;
  for(let x = 0; x < w; x += 24){
    ctx2d.beginPath(); ctx2d.moveTo(x+0.5,0); ctx2d.lineTo(x+0.5,h); ctx2d.stroke();
  }
  ctx2d.strokeStyle = 'rgba(0,255,136,0.18)';
  ctx2d.beginPath(); ctx2d.moveTo(0,mid+0.5); ctx2d.lineTo(w,mid+0.5); ctx2d.stroke();

  // STABLE 1.18 新增：静音区域标记
  if(silenceRegions && silenceRegions.length > 0){
    ctx2d.fillStyle = 'rgba(255,165,0,0.15)';
    for(const r of silenceRegions){
      const rx1 = (r.start / buf.duration - waveOffset) * waveZoom * w;
      const rx2 = (r.end / buf.duration - waveOffset) * waveZoom * w;
      if(rx2 < 0 || rx1 > w) continue;
      ctx2d.fillRect(Math.max(0, rx1), 0, Math.min(w, rx2) - Math.max(0, rx1), h);
    }
  }

  // 节拍标记（品红色垂直线）
  if(beatPositions && beatPositions.length > 0){
    ctx2d.strokeStyle = 'rgba(255,0,255,0.7)';
    ctx2d.lineWidth = 1;
    for(const t of beatPositions){
      const x = (t / buf.duration - waveOffset) * waveZoom * w;
      if(x < 0 || x > w) continue;
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
  }

  // bars (pixel style) - 从峰值缓存取数据
  const color = bypassToggle.checked ? '#6a8aff' : '#00ff88';
  ctx2d.fillStyle = color;
  const barW = Math.max(1, Math.floor(w / Math.min(w, peakCount)));
  for(let x = 0; x < w; x += barW){
    const peakIdx = peakStart + Math.floor((x / w) * peakCount);
    if(peakIdx >= WF_PEAK_BARS) break;
    const min = peaks[peakIdx*2];
    const max = peaks[peakIdx*2+1];
    const y1 = mid + min * mid * 0.88;
    const y2 = mid + max * mid * 0.88;
    ctx2d.fillRect(x, y1, barW, Math.max(1, y2 - y1));
  }
  if(selStart >= 0 && selEnd >= 0){
    scheduleSelectionStats(Math.min(selStart, selEnd), Math.max(selStart, selEnd));
  }
  renderTimeRuler();
}
window.addEventListener('resize', ()=>{ if(originalBuffer) drawWaveform(); });

/* ============ MARKERS 标记点 ============ */
const markerContainer = $('markerContainer');
function renderMarkers(){
  markerContainer.innerHTML = '';
  if(!originalBuffer) return;
  const dur = originalBuffer.duration;
  markers.forEach((m, idx)=>{
    let pct = (m.time / dur) * 100;
    // 缩放时只显示可见范围内的标记
    if(waveZoom > 1){
      const visibleStart = waveOffset * 100;
      const visibleEnd = visibleStart + (100 / waveZoom);
      if(pct < visibleStart || pct > visibleEnd) return;
      pct = ((pct - visibleStart) * waveZoom);
    }
    const el = document.createElement('div');
    el.className = 'marker';
    el.style.left = pct + '%';
    el.title = m.name + ' (' + fmtTime(m.time) + ') - 双击重命名，拖动调整位置，点击跳转，右键删除';
    el.addEventListener('click', e=>{
      e.stopPropagation();
      if(Date.now() - markerDragGuard < 300) return;   // 刚拖动过，不触发跳转
      if(isPlaying){ stop(true); }
      pausedAt = m.time;
      playhead.style.display = 'block';
      playhead.style.left = timeToViewPct(m.time) + '%';
      showToast('跳转到标记: ' + m.name);
    });
    el.addEventListener('dblclick', e=>{
      e.stopPropagation();
      const nn = prompt('标记名称', m.name);
      if(nn === null) return;
      const trimmed = nn.trim().slice(0, 24);
      if(!trimmed){ showToast('名称不能为空', true); return; }
      m.name = trimmed;
      m.customName = true;
      renderMarkers();
      if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
      showToast('标记已重命名: ' + trimmed);
    });
    el.addEventListener('mousedown', e=>{ e.stopPropagation(); });
    el.addEventListener('touchstart', e=>{ e.stopPropagation(); }, {passive:true});
    el.addEventListener('pointerdown', e=>{
      if(e.pointerType === 'mouse' && e.button !== 0) return;
      e.stopPropagation();
      const startX = e.clientX;
      let dragging = false;
      try{ el.setPointerCapture(e.pointerId); }catch(err){}
      const onMove = ev=>{
        if(!dragging && Math.abs(ev.clientX - startX) < 4) return;
        dragging = true;
        m.time = Math.max(0, Math.min(dur, posToTime(ev.clientX)));
        // 拖动过程中只挪箭头，避免整块重建导致触屏丢失指针
        el.style.left = Math.max(-2, Math.min(102, timeToViewPct(m.time))) + '%';
      };
      const onUp = ()=>{
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        if(dragging){
          markerDragGuard = Date.now();
          markers.sort((a,b)=>a.time - b.time);
          renderMarkers();
          if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
          showToast('标记已移动到 ' + fmtTime(m.time));
        }
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });
    el.addEventListener('contextmenu', e=>{
      e.preventDefault();
      e.stopPropagation();
      if(confirm('删除标记 "' + m.name + '" ?')){
        markers.splice(idx, 1);
        renderMarkers();
        updateMarkerCount();
        if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
        showToast('标记已删除');
      }
    });
    const label = document.createElement('div');
    label.className = 'marker-label';
    label.textContent = m.name;
    el.appendChild(label);
    markerContainer.appendChild(el);
  });
}
function csvEscape(v){
  const s = String(v == null ? '' : v);
  return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
function parseCsvLine(line){
  const out = []; let cur = '', quoted = false;
  for(let i = 0; i < line.length; i++){
    const ch = line[i];
    if(quoted){
      if(ch === '"'){
        if(line[i + 1] === '"'){ cur += '"'; i++; }
        else quoted = false;
      }else cur += ch;
    }else if(ch === '"'){ quoted = true; }
    else if(ch === ','){ out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}
function nextMarkerName(){
  const used = new Set((markers || []).map(m => String(m.name || '')));
  let n = 1;
  while(used.has('M' + n)) n++;
  return 'M' + n;
}
function addMarker(time, name, customName){
  const m = {time: time, name: name || nextMarkerName(), customName: !!customName};
  markers.push(m);
  markers.sort((a,b)=>a.time - b.time);
  renderMarkers();
  updateMarkerCount();
  updateExportHint();
  if(markerListModal && !markerListModal.classList.contains('hidden')) renderMarkerList();
  return m;
}
// 双击波形添加标记
waveformWrap.addEventListener('dblclick', e=>{
  if(!originalBuffer) return;
  const t = posToTime(e.clientX);
  const autoName = nextMarkerName();
  const name = prompt('标记点名称（留空自动命名）:', autoName);
  if(name === null) return;
  const trimmed = (name || '').trim().slice(0, 24);
  const newMarker = addMarker(t, trimmed || autoName, !!trimmed && trimmed !== autoName);
  showToast('已添加标记: ' + newMarker.name);
});
// 缩放后重新渲染标记
const _origUpdateZoom = updateZoom;
updateZoom = function(){
  _origUpdateZoom();
  renderMarkers();
  if(selStart >= 0 && selEnd >= 0) updateSelectionUI();
  if(originalBuffer && !isPlaying && playhead.style.display === 'block'){
    playhead.style.left = timeToViewPct(pausedAt) + '%';
  }
};

/* ============ STABLE 1.52：时间刻度定位 ============ */
let rulerScrubbing = false, rulerScrubWasPlaying = false;
function setPlayheadTime(t){
  if(!originalBuffer) return;
  const dur = originalBuffer.duration;
  pausedAt = Math.max(0, Math.min(dur, t));
  playhead.style.display = 'block';
  playhead.style.left = timeToViewPct(pausedAt) + '%';
}
function endRulerScrub(resume){
  if(!rulerScrubbing) return;
  rulerScrubbing = false;
  const was = rulerScrubWasPlaying;
  rulerScrubWasPlaying = false;
  if(resume && was) play();
}
if(timeRuler){
  timeRuler.addEventListener('pointerdown', e=>{
    if(!originalBuffer) return;
    if(isRecording){ showToast('录制中不能拖动时间刻度', true); return; }
    e.preventDefault();
    rulerScrubbing = true;
    rulerScrubWasPlaying = isPlaying;
    if(isPlaying) stop(true, false);
    try{ timeRuler.setPointerCapture(e.pointerId); }catch(err){}
    setPlayheadTime(posToTime(e.clientX));
  });
  timeRuler.addEventListener('pointermove', e=>{
    if(!rulerScrubbing) return;
    setPlayheadTime(posToTime(e.clientX));
  });
  timeRuler.addEventListener('pointerup', ()=> endRulerScrub(true));
  timeRuler.addEventListener('pointercancel', ()=> endRulerScrub(false));
}

/* ============ EXPORT WAV ============ */
function writeStr(view, offset, str){
  for(let i = 0; i < str.length; i++) view.setUint8(offset+i, str.charCodeAt(i));
}

/* STABLE 1.63：WAV LIST/INFO 标签、cue/adtl 标记点 */
function buildRiffChunk(id, body){
  const size = body.length;
  const out = new Uint8Array(8 + size + (size & 1));
  const view = new DataView(out.buffer);
  writeStr(view, 0, id);
  view.setUint32(4, size, true);
  out.set(body, 8);
  return out;
}

function buildWavInfoChunk(tags){
  if(!tags) return new Uint8Array(0);
  const parts = [];
  const addText = (id, value)=>{
    const text = String(value == null ? '' : value).replace(/\0/g, '').trim();
    if(!text) return;
    const bytes = new TextEncoder().encode(text);
    const body = new Uint8Array(bytes.length + 1);
    body.set(bytes);
    parts.push(buildRiffChunk(id, body));
  };
  addText('INAM', tags.title);
  addText('IART', tags.artist);
  addText('IPRD', tags.album);
  addText('ICRD', tags.year);
  addText('IGNR', tags.genre);
  addText('ISFT', 'BIT AUDIO WORKSTATION');
  if(!parts.length) return new Uint8Array(0);
  const total = parts.reduce((sum, p)=>sum + p.length, 4);
  const body = new Uint8Array(total);
  body.set(new TextEncoder().encode('INFO'), 0);
  let off = 4;
  parts.forEach(p=>{ body.set(p, off); off += p.length; });
  return buildRiffChunk('LIST', body);
}

function buildWavCueChunks(cues, sampleRate, totalFrames){
  if(!Array.isArray(cues) || !cues.length || !sampleRate || !totalFrames) return [];
  const valid = cues
    .map(c=>({time: Number(c && c.time), name: String((c && c.name) || '').replace(/\0/g, '').slice(0, 64)}))
    .filter(c=>Number.isFinite(c.time) && c.time >= 0)
    .map(c=>({time: c.time, name: c.name, frame: Math.max(0, Math.min(totalFrames - 1, Math.round(c.time * sampleRate)))}));
  if(!valid.length) return [];
  const cueBody = new Uint8Array(4 + valid.length * 24);
  const cueView = new DataView(cueBody.buffer);
  cueView.setUint32(0, valid.length, true);
  valid.forEach((c, i)=>{
    const o = 4 + i * 24;
    cueView.setUint32(o, i + 1, true);
    cueView.setUint32(o + 4, c.frame, true);
    writeStr(cueView, o + 8, 'data');
    cueView.setUint32(o + 12, 0, true);
    cueView.setUint32(o + 16, 0, true);
    cueView.setUint32(o + 20, c.frame, true);
  });
  const chunks = [buildRiffChunk('cue ', cueBody)];
  const labelChunks = [];
  valid.forEach((c, i)=>{
    if(!c.name) return;
    const bytes = new TextEncoder().encode(c.name);
    const body = new Uint8Array(4 + bytes.length + 1);
    const view = new DataView(body.buffer);
    view.setUint32(0, i + 1, true);
    body.set(bytes, 4);
    labelChunks.push(buildRiffChunk('labl', body));
  });
  if(labelChunks.length){
    const total = labelChunks.reduce((sum, p)=>sum + p.length, 4);
    const body = new Uint8Array(total);
    body.set(new TextEncoder().encode('adtl'), 0);
    let off = 4;
    labelChunks.forEach(p=>{ body.set(p, off); off += p.length; });
    chunks.push(buildRiffChunk('LIST', body));
  }
  return chunks;
}

function encodeWav(buffer, bitDepth = 16, dither = false, options = {}){
  const numCh = buffer.numberOfChannels;
  const sr = buffer.sampleRate;
  const len = buffer.length;
  const isFloat = bitDepth === 32;
  const useDither = !!dither && !isFloat;
  const bps = isFloat ? 32 : (bitDepth === 24 ? 24 : 16);
  const blockAlign = numCh * bps / 8;
  const dataSize = len * blockAlign;
  const dataPad = dataSize & 1;
  const infoChunk = buildWavInfoChunk(options.tags || null);
  const cueChunks = buildWavCueChunks(options.cues || [], sr, len);
  const extraSize = infoChunk.length + cueChunks.reduce((sum, c)=>sum + c.length, 0);
  const ab = new ArrayBuffer(44 + dataSize + dataPad + extraSize);
  const view = new DataView(ab);

  writeStr(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataSize + dataPad + extraSize, true);
  writeStr(view, 8, 'WAVE');
  writeStr(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, isFloat ? 3 : 1, true);
  view.setUint16(22, numCh, true);
  view.setUint32(24, sr, true);
  view.setUint32(28, sr * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bps, true);
  writeStr(view, 36, 'data');
  view.setUint32(40, dataSize, true);

  const channels = [];
  for(let c = 0; c < numCh; c++) channels.push(buffer.getChannelData(c));

  if(isFloat){
    // 32-bit IEEE float 小端写入，适合继续在 DAW 里处理
    const f32 = new Float32Array(len * numCh);
    let k = 0;
    for(let i = 0; i < len; i++){
      for(let c = 0; c < numCh; c++){
        const v = channels[c][i];
        f32[k++] = v > 1 ? 1 : v < -1 ? -1 : v;
      }
    }
    new Float32Array(ab, 44, len * numCh).set(f32);
  }else if(bps === 16){
    // Int16 批量写入，性能和取整都更稳
    const i16 = new Int16Array(len * numCh);
    for(let i = 0; i < len; i++){
      for(let c = 0; c < numCh; c++){
        let v = channels[c][i];
        v = v > 1 ? 1 : v < -1 ? -1 : v;
        const noise = useDither ? (Math.random() - Math.random()) : 0;
        const q = Math.max(-32768, Math.min(32767, Math.round(v * 32767 + noise)));
        i16[i * numCh + c] = q;
      }
    }
    new Int16Array(ab, 44, len * numCh).set(i16);
  }else{
    // 24-bit PCM 小端写入：每声道 3 字节
    const bytes = new Uint8Array(ab, 44, dataSize);
    let off = 0;
    for(let i = 0; i < len; i++){
      for(let c = 0; c < numCh; c++){
        let v = channels[c][i];
        v = v > 1 ? 1 : v < -1 ? -1 : v;
        const noise = useDither ? (Math.random() - Math.random()) : 0;
        let q = Math.max(-8388608, Math.min(8388607, Math.round(v * 8388607 + noise)));
        if(q < 0) q += 0x1000000;
        bytes[off++] = q & 255;
        bytes[off++] = (q >> 8) & 255;
        bytes[off++] = (q >> 16) & 255;
      }
    }
  }
  let extraOff = 44 + dataSize + dataPad;
  if(infoChunk.length){
    new Uint8Array(ab, extraOff, infoChunk.length).set(infoChunk);
    extraOff += infoChunk.length;
  }
  cueChunks.forEach(chunk=>{
    new Uint8Array(ab, extraOff, chunk.length).set(chunk);
    extraOff += chunk.length;
  });
  return new Blob([ab], {type: 'audio/wav'});
}

/* ============ STABLE 1.36：ID3v2.3 标签 ============ */
const ID3_STORAGE_KEY = 'bitAudioId3Tags';

function readId3Tags(){
  const val = id => { const el = $(id); return el ? el.value.trim() : ''; };
  return {
    title: val('id3Title') || sanitizeFilename(currentFileName),
    artist: val('id3Artist'),
    album: val('id3Album'),
    year: val('id3Year'),
    genre: val('id3Genre')
  };
}

/* 字符串转 UTF-16LE 字节（保证中文正确写入标签） */
function utf16leBytes(str){
  const out = new Uint8Array(str.length * 2);
  for(let i = 0; i < str.length; i++){
    const code = str.charCodeAt(i);
    out[i*2] = code & 0xFF;
    out[i*2+1] = (code >> 8) & 0xFF;
  }
  return out;
}

/* 组装单个 ID3v2.3 文本帧：帧头 10 字节 + 编码位 + BOM + 文本 */
function buildId3Frame(frameId, text){
  if(!text) return null;
  const body = utf16leBytes(text);
  const payload = new Uint8Array(3 + body.length);
  payload[0] = 0x01;   // UTF-16 with BOM
  payload[1] = 0xFF; payload[2] = 0xFE;  // little-endian BOM
  payload.set(body, 3);
  return buildId3RawFrame(frameId, payload);
}

/* 组装任意 payload 的 ID3v2.3 帧（CHAP / CTOC / APIC 用） */
function buildId3RawFrame(frameId, payload){
  const frame = new Uint8Array(10 + payload.length);
  for(let i = 0; i < 4; i++) frame[i] = frameId.charCodeAt(i);
  const size = payload.length;  // v2.3 用普通 32 位大端
  frame[4] = (size >>> 24) & 0xFF;
  frame[5] = (size >>> 16) & 0xFF;
  frame[6] = (size >>> 8) & 0xFF;
  frame[7] = size & 0xFF;
  frame[8] = 0; frame[9] = 0;
  frame.set(payload, 10);
  return frame;
}

/* syncsafe 长度编码（ID3 头部的 4 字节，每字节最高位恒为 0） */
function toSyncSafe(n){
  return [(n >>> 21) & 0x7F, (n >>> 14) & 0x7F, (n >>> 7) & 0x7F, n & 0x7F];
}

/* 章节点整理：排序、去掉零长度、最多 255 个（CTOC 的条目数只有一个字节能装） */
function normalizeChapterPoints(points, duration){
  const list = (Array.isArray(points) ? points : [])
    .filter(p => p && Number.isFinite(p.time) && p.time >= 0)
    .map(p => ({time: Math.max(0, Number(p.time)), name: cleanMarkerName(p.name) || 'CHAPTER'}))
    .sort((a, b) => a.time - b.time);
  const out = [];
  for(let i = 0; i < list.length && out.length < 255; i++){
    const start = list[i].time;
    const next = i + 1 < list.length ? list[i + 1].time : (Number.isFinite(duration) ? duration : start + 0.1);
    if(next - start <= 0.005) continue;
    out.push({time: start, end: next, name: list[i].name.slice(0, 64)});
  }
  return out;
}

/* ID3v2.3 CHAP + CTOC：章节名用 TIT2 子帧，时间单位毫秒 */
function buildId3ChapterFrames(points, duration, tagTitle){
  const list = normalizeChapterPoints(points, duration);
  if(!list.length) return [];
  const frames = [];
  const ids = [];
  list.forEach((ch, i) => {
    const id = 'ch' + String(i + 1).padStart(3, '0');
    ids.push(id);
    const idBytes = new TextEncoder().encode(id);
    const titleFrame = buildId3Frame('TIT2', ch.name || ('章节 ' + (i + 1)));
    const payload = new Uint8Array(idBytes.length + 1 + 16 + (titleFrame ? titleFrame.length : 0));
    payload.set(idBytes, 0);
    payload[idBytes.length] = 0;
    const view = new DataView(payload.buffer);
    const p = idBytes.length + 1;
    view.setUint32(p, Math.max(0, Math.round(ch.time * 1000)), false);
    view.setUint32(p + 4, Math.max(0, Math.round(ch.end * 1000)), false);
    view.setUint32(p + 8, 0xFFFFFFFF, false);  // 文件内字节偏移未知
    view.setUint32(p + 12, 0xFFFFFFFF, false);
    if(titleFrame) payload.set(titleFrame, p + 16);
    frames.push(buildId3RawFrame('CHAP', payload));
  });
  const tocId = new TextEncoder().encode('toc');
  const childBytes = ids.reduce((sum, id) => sum + id.length + 1, 0);
  const titleFrame = buildId3Frame('TIT2', '章节');
  const payload = new Uint8Array(tocId.length + 1 + 1 + 1 + childBytes + (titleFrame ? titleFrame.length : 0));
  let p = 0;
  payload.set(tocId, p); p += tocId.length;
  payload[p++] = 0;
  payload[p++] = 0x03;              // top-level + ordered
  payload[p++] = ids.length & 0xFF; // 最多 255
  for(const id of ids){
    const b = new TextEncoder().encode(id);
    payload.set(b, p); p += b.length;
    payload[p++] = 0;
  }
  if(titleFrame) payload.set(titleFrame, p);
  frames.push(buildId3RawFrame('CTOC', payload));
  return frames;
}

/* ID3v2.3 APIC：编码位 + MIME + 图片类型 + 描述 + 图片数据 */
function buildId3ApicFrame(cover){
  if(!cover || !cover.bytes || !cover.bytes.length) return null;
  const mime = /^image\//i.test(cover.mime || '') ? cover.mime : 'image/jpeg';
  const mimeBytes = new TextEncoder().encode(mime);
  const desc = new Uint8Array(0);
  const image = cover.bytes instanceof Uint8Array ? cover.bytes : new Uint8Array(cover.bytes);
  const payload = new Uint8Array(1 + mimeBytes.length + 1 + 1 + desc.length + 1 + image.length);
  let p = 0;
  payload[p++] = 0x00;               // ISO-8859-1，MIME 和空描述都用它
  payload.set(mimeBytes, p); p += mimeBytes.length;
  payload[p++] = 0x00;
  payload[p++] = 0x03;               // front cover
  payload[p++] = 0x00;               // 空描述终止符
  payload.set(image, p);
  return buildId3RawFrame('APIC', payload);
}

/* 生成完整的 ID3v2.3 标签块，没有任何字段时返回 null */
function buildId3v2Tag(tags, options = {}){
  const safeTags = tags || {};
  const year = /^\d{4}$/.test(safeTags.year || '') ? safeTags.year : '';
  const frames = [
    buildId3Frame('TIT2', safeTags.title),
    buildId3Frame('TPE1', safeTags.artist),
    buildId3Frame('TALB', safeTags.album),
    buildId3Frame('TYER', year),
    buildId3Frame('TRCK', safeTags.track),
    buildId3Frame('TCON', safeTags.genre)
  ].filter(Boolean);
  const coverFrame = options.cover ? buildId3ApicFrame(options.cover) : null;
  if(coverFrame) frames.push(coverFrame);
  const chapterFrames = options.chapters && options.chapters.length
    ? buildId3ChapterFrames(options.chapters, options.duration, safeTags.title)
    : [];
  if(chapterFrames.length) frames.push(...chapterFrames);
  if(!frames.length) return null;
  const bodyLen = frames.reduce((sum, f) => sum + f.length, 0);
  const header = new Uint8Array(10);
  header[0] = 0x49; header[1] = 0x44; header[2] = 0x33;  // "ID3"
  header[3] = 0x03; header[4] = 0x00;                     // v2.3.0
  header[5] = 0x00;                                       // flags
  const ss = toSyncSafe(bodyLen);
  header[6] = ss[0]; header[7] = ss[1]; header[8] = ss[2]; header[9] = ss[3];
  const tag = new Uint8Array(10 + bodyLen);
  tag.set(header, 0);
  let offset = 10;
  for(const f of frames){ tag.set(f, offset); offset += f.length; }
  return tag;
}

function saveId3Tags(){
  try{
    const data = {
      title: $('id3Title') ? $('id3Title').value : '',
      artist: $('id3Artist') ? $('id3Artist').value : '',
      album: $('id3Album') ? $('id3Album').value : '',
      year: $('id3Year') ? $('id3Year').value : '',
      genre: $('id3Genre') ? $('id3Genre').value : ''
    };
    localStorage.setItem(ID3_STORAGE_KEY, JSON.stringify(data));
  }catch(e){ /* 隐私模式下存储不可用时静默跳过 */ }
}

function restoreId3Tags(){
  try{
    const raw = localStorage.getItem(ID3_STORAGE_KEY);
    if(!raw) return;
    const data = JSON.parse(raw);
    if(data.title && $('id3Title')) $('id3Title').value = data.title;
    if(data.artist && $('id3Artist')) $('id3Artist').value = data.artist;
    if(data.album && $('id3Album')) $('id3Album').value = data.album;
    if(data.year && $('id3Year')) $('id3Year').value = data.year;
    if(data.genre && $('id3Genre')) $('id3Genre').value = data.genre;
  }catch(e){ /* 数据损坏时按空标签处理 */ }
}

/* STABLE 1.37：读取 MP3 内嵌的 ID3v2 标签 */
function id3DecodeText(payload){
  if(!payload || payload.length < 1) return '';
  const enc = payload[0];
  const body = payload.subarray(1);
  if(enc === 0){
    return new TextDecoder('iso-8859-1').decode(body).replace(/\0[\s\S]*$/, '').trim();
  }
  if(enc === 1 || enc === 2){
    let s = '';
    for(let i = 0; i + 1 < body.length; i += 2) s += String.fromCharCode(body[i] | (body[i+1] << 8));
    return s.replace(/^\uFEFF/, '').replace(/\0[\s\S]*$/, '').trim();
  }
  return new TextDecoder('utf-8').decode(body).replace(/\0[\s\S]*$/, '').trim();
}

/* STABLE 1.73：解析 MP3 章节（CHAP）与内嵌封面（APIC） */
function parseId3ChapFrame(payload, major){
  if(!payload || payload.length < 22) return null;
  let p = 0;
  while(p < payload.length && payload[p] !== 0) p++;
  if(p + 17 > payload.length) return null;
  p++;  // 跳过元素 ID 的终止符
  const view = new DataView(payload.buffer, payload.byteOffset + p, 16);
  const start = view.getUint32(0, false);
  if(start === 0xFFFFFFFF || start > 86400000) return null;
  p += 16;
  let name = '';
  const hdrLen = major === 2 ? 6 : 10;
  while(p + hdrLen <= payload.length){
    const sid = String.fromCharCode.apply(null, payload.subarray(p, p + (major === 2 ? 3 : 4)));
    if(!/^[A-Z0-9]{3,4}$/.test(sid)) break;
    let fsize;
    if(major === 2){
      fsize = (payload[p+3] << 16) | (payload[p+4] << 8) | payload[p+5];
    }else if(major === 4){
      fsize = ((payload[p+4] & 0x7f) << 21) | ((payload[p+5] & 0x7f) << 14) | ((payload[p+6] & 0x7f) << 7) | (payload[p+7] & 0x7f);
    }else{
      fsize = (payload[p+4] << 24) | (payload[p+5] << 16) | (payload[p+6] << 8) | payload[p+7];
    }
    if(fsize <= 0 || p + hdrLen + fsize > payload.length) break;
    const sub = payload.subarray(p + hdrLen, p + hdrLen + fsize);
    if(sid === 'TIT2' || sid === 'TT2') name = id3DecodeText(sub);
    p += hdrLen + fsize;
  }
  return {time: start / 1000, name: cleanMarkerName(name) || 'CHAPTER'};
}

function parseId3PictureFrame(payload){
  if(!payload || payload.length < 6) return null;
  const enc = payload[0];
  let p = 1;
  while(p < payload.length && payload[p] !== 0) p++;
  if(p + 2 >= payload.length) return null;
  const mime = String.fromCharCode.apply(null, payload.subarray(1, p)).trim() || 'image/jpeg';
  p++;  // MIME 终止符
  const picType = payload[p++];
  if(enc === 1 || enc === 2){
    while(p + 1 < payload.length && !(payload[p] === 0 && payload[p+1] === 0)) p += 2;
    p += 2;
  }else{
    while(p < payload.length && payload[p] !== 0) p++;
    p++;
  }
  if(p >= payload.length) return null;
  const bytes = new Uint8Array(payload.subarray(p));
  if(bytes.length < 10) return null;
  return {mime: mime, bytes: bytes, name: '内嵌封面', picType: picType};
}

function readId3v2FromBuffer(buffer){
  try{
    const u = new Uint8Array(buffer);
    if(u.length < 10 || u[0] !== 0x49 || u[1] !== 0x44 || u[2] !== 0x33) return null;
    const major = u[3];
    if(major < 2 || major > 4) return null;
    const flags = u[5];
    const size = ((u[6] & 0x7f) << 21) | ((u[7] & 0x7f) << 14) | ((u[8] & 0x7f) << 7) | (u[9] & 0x7f);
    let body = u.subarray(10, Math.min(10 + size, u.length));
    if(flags & 0x80){
      const out = new Uint8Array(body.length);
      let n = 0;
      for(let i = 0; i < body.length; i++){
        out[n++] = body[i];
        if(body[i] === 0xFF && body[i+1] === 0x00) i++;
      }
      body = out.subarray(0, n);
    }
    let p = 0;
    if((flags & 0x40) && major >= 3){
      if(major === 4){
        const ext = ((body[0] & 0x7f) << 21) | ((body[1] & 0x7f) << 14) | ((body[2] & 0x7f) << 7) | (body[3] & 0x7f);
        p = ext > 0 ? ext : 6;
      }else{
        const ext = (body[0] << 24) | (body[1] << 16) | (body[2] << 8) | body[3];
        p = ext + 4;
      }
    }
    const found = { title:'', artist:'', album:'', year:'', genre:'', track:'', chapters: [], cover: null };
    const idLen = major === 2 ? 3 : 4;
    while(p + idLen + (major === 2 ? 3 : 6) <= body.length){
      const id = String.fromCharCode.apply(null, body.subarray(p, p + idLen));
      if(!/^[A-Z0-9]{3,4}$/.test(id)) break;
      let fsize, hdr;
      if(major === 2){
        fsize = (body[p+3] << 16) | (body[p+4] << 8) | body[p+5];
        hdr = 6;
      }else if(major === 4){
        fsize = ((body[p+4] & 0x7f) << 21) | ((body[p+5] & 0x7f) << 14) | ((body[p+6] & 0x7f) << 7) | (body[p+7] & 0x7f);
        hdr = 10;
      }else{
        fsize = (body[p+4] << 24) | (body[p+5] << 16) | (body[p+6] << 8) | body[p+7];
        hdr = 10;
      }
      if(fsize <= 0) break;
      const payload = body.subarray(p + hdr, Math.min(p + hdr + fsize, body.length));
      if(id === 'TIT2' || id === 'TT2') found.title = id3DecodeText(payload);
      else if(id === 'TPE1' || id === 'TP1') found.artist = id3DecodeText(payload);
      else if(id === 'TALB' || id === 'TAL') found.album = id3DecodeText(payload);
      else if(id === 'TYER' || id === 'TYE') found.year = id3DecodeText(payload);
      else if(id === 'TDRC') found.year = id3DecodeText(payload).slice(0, 4);
      else if(id === 'TRCK' || id === 'TRK') found.track = id3DecodeText(payload);
      else if(id === 'TCON' || id === 'TCO') found.genre = id3DecodeText(payload);
      else if(id === 'CHAP' && major >= 3){
        const ch = parseId3ChapFrame(payload, major);
        if(ch) found.chapters.push(ch);
      }
      else if(id === 'APIC' && major >= 3){
        const pic = parseId3PictureFrame(payload);
        if(pic) found.cover = pic;
      }
      p += hdr + fsize;
    }
    found.chapters.sort((a, b) => a.time - b.time);
    if(!found.title && !found.artist && !found.album && !found.year && !found.genre && !found.chapters.length && !found.cover) return null;
    if(!/^\d{4}$/.test(found.year)) found.year = '';
    return found;
  }catch(e){
    return null;
  }
}

/* STABLE 1.63：读取 WAV 的 LIST/INFO 标签与 cue/adtl 标记点 */
function decodeRiffText(bytes){
  let end = bytes.length;
  for(let i = 0; i < bytes.length; i++){
    if(bytes[i] === 0){ end = i; break; }
  }
  const body = bytes.subarray(0, end);
  try{
    return new TextDecoder('utf-8', {fatal: true}).decode(body).trim();
  }catch(e){
    return new TextDecoder('iso-8859-1').decode(body).trim();
  }
}

function readWavInfoFromBuffer(buffer){
  try{
    const u = new Uint8Array(buffer);
    if(u.length < 12 || u[0] !== 0x52 || u[1] !== 0x49 || u[2] !== 0x46 || u[3] !== 0x46) return null;
    if(u[8] !== 0x57 || u[9] !== 0x41 || u[10] !== 0x56 || u[11] !== 0x45) return null;
    const tags = {};
    let id3Tags = null;
    let p = 12;
    while(p + 8 <= u.length){
      const id = String.fromCharCode(u[p], u[p+1], u[p+2], u[p+3]);
      const size = (u[p+4] | (u[p+5] << 8) | (u[p+6] << 16) | (u[p+7] << 24)) >>> 0;
      const dataStart = p + 8;
      if(dataStart + size > u.length) break;
      if(id === 'LIST' && size >= 4){
        const listType = String.fromCharCode(u[dataStart], u[dataStart+1], u[dataStart+2], u[dataStart+3]);
        if(listType === 'INFO'){
          let q = dataStart + 4;
          const end = dataStart + size;
          while(q + 8 <= end){
            const sid = String.fromCharCode(u[q], u[q+1], u[q+2], u[q+3]);
            const ssize = (u[q+4] | (u[q+5] << 8) | (u[q+6] << 16) | (u[q+7] << 24)) >>> 0;
            const sdata = q + 8;
            if(sdata + ssize > end) break;
            const text = decodeRiffText(u.subarray(sdata, sdata + ssize));
            if(sid === 'INAM') tags.title = text;
            else if(sid === 'IART') tags.artist = text;
            else if(sid === 'IPRD') tags.album = text;
            else if(sid === 'ICRD') tags.year = text.slice(0, 4);
            else if(sid === 'IGNR') tags.genre = text;
            q += 8 + ssize + (ssize & 1);
          }
        }
      }else if(id === 'id3 ' && size > 0){
        const fromChunk = readId3v2FromBuffer(buffer.slice(dataStart, dataStart + size));
        if(fromChunk) id3Tags = fromChunk;
      }
      p += 8 + size + (size & 1);
    }
    if(id3Tags) Object.assign(tags, id3Tags);
    if(!tags.title && !tags.artist && !tags.album && !tags.year && !tags.genre) return null;
    if(!/^\d{4}$/.test(tags.year || '')) tags.year = '';
    return tags;
  }catch(e){
    return null;
  }
}

function readWavCuePointsFromBuffer(buffer){
  try{
    const u = new Uint8Array(buffer);
    if(u.length < 12 || u[0] !== 0x52 || u[1] !== 0x49 || u[2] !== 0x46 || u[3] !== 0x46) return null;
    let p = 12, sampleRate = 0, cueData = null;
    const labels = {};
    while(p + 8 <= u.length){
      const id = String.fromCharCode(u[p], u[p+1], u[p+2], u[p+3]);
      const size = (u[p+4] | (u[p+5] << 8) | (u[p+6] << 16) | (u[p+7] << 24)) >>> 0;
      const dataStart = p + 8;
      if(dataStart + size > u.length) break;
      if(id === 'fmt ' && size >= 16){
        sampleRate = (u[dataStart+4] | (u[dataStart+5] << 8) | (u[dataStart+6] << 16) | (u[dataStart+7] << 24)) >>> 0;
      }else if(id === 'cue ' && size >= 4){
        cueData = u.subarray(dataStart, dataStart + size);
      }else if(id === 'LIST' && size >= 4){
        const listType = String.fromCharCode(u[dataStart], u[dataStart+1], u[dataStart+2], u[dataStart+3]);
        if(listType === 'adtl'){
          let q = dataStart + 4;
          const end = dataStart + size;
          while(q + 8 <= end){
            const sid = String.fromCharCode(u[q], u[q+1], u[q+2], u[q+3]);
            const ssize = (u[q+4] | (u[q+5] << 8) | (u[q+6] << 16) | (u[q+7] << 24)) >>> 0;
            const sdata = q + 8;
            if(sdata + ssize > end) break;
            if(sid === 'labl' && ssize >= 5){
              const cueId = (u[sdata] | (u[sdata+1] << 8) | (u[sdata+2] << 16) | (u[sdata+3] << 24)) >>> 0;
              labels[cueId] = decodeRiffText(u.subarray(sdata + 4, sdata + ssize));
            }
            q += 8 + ssize + (ssize & 1);
          }
        }
      }
      p += 8 + size + (size & 1);
    }
    if(!sampleRate || !cueData || cueData.length < 4) return null;
    const view = new DataView(cueData.buffer, cueData.byteOffset, cueData.byteLength);
    const count = Math.min(view.getUint32(0, true), 512);
    const cues = [];
    for(let i = 0; i < count; i++){
      const o = 4 + i * 24;
      if(o + 24 > cueData.length) break;
      const cueId = view.getUint32(o, true);
      const frame = view.getUint32(o + 20, true) || view.getUint32(o + 4, true);
      cues.push({time: frame / sampleRate, name: labels[cueId] || ('M' + (i + 1))});
    }
    return cues.length ? cues : null;
  }catch(e){
    return null;
  }
}

/* 把读到的标签回填到导出面板，缺失字段一并清空，避免带上上一首歌的信息 */
function applyEmbeddedTags(tags){
  const map = [['id3Title','title'],['id3Artist','artist'],['id3Album','album'],['id3Year','year'],['id3Genre','genre']];
  for(const [id, key] of map){
    const el = $(id);
    if(!el) continue;
    let v = tags[key] || '';
    if(v.length > el.maxLength) v = v.slice(0, el.maxLength);
    el.value = v;
  }
  saveId3Tags();
}

/* 非 MP3 格式时标签区置灰，避免误解 */
function updateId3Availability(){
  const row = $('id3Row');
  if(row){
    if(exportFormat === 'mp3' || exportFormat === 'wav') row.classList.remove('disabled');
    else row.classList.add('disabled');
  }
  const cover = $('coverRow');
  if(cover) cover.classList.toggle('hidden', exportFormat !== 'mp3');
  const chapter = $('chapterToggleWrap');
  if(chapter) chapter.classList.toggle('hidden', exportFormat !== 'mp3');
}

/* STABLE 1.73：MP3 内嵌封面 */
const COVER_MAX_BYTES = 2 * 1024 * 1024;
let coverArt = null;        // {mime, bytes, name}
let coverArtUrl = null;
const coverRow = $('coverRow');
const coverPickBtn = $('coverPickBtn');
const coverClearBtn = $('coverClearBtn');
const coverInput = $('coverInput');
const coverThumb = $('coverThumb');
const coverName = $('coverName');

function updateCoverUI(){
  if(!coverName) return;
  const has = !!(coverArt && coverArt.bytes && coverArt.bytes.length);
  if(coverName) coverName.textContent = has ? coverArt.name : '未选择';
  if(coverThumb) coverThumb.classList.toggle('hidden', !has);
  if(coverClearBtn) coverClearBtn.classList.toggle('hidden', !has);
  if(coverPickBtn) coverPickBtn.textContent = has ? '更换图片' : '选择图片';
}
function setCoverArt(mime, bytes, name){
  if(coverArtUrl){ try{ URL.revokeObjectURL(coverArtUrl); }catch(e){} coverArtUrl = null; }
  const safeMime = (mime === 'image/jpg') ? 'image/jpeg' : mime;
  coverArt = {mime: safeMime, bytes: bytes, name: name || '封面'};
  try{
    coverArtUrl = URL.createObjectURL(new Blob([bytes], {type: safeMime}));
    if(coverThumb) coverThumb.src = coverArtUrl;
  }catch(e){ coverArtUrl = null; }
  updateCoverUI();
}
function clearCoverArt(){
  if(coverArtUrl){ try{ URL.revokeObjectURL(coverArtUrl); }catch(e){} coverArtUrl = null; }
  coverArt = null;
  if(coverThumb){ coverThumb.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'; }
  updateCoverUI();
}
function getCoverForExport(){
  return coverArt ? {mime: coverArt.mime, bytes: coverArt.bytes} : null;
}
function applyEmbeddedCover(cover){
  if(!cover || !cover.bytes || !cover.bytes.length) return false;
  const mime = /^image\//i.test(cover.mime || '') ? cover.mime : 'image/jpeg';
  setCoverArt(mime, cover.bytes, cover.name || '内嵌封面');
  return true;
}
async function applyCoverFile(file){
  if(!file) return;
  if(file.size > COVER_MAX_BYTES){ showToast('封面图片不能超过 2MB', true); return; }
  let mime = file.type || '';
  if(!/^image\/(png|jpeg)$/.test(mime)){
    mime = /\.png$/i.test(file.name) ? 'image/png' : (/\.(jpg|jpeg)$/i.test(file.name) ? 'image/jpeg' : '');
  }
  if(!mime){ showToast('封面只支持 PNG 或 JPEG', true); return; }
  try{
    const bytes = new Uint8Array(await file.arrayBuffer());
    const isPng = bytes.length > 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47;
    const isJpg = bytes.length > 3 && bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF;
    if(!isPng && !isJpg){ showToast('图片文件内容不是有效的 PNG / JPEG', true); return; }
    setCoverArt(isPng ? 'image/png' : 'image/jpeg', bytes, file.name);
    showToast('封面已载入：' + file.name);
  }catch(e){
    showToast('读取封面失败: ' + (e.message || '未知错误'), true);
  }
}

if(coverPickBtn && coverInput) coverPickBtn.addEventListener('click', ()=> coverInput.click());
if(coverClearBtn) coverClearBtn.addEventListener('click', ()=> clearCoverArt());
if(coverInput) coverInput.addEventListener('change', async ()=>{
  const file = coverInput.files && coverInput.files[0];
  await applyCoverFile(file);
  coverInput.value = '';
});
updateCoverUI();

/* MP3 章节开关状态记忆 */
const ID3_CHAPTER_KEY = 'bitId3Chapters';
const id3ChapterToggle = $('id3ChapterToggle');
if(id3ChapterToggle){
  try{
    const saved = localStorage.getItem(ID3_CHAPTER_KEY);
    if(saved === '0') id3ChapterToggle.checked = false;
  }catch(e){}
  id3ChapterToggle.addEventListener('change', ()=>{
    try{ localStorage.setItem(ID3_CHAPTER_KEY, id3ChapterToggle.checked ? '1' : '0'); }catch(e){}
  });
}

['id3Title','id3Artist','id3Album','id3Year','id3Genre'].forEach(id=>{
  const el = $(id);
  if(el) el.addEventListener('change', saveId3Tags);
});
restoreId3Tags();

/* STABLE 1.36：频谱图显示开关 */
const spectroToggle = $('spectroToggle');
const SPECTRO_VIS_KEY = 'bitSpectroVisible';
function applySpectroVisibility(visible){
  const canvas = $('spectrogram');
  if(canvas) canvas.style.display = visible ? 'block' : 'none';
  try{ localStorage.setItem(SPECTRO_VIS_KEY, visible ? '1' : '0'); }catch(e){}
}
if(spectroToggle){
  let savedVisible = null;
  try{ savedVisible = localStorage.getItem(SPECTRO_VIS_KEY); }catch(e){}
  if(savedVisible === '0') spectroToggle.checked = false;
  applySpectroVisibility(spectroToggle.checked);
  spectroToggle.addEventListener('change', ()=> applySpectroVisibility(spectroToggle.checked));
}

/* ============ MP3 编码 (lamejs) ============ */
async function encodeMp3(buffer, options = {}){
  const ch = buffer.numberOfChannels;
  const sr = buffer.sampleRate;
  const len = buffer.length;
  const left = new Int16Array(len);
  const lData = buffer.getChannelData(0);
  for(let i=0;i<len;i++) left[i] = Math.max(-32768, Math.min(32767, Math.round(lData[i]*32767)));
  let right = null, rData = null;
  if(ch > 1){
    right = new Int16Array(len);
    rData = buffer.getChannelData(1);
    for(let i=0;i<len;i++) right[i] = Math.max(-32768, Math.min(32767, Math.round(rData[i]*32767)));
  }
  const mp3Br = currentBitrate || 128; const encoder = new lamejs.Mp3Encoder(ch, sr, mp3Br);
  const mp3Data = [];
  const block = 1152;
  for(let i=0;i<len;i+=block){
    const lc = left.subarray(i, i+block);
    const rc = right ? right.subarray(i, i+block) : null;
    const buf = rc ? encoder.encodeBuffer(lc, rc) : encoder.encodeBuffer(lc);
    if(buf.length > 0) mp3Data.push(buf);
  }
  const end = encoder.flush();
  if(end.length > 0) mp3Data.push(end);
  const mp3Blob = new Blob(mp3Data, {type:'audio/mpeg'});
  // STABLE 1.36：ID3v2.3 标签；STABLE 1.73：章节与封面
  const skipTags = !!(options && options.skipTags);
  const tags = skipTags ? null : ((options && options.tags) || readId3Tags());
  const chapters = skipTags ? null : ((options && options.chapters) || null);
  const cover = skipTags ? null : ((options && options.cover) || null);
  const id3Tag = (tags || (chapters && chapters.length) || cover)
    ? buildId3v2Tag(tags, {chapters: chapters, cover: cover, duration: buffer.duration})
    : null;
  return id3Tag ? new Blob([id3Tag, mp3Blob], {type:'audio/mpeg'}) : mp3Blob;
}

/* ============ OGG 编码 (MediaRecorder 录制) ============ */
async function encodeOgg(buffer){
  const tmpCtx = new (window.AudioContext||window.webkitAudioContext)();
  const dest = tmpCtx.createMediaStreamDestination();
  const src = tmpCtx.createBufferSource();
  src.buffer = buffer;
  src.connect(dest);
  let mime = 'audio/ogg;codecs=opus';
  let ext = 'ogg';
  if(!MediaRecorder.isTypeSupported(mime)){
    mime = 'audio/webm;codecs=opus';
    ext = 'webm';
  }
  const rec = new MediaRecorder(dest.stream, {mimeType: mime});
  const chunks = [];
  rec.ondataavailable = e => { if(e.data.size > 0) chunks.push(e.data); };
  return new Promise((resolve, reject) => {
    rec.onstop = ()=> {
      tmpCtx.close().catch(()=>{});
      resolve({blob: new Blob(chunks, {type: mime}), ext: ext});
    };
    src.onended = ()=> rec.stop();
    rec.onerror = e => { try{tmpCtx.close()}catch(e){} reject(e); };
    rec.start();
    src.start();
  });
}

/* ============ FLAC 编码 (libflacjs) ============ */
async function encodeFlac(buffer){
  const FlacObj = window.Flac;
  if(!FlacObj || typeof FlacObj.create_libflac_encoder !== 'function') throw new Error('FLAC 编码器未就绪');
  if(!FlacObj.isReady()){
    await new Promise((resolve, reject) => {
      let done = false;
      const timer = setTimeout(() => {
        if(done) return;
        done = true;
        reject(new Error('FLAC 编码器加载超时'));
      }, 15000);
      FlacObj.onready = () => {
        if(done) return;
        done = true;
        clearTimeout(timer);
        FlacObj.onready = null;
        resolve();
      };
    });
  }
  const ch = buffer.numberOfChannels;
  const sr = buffer.sampleRate;
  const len = buffer.length;
  const interleaved = new Int32Array(len * ch);
  for(let c=0;c<ch;c++){
    const d = buffer.getChannelData(c);
    for(let i=0;i<len;i++){
      interleaved[i*ch+c] = Math.max(-32768, Math.min(32767, Math.round(d[i]*32767)));
    }
  }
  const encoder = FlacObj.create_libflac_encoder(sr, ch, 16, 5, len, 0, 0);
  if(!encoder) throw new Error('FLAC 编码器初始化失败');
  const chunks = [];
  try {
    const initStatus = FlacObj.init_encoder_stream(encoder, data => {
      chunks.push(new Uint8Array(data));
    });
    if(initStatus !== 0) throw new Error('FLAC 编码流初始化失败 (' + initStatus + ')');
    const framesPerBlock = 8192;
    for(let off = 0; off < len; off += framesPerBlock){
      const n = Math.min(framesPerBlock, len - off);
      const ok = FlacObj.FLAC__stream_encoder_process_interleaved(
        encoder, interleaved.subarray(off * ch, (off + n) * ch), n
      );
      if(!ok) throw new Error('FLAC 编码失败');
    }
    if(!FlacObj.FLAC__stream_encoder_finish(encoder)) throw new Error('FLAC 编码收尾失败');
  } finally {
    try { FlacObj.FLAC__stream_encoder_delete(encoder); } catch(e){}
  }
  let total = 0;
  for(const c of chunks) total += c.length;
  const data = new Uint8Array(total);
  let pos = 0;
  for(const c of chunks){ data.set(c, pos); pos += c.length; }
  return new Blob([data], {type:'audio/flac'});
}

/* ============ 统一编码 ============ */
async function encodeAudio(buffer, format, options = {}){
  if(format === 'wav') return {blob: encodeWav(buffer, wavBitDepth, exportDither, options), ext: 'wav'};
  if(format === 'mp3') return {blob: await encodeMp3(buffer, options), ext: 'mp3'};
  if(format === 'ogg') return await encodeOgg(buffer);
  if(format === 'flac') return {blob: await encodeFlac(buffer), ext: 'flac'};
  return {blob: encodeWav(buffer, wavBitDepth, exportDither, options), ext: 'wav'};
}

/* ============ DJ 实时录制（播放即录，无弹窗） ============ */
let recDest = null;
let isRecording = false;
let isRecordingPaused = false;
let lastRecordingBlob = null;
let lastRecordingExt = null;

function startRecording(){
  if(isRecording || !gainNode) return;
  const ctx = ensureCtx();
  recDest = ctx.createMediaStreamDestination();
  gainNode.connect(recDest);
  let mime = 'audio/webm;codecs=opus', ext = 'webm';
  if(MediaRecorder.isTypeSupported('audio/ogg;codecs=opus')){
    mime = 'audio/ogg;codecs=opus'; ext = 'ogg';
  }
  mediaRecorder = new MediaRecorder(recDest.stream, {mimeType: mime});
  recordedChunks = [];
  mediaRecorder.ondataavailable = e => { if(e.data.size > 0) recordedChunks.push(e.data); };
  mediaRecorder.onstop = () => {
    if(recDest){ try{ gainNode.disconnect(recDest); }catch(e){} recDest = null; }
    isRecording = false;
    isRecordingPaused = false;
    recBtn.textContent = recMode ? 'REC: ON' : 'REC: OFF';
    recBtn.classList.toggle('on', recMode);
    if(recordedChunks.length > 0){
      lastRecordingBlob = new Blob(recordedChunks, {type: mime});
      lastRecordingExt = ext;
      const url = URL.createObjectURL(lastRecordingBlob);
      const a = document.createElement('a');
      a.href = url;
      const ts = new Date();
      const stamp = String(ts.getHours()).padStart(2,'0')+String(ts.getMinutes()).padStart(2,'0')+String(ts.getSeconds()).padStart(2,'0');
      a.download = sanitizeFilename(currentFileName) + '_djrec_' + stamp + '.' + ext;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(()=> URL.revokeObjectURL(url), 1000);
      showToast('录制完成，已下载 ' + (lastRecordingBlob.size/1024/1024).toFixed(2) + 'MB');
    }
  };
  mediaRecorder.start();
  isRecording = true;
  recBtn.textContent = 'REC: \u25CF RECORDING';
  recBtn.classList.add('on');
}

function stopRecording(){
  if(!isRecording || !mediaRecorder) return;
  if(mediaRecorder.state !== 'inactive') mediaRecorder.stop();
}

/* ============ 格式下拉菜单 ============ */
formatBtn.addEventListener('click', e=>{
  e.stopPropagation();
  formatMenu.classList.toggle('hidden');
});
// MP3 比特率变化时更新提示（已废弃，mp3Bitrate 元素不存在）
// const mp3BrEl = $('mp3Bitrate');
// if(mp3BrEl) mp3BrEl.addEventListener('change', ()=>{
//   const hint = $('mp3BitrateHint');
//   if(hint) hint.textContent = mp3BrEl.value + 'kbps';
//   updateExportHint();
// });
// 显示/隐藏 MP3 比特率选择器
function updateMp3BitrateVisibility(){
  const sel = $('mp3BitrateSelect');
  if(!sel) return;
  if(exportFormat === 'mp3'){
    sel.classList.remove('hidden');
  }else{
    sel.classList.add('hidden');
  }
}
/* STABLE 1.58：WAV 位深选择 */
function updateWavDepthVisibility(){
  const sel = $('wavDepthSelect');
  if(!sel) return;
  if(exportFormat === 'wav') sel.classList.remove('hidden');
  else sel.classList.add('hidden');
}
function updateWavDepthHint(){
  const hint = $('wavDepthHint');
  if(hint) hint.textContent = wavBitDepth === 32 ? '32f' : wavBitDepth + '-bit';
  document.querySelectorAll('[data-wav-bps]').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.wavBps, 10) === wavBitDepth);
  });
  const ditherBtn = $('exportDitherBtn');
  if(ditherBtn){
    const disabled = wavBitDepth === 32;
    ditherBtn.disabled = disabled;
    ditherBtn.classList.toggle('active', exportDither && !disabled);
    ditherBtn.title = disabled ? '32-bit float 不需要量化抖动' : (exportDither ? '16/24-bit WAV 导出抖动已开启' : '16/24-bit WAV 导出时加入 TPDF 抖动');
  }
}
const exportDitherBtn = $('exportDitherBtn');
if(exportDitherBtn){
  exportDitherBtn.addEventListener('click', e=>{
    e.stopPropagation();
    if(wavBitDepth === 32){ showToast('32-bit float 不需要量化抖动', true); return; }
    exportDither = !exportDither;
    try{ localStorage.setItem('exportDither', exportDither ? 'true' : 'false'); }catch(e){}
    updateWavDepthHint();
    updateExportHint();
  });
}
document.querySelectorAll('[data-wav-bps]').forEach(btn => {
  btn.addEventListener('click', e=>{
    e.stopPropagation();
    const bps = parseInt(btn.dataset.wavBps, 10);
    wavBitDepth = [16, 24, 32].includes(bps) ? bps : 16;
    try{ localStorage.setItem('wavBitDepth', wavBitDepth); }catch(e){}
    updateWavDepthHint();
    updateExportHint();
    updateMixEstimate();
  });
});
document.querySelectorAll('.dropdown-item[data-format]').forEach(item=>{
  item.addEventListener('click', ()=>{
    exportFormat = item.dataset.format;
    formatBtn.textContent = item.dataset.format.toUpperCase() + ' \u25BE';
    document.querySelectorAll('.dropdown-item[data-format]').forEach(i=> i.classList.remove('active'));
    item.classList.add('active');
    formatMenu.classList.add('hidden');
    updateMp3BitrateVisibility();
    updateWavDepthVisibility();
    updateId3Availability();
    updateExportHint();
  });
});
// 初始化时调用一次
updateMp3BitrateVisibility();
updateWavDepthVisibility();
updateWavDepthHint();
updateId3Availability();
document.addEventListener('click', ()=>{ formatMenu.classList.add('hidden'); sampleRateMenu.classList.add('hidden'); });

/* ============ 采样率选择器 ============ */
const sampleRateBtn = $('sampleRateBtn');
const sampleRateMenu = $('sampleRateMenu');
if(sampleRateBtn){
  sampleRateBtn.textContent = exportSampleRate + ' Hz \u25BE';
  sampleRateBtn.addEventListener('click', e=>{
    e.stopPropagation();
    sampleRateMenu.classList.toggle('hidden');
    formatMenu.classList.add('hidden');
  });
}
document.querySelectorAll('.dropdown-item[data-sr]').forEach(item=>{
  item.addEventListener('click', ()=>{
    exportSampleRate = parseInt(item.dataset.sr);
    localStorage.setItem('exportSampleRate', exportSampleRate);
    sampleRateBtn.textContent = exportSampleRate + ' Hz \u25BE';
    sampleRateMenu.classList.add('hidden');
  });
});

/* ============ 主题切换 ============ */
function applyTheme(theme){
  if(theme === 'default'){
    document.documentElement.removeAttribute('data-theme');
  }else{
    document.documentElement.setAttribute('data-theme', theme);
  }
  document.querySelectorAll('.theme-btn').forEach(b=>{
    b.classList.toggle('active', b.dataset.theme === theme);
  });
  currentTheme = theme;
  localStorage.setItem('theme', theme);
}
applyTheme(currentTheme);
document.querySelectorAll('.theme-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    applyTheme(btn.dataset.theme);
  });
});

/* ============ REC 模式切换 ============ */
recBtn.addEventListener('click', ()=>{
  if(isRecording){ stop(); return; }
  recMode = !recMode;
  recBtn.textContent = recMode ? 'REC: ON' : 'REC: OFF';
  recBtn.classList.toggle('on', recMode);
  updateExportHint();
});

/* ============ STABLE 1.39：导出开关持久化 ============ */
if(trimSilenceToggleEl){
  trimSilenceToggleEl.checked = localStorage.getItem('bitTrimSilenceExport') === '1';
  trimSilenceToggleEl.addEventListener('change', ()=>{
    localStorage.setItem('bitTrimSilenceExport', trimSilenceToggleEl.checked ? '1' : '0');
  });
}
if(tagNameToggleEl){
  tagNameToggleEl.checked = localStorage.getItem('bitTagNameExport') === '1';
  tagNameToggleEl.addEventListener('change', ()=>{
    localStorage.setItem('bitTagNameExport', tagNameToggleEl.checked ? '1' : '0');
  });
}
/* STABLE 1.56：归一化目标持久化 */
const NORMALIZE_MODE_KEY = 'bitNormalizeMode';
function updateNormalizeModeState(){
  if(!normalizeModeSelect) return;
  normalizeModeSelect.disabled = !(normalizeToggleEl && normalizeToggleEl.checked);
}
if(normalizeModeSelect){
  const saved = localStorage.getItem(NORMALIZE_MODE_KEY);
  if(['peak','rms18','rms20','rms23','lufs14','lufs16','lufs23'].includes(saved)) normalizeModeSelect.value = saved;
  normalizeModeSelect.addEventListener('change', ()=>{
    localStorage.setItem(NORMALIZE_MODE_KEY, normalizeModeSelect.value);
    updateExportHint();
  });
}
if(normalizeToggleEl){
  normalizeToggleEl.addEventListener('change', ()=>{
    updateNormalizeModeState();
    updateExportHint();
  });
}
updateNormalizeModeState();

/* STABLE 1.61：导出声道模式持久化 */
if(exportChannelModeSelect){
  exportChannelModeSelect.value = exportChannelMode;
  exportChannelModeSelect.addEventListener('change', ()=>{
    const v = exportChannelModeSelect.value;
    exportChannelMode = ['stereo','mono','left','right','side'].includes(v) ? v : 'stereo';
    try{ localStorage.setItem('exportChannelMode', exportChannelMode); }catch(e){}
    updateExportHint();
  });
}

/* ============ 导出按钮 ============ */
/* 离线导出原曲 */
async function doExportOriginal(range){
  const suffix = bypassToggle.checked ? '_bypass' : '_' + Math.round(parseFloat(bitSlider.value)) + 'bit_' + downSlider.value + 'x';
  const isPart = Array.isArray(range);
  let partInfo = '';
  let silenceTrimmed = false;
  let normalizeInfo = '';
  let channelInfo = '';
  let wavMetaInfo = '';
  let mp3MetaInfo = '';
  const normReport = {};
  try{
    showProgress(isPart ? '导出选区中…' : '导出中…', 0);
    const srcBuf = bypassToggle.checked ? originalBuffer : processedBuffer;
    if(!srcBuf) throw new Error('无处理后音频');
    let exportSrc = srcBuf;
    if(isPart){
      const s = Math.max(0, Math.min(range[0], range[1]));
      const e = Math.min(srcBuf.duration, Math.max(range[0], range[1]));
      if(e - s < 0.05) throw new Error('选区太短，至少 0.05 秒');
      exportSrc = sliceBuffer(srcBuf, s, e);
      partInfo = ' ' + fmtTime(s) + ' → ' + fmtTime(e);
    }
    // STABLE 1.39：可选裁掉片段头尾的静音
    if(trimSilenceToggleEl && trimSilenceToggleEl.checked){
      showProgress('去除首尾静音…', 5);
      const th = parseFloat(silenceThreshold.value);
      const md = parseFloat(silenceMinDur.value);
      const stats = detectSilence(exportSrc, th, md);
      if(stats.regions.length){
        let trimS = 0, trimE = exportSrc.duration;
        const first = stats.regions[0];
        const last = stats.regions[stats.regions.length - 1];
        if(first.start < 0.02) trimS = first.end;
        if(exportSrc.duration - last.end < 0.02) trimE = last.start;
        if(trimE - trimS >= 0.05 && (trimS > 0 || trimE < exportSrc.duration)){
          exportSrc = sliceBuffer(exportSrc, trimS, trimE);
          silenceTrimmed = true;
        }
      }
    }
    updateProgress(20);
    const currentTrim = currentPlaylistIndex >= 0 ? playlistTrimDb(playlist[currentPlaylistIndex]) : 0;
    let finalBuf = await renderFullFX(exportSrc, exportSampleRate, currentTrim);
    finalBuf = applyExportChannelMode(finalBuf, exportChannelMode);
    if(exportChannelMode !== 'stereo'){
      const channelLabels = {mono:'单声道', left:'左声道', right:'右声道', side:'Side'};
      channelInfo = ' · ' + (channelLabels[exportChannelMode] || channelModeTag(exportChannelMode));
    }
    updateProgress(50);
    // 音量归一化
    if(normalizeToggleEl && normalizeToggleEl.checked){
      updateProgress(60);
      const normMode = normalizeModeSelect ? normalizeModeSelect.value : 'peak';
      finalBuf = normalizeBuffer(finalBuf, normMode, normReport);
      const normLabels = {peak:'峰值 -0.1dB', rms18:'RMS -18dB', rms20:'RMS -20dB', rms23:'RMS -23dB', lufs14:'LUFS -14', lufs16:'LUFS -16', lufs23:'LUFS -23'};
      if(normReport.silentSkipped){
        normalizeInfo = ' · 归一化已跳过（音频接近静音）';
      }else if(normReport.lufsSkipped){
        normalizeInfo = ' · 归一化 LUFS 已跳过（片段短于 0.4 秒）';
      }else{
        normalizeInfo = ' · 归一化 ' + (normLabels[normMode] || normLabels.peak);
        if(normReport.lufsTarget != null && normReport.lufsBefore != null){
          normalizeInfo += '（原 ' + normReport.lufsBefore.toFixed(1) + '）';
        }
        if(normReport.peakLimited) normalizeInfo += '（峰值受限）';
      }
    }
    updateProgress(70);
    // STABLE 1.63：WAV 导出带上标签与整曲标记点
    // STABLE 1.73：MP3 导出带上章节与封面
    let wavOptions = null;
    let mp3Options = null;
    if(exportFormat === 'wav'){
      const tags = readId3Tags();
      let cues = null;
      if(!isPart && !silenceTrimmed && markers && markers.length){
        const speed = Math.max(0.25, parseFloat(speedSlider.value));
        cues = markers
          .map(m=>({time: m.time / speed, name: m.name}))
          .filter(c=>Number.isFinite(c.time) && c.time >= 0 && c.time <= finalBuf.duration);
      }
      wavOptions = {tags, cues};
      wavMetaInfo = ' · WAV INFO';
      if(cues && cues.length) wavMetaInfo += ' + ' + cues.length + ' 个标记';
    }else if(exportFormat === 'mp3'){
      const tags = readId3Tags();
      let chapters = null;
      if(!isPart && !silenceTrimmed && markers && markers.length && (!id3ChapterToggle || id3ChapterToggle.checked)){
        const speed = Math.max(0.25, parseFloat(speedSlider.value));
        chapters = markers
          .map(m=>({time: m.time / speed, name: m.name}))
          .filter(c=>Number.isFinite(c.time) && c.time >= 0 && c.time <= finalBuf.duration);
      }
      mp3Options = {tags, chapters, cover: getCoverForExport()};
      mp3MetaInfo = ' · MP3 ID3';
      if(chapters && chapters.length){
        const count = normalizeChapterPoints(chapters, finalBuf.duration).length;
        mp3MetaInfo += ' + ' + count + ' 章节';
        if(count < chapters.length) mp3MetaInfo += '（上限 255）';
      }
      if(coverArt) mp3MetaInfo += ' + 封面';
    }
    const audioOptions = exportFormat === 'wav' ? wavOptions : (exportFormat === 'mp3' ? mp3Options : null);
    const result = await encodeAudio(finalBuf, exportFormat, audioOptions || {});
    updateProgress(100);
    hideProgress();
    const url = URL.createObjectURL(result.blob);
    const a = document.createElement('a');
    a.href = url;
    const customName = $('exportFilename') ? $('exportFilename').value.trim() : '';
    let baseName = customName || sanitizeFilename(currentFileName);
    // STABLE 1.39：用 ID3 标签里的艺术家与标题拼文件名
    if(tagNameToggleEl && tagNameToggleEl.checked){
      const tTitle = $('id3Title') ? $('id3Title').value.trim() : '';
      const tArtist = $('id3Artist') ? $('id3Artist').value.trim() : '';
      if(tTitle) baseName = sanitizeFilename((tArtist ? tArtist + ' - ' : '') + tTitle);
    }
    a.download = baseName + suffix + channelModeFileSuffix(exportChannelMode) + (isPart ? '_part' : '') + '.' + result.ext;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(()=> URL.revokeObjectURL(url), 1000);
    showToast((isPart ? '已导出选区' + partInfo + ' · ' : '已导出 ') + (result.blob.size/1024/1024).toFixed(2) + 'MB (' + result.ext.toUpperCase() + ')' + channelInfo + normalizeInfo + wavMetaInfo + mp3MetaInfo + (silenceTrimmed ? ' · 已去静音' : ''));
  }catch(e){
    console.error(e);
    hideProgress();
    showToast('导出失败: ' + (e.message || '未知错误'), true);
  }
}

/* 导出录制版 */
function doExportRecording(){
  if(!lastRecordingBlob){ showToast('暂无录制版', true); return; }
  const url = URL.createObjectURL(lastRecordingBlob);
  const a = document.createElement('a');
  a.href = url;
  const ts = new Date();
  const stamp = String(ts.getHours()).padStart(2,'0')+String(ts.getMinutes()).padStart(2,'0')+String(ts.getSeconds()).padStart(2,'0');
  a.download = sanitizeFilename(currentFileName) + '_recording_' + stamp + '.' + lastRecordingExt;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(()=> URL.revokeObjectURL(url), 1000);
  showToast('已导出录制版 ' + (lastRecordingBlob.size/1024/1024).toFixed(2) + 'MB');
}

exportBtn.addEventListener('click', async ()=>{
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  if(recMode){
    if(isRecording){ showToast('正在录制中…'); return; }
    if(isPlaying){ stop(true, false); }
    pausedAt = 0;
    play();
    showToast('开始录制，播完/STOP 自动保存');
    return;
  }
  // 有录制版时弹出选择
  if(lastRecordingBlob){
    exportModalHint.textContent = '检测到录制版 (' + (lastRecordingBlob.size/1024/1024).toFixed(2) + 'MB)';
    exportModal.classList.remove('hidden');
  }else{
    doExportOriginal();
  }
});

exportOriginalBtn.addEventListener('click', ()=>{
  exportModal.classList.add('hidden');
  doExportOriginal();
});
exportRecordingBtn.addEventListener('click', ()=>{
  exportModal.classList.add('hidden');
  doExportRecording();
});
exportCancelBtn.addEventListener('click', ()=>{
  exportModal.classList.add('hidden');
});

/* 移动端：首次用户交互时激活 AudioContext */
let ctxUnlocked = false;
function unlockCtx(){
  if(ctxUnlocked) return;
  ctxUnlocked = true;
  if(audioCtx && audioCtx.state === 'suspended'){ audioCtx.resume().catch(()=>{}); }
}
document.addEventListener('touchstart', unlockCtx, {once:true, passive:true});
document.addEventListener('click', unlockCtx, {once:true});

/* ============ STABLE 1.1 新功能：循环播放 + 标记点 + AB循环 + 波形缩放 ============ */

/* --- AB 循环 --- */
const abLoopToggle = $('abLoopToggle');
abLoopToggle.addEventListener('change', ()=>{
  abLoopMode = abLoopToggle.checked;
  if(abLoopMode && (selStart < 0 || selEnd < 0)){
    showToast('请先在波形上选择 AB 循环区域', true);
    abLoopToggle.checked = false;
    abLoopMode = false;
    return;
  }
  showToast(abLoopMode ? 'AB 循环已开启' : 'AB 循环已关闭');
});
// 波形缩放
const zoomInBtn = $('zoomInBtn');
const zoomOutBtn = $('zoomOutBtn');
const zoomResetBtn = $('zoomResetBtn');
const fitSelBtn = $('fitSelBtn');
const zoomLevelEl = $('zoomLevel');
function updateZoom(){
  zoomLevelEl.textContent = waveZoom.toFixed(1) + 'x';
  if(originalBuffer) drawWaveform();
}
/* STABLE 1.57：把波形视图缩放到当前选区 */
function fitWaveToSelection(){
  if(!originalBuffer){ showToast('请先载入音频', true); return; }
  if(selStart < 0 || selEnd < 0){ showToast('请先设置选区', true); return; }
  const s = Math.min(selStart, selEnd);
  const e = Math.max(selStart, selEnd);
  const len = e - s;
  if(len < 0.001){ showToast('选区太短，无法定位', true); return; }
  const dur = originalBuffer.duration;
  const pad = Math.max(0.02, len * 0.12);
  const span = Math.min(dur, len + pad * 2);
  const zoom = Math.min(8, Math.max(1, dur / span));
  let start = Math.max(0, s - pad);
  if(start + span > dur) start = Math.max(0, dur - span);
  waveZoom = zoom;
  waveOffset = Math.min(1 - 1 / zoom, Math.max(0, start / dur));
  updateZoom();
  showToast('已定位到选区 ' + fmtTimePrecise(s) + ' → ' + fmtTimePrecise(e));
}
zoomInBtn.addEventListener('click', ()=>{
  waveZoom = Math.min(8, waveZoom + 0.5);
  waveOffset = Math.min(waveOffset, 1 - 1/waveZoom);
  updateZoom();
});
zoomOutBtn.addEventListener('click', ()=>{
  waveZoom = Math.max(1, waveZoom - 0.5);
  waveOffset = Math.min(waveOffset, 1 - 1/waveZoom);
  if(waveZoom === 1) waveOffset = 0;
  updateZoom();
});
// 音频详情面板切换
$('fileInfoBar').addEventListener('click', ()=>{
  const bar = $('fileInfoBar');
  const panel = $('audioDetails');
  bar.classList.toggle('expanded');
  panel.classList.toggle('hidden');
});

zoomResetBtn.addEventListener('click', ()=>{
  waveZoom = 1; waveOffset = 0;
  updateZoom();
});
if(fitSelBtn) fitSelBtn.addEventListener('click', fitWaveToSelection);
// 滚轮缩放
waveformWrap.addEventListener('wheel', e=>{
  if(!originalBuffer) return;
  e.preventDefault();
  const delta = e.deltaY > 0 ? -0.5 : 0.5;
  waveZoom = Math.max(1, Math.min(8, waveZoom + delta));
  if(waveZoom === 1) waveOffset = 0;
  waveOffset = Math.min(waveOffset, 1 - 1/waveZoom);
  updateZoom();
}, {passive:false});
// 拖拽滚动（缩放后）
let isDraggingWave = false, dragStartX = 0, dragStartOffset = 0;
waveformWrap.addEventListener('mousedown', e=>{
  if(waveZoom > 1 && (e.button === 1 || e.shiftKey)){
    isDraggingWave = true;
    followPlayhead = false;   // 手动拖动视图后先不抢镜头
    dragStartX = e.clientX;
    dragStartOffset = waveOffset;
    e.preventDefault();
    e.stopPropagation();
  }
});
window.addEventListener('mousemove', e=>{
  if(!isDraggingWave) return;
  const dx = (e.clientX - dragStartX) / waveformWrap.clientWidth;
  waveOffset = Math.max(0, Math.min(1 - 1/waveZoom, dragStartOffset - dx / waveZoom));
  updateZoom();
});
window.addEventListener('mouseup', ()=>{ isDraggingWave = false; });

/* ============ STABLE 1.0 新功能 ============ */

/* --- 反向播放 --- */
function buildReversedBuffer(){
  if(!originalBuffer) return;
  const ctx = ensureCtx();
  const ch = originalBuffer.numberOfChannels;
  const len = originalBuffer.length;
  const sr = originalBuffer.sampleRate;
  reversedBuffer = ctx.createBuffer(ch, len, sr);
  for(let c=0;c<ch;c++){
    const src = originalBuffer.getChannelData(c);
    const dst = reversedBuffer.getChannelData(c);
    for(let i=0;i<len;i++) dst[i] = src[len-1-i];
  }
}
const reverseBtn = $('reverseBtn');
reverseBtn.addEventListener('click', ()=>{
  if(!originalBuffer){ showToast('请先加载音频', true); return; }
  isReversed = !isReversed;
  if(isReversed){
    buildReversedBuffer();
    reverseBtn.classList.add('on');
    showToast('已反向');
  }else{
    reverseBtn.classList.remove('on');
    showToast('已恢复正向');
  }
  if(isPlaying){ stop(true,false); play(); }
});

/* --- 频谱仪 --- */
const spectrumCanvas = $('spectrum');
function startSpectrum(){
  if(!analyserNode) return;
  const ctx2d = spectrumCanvas.getContext('2d');
  const bufLen = analyserNode.frequencyBinCount;
  const data = new Uint8Array(bufLen);
  const numBars = 48;
  const minFreq = 60, maxFreq = Math.min(analyserNode.context.sampleRate/2, 16000);
  const logMin = Math.log10(minFreq), logMax = Math.log10(maxFreq);
  const nyquist = analyserNode.context.sampleRate / 2;
  // 预计算每个 bar 的 bin 范围
  const barBins = [];
  for(let b=0;b<numBars;b++){
    const freqLo = Math.pow(10, logMin + (logMax-logMin) * b/numBars);
    const freqHi = Math.pow(10, logMin + (logMax-logMin) * (b+1)/numBars);
    barBins.push([Math.max(0, Math.floor(freqLo / nyquist * bufLen)), Math.min(bufLen-1, Math.ceil(freqHi / nyquist * bufLen))]);
  }
  function draw(){
    spectrumRaf = requestAnimationFrame(draw);
    analyserNode.getByteFrequencyData(data);
    const dpr = window.devicePixelRatio || 1;
    const w = spectrumCanvas.clientWidth, h = spectrumCanvas.clientHeight;
    if(spectrumCanvas.width !== w*dpr){ spectrumCanvas.width = w*dpr; spectrumCanvas.height = h*dpr; }
    ctx2d.setTransform(dpr,0,0,dpr,0,0);
    ctx2d.clearRect(0,0,w,h);
    // 计算每个 bar 的值（对数频率映射 + 低频衰减）
    const values = new Float32Array(numBars);
    for(let b=0;b<numBars;b++){
      const [binLo, binHi] = barBins[b];
      let sum=0, cnt=0;
      for(let i=binLo;i<=binHi;i++){ sum += data[i]; cnt++; }
      let v = cnt>0 ? (sum/cnt)/255 : 0;
      if(b < numBars/3){ v *= 0.5 + 0.5 * (b / (numBars/3)); }
      values[b] = v;
    }
    // 峰值保持
    if(peakHoldMode){
      if(!peakValues || peakValues.length !== numBars) peakValues = new Float32Array(numBars);
      for(let b=0;b<numBars;b++){
        if(values[b] > peakValues[b]){
          peakValues[b] = values[b];
        }else{
          peakValues[b] = Math.max(0, peakValues[b] - PEAK_DECAY);
        }
      }
    }
    const barW = w / numBars;
    if(spectrumStyle === 'bars'){
      // 柱状图
      for(let b=0;b<numBars;b++){
        const v = values[b];
        const bh = v * h;
        const hue = 120 - v * 120;
        ctx2d.fillStyle = 'hsl('+hue+',100%,50%)';
        ctx2d.fillRect(b*barW, h-bh, Math.max(1,barW-1), bh);
      }
    } else if(spectrumStyle === 'line'){
      // 折线图
      ctx2d.beginPath();
      ctx2d.moveTo(0, h);
      for(let b=0;b<numBars;b++){
        const x = b*barW + barW/2;
        const y = h - values[b] * h;
        ctx2d.lineTo(x, y);
      }
      ctx2d.lineTo(w, h);
      ctx2d.closePath();
      const grad = ctx2d.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, 'rgba(0,255,136,0.6)');
      grad.addColorStop(1, 'rgba(0,255,136,0.05)');
      ctx2d.fillStyle = grad;
      ctx2d.fill();
      ctx2d.strokeStyle = '#00ff88';
      ctx2d.lineWidth = 1.5;
      ctx2d.stroke();
    } else if(spectrumStyle === 'mirror'){
      // 镜像柱状图（上下对称）
      const midY = h / 2;
      for(let b=0;b<numBars;b++){
        const v = values[b];
        const bh = v * h / 2;
        const hue = 120 - v * 120;
        ctx2d.fillStyle = 'hsl('+hue+',100%,50%)';
        ctx2d.fillRect(b*barW, midY-bh, Math.max(1,barW-1), bh*2);
      }
      // 中线
      ctx2d.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx2d.lineWidth = 1;
      ctx2d.beginPath();
      ctx2d.moveTo(0, midY);
      ctx2d.lineTo(w, midY);
      ctx2d.stroke();
    }
    // 峰值保持线
    if(peakHoldMode && peakValues){
      ctx2d.strokeStyle = '#ff2d95';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      for(let b=0;b<numBars;b++){
        const x = b*barW + barW/2;
        const y = h - peakValues[b] * h;
        if(b === 0) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();
      // 峰值点
      ctx2d.fillStyle = '#ff2d95';
      for(let b=0;b<numBars;b++){
        const x = b*barW + barW/2;
        const y = h - peakValues[b] * h;
        ctx2d.fillRect(x-1, y-1, 3, 3);
      }
    }
    // STABLE 1.35: 频谱图（Spectrogram）
    const spectroCanvas = $('spectrogram');
    if(spectroCanvas && spectroCanvas.style.display !== 'none'){
      const sctx = spectroCanvas.getContext('2d');
      const sw = spectroCanvas.clientWidth, sh = spectroCanvas.clientHeight;
      const dpr2 = window.devicePixelRatio || 1;
      if(spectroCanvas.width !== sw*dpr2){ spectroCanvas.width = sw*dpr2; spectroCanvas.height = sh*dpr2; }
      sctx.setTransform(dpr2,0,0,dpr2,0,0);
      // 向左滚动已有图像
      sctx.drawImage(spectroCanvas, -1, 0, sw, sh);
      // 在最右侧绘制新的一列
      const colX = sw - 1;
      for(let b=0;b<numBars;b++){
        const v = values[b];
        const y = sh - (b+1) * sh / numBars;
        const hue = 120 - v * 120;
        sctx.fillStyle = 'hsl('+hue+',100%,'+(30+v*40)+'%)';
        sctx.fillRect(colX, y, 1, sh/numBars + 1);
      }
    }
    checkClipping();
  }
  draw();
}
function stopSpectrum(){
  if(spectrumRaf){ cancelAnimationFrame(spectrumRaf); spectrumRaf = null; }
}

// 频谱样式切换
document.querySelectorAll('.ss-btn[data-style]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ss-btn[data-style]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    spectrumStyle = btn.dataset.style;
    localStorage.setItem('spectrumStyle', spectrumStyle);
  });
});
// 初始化样式按钮状态
document.querySelectorAll('.ss-btn[data-style]').forEach(btn => {
  if(btn.dataset.style === spectrumStyle) btn.classList.add('active');
  else btn.classList.remove('active');
});

// 峰值保持开关
const peakHoldBtn = $('peakHoldBtn');
if(peakHoldBtn){
  if(peakHoldMode) peakHoldBtn.classList.add('active');
  peakHoldBtn.addEventListener('click', ()=>{
    peakHoldMode = !peakHoldMode;
    localStorage.setItem('peakHoldMode', peakHoldMode);
    peakHoldBtn.classList.toggle('active', peakHoldMode);
    if(!peakHoldMode) peakValues = null;
    showToast(peakHoldMode ? '峰值保持已开启' : '峰值保持已关闭');
  });
}

/* --- 削波检测 + 实时电平表 --- */
const clipLed = $('clipLed');
const peakMeter = $('peakMeter');
const peakCtx = peakMeter.getContext('2d');
let peakHoldVal = 0;
function checkClipping(){
  if(!analyserNode) return;
  const timeData = new Uint8Array(analyserNode.fftSize);
  analyserNode.getByteTimeDomainData(timeData);
  let peak = 0;
  for(let i=0;i<timeData.length;i++){
    const v = Math.abs(timeData[i]-128)/128;
    if(v > peak) peak = v;
  }
  if(peak > 0.98){
    clipLed.classList.add('on');
    if(clipTimer) clearTimeout(clipTimer);
    clipTimer = setTimeout(()=> clipLed.classList.remove('on'), 300);
  }
  // STABLE 1.28: 绘制实时电平表 (-60dB ~ 0dB)
  const dB = peak > 0.0001 ? 20 * Math.log10(peak) : -60;
  const ratio = Math.max(0, Math.min(1, (dB + 60) / 60));
  const w = peakMeter.width, h = peakMeter.height;
  peakCtx.clearRect(0, 0, w, h);
  // 背景
  peakCtx.fillStyle = '#111';
  peakCtx.fillRect(0, 0, w, h);
  // 电平条
  const barW = Math.floor(w * ratio);
  if(ratio > 0.9){
    peakCtx.fillStyle = '#ff3366';
  } else if(ratio > 0.7){
    peakCtx.fillStyle = '#ffaa00';
  } else {
    peakCtx.fillStyle = '#00cc66';
  }
  peakCtx.fillRect(0, 0, barW, h);
  // 峰值保持
  if(dB > peakHoldVal) peakHoldVal = dB;
  else peakHoldVal = Math.max(-60, peakHoldVal - 0.5);
  const holdRatio = Math.max(0, Math.min(1, (peakHoldVal + 60) / 60));
  peakCtx.fillStyle = '#fff';
  peakCtx.fillRect(Math.floor(w * holdRatio) - 1, 0, 1, h);
}

/* --- 效果滑块 --- */
const compSlider = $('compSlider'), compVal = $('compVal');
compSlider.addEventListener('input', ()=>{
  compVal.textContent = compSlider.value;
  if(compressorNode){
    const v = parseInt(compSlider.value)/100;
    compressorNode.threshold.value = -24 - v * 30;
    compressorNode.ratio.value = 4 + v * 16;
  }
});
const revSlider = $('revSlider'), revVal = $('revVal');
revSlider.addEventListener('input', ()=>{
  revVal.textContent = revSlider.value;
  if(reverbGain) reverbGain.gain.value = parseInt(revSlider.value)/100 * 0.8;
});
const delaySlider = $('delaySlider'), delayVal = $('delayVal');
delaySlider.addEventListener('input', ()=>{
  delayVal.textContent = delaySlider.value;
  if(delayWetGain) delayWetGain.gain.value = parseInt(delaySlider.value)/100 * 0.6;
});
const delayTimeSlider = $('delayTimeSlider'), delayTimeVal = $('delayTimeVal');
delayTimeSlider.addEventListener('input', ()=>{
  delayTimeVal.textContent = delayTimeSlider.value;
  if(delayNode) delayNode.delayTime.value = parseInt(delayTimeSlider.value)/1000;
  // 手动调节时清除预设高亮
  document.querySelectorAll('.fx-preset-btn[data-fx="delay"]').forEach(b=>b.classList.remove('active'));
});

/* --- STABLE 1.25: FX 预设 --- */
document.querySelectorAll('.fx-preset-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const fx = btn.dataset.fx;
    const val = parseInt(btn.dataset.val);
    // 清除同组高亮
    document.querySelectorAll(`.fx-preset-btn[data-fx="${fx}"]`).forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    if(fx === 'comp'){
      compSlider.value = val;
      compSlider.dispatchEvent(new Event('input'));
    } else if(fx === 'rev'){
      revSlider.value = val;
      revSlider.dispatchEvent(new Event('input'));
    } else if(fx === 'delay'){
      delaySlider.value = val;
      delaySlider.dispatchEvent(new Event('input'));
      if(btn.dataset.time){
        delayTimeSlider.value = btn.dataset.time;
        delayTimeSlider.dispatchEvent(new Event('input'));
      }
    }
  });
});
// 手动调节 comp/rev 滑块时清除对应预设高亮
compSlider.addEventListener('input', ()=>{
  document.querySelectorAll('.fx-preset-btn[data-fx="comp"]').forEach(b=>b.classList.remove('active'));
});
revSlider.addEventListener('input', ()=>{
  document.querySelectorAll('.fx-preset-btn[data-fx="rev"]').forEach(b=>b.classList.remove('active'));
});
delaySlider.addEventListener('input', ()=>{
  document.querySelectorAll('.fx-preset-btn[data-fx="delay"]').forEach(b=>b.classList.remove('active'));
});

/* --- 淡入淡出滑块 --- */
const fadeInSlider = $('fadeInSlider'), fadeInVal = $('fadeInVal');
fadeInSlider.addEventListener('input', ()=>{ fadeInVal.textContent = fadeInSlider.value; });
const fadeOutSlider = $('fadeOutSlider'), fadeOutVal = $('fadeOutVal');
fadeOutSlider.addEventListener('input', ()=>{ fadeOutVal.textContent = fadeOutSlider.value; });

// 淡入淡出曲线
let fadeInCurve = 'linear', fadeOutCurve = 'linear';
function generateFadeCurve(type, duration, isFadeIn){
  const sampleRate = 44100;
  const samples = Math.max(2, Math.floor(duration * sampleRate / 100)); // 每10ms一个采样点
  const curve = new Float32Array(samples);
  for(let i = 0; i < samples; i++){
    const t = i / (samples - 1);
    let v;
    switch(type){
      case 'exp':
        v = isFadeIn ? Math.pow(t, 2.5) : Math.pow(1 - t, 2.5);
        break;
      case 'log':
        v = isFadeIn ? Math.pow(t, 0.4) : Math.pow(1 - t, 0.4);
        break;
      case 's':
        v = isFadeIn ? (t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t+2, 2)/2) : (t < 0.5 ? 1 - 2*t*t : Math.pow(-2*t+2, 2)/2);
        break;
      default:
        v = t;
    }
    curve[i] = Math.max(0, Math.min(1, v));
  }
  return curve;
}
function applyFadeCurve(gainParam, startTime, duration, type, isFadeIn){
  if(type === 'linear'){
    if(isFadeIn){
      gainParam.setValueAtTime(0, startTime);
      gainParam.linearRampToValueAtTime(1, startTime + duration);
    } else {
      gainParam.setValueAtTime(1, startTime);
      gainParam.linearRampToValueAtTime(0, startTime + duration);
    }
  } else {
    const curve = generateFadeCurve(type, duration, isFadeIn);
    if(isFadeIn){
      gainParam.setValueAtTime(0, startTime);
      gainParam.setValueCurveAtTime(curve, startTime, duration);
    } else {
      gainParam.setValueAtTime(1, startTime);
      gainParam.setValueCurveAtTime(curve, startTime, duration);
    }
  }
}
document.querySelectorAll('.fade-curve-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const target = btn.dataset.target;
    const curve = btn.dataset.curve;
    if(target === 'in'){
      fadeInCurve = curve;
      document.querySelectorAll('.fade-curve-btn[data-target="in"]').forEach(b=>b.classList.remove('active'));
    } else {
      fadeOutCurve = curve;
      document.querySelectorAll('.fade-curve-btn[data-target="out"]').forEach(b=>b.classList.remove('active'));
    }
    btn.classList.add('active');
  });
});

/* --- 预设系统 --- */
const presetName = $('presetName'), presetSelect = $('presetSelect');
const presetSaveBtn = $('presetSaveBtn'), presetLoadBtn = $('presetLoadBtn'), presetDelBtn = $('presetDelBtn');
const PRESET_KEY = '8bitCrusherPresets';
function getPresets(){ try{ return JSON.parse(localStorage.getItem(PRESET_KEY)||'{}'); }catch(e){ return {}; } }
function savePresets(p){ localStorage.setItem(PRESET_KEY, JSON.stringify(p)); }
function refreshPresetList(){
  const presets = getPresets();
  presetSelect.innerHTML = '';
  Object.keys(presets).forEach(name=>{
    const opt = document.createElement('option');
    opt.value = name; opt.textContent = name;
    presetSelect.appendChild(opt);
  });
}
function getCurrentParams(){
  return {
    bit: Math.round(parseFloat(bitSlider.value)), down: downSlider.value, noise: noiseSlider.value,
    speed: speedSlider.value, eqLow: eqLowSlider.value, eqMid: eqMidSlider.value, eqHigh: eqHighSlider.value,
    comp: compSlider.value, rev: revSlider.value, delay: delaySlider.value, delayTime: delayTimeSlider.value,
    fadeIn: fadeInSlider.value, fadeOut: fadeOutSlider.value, bypass: bypassToggle.checked,
    gain: gainSlider.value
  };
}
function applyParams(p){
  if(!p || typeof p !== 'object'){ showToast('预设数据无效', true); return; }
  const safe = (v, min, max, def) => {
    const n = parseFloat(v);
    if(isNaN(n) || !isFinite(n)) return def;
    return Math.max(min, Math.min(max, n));
  };
  const setVal = (el, val, min, max, def) => { const v = safe(val, min, max, def); el.value = v; return v; };
  bitVal.textContent = setVal(bitSlider, p.bit, 1, 8, 8);
  downVal.textContent = setVal(downSlider, p.down, 1, 64, 1);
  noiseVal.textContent = setVal(noiseSlider, p.noise, 0, 100, 0);
  const sp = setVal(speedSlider, p.speed, 0.25, 5, 1); speedVal.textContent = sp.toFixed(2);
  eqLowVal.textContent = setVal(eqLowSlider, p.eqLow, -15, 15, 0) + 'dB';
  eqMidVal.textContent = setVal(eqMidSlider, p.eqMid, -15, 15, 0) + 'dB';
  eqHighVal.textContent = setVal(eqHighSlider, p.eqHigh, -15, 15, 0) + 'dB';
  compVal.textContent = setVal(compSlider, p.comp, 0, 100, 0); compSlider.dispatchEvent(new Event('input'));
  revVal.textContent = setVal(revSlider, p.rev, 0, 100, 0); revSlider.dispatchEvent(new Event('input'));
  delayVal.textContent = setVal(delaySlider, p.delay, 0, 100, 0); delaySlider.dispatchEvent(new Event('input'));
  delayTimeVal.textContent = setVal(delayTimeSlider, p.delayTime, 50, 1000, 300); delayTimeSlider.dispatchEvent(new Event('input'));
  fadeInVal.textContent = setVal(fadeInSlider, p.fadeIn, 0, 10, 0);
  fadeOutVal.textContent = setVal(fadeOutSlider, p.fadeOut, 0, 10, 0);
  bypassToggle.checked = !!p.bypass;
  gainVal.textContent = setVal(gainSlider, p.gain, -12, 12, 0).toFixed(1);
  gainSlider.dispatchEvent(new Event('input'));
  scheduleProcess();
  showToast('预设已加载: ' + (presetSelect.value||''));
}
presetSaveBtn.addEventListener('click', ()=>{
  const name = presetName.value.trim();
  if(!name){ showToast('请输入预设名称', true); return; }
  const presets = getPresets();
  presets[name] = getCurrentParams();
  savePresets(presets);
  refreshPresetList();
  presetSelect.value = name;
  showToast('预设已保存: ' + name);
});
presetLoadBtn.addEventListener('click', ()=>{
  const name = presetSelect.value;
  if(!name){ showToast('请选择预设', true); return; }
  const presets = getPresets();
  if(presets[name]) applyParams(presets[name]);
});
presetDelBtn.addEventListener('click', ()=>{
  const name = presetSelect.value;
  if(!name){ showToast('请选择预设', true); return; }
  const presets = getPresets();
  delete presets[name];
  savePresets(presets);
  refreshPresetList();
  showToast('预设已删除: ' + name);
});

/* STABLE 1.32: 预设导出/导入 */
const presetExportBtn = $('presetExportBtn');
const presetImportBtn = $('presetImportBtn');
const presetImportFile = $('presetImportFile');

presetExportBtn.addEventListener('click', ()=>{
  const presets = getPresets();
  const keys = Object.keys(presets);
  if(keys.length === 0){ showToast('暂无预设可导出', true); return; }
  const data = { app: 'BIT-AUDIO-WORKSTATION', version: '1.32', presets: presets };
  const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'bit-audio-presets.json';
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(()=> URL.revokeObjectURL(url), 1000);
  showToast('已导出 ' + keys.length + ' 个预设');
});

presetImportBtn.addEventListener('click', ()=>{
  presetImportFile.click();
});

presetImportFile.addEventListener('change', (e)=>{
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = (ev)=>{
    try{
      const data = JSON.parse(ev.target.result);
      const incoming = data.presets || data;
      if(typeof incoming !== 'object' || incoming === null){
        showToast('预设文件格式无效', true); return;
      }
      const presets = getPresets();
      let count = 0;
      Object.keys(incoming).forEach(name=>{
        if(incoming[name] && typeof incoming[name] === 'object'){
          presets[name] = incoming[name];
          count++;
        }
      });
      savePresets(presets);
      refreshPresetList();
      showToast('已导入 ' + count + ' 个预设');
    }catch(err){
      showToast('导入失败: 文件格式错误', true);
    }
  };
  reader.readAsText(file);
  presetImportFile.value = '';
});

refreshPresetList();

/* --- STABLE 1.62：ITU-R BS.1770 风格 LUFS 计量 --- */
function lufsFilterCoefficients(sampleRate){
  const shelfF = 1681.974450955533;
  const shelfG = 3.999843853973347;
  const shelfQ = 0.7071752369554196;
  const k1 = Math.tan(Math.PI * shelfF / sampleRate);
  const vh = Math.pow(10, shelfG / 20);
  const vb = Math.pow(vh, 0.4996667741545416);
  const a0 = 1 + k1 / shelfQ + k1 * k1;
  const shelf = {
    b0: (vh + vb * k1 / shelfQ + k1 * k1) / a0,
    b1: 2 * (k1 * k1 - vh) / a0,
    b2: (vh - vb * k1 / shelfQ + k1 * k1) / a0,
    a1: 2 * (k1 * k1 - 1) / a0,
    a2: (1 - k1 / shelfQ + k1 * k1) / a0
  };
  const hpF = 38.13547087602444;
  const hpQ = 0.5003270373238773;
  const k2 = Math.tan(Math.PI * hpF / sampleRate);
  const a02 = 1 + k2 / hpQ + k2 * k2;
  const highpass = {
    b0: 1 / a02,
    b1: -2 / a02,
    b2: 1 / a02,
    a1: 2 * (k2 * k2 - 1) / a02,
    a2: (1 - k2 / hpQ + k2 * k2) / a02
  };
  return {shelf, highpass};
}

function measureLufs(buffer, start, end){
  if(!buffer) return null;
  const sr = buffer.sampleRate;
  const from = Math.max(0, Math.floor(start == null ? 0 : start));
  const to = Math.min(buffer.length, Math.ceil(end == null ? buffer.length : end));
  const len = to - from;
  const blockSize = Math.max(1, Math.round(sr * 0.4));
  if(len < blockSize) return null;
  const hopSize = Math.max(1, Math.round(sr * 0.1));
  const blockCount = 1 + Math.floor((len - blockSize) / hopSize);
  const ch = buffer.numberOfChannels;
  const sums = new Float64Array(blockCount);
  const coef = lufsFilterCoefficients(sr);

  for(let c = 0; c < ch; c++){
    const data = buffer.getChannelData(c);
    const ring = new Float32Array(blockSize);
    const s = coef.shelf, h = coef.highpass;
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    let z1 = 0, z2 = 0, w1 = 0, w2 = 0;
    let ringPos = 0, rolling = 0, seen = 0, blockIndex = 0;
    for(let i = 0; i < len; i++){
      const x = data[from + i] || 0;
      const y = s.b0 * x + s.b1 * x1 + s.b2 * x2 - s.a1 * y1 - s.a2 * y2;
      x2 = x1; x1 = x; y2 = y1; y1 = y;
      const z = h.b0 * y + h.b1 * z1 + h.b2 * z2 - h.a1 * w1 - h.a2 * w2;
      z2 = z1; z1 = y; w2 = w1; w1 = z;
      const e = z * z;
      rolling += e - ring[ringPos];
      ring[ringPos] = e;
      ringPos = (ringPos + 1) % blockSize;
      seen++;
      if(seen >= blockSize && ((seen - blockSize) % hopSize === 0) && blockIndex < blockCount){
        sums[blockIndex] += rolling / blockSize;
        blockIndex++;
      }
    }
  }
  const absBlocks = [];
  let maxBlock = -Infinity;
  for(let b = 0; b < blockCount; b++){
    const e = sums[b];
    if(e <= 0) continue;
    const l = -0.691 + 10 * Math.log10(e);
    if(l > maxBlock) maxBlock = l;
    if(l > -70) absBlocks.push(e);
  }
  if(absBlocks.length === 0) return null;
  const absMean = absBlocks.reduce((a, v) => a + v, 0) / absBlocks.length;
  const relGate = absMean / 10;
  let sum = 0, count = 0;
  for(let b = 0; b < blockCount; b++){
    const e = sums[b];
    if(e <= 0) continue;
    const l = -0.691 + 10 * Math.log10(e);
    if(l > -70 && e >= relGate){
      sum += e;
      count++;
    }
  }
  if(count === 0) return null;
  const integrated = -0.691 + 10 * Math.log10(sum / count);
  return {integrated, blockCount, maxBlock};
}

/* --- 音量归一化（STABLE 1.56：峰值 / RMS；1.62：LUFS） --- */
function normalizeBuffer(buffer, mode = 'peak', report){
  if(!buffer) return buffer;
  const ch = buffer.numberOfChannels;
  let peak = 0, sumSq = 0, total = 0;
  for(let c=0;c<ch;c++){
    const d = buffer.getChannelData(c);
    for(let i=0;i<d.length;i++){
      const v = d[i];
      const a = v < 0 ? -v : v;
      if(a > peak) peak = a;
      sumSq += v * v;
    }
    total += d.length;
  }
  if(peak < 0.001){
    if(report) report.silentSkipped = true;
    return buffer;
  }
  let gain = 0.991 / peak;
  const lufsTargets = {lufs14:-14, lufs16:-16, lufs23:-23};
  if(mode === 'rms18' || mode === 'rms20' || mode === 'rms23'){
    const rms = total > 0 ? Math.sqrt(sumSq / total) : 0;
    if(rms < 0.001){
      if(report) report.silentSkipped = true;
      return buffer;
    }
    const targetDb = mode === 'rms18' ? -18 : (mode === 'rms20' ? -20 : -23);
    gain = Math.pow(10, targetDb / 20) / rms;
  }else if(mode in lufsTargets){
    const lu = measureLufs(buffer);
    if(!lu || !isFinite(lu.integrated)){
      if(report) report.lufsSkipped = true;
      return buffer;
    }
    const target = lufsTargets[mode];
    gain = Math.pow(10, (target - lu.integrated) / 20);
    if(report){ report.lufsBefore = lu.integrated; report.lufsTarget = target; }
  }
  if(!isFinite(gain) || gain <= 0) return buffer;
  // 任何模式下都不把峰值推到 0dBFS 以上
  if(peak * gain > 0.99){
    gain = 0.99 / peak;
    if(report) report.peakLimited = true;
  }
  if(report) report.gainDb = 20 * Math.log10(gain);
  if(Math.abs(gain - 1) < 1e-6) return buffer;
  const ctx = ensureCtx();
  const nb = ctx.createBuffer(ch, buffer.length, buffer.sampleRate);
  for(let c=0;c<ch;c++){
    const src = buffer.getChannelData(c);
    const dst = nb.getChannelData(c);
    for(let i=0;i<src.length;i++) dst[i] = Math.max(-1, Math.min(1, src[i]*gain));
  }
  return nb;
}

/* STABLE 1.34: 页面加载时恢复工作状态 */
setTimeout(()=>{ restoreAutosave(); }, 500);

