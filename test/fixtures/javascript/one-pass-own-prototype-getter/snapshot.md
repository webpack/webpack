## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] num[11,12] ;[12,13] var[14,17] name[18,23] =[24,25] name[26,34] .[34,35] name[35,44] ;[44,45] name[46,52] .[52,53] name[53,67] ([67,68] name[68,73] ,[73,74] string[75,86|76,85]="prototype" ,[86,87] {[88,89] name[91,103] :[103,104] true[105,109] ,[109,110] name[112,115] :[115,116] function[117,125] ([126,127] )[127,128] {[129,130] name[133,137] ++/--[137,139] ;[139,140] }[142,143] }[144,145] )[145,146] ;[146,147] ([148,149] function[149,157] ([158,159] )[159,160] {[161,162] }[162,163] )[163,164] .[164,165] name[165,174] ;[174,175] ([176,177] function[177,185] *[185,186] ([187,188] )[188,189] {[190,191] }[191,192] )[192,193] .[193,194] name[194,203] ;[203,204] ([205,206] class[206,211] {[212,213] }[213,214] )[214,215] .[215,216] name[216,225] ;[225,226] ([227,228] name[228,233] function[234,242] ([243,244] )[244,245] {[246,247] }[247,248] )[248,249] .[249,250] name[250,259] ;[259,260] ([261,262] ([262,263] )[263,264] =>[265,267] {[268,269] }[269,270] )[270,271] .[271,272] name[272,281] ;[281,282] delete[283,289] name[290,295] .[295,296] name[296,305] ;[305,306] name[307,314] .[314,315] name[315,318] ([318,319] name[319,323] )[323,324] ;[324,325] end=326
```

## parses: tree

```
Program[0,326] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,8] name="hits"
      init: Literal[11,12] value=0 raw="0"
  body[1]: VariableDeclaration[14,45] kind="var"
    declarations: VariableDeclarator[18,44]
      id: Identifier[18,23] name="proto"
      init: MemberExpression[26,44]
        object: Identifier[26,34] name="Function"
        property: Identifier[35,44] name="prototype"
  body[2]: ExpressionStatement[46,147]
    expression: CallExpression[46,146]
      callee: MemberExpression[46,67]
        object: Identifier[46,52] name="Object"
        property: Identifier[53,67] name="defineProperty"
      arguments[0]: Identifier[68,73] name="proto"
      arguments[1]: Literal[75,86] value="prototype" raw="\"prototype\""
      arguments[2]: ObjectExpression[88,145]
        properties[0]: Property[91,109] kind="init"
          key: Identifier[91,103] name="configurable"
          value: Literal[105,109] value=true raw="true"
        properties[1]: Property[112,143] kind="init"
          key: Identifier[112,115] name="get"
          value: FunctionExpression[117,143]
            body: BlockStatement[129,143]
              body: ExpressionStatement[133,140]
                expression: UpdateExpression[133,139] operator="++"
                  argument: Identifier[133,137] name="hits"
  body[3]: ExpressionStatement[148,175]
    expression: MemberExpression[148,174]
      object: FunctionExpression[149,163]
        body: BlockStatement[161,163]
      property: Identifier[165,174] name="prototype"
  body[4]: ExpressionStatement[176,204]
    expression: MemberExpression[176,203]
      object: FunctionExpression[177,192] generator
        body: BlockStatement[190,192]
      property: Identifier[194,203] name="prototype"
  body[5]: ExpressionStatement[205,226]
    expression: MemberExpression[205,225]
      object: ClassExpression[206,214]
        body: ClassBody[212,214]
      property: Identifier[216,225] name="prototype"
  body[6]: ExpressionStatement[227,260]
    expression: MemberExpression[227,259]
      object: FunctionExpression[228,248] async
        body: BlockStatement[246,248]
      property: Identifier[250,259] name="prototype"
  body[7]: ExpressionStatement[261,282]
    expression: MemberExpression[261,281]
      object: ArrowFunctionExpression[262,270]
        body: BlockStatement[268,270]
      property: Identifier[272,281] name="prototype"
  body[8]: ExpressionStatement[283,306]
    expression: UnaryExpression[283,305] prefix operator="delete"
      argument: MemberExpression[290,305]
        object: Identifier[290,295] name="proto"
        property: Identifier[296,305] name="prototype"
  body[9]: ExpressionStatement[307,325]
    expression: CallExpression[307,324]
      callee: MemberExpression[307,318]
        object: Identifier[307,314] name="console"
        property: Identifier[315,318] name="log"
      arguments: Identifier[319,323] name="hits"
```

## prints {"mode":"beautify"}: code

```
var hits = 0;
var proto = Function.prototype;
Object.defineProperty(
  proto,
  "prototype",
  {
    configurable: true,
    get: function () {
      hits++;
    },
  }
);
(function () {}).prototype;
(function* () {}).prototype;
(class {}).prototype;
(async function () {}).prototype;
(() => {}).prototype;
delete proto.prototype;
console.log(hits);
```

## prints {"mode":"minify"}: code

```
var hits=0;var proto=Function.prototype;Object.defineProperty(proto,"prototype",{configurable:true,get:function(){hits++}});(function(){}).prototype;(function*(){}).prototype;(class{}).prototype;(async function(){}).prototype;(()=>{}).prototype;delete proto.prototype;console.log(hits);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var hits=0,proto=Function.prototype;Object.defineProperty(proto,"prototype",{configurable:!0,get:function(){hits++}});(async function(){}).prototype;(()=>{}).prototype;delete proto.prototype;console.log(hits);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var hits=0,proto=Function.prototype;Object.defineProperty(proto,"prototype",{configurable:!0,get:function(){hits++}});(async function(){}).prototype;(()=>{}).prototype;delete proto.prototype;console.log(hits);
```

## prints {"mode":"copy"}: code

```
var hits = 0;
var proto = Function.prototype;
Object.defineProperty(proto, "prototype", {
	configurable: true,
	get: function () {
		hits++;
	}
});
(function () {}).prototype;
(function* () {}).prototype;
(class {}).prototype;
(async function () {}).prototype;
(() => {}).prototype;
delete proto.prototype;
console.log(hits);

```
