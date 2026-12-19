## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] name[23,30] .[30,31] name[31,34] ([34,35] typeof[35,41] name[42,47] )[47,48] ;[48,49] }[50,51] name[52,56] ([56,57] [[57,58] ][58,59] [[59,60] string[60,66|61,65]="push" ][66,67] )[67,68] ;[68,69] name[70,74] ([74,75] [[75,76] ][76,77] [[77,78] string[78,84|79,83]="push" ][84,85] )[85,86] ;[86,87] name[88,95] .[95,96] name[96,99] ([99,100] [[100,101] ][101,102] [[102,103] num[103,104] ][104,105] )[105,106] ;[106,107] name[108,115] .[115,116] name[116,119] ([119,120] string[120,129|121,128]="barrier" )[129,130] ;[130,131] name[132,139] .[139,140] name[140,143] ([143,144] [[144,145] ][145,146] [[146,147] num[147,148] ][148,149] )[149,150] ;[150,151] var[152,155] name[156,159] =[160,161] num[162,163] ;[163,164] name[165,169] ([169,170] [[170,171] ][171,172] [[172,173] name[173,176] ++/--[176,178] ][178,179] )[179,180] ;[180,181] name[182,186] ([186,187] [[187,188] ][188,189] [[189,190] name[190,193] ++/--[193,195] ][195,196] )[196,197] ;[197,198] name[199,206] .[206,207] name[207,210] ([210,211] name[211,214] )[214,215] ;[215,216] end=217
```

## parses: tree

```
Program[0,217] sourceType="module"
  body[0]: FunctionDeclaration[0,51]
    id: Identifier[9,13] name="take"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,51]
      body: ExpressionStatement[23,49]
        expression: CallExpression[23,48]
          callee: MemberExpression[23,34]
            object: Identifier[23,30] name="console"
            property: Identifier[31,34] name="log"
          arguments: UnaryExpression[35,47] prefix operator="typeof"
            argument: Identifier[42,47] name="value"
  body[1]: ExpressionStatement[52,69]
    expression: CallExpression[52,68]
      callee: Identifier[52,56] name="take"
      arguments: MemberExpression[57,67] computed
        object: ArrayExpression[57,59]
        property: Literal[60,66] value="push" raw="\"push\""
  body[2]: ExpressionStatement[70,87]
    expression: CallExpression[70,86]
      callee: Identifier[70,74] name="take"
      arguments: MemberExpression[75,85] computed
        object: ArrayExpression[75,77]
        property: Literal[78,84] value="push" raw="\"push\""
  body[3]: ExpressionStatement[88,107]
    expression: CallExpression[88,106]
      callee: MemberExpression[88,99]
        object: Identifier[88,95] name="console"
        property: Identifier[96,99] name="log"
      arguments: MemberExpression[100,105] computed
        object: ArrayExpression[100,102]
        property: Literal[103,104] value=0 raw="0"
  body[4]: ExpressionStatement[108,131]
    expression: CallExpression[108,130]
      callee: MemberExpression[108,119]
        object: Identifier[108,115] name="console"
        property: Identifier[116,119] name="log"
      arguments: Literal[120,129] value="barrier" raw="\"barrier\""
  body[5]: ExpressionStatement[132,151]
    expression: CallExpression[132,150]
      callee: MemberExpression[132,143]
        object: Identifier[132,139] name="console"
        property: Identifier[140,143] name="log"
      arguments: MemberExpression[144,149] computed
        object: ArrayExpression[144,146]
        property: Literal[147,148] value=0 raw="0"
  body[6]: VariableDeclaration[152,164] kind="var"
    declarations: VariableDeclarator[156,163]
      id: Identifier[156,159] name="key"
      init: Literal[162,163] value=0 raw="0"
  body[7]: ExpressionStatement[165,181]
    expression: CallExpression[165,180]
      callee: Identifier[165,169] name="take"
      arguments: MemberExpression[170,179] computed
        object: ArrayExpression[170,172]
        property: UpdateExpression[173,178] operator="++"
          argument: Identifier[173,176] name="key"
  body[8]: ExpressionStatement[182,198]
    expression: CallExpression[182,197]
      callee: Identifier[182,186] name="take"
      arguments: MemberExpression[187,196] computed
        object: ArrayExpression[187,189]
        property: UpdateExpression[190,195] operator="++"
          argument: Identifier[190,193] name="key"
  body[9]: ExpressionStatement[199,216]
    expression: CallExpression[199,215]
      callee: MemberExpression[199,210]
        object: Identifier[199,206] name="console"
        property: Identifier[207,210] name="log"
      arguments: Identifier[211,214] name="key"
```

## prints {"mode":"beautify"}: code

```
function take(value) {
  console.log(typeof value);
}
take([]["push"]);
take([]["push"]);
console.log([][0]);
console.log("barrier");
console.log([][0]);
var key = 0;
take([][key++]);
take([][key++]);
console.log(key);
```

## prints {"mode":"minify"}: code

```
function take(value){console.log(typeof value)}take([]["push"]);take([]["push"]);console.log([][0]);console.log("barrier");console.log([][0]);var key=0;take([][key++]);take([][key++]);console.log(key);
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false,"ecma":2020}: code

```
function take(value){console.log(typeof value)}take([].push),take([].push),console.log([][0]),console.log(`barrier`),console.log([][0]);var key=0;take([][key++]),take([][key++]),console.log(key);
```

## prints {"mode":"copy"}: code

```
function take(value) { console.log(typeof value); }
take([]["push"]);
take([]["push"]);
console.log([][0]);
console.log("barrier");
console.log([][0]);
var key = 0;
take([][key++]);
take([][key++]);
console.log(key);

```
