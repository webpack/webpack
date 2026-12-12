## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,24] ([24,25] )[25,26] {[27,28] return[29,35] num[36,37] ;[37,38] name[39,42] ([42,43] )[43,44] ;[44,45] function[46,54] name[55,56] ([56,57] )[57,58] {[59,60] }[60,61] }[62,63] name[64,65] ([65,66] )[66,67] .[67,68] name[68,69] ;[69,70] name[71,72] .[72,73] name[73,74] [[74,75] string[75,78|76,77]="b" ][78,79] .[79,80] name[80,81] ;[81,82] name[83,84] [[84,85] name[85,86] ][86,87] .[87,88] name[88,89] ;[89,90] var[91,94] {[95,96] name[97,98] ,[98,99] name[100,101] }[102,103] =[104,105] name[106,107] ;[107,108] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,63]
    id: Identifier[23,24] name="t"
    body: BlockStatement[27,63]
      body[0]: ReturnStatement[29,38]
        argument: Literal[36,37] value=1 raw="1"
      body[1]: ExpressionStatement[39,45]
        expression: CallExpression[39,44]
          callee: Identifier[39,42] name="foo"
      body[2]: FunctionDeclaration[46,61]
        id: Identifier[55,56] name="g"
        body: BlockStatement[59,61]
  body[2]: ExpressionStatement[64,70]
    expression: MemberExpression[64,69]
      object: CallExpression[64,67]
        callee: Identifier[64,65] name="f"
      property: Identifier[68,69] name="g"
  body[3]: ExpressionStatement[71,82]
    expression: MemberExpression[71,81]
      object: MemberExpression[71,79] computed
        object: MemberExpression[71,74]
          object: Identifier[71,72] name="o"
          property: Identifier[73,74] name="a"
        property: Literal[75,78] value="b" raw="\"b\""
      property: Identifier[80,81] name="c"
  body[4]: ExpressionStatement[83,90]
    expression: MemberExpression[83,89]
      object: MemberExpression[83,87] computed
        object: Identifier[83,84] name="o"
        property: Identifier[85,86] name="k"
      property: Identifier[88,89] name="c"
  body[5]: VariableDeclaration[91,108] kind="var"
    declarations: VariableDeclarator[95,107]
      id: ObjectPattern[95,103]
        properties[0]: Property[97,98] shorthand kind="init"
          key: Identifier[97,98] name="p"
          value: Identifier[97,98] name="p"
        properties[1]: Property[100,101] shorthand kind="init"
          key: Identifier[100,101] name="q"
          value: Identifier[100,101] name="q"
      init: Identifier[106,107] name="r"
```

## prints {"mode":"beautify"}: code

```
"use strict";
function t() {
  return 1;
  foo();
  function g() {}
}
f().g;
o.a["b"].c;
o[k].c;
var { p, q } = r;
```

## prints {"mode":"minify"}: code

```
"use strict";function t(){return 1;foo();function g(){}}f().g;o.a["b"].c;o[k].c;var{p,q}=r;
```

## prints {"mode":"copy"}: code

```
"use strict";
function t() { return 1; foo(); function g() {} }
f().g;
o.a["b"].c;
o[k].c;
var { p, q } = r;

```
