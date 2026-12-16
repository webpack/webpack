var h={x:3,f:function(v){return[this.x,arguments[0],(()=>this.x)()]},g:function(v=this.x){return v}};console.log(JSON.stringify(h.f(7)),h.g())
