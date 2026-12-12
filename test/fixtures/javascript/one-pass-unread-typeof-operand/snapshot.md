## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] var[15,18] name[19,25] =[26,27] {[28,29] name[31,34] name[35,36] ([36,37] )[37,38] {[39,40] name[43,48] ++/--[48,50] ;[50,51] return[54,60] num[61,62] ;[62,63] }[65,66] }[67,68] ;[68,69] function[70,78] name[79,82] ([82,83] )[83,84] {[85,86] return[88,94] ++/--[95,97] name[97,102] ;[102,103] }[104,105] typeof[106,112] void[113,117] name[118,121] ([121,122] )[122,123] ;[123,124] typeof[125,131] !/~[132,133] name[133,139] .[139,140] name[140,141] ;[141,142] typeof[143,149] typeof[150,156] name[157,160] ([160,161] )[161,162] ;[162,163] +/-[164,165] void[165,169] name[170,176] .[176,177] name[177,178] ;[178,179] typeof[180,186] void[187,191] ([192,193] function[193,201] ([202,203] )[203,204] {[205,206] name[208,215] .[215,216] name[216,219] ([219,220] string[220,228|221,227]="called" ,[228,229] name[230,235] )[235,236] ;[236,237] }[238,239] )[239,240] ([240,241] )[241,242] ;[242,243] name[244,247] ([247,248] )[248,249] ,[249,250] typeof[251,257] void[258,262] name[263,266] ([266,267] )[267,268] ;[268,269] function[270,278] name[279,282] ([282,283] )[283,284] {[285,286] name[288,295] .[295,296] name[296,299] ([299,300] string[300,305|301,304]="log" ,[305,306] name[307,312] )[312,313] ;[313,314] }[315,316] try[317,320] {[321,322] typeof[324,330] void[331,335] name[336,350] ;[350,351] }[352,353] catch[354,359] ([360,361] name[361,362] )[362,363] {[364,365] name[367,374] .[374,375] name[375,378] ([378,379] name[379,380] .[380,381] name[381,385] )[385,386] ;[386,387] }[388,389] typeof[390,396] name[397,410] ;[410,411] name[412,419] .[419,420] name[420,423] ([423,424] name[424,429] ,[429,430] typeof[431,437] void[438,442] name[443,446] ([446,447] )[447,448] ,[448,449] name[450,455] )[455,456] ;[456,457] end=458
```

## parses: tree

```
Program[0,458] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=0 raw="0"
  body[1]: VariableDeclaration[15,69] kind="var"
    declarations: VariableDeclarator[19,68]
      id: Identifier[19,25] name="holder"
      init: ObjectExpression[28,68]
        properties: Property[31,66] kind="get"
          key: Identifier[35,36] name="x"
          value: FunctionExpression[36,66]
            body: BlockStatement[39,66]
              body[0]: ExpressionStatement[43,51]
                expression: UpdateExpression[43,50] operator="++"
                  argument: Identifier[43,48] name="count"
              body[1]: ReturnStatement[54,63]
                argument: Literal[61,62] value=1 raw="1"
  body[2]: FunctionDeclaration[70,105]
    id: Identifier[79,82] name="run"
    body: BlockStatement[85,105]
      body: ReturnStatement[88,103]
        argument: UpdateExpression[95,102] prefix operator="++"
          argument: Identifier[97,102] name="count"
  body[3]: ExpressionStatement[106,124]
    expression: UnaryExpression[106,123] prefix operator="typeof"
      argument: UnaryExpression[113,123] prefix operator="void"
        argument: CallExpression[118,123]
          callee: Identifier[118,121] name="run"
  body[4]: ExpressionStatement[125,142]
    expression: UnaryExpression[125,141] prefix operator="typeof"
      argument: UnaryExpression[132,141] prefix operator="!"
        argument: MemberExpression[133,141]
          object: Identifier[133,139] name="holder"
          property: Identifier[140,141] name="x"
  body[5]: ExpressionStatement[143,163]
    expression: UnaryExpression[143,162] prefix operator="typeof"
      argument: UnaryExpression[150,162] prefix operator="typeof"
        argument: CallExpression[157,162]
          callee: Identifier[157,160] name="run"
  body[6]: ExpressionStatement[164,179]
    expression: UnaryExpression[164,178] prefix operator="-"
      argument: UnaryExpression[165,178] prefix operator="void"
        argument: MemberExpression[170,178]
          object: Identifier[170,176] name="holder"
          property: Identifier[177,178] name="x"
  body[7]: ExpressionStatement[180,243]
    expression: UnaryExpression[180,242] prefix operator="typeof"
      argument: UnaryExpression[187,242] prefix operator="void"
        argument: CallExpression[192,242]
          callee: FunctionExpression[193,239]
            body: BlockStatement[205,239]
              body: ExpressionStatement[208,237]
                expression: CallExpression[208,236]
                  callee: MemberExpression[208,219]
                    object: Identifier[208,215] name="console"
                    property: Identifier[216,219] name="log"
                  arguments[0]: Literal[220,228] value="called" raw="\"called\""
                  arguments[1]: Identifier[230,235] name="count"
  body[8]: ExpressionStatement[244,269]
    expression: SequenceExpression[244,268]
      expressions[0]: CallExpression[244,249]
        callee: Identifier[244,247] name="log"
      expressions[1]: UnaryExpression[251,268] prefix operator="typeof"
        argument: UnaryExpression[258,268] prefix operator="void"
          argument: CallExpression[263,268]
            callee: Identifier[263,266] name="run"
  body[9]: FunctionDeclaration[270,316]
    id: Identifier[279,282] name="log"
    body: BlockStatement[285,316]
      body: ExpressionStatement[288,314]
        expression: CallExpression[288,313]
          callee: MemberExpression[288,299]
            object: Identifier[288,295] name="console"
            property: Identifier[296,299] name="log"
          arguments[0]: Literal[300,305] value="log" raw="\"log\""
          arguments[1]: Identifier[307,312] name="count"
  body[10]: TryStatement[317,389]
    block: BlockStatement[321,353]
      body: ExpressionStatement[324,351]
        expression: UnaryExpression[324,350] prefix operator="typeof"
          argument: UnaryExpression[331,350] prefix operator="void"
            argument: Identifier[336,350] name="undeclaredName"
    handler: CatchClause[354,389]
      param: Identifier[361,362] name="e"
      body: BlockStatement[364,389]
        body: ExpressionStatement[367,387]
          expression: CallExpression[367,386]
            callee: MemberExpression[367,378]
              object: Identifier[367,374] name="console"
              property: Identifier[375,378] name="log"
            arguments: MemberExpression[379,385]
              object: Identifier[379,380] name="e"
              property: Identifier[381,385] name="name"
  body[11]: ExpressionStatement[390,411]
    expression: UnaryExpression[390,410] prefix operator="typeof"
      argument: Identifier[397,410] name="undeclaredToo"
  body[12]: ExpressionStatement[412,457]
    expression: CallExpression[412,456]
      callee: MemberExpression[412,423]
        object: Identifier[412,419] name="console"
        property: Identifier[420,423] name="log"
      arguments[0]: Identifier[424,429] name="count"
      arguments[1]: UnaryExpression[431,448] prefix operator="typeof"
        argument: UnaryExpression[438,448] prefix operator="void"
          argument: CallExpression[443,448]
            callee: Identifier[443,446] name="run"
      arguments[2]: Identifier[450,455] name="count"
