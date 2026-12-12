## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] {[12,13] }[13,14] .[14,15] name[15,26] .[26,27] name[27,36] ;[36,37] name[38,43] .[43,44] name[44,60] ([60,61] string[61,64|62,63]="x" ,[64,65] function[66,74] ([75,76] name[76,77] )[77,78] {[79,80] name[82,89] .[89,90] name[90,93] ([93,94] string[94,102|95,101]="setter" ,[102,103] name[104,105] )[105,106] ;[106,107] }[108,109] )[109,110] ;[110,111] function[112,120] name[121,125] ([125,126] )[126,127] {[128,129] const[131,136] name[137,138] =[139,140] {[141,142] }[142,143] ;[143,144] name[146,147] .[147,148] name[148,149] =[150,151] num[152,153] ;[153,154] return[156,162] name[163,164] ;[164,165] }[166,167] var[168,171] name[172,173] =[174,175] name[176,180] ([180,181] )[181,182] ;[182,183] name[184,191] .[191,192] name[192,195] ([195,196] name[196,202] .[202,203] name[203,207] ([207,208] name[208,209] )[209,210] .[210,211] name[211,217] )[217,218] ;[218,219] delete[220,226] name[227,232] .[232,233] name[233,234] ;[234,235] end=236
```

## parses: tree

```
Program[0,236] sourceType="module"
  body[0]: VariableDeclaration[0,37] kind="var"
    declarations: VariableDeclarator[4,36]
      id: Identifier[4,9] name="proto"
      init: MemberExpression[12,36]
        object: MemberExpression[12,26]
          object: ObjectExpression[12,14]
          property: Identifier[15,26] name="constructor"
        property: Identifier[27,36] name="prototype"
  body[1]: ExpressionStatement[38,111]
    expression: CallExpression[38,110]
      callee: MemberExpression[38,60]
        object: Identifier[38,43] name="proto"
        property: Identifier[44,60] name="__defineSetter__"
      arguments[0]: Literal[61,64] value="x" raw="\"x\""
      arguments[1]: FunctionExpression[66,109]
        params: Identifier[76,77] name="v"
        body: BlockStatement[79,109]
          body: ExpressionStatement[82,107]
            expression: CallExpression[82,106]
              callee: MemberExpression[82,93]
                object: Identifier[82,89] name="console"
                property: Identifier[90,93] name="log"
              arguments[0]: Literal[94,102] value="setter" raw="\"setter\""
              arguments[1]: Identifier[104,105] name="v"
  body[2]: FunctionDeclaration[112,167]
    id: Identifier[121,125] name="make"
    body: BlockStatement[128,167]
      body[0]: VariableDeclaration[131,144] kind="const"
        declarations: VariableDeclarator[137,143]
          id: Identifier[137,138] name="o"
          init: ObjectExpression[141,143]
      body[1]: ExpressionStatement[146,154]
        expression: AssignmentExpression[146,153] operator="="
          left: MemberExpression[146,149]
            object: Identifier[146,147] name="o"
            property: Identifier[148,149] name="x"
          right: Literal[152,153] value=1 raw="1"
      body[2]: ReturnStatement[156,165]
        argument: Identifier[163,164] name="o"
  body[3]: VariableDeclaration[168,183] kind="var"
    declarations: VariableDeclarator[172,182]
      id: Identifier[172,173] name="r"
      init: CallExpression[176,182]
        callee: Identifier[176,180] name="make"
  body[4]: ExpressionStatement[184,219]
    expression: CallExpression[184,218]
      callee: MemberExpression[184,195]
        object: Identifier[184,191] name="console"
        property: Identifier[192,195] name="log"
      arguments: MemberExpression[196,217]
        object: CallExpression[196,210]
          callee: MemberExpression[196,207]
            object: Identifier[196,202] name="Object"
            property: Identifier[203,207] name="keys"
          arguments: Identifier[208,209] name="r"
        property: Identifier[211,217] name="length"
  body[5]: ExpressionStatement[220,235]
    expression: UnaryExpression[220,234] prefix operator="delete"
      argument: MemberExpression[227,234]
        object: Identifier[227,232] name="proto"
        property: Identifier[233,234] name="x"
```

## prints {"mode":"beautify"}: code

```
var proto = {}.constructor.prototype;
proto.__defineSetter__(
  "x",
  function(v) {
    console.log("setter", v);
  }
);
function make() {
  const o = {};
  o.x = 1;
  return o;
}
var r = make();
console.log(Object.keys(r).length);
delete proto.x;
```

## prints {"mode":"minify"}: code

```
var proto={}.constructor.prototype;proto.__defineSetter__("x",function(v){console.log("setter",v)});function make(){const o={};o.x=1;return o}var r=make();console.log(Object.keys(r).length);delete proto.x;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var proto={}.constructor.prototype;proto.__defineSetter__("x",function(v){console.log("setter",v)});var r=function(){let o={};return o.x=1,o}();console.log(Object.keys(r).length),delete proto.x;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var proto={}.constructor.prototype;proto.__defineSetter__("x",function(v){console.log("setter",v)});function make(){let o={};return o.x=1,o}var r=make();console.log(Object.keys(r).length),delete proto.x;
```

## prints {"mode":"copy"}: code

```
var proto = {}.constructor.prototype;
proto.__defineSetter__("x", function (v) {
	console.log("setter", v);
});
function make() {
	const o = {};
	o.x = 1;
	return o;
}
var r = make();
console.log(Object.keys(r).length);
delete proto.x;

```
