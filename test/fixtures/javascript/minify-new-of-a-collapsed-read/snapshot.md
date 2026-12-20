## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] )[28,29] {[30,31] this[33,37] .[37,38] name[38,42] =[43,44] true[45,49] ;[49,50] }[51,52] function[53,61] name[62,67] ([67,68] name[68,74] )[74,75] {[76,77] name[79,82] name[83,87] =[88,89] name[90,96] .[96,97] name[97,101] ;[101,102] return[104,110] new[111,114] ([115,116] num[116,117] ,[117,118] name[119,123] )[123,124] ([124,125] )[125,126] ;[126,127] }[128,129] function[130,138] name[139,146] ([146,147] name[147,153] )[153,154] {[155,156] name[158,161] name[162,166] =[167,168] name[169,175] ?.[175,177] name[177,181] ;[181,182] return[184,190] new[191,194] ([195,196] num[196,197] ,[197,198] name[199,203] )[203,204] ([204,205] )[205,206] ;[206,207] }[208,209] const[210,215] name[216,219] =[220,221] {[222,223] name[224,228] :[228,229] num[230,232] }[233,234] ;[234,235] const[236,241] name[242,246] =[247,248] name[249,252] .[252,253] name[253,257] ?.[257,259] name[259,267] ([267,268] )[268,269] ;[269,270] name[271,274] .[274,275] name[275,279] ([279,280] name[280,285] ([285,286] {[286,287] name[288,292] :[292,293] name[294,298] }[299,300] )[300,301] .[301,302] name[302,306] ,[306,307] name[308,315] ([315,316] {[316,317] name[318,322] :[322,323] name[324,328] }[329,330] )[330,331] .[331,332] name[332,336] ,[336,337] name[338,342] )[342,343] ;[343,344] name[345,352] .[352,353] name[353,356] ([356,357] name[357,360] .[360,361] name[361,365] ([365,366] )[366,367] )[367,368] ;[368,369] end=370
```

## parses: tree

```
Program[0,370] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,52]
    id: Identifier[23,27] name="Made"
    body: BlockStatement[30,52]
      body: ExpressionStatement[33,50]
        expression: AssignmentExpression[33,49] operator="="
          left: MemberExpression[33,42]
            object: ThisExpression[33,37]
            property: Identifier[38,42] name="made"
          right: Literal[45,49] value=true raw="true"
  body[2]: FunctionDeclaration[53,129]
    id: Identifier[62,67] name="plain"
    params: Identifier[68,74] name="holder"
    body: BlockStatement[76,129]
      body[0]: VariableDeclaration[79,102] kind="let"
        declarations: VariableDeclarator[83,101]
          id: Identifier[83,87] name="made"
          init: MemberExpression[90,101]
            object: Identifier[90,96] name="holder"
            property: Identifier[97,101] name="make"
      body[1]: ReturnStatement[104,127]
        argument: NewExpression[111,126]
          callee: SequenceExpression[116,123]
            expressions[0]: Literal[116,117] value=0 raw="0"
            expressions[1]: Identifier[119,123] name="made"
  body[3]: FunctionDeclaration[130,209]
    id: Identifier[139,146] name="chained"
    params: Identifier[147,153] name="holder"
    body: BlockStatement[155,209]
      body[0]: VariableDeclaration[158,182] kind="let"
        declarations: VariableDeclarator[162,181]
          id: Identifier[162,166] name="made"
          init: ChainExpression[169,181]
            expression: MemberExpression[169,181] optional
              object: Identifier[169,175] name="holder"
              property: Identifier[177,181] name="make"
      body[1]: ReturnStatement[184,207]
        argument: NewExpression[191,206]
          callee: SequenceExpression[196,203]
            expressions[0]: Literal[196,197] value=0 raw="0"
            expressions[1]: Identifier[199,203] name="made"
  body[4]: VariableDeclaration[210,235] kind="const"
    declarations: VariableDeclarator[216,234]
      id: Identifier[216,219] name="box"
      init: ObjectExpression[222,234]
        properties: Property[224,232] kind="init"
          key: Identifier[224,228] name="size"
          value: Literal[230,232] value=42 raw="42"
  body[5]: VariableDeclaration[236,270] kind="const"
    declarations: VariableDeclarator[242,269]
      id: Identifier[242,246] name="text"
      init: ChainExpression[249,269]
        expression: CallExpression[249,269]
          callee: MemberExpression[249,267] optional
            object: MemberExpression[249,257]
              object: Identifier[249,252] name="box"
              property: Identifier[253,257] name="size"
            property: Identifier[259,267] name="toString"
  body[6]: ExpressionStatement[271,344]
    expression: CallExpression[271,343]
      callee: MemberExpression[271,279]
        object: Identifier[271,274] name="log"
        property: Identifier[275,279] name="push"
      arguments[0]: MemberExpression[280,306]
        object: CallExpression[280,301]
          callee: Identifier[280,285] name="plain"
          arguments: ObjectExpression[286,300]
            properties: Property[288,298] kind="init"
              key: Identifier[288,292] name="make"
              value: Identifier[294,298] name="Made"
        property: Identifier[302,306] name="made"
      arguments[1]: MemberExpression[308,336]
        object: CallExpression[308,331]
          callee: Identifier[308,315] name="chained"
          arguments: ObjectExpression[316,330]
            properties: Property[318,328] kind="init"
              key: Identifier[318,322] name="make"
              value: Identifier[324,328] name="Made"
        property: Identifier[332,336] name="made"
      arguments[2]: Identifier[338,342] name="text"
  body[7]: ExpressionStatement[345,369]
    expression: CallExpression[345,368]
      callee: MemberExpression[345,356]
        object: Identifier[345,352] name="console"
        property: Identifier[353,356] name="log"
      arguments: CallExpression[357,367]
        callee: MemberExpression[357,365]
          object: Identifier[357,360] name="log"
          property: Identifier[361,365] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function Made() {
  this.made = true;
}
function plain(holder) {
  let made = holder.make;
  return new (0, made)();
}
function chained(holder) {
  let made = holder?.make;
  return new (0, made)();
}
const box = { size: 42 };
const text = box.size?.toString();
log.push(plain({ make: Made }).made, chained({ make: Made }).made, text);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function Made(){this.made=true}function plain(holder){let made=holder.make;return new(0,made)}function chained(holder){let made=holder?.make;return new(0,made)}const box={size:42};const text=box.size?.toString();log.push(plain({make:Made}).made,chained({make:Made}).made,text);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function Made(){this.made=!0}function plain(holder){return new holder.make}function chained(holder){return new(holder?.make)}const box={size:42},text=box.size?.toString();log.push(plain({make:Made}).made,chained({make:Made}).made,text),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function Made(){this.made=!0}function plain(holder){return new holder.make}function chained(holder){return new(holder?.make)}const box={size:42},text=box.size?.toString();log.push(plain({make:Made}).made,chained({make:Made}).made,text),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function Made() {
	this.made = true;
}
function plain(holder) {
	let made = holder.make;
	return new (0, made)();
}
function chained(holder) {
	let made = holder?.make;
	return new (0, made)();
}
const box = { size: 42 };
const text = box.size?.toString();
log.push(plain({ make: Made }).made, chained({ make: Made }).made, text);
console.log(log.join());

```
