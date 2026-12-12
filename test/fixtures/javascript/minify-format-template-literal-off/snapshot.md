## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,24] )[24,25] {[26,27] return[29,35] string[36,58|37,57]="Cannot find module '" +/-[59,60] name[61,68] +/-[69,70] string[71,74|72,73]="'" ;[74,75] }[76,77] const[78,83] name[84,89] =[90,91] string[92,99|93,98]="plain" ;[99,100] const[101,106] name[107,113] =[114,115] string[116,125|117,124]="prefix-" .[125,126] name[126,132] ([132,133] name[133,137] .[137,138] name[138,144] ([144,145] )[145,146] </>/<=/>=[147,148] num[149,150] )[150,151] ;[151,152] const[153,158] name[159,164] =[165,166] string[167,197|168,196]="a\nb\nc\nd\ne\nf\ng\nh\ni\nj" ;[197,198] const[199,204] name[205,212] =[213,214] `[215,216] template[216,221] ${[221,223] name[223,228] }[228,229] template[229,229] `[229,230] ;[230,231] name[232,239] .[239,240] name[240,243] ([243,244] name[244,251] ([251,252] string[252,257|253,256]="./x" )[257,258] ,[258,259] name[260,265] ,[265,266] name[267,273] ,[273,274] name[275,280] ,[280,281] name[282,289] )[289,290] ;[290,291] end=292
```

## parses: tree

```
Program[0,292] sourceType="module"
  body[0]: FunctionDeclaration[0,77]
    id: Identifier[9,16] name="missing"
    params: Identifier[17,24] name="request"
    body: BlockStatement[26,77]
      body: ReturnStatement[29,75]
        argument: BinaryExpression[36,74] operator="+"
          left: BinaryExpression[36,68] operator="+"
            left: Literal[36,58] value="Cannot find module '" raw="\"Cannot find module '\""
            right: Identifier[61,68] name="request"
          right: Literal[71,74] value="'" raw="\"'\""
  body[1]: VariableDeclaration[78,100] kind="const"
    declarations: VariableDeclarator[84,99]
      id: Identifier[84,89] name="plain"
      init: Literal[92,99] value="plain" raw="\"plain\""
  body[2]: VariableDeclaration[101,152] kind="const"
    declarations: VariableDeclarator[107,151]
      id: Identifier[107,113] name="joined"
      init: CallExpression[116,151]
        callee: MemberExpression[116,132]
          object: Literal[116,125] value="prefix-" raw="\"prefix-\""
          property: Identifier[126,132] name="concat"
        arguments: BinaryExpression[133,150] operator="<"
          left: CallExpression[133,146]
            callee: MemberExpression[133,144]
              object: Identifier[133,137] name="Math"
              property: Identifier[138,144] name="random"
          right: Literal[149,150] value=2 raw="2"
  body[3]: VariableDeclaration[153,198] kind="const"
    declarations: VariableDeclarator[159,197]
      id: Identifier[159,164] name="lines"
      init: Literal[167,197] value="a\nb\nc\nd\ne\nf\ng\nh\ni\nj" raw="\"a\\nb\\nc\\nd\\ne\\nf\\ng\\nh\\ni\\nj\""
  body[4]: VariableDeclaration[199,231] kind="const"
    declarations: VariableDeclarator[205,230]
      id: Identifier[205,212] name="written"
      init: TemplateLiteral[215,230]
        quasis[0]: TemplateElement[216,221] value={"raw":"kept ","cooked":"kept "}
        quasis[1]: TemplateElement[229,229] value={"raw":"","cooked":""} tail
        expressions: Identifier[223,228] name="plain"
  body[5]: ExpressionStatement[232,291]
    expression: CallExpression[232,290]
      callee: MemberExpression[232,243]
        object: Identifier[232,239] name="console"
        property: Identifier[240,243] name="log"
      arguments[0]: CallExpression[244,258]
        callee: Identifier[244,251] name="missing"
        arguments: Literal[252,257] value="./x" raw="\"./x\""
      arguments[1]: Identifier[260,265] name="plain"
      arguments[2]: Identifier[267,273] name="joined"
      arguments[3]: Identifier[275,280] name="lines"
      arguments[4]: Identifier[282,289] name="written"
```

## prints {"mode":"beautify"}: code

```
function missing(request) {
  return "Cannot find module '" + request + "'";
}
const plain = "plain";
const joined = "prefix-".concat(Math.random() < 2);
const lines = "a\nb\nc\nd\ne\nf\ng\nh\ni\nj";
const written = `kept ${plain}`;
console.log(missing("./x"), plain, joined, lines, written);
```

## prints {"mode":"minify"}: code

```
function missing(request){return"Cannot find module '"+request+"'"}const plain="plain";const joined="prefix-".concat(Math.random()<2);const lines="a\nb\nc\nd\ne\nf\ng\nh\ni\nj";const written=`kept ${plain}`;console.log(missing("./x"),plain,joined,lines,written);
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
function missing(request){return`Cannot find module '`+request+`'`}const plain=`plain`,joined=`prefix-${Math.random()<2}`,lines=`a\nb\nc\nd\ne\nf\ng\nh\ni\nj`,written=`kept plain`;console.log(missing(`./x`),plain,joined,lines,written);
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false,"format":{"templateLiteral":false}}: code

```
function missing(request){return"Cannot find module '"+request+"'"}const plain="plain",joined="prefix-".concat(Math.random()<2),lines="a\nb\nc\nd\ne\nf\ng\nh\ni\nj",written="kept plain";console.log(missing("./x"),plain,joined,lines,written);
```

## prints {"mode":"copy"}: code

```
function missing(request) {
	return "Cannot find module '" + request + "'";
}
const plain = "plain";
const joined = "prefix-".concat(Math.random() < 2);
const lines = "a\nb\nc\nd\ne\nf\ng\nh\ni\nj";
const written = `kept ${plain}`;
console.log(missing("./x"), plain, joined, lines, written);

```