```

## prints {"mode":"beautify"}: code

```
var count = 0;
var holder =
  {
    get x() {
      count++;
      return 1;
    }
  };
function run() {
  return ++count;
}
typeof void run();
typeof !holder.x;
typeof typeof run();
-void holder.x;
typeof void function() {
  console.log("called", count);
}();
log(), typeof void run();
function log() {
  console.log("log", count);
}
try {
  typeof void undeclaredName;
} catch (e) {
  console.log(e.name);
}
typeof undeclaredToo;
console.log(count, typeof void run(), count);
```

## prints {"mode":"minify"}: code

```
var count=0;var holder={get x(){count++;return 1}};function run(){return++count}typeof void run();typeof!holder.x;typeof typeof run();-void holder.x;typeof void function(){console.log("called",count)}();log(),typeof void run();function log(){console.log("log",count)}try{typeof void undeclaredName}catch(e){console.log(e.name)}typeof undeclaredToo;console.log(count,typeof void run(),count);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var count=0,holder={get x(){return count++,1}};function run(){return++count}run(),holder.x,run(),holder.x,console.log("called",count),console.log("log",count),run();try{undeclaredName}catch(e){console.log(e.name)}console.log(count,typeof void run(),count);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=0,holder={get x(){return count++,1}};function run(){return++count}run(),holder.x,run(),holder.x,console.log("called",count),log(),run();function log(){console.log("log",count)}try{undeclaredName}catch(e){console.log(e.name)}console.log(count,typeof void run(),count);
```

## prints {"mode":"copy"}: code

```
var count = 0;
var holder = {
	get x() {
		count++;
		return 1;
	}
};
function run() {
	return ++count;
}
typeof void run();
typeof !holder.x;
typeof typeof run();
-void holder.x;
typeof void (function () {
	console.log("called", count);
})();
log(), typeof void run();
function log() {
	console.log("log", count);
}
try {
	typeof void undeclaredName;
} catch (e) {
	console.log(e.name);
}
typeof undeclaredToo;
console.log(count, typeof void run(), count);

```
