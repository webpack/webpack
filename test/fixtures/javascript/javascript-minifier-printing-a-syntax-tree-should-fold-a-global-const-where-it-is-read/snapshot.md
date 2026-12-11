## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] string[13,25|14,24]="production" ;[25,26] const[27,32] name[33,40] =[41,42] name[43,47] ==/!=/===/!==[48,51] string[52,57|53,56]="foo" ||[58,60] name[61,65] ==/!=/===/!==[66,69] string[70,75|71,74]="bar" ;[75,76] if[77,79] ([80,81] name[81,88] )[88,89] name[90,102] ([102,103] )[103,104] ;[104,105] const[106,111] name[112,116] =[117,118] string[119,124|120,123]="web" ;[124,125] name[126,129] ([129,130] name[130,134] ,[134,135] `[136,137] template[137,137] ${[137,139] name[139,143] }[143,144] template[144,149] `[149,150] )[150,151] ;[151,152] name[153,156] name[157,162] =[163,164] num[165,166] ;[166,167] name[168,171] ([171,172] name[172,177] +/-[178,179] num[180,181] )[181,182] ;[182,183] var[184,187] name[188,192] =[193,194] num[195,196] ;[196,197] name[198,201] ([201,202] name[202,206] +/-[207,208] num[209,210] )[210,211] ;[211,212] name[213,214] ([214,215] )[215,216] ;[216,217] const[218,223] name[224,229] =[230,231] num[232,233] ;[233,234] function[235,243] name[244,245] ([245,246] )[246,247] {[248,249] return[250,256] name[257,262] +/-[263,264] num[265,266] }[267,268] end=269
```

## parses: tree

```
Program[0,269] sourceType="module"
  body[0]: VariableDeclaration[0,26] kind="const"
    declarations: VariableDeclarator[6,25]
      id: Identifier[6,10] name="MODE"
      init: Literal[13,25] value="production" raw="\"production\""
  body[1]: VariableDeclaration[27,76] kind="const"
    declarations: VariableDeclarator[33,75]
      id: Identifier[33,40] name="ENABLED"
      init: LogicalExpression[43,75] operator="||"
        left: BinaryExpression[43,57] operator="==="
          left: Identifier[43,47] name="MODE"
          right: Literal[52,57] value="foo" raw="\"foo\""
        right: BinaryExpression[61,75] operator="==="
          left: Identifier[61,65] name="MODE"
          right: Literal[70,75] value="bar" raw="\"bar\""
  body[2]: IfStatement[77,105]
    test: Identifier[81,88] name="ENABLED"
    consequent: ExpressionStatement[90,105]
      expression: CallExpression[90,104]
        callee: Identifier[90,102] name="longFunction"
  body[3]: VariableDeclaration[106,125] kind="const"
    declarations: VariableDeclarator[112,124]
      id: Identifier[112,116] name="name"
      init: Literal[119,124] value="web" raw="\"web\""
  body[4]: ExpressionStatement[126,152]
    expression: CallExpression[126,151]
      callee: Identifier[126,129] name="log"
      arguments[0]: Identifier[130,134] name="name"
      arguments[1]: TemplateLiteral[136,150]
        quasis[0]: TemplateElement[137,137] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[144,149] value={"raw":" page","cooked":" page"} tail
        expressions: Identifier[139,143] name="name"
  body[5]: VariableDeclaration[153,167] kind="let"
    declarations: VariableDeclarator[157,166]
      id: Identifier[157,162] name="later"
      init: Literal[165,166] value=1 raw="1"
  body[6]: ExpressionStatement[168,183]
    expression: CallExpression[168,182]
      callee: Identifier[168,171] name="log"
      arguments: BinaryExpression[172,181] operator="+"
        left: Identifier[172,177] name="later"
        right: Literal[180,181] value=1 raw="1"
  body[7]: VariableDeclaration[184,197] kind="var"
    declarations: VariableDeclarator[188,196]
      id: Identifier[188,192] name="some"
      init: Literal[195,196] value=1 raw="1"
  body[8]: ExpressionStatement[198,212]
    expression: CallExpression[198,211]
      callee: Identifier[198,201] name="log"
      arguments: BinaryExpression[202,210] operator="+"
        left: Identifier[202,206] name="some"
        right: Literal[209,210] value=1 raw="1"
  body[9]: ExpressionStatement[213,217]
    expression: CallExpression[213,216]
      callee: Identifier[213,214] name="f"
  body[10]: VariableDeclaration[218,234] kind="const"
    declarations: VariableDeclarator[224,233]
      id: Identifier[224,229] name="early"
      init: Literal[232,233] value=2 raw="2"
  body[11]: FunctionDeclaration[235,268]
    id: Identifier[244,245] name="f"
    body: BlockStatement[248,268]
      body: ReturnStatement[250,266]
        argument: BinaryExpression[257,266] operator="+"
          left: Identifier[257,262] name="early"
          right: Literal[265,266] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const MODE = "production";
const ENABLED = MODE === "foo" || MODE === "bar";
if (ENABLED) longFunction();
const name = "web";
log(name, `${name} page`);
let later = 1;
log(later + 1);
var some = 1;
log(some + 1);
f();
const early = 2;
function f() {
  return early + 1;
}
```

## prints {"mode":"minify"}: code

```
const MODE="production";const ENABLED=MODE==="foo"||MODE==="bar";if(ENABLED)longFunction();const name="web";log(name,`${name} page`);let later=1;log(later+1);var some=1;log(some+1);f();const early=2;function f(){return early+1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
const MODE="production",ENABLED=!1,name="web";log(name,"web page");let later=1;log(later+1);var some=1;log(some+1),f();const early=2;function f(){return early+1}
```

## prints {"mode":"copy"}: code

```
const MODE = "production";
const ENABLED = MODE === "foo" || MODE === "bar";
if (ENABLED) longFunction();
const name = "web";
log(name, `${name} page`);
let later = 1;
log(later + 1);
var some = 1;
log(some + 1);
f();
const early = 2;
function f() { return early + 1 }

```
