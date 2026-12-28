function sample(){value=2;var value=value;return value+this.flag;}
var holder={flag:7,run:sample};console.log(holder.run());
