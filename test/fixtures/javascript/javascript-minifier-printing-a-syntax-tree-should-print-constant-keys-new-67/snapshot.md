## tokenizes: tokens

```
export[0,6] function[7,15] name[16,19] ([19,20] name[20,21] )[21,22] {[22,23] string[23,35|24,34]="use strict" ;[35,36] name[36,37] =[37,38] name[38,42] ;[42,43] return[43,49] name[50,51] ([51,52] string[52,58|53,57]="this" )[58,59] }[59,60] export[60,66] function[67,75] name[76,77] ([77,78] name[78,79] )[79,80] {[80,81] name[81,82] ([82,83] )[83,84] ;[84,85] name[85,86] =[86,87] name[87,94] ;[94,95] return[95,101] typeof[102,108] name[109,110] }[110,111] export[111,117] function[118,126] name[127,128] ([128,129] )[129,130] {[130,131] name[131,132] ([132,133] )[133,134] ;[134,135] name[135,136] =[136,137] num[137,138] ;[138,139] return[139,145] name[146,147] ;[147,148] name[148,151] name[152,153] }[153,154] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body[0]: ExportNamedDeclaration[0,60]
    declaration: FunctionDeclaration[7,60]
      id: Identifier[16,19] name="run"
      params: Identifier[20,21] name="f"
      body: BlockStatement[22,60]
        body[0]: ExpressionStatement[23,36] directive="use strict"
          expression: Literal[23,35] value="use strict" raw="\"use strict\""
        body[1]: ExpressionStatement[36,43]
          expression: AssignmentExpression[36,42] operator="="
            left: Identifier[36,37] name="f"
            right: Identifier[38,42] name="eval"
        body[2]: ReturnStatement[43,59]
          argument: CallExpression[50,59]
            callee: Identifier[50,51] name="f"
            arguments: Literal[52,58] value="this" raw="\"this\""
  body[1]: ExportNamedDeclaration[60,111]
    declaration: FunctionDeclaration[67,111]
      id: Identifier[76,77] name="t"
      params: Identifier[78,79] name="f"
      body: BlockStatement[80,111]
        body[0]: ExpressionStatement[81,85]
          expression: CallExpression[81,84]
            callee: Identifier[81,82] name="g"
        body[1]: ExpressionStatement[85,95]
          expression: AssignmentExpression[85,94] operator="="
            left: Identifier[85,86] name="f"
            right: Identifier[87,94] name="missing"
        body[2]: ReturnStatement[95,110]
          argument: UnaryExpression[102,110] prefix operator="typeof"
            argument: Identifier[109,110] name="f"
  body[2]: ExportNamedDeclaration[111,154]
    declaration: FunctionDeclaration[118,154]
      id: Identifier[127,128] name="d"
      body: BlockStatement[130,154]
        body[0]: ExpressionStatement[131,135]
          expression: CallExpression[131,134]
            callee: Identifier[131,132] name="g"
        body[1]: ExpressionStatement[135,139]
          expression: AssignmentExpression[135,138] operator="="
            left: Identifier[135,136] name="x"
            right: Literal[137,138] value=1 raw="1"
        body[2]: ReturnStatement[139,148]
          argument: Identifier[146,147] name="x"
        body[3]: VariableDeclaration[148,153] kind="let"
          declarations: VariableDeclarator[152,153]
            id: Identifier[152,153] name="x"
```

## prints {"mode":"beautify"}: code

```
export function run(f) {
  "use strict";
  f = eval;
  return f("this");
}
export function t(f) {
  g();
  f = missing;
  return typeof f;
}
export function d() {
  g();
  x = 1;
  return x;
  let x;
}
```

## prints {"mode":"minify"}: code

```
export function run(f){"use strict";f=eval;return f("this")}export function t(f){g();f=missing;return typeof f}export function d(){g();x=1;return x;let x}
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export function run(f){return(0,eval)("this")}export function t(f){return g(),typeof(0,missing)}export function d(){return g(),x=1;let x}
```

## prints {"mode":"copy"}: code

```
export function run(f){"use strict";f=eval;return f("this")}export function t(f){g();f=missing;return typeof f}export function d(){g();x=1;return x;let x}
```
