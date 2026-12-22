## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,21] =[22,23] function[24,32] ([33,34] name[34,38] ,[38,39] name[40,48] )[48,49] {[50,51] name[53,61] ([61,62] )[62,63] ;[63,64] }[65,66] ;[66,67] function[68,76] name[77,83] ([83,84] name[84,89] )[89,90] {[91,92] name[94,97] .[97,98] name[98,102] ([102,103] name[103,108] )[108,109] ;[109,110] }[111,112] var[113,116] name[117,123] =[124,125] function[126,134] ([135,136] name[136,141] )[141,142] {[143,144] name[146,149] .[149,150] name[150,154] ([154,155] name[155,160] )[160,161] ;[161,162] }[163,164] ;[164,165] function[166,174] name[175,181] ([181,182] )[182,183] {[184,185] return[187,193] string[194,199|195,198]="a,b" ;[199,200] }[201,202] name[203,206] ([206,207] string[207,213|208,212]="once" ,[213,214] ([215,216] )[216,217] =>[218,220] {[221,222] name[224,230] ([230,231] num[231,232] )[232,233] ;[233,234] name[236,242] ([242,243] name[243,249] ([249,250] )[250,251] )[251,252] ;[252,253] }[254,255] )[255,256] ;[256,257] name[258,265] .[265,266] name[266,269] ([269,270] name[270,273] .[273,274] name[274,278] ([278,279] )[279,280] )[280,281] ;[281,282] end=283
```

## parses: tree

```
Program[0,283] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,67] kind="var"
    declarations: VariableDeclarator[18,66]
      id: Identifier[18,21] name="run"
      init: FunctionExpression[24,66]
        params[0]: Identifier[34,38] name="name"
        params[1]: Identifier[40,48] name="callback"
        body: BlockStatement[50,66]
          body: ExpressionStatement[53,64]
            expression: CallExpression[53,63]
              callee: Identifier[53,61] name="callback"
  body[2]: FunctionDeclaration[68,112]
    id: Identifier[77,83] name="record"
    params: Identifier[84,89] name="value"
    body: BlockStatement[91,112]
      body: ExpressionStatement[94,110]
        expression: CallExpression[94,109]
          callee: MemberExpression[94,102]
            object: Identifier[94,97] name="log"
            property: Identifier[98,102] name="push"
          arguments: Identifier[103,108] name="value"
  body[3]: VariableDeclaration[113,165] kind="var"
    declarations: VariableDeclarator[117,164]
      id: Identifier[117,123] name="expect"
      init: FunctionExpression[126,164]
        params: Identifier[136,141] name="value"
        body: BlockStatement[143,164]
          body: ExpressionStatement[146,162]
            expression: CallExpression[146,161]
              callee: MemberExpression[146,154]
                object: Identifier[146,149] name="log"
                property: Identifier[150,154] name="push"
              arguments: Identifier[155,160] name="value"
  body[4]: FunctionDeclaration[166,202]
    id: Identifier[175,181] name="joined"
    body: BlockStatement[184,202]
      body: ReturnStatement[187,200]
        argument: Literal[194,199] value="a,b" raw="\"a,b\""
  body[5]: ExpressionStatement[203,257]
    expression: CallExpression[203,256]
      callee: Identifier[203,206] name="run"
      arguments[0]: Literal[207,213] value="once" raw="\"once\""
      arguments[1]: ArrowFunctionExpression[215,255]
        body: BlockStatement[221,255]
          body[0]: ExpressionStatement[224,234]
            expression: CallExpression[224,233]
              callee: Identifier[224,230] name="record"
              arguments: Literal[231,232] value=1 raw="1"
          body[1]: ExpressionStatement[236,253]
            expression: CallExpression[236,252]
              callee: Identifier[236,242] name="expect"
              arguments: CallExpression[243,251]
                callee: Identifier[243,249] name="joined"
  body[6]: ExpressionStatement[258,282]
    expression: CallExpression[258,281]
      callee: MemberExpression[258,269]
        object: Identifier[258,265] name="console"
        property: Identifier[266,269] name="log"
      arguments: CallExpression[270,280]
        callee: MemberExpression[270,278]
          object: Identifier[270,273] name="log"
          property: Identifier[274,278] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var run = function (name, callback) {
  callback();
};
function record(value) {
  log.push(value);
}
var expect = function (value) {
  log.push(value);
};
function joined() {
  return "a,b";
}
run("once", () => {
  record(1);
  expect(joined());
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var run=function(name,callback){callback()};function record(value){log.push(value)}var expect=function(value){log.push(value)};function joined(){return"a,b"}run("once",()=>{record(1);expect(joined())});console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];!function(name,callback){callback()}("once",()=>{log.push(1),function(value){log.push(value)}("a,b")}),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var run = function (name, callback) {
	callback();
};
function record(value) {
	log.push(value);
}
var expect = function (value) {
	log.push(value);
};
function joined() {
	return "a,b";
}
run("once", () => {
	record(1);
	expect(joined());
});
console.log(log.join());

```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"toplevel":true,"unused":false},"mangle":false}: code

```
var log=[],run=function(name,callback){callback()};function record(value){log.push(value)}var expect=function(value){log.push(value)};function joined(){return"a,b"}run("once",()=>{record(1),expect(joined())}),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false},"mangle":false}: code

```
var log=[],run=function(name,callback){callback()};function record(value){log.push(value)}var expect=function(value){log.push(value)};function joined(){return"a,b"}run("once",()=>{record(1);expect(joined())});console.log(log.join());
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{"defaults":false},"mangle":false}: code

```
var log=[];!function(name,callback){callback()}("once",()=>{log.push(1);!function(value){log.push(value)}("a,b")});console.log(log.join());
```
