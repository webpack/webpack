## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] ([15,16] string[16,19|17,18]="x" )[19,20] }[21,22] function[23,31] name[32,33] ([33,34] )[34,35] {[36,37] string[38,50|39,49]="use strict" ;[50,51] ([52,53] string[53,56|54,55]="y" )[56,57] ;[57,58] string[59,62|60,61]="z" }[63,64] name[65,66] =[67,68] {[69,70] name[71,72] ([72,73] )[73,74] {[75,76] string[77,89|78,88]="use strict" ;[89,90] ([91,92] string[92,95|93,94]="a" )[95,96] }[97,98] }[99,100] ;[100,101] class[102,107] name[108,109] {[110,111] name[112,113] ([113,114] )[114,115] {[116,117] ([118,119] string[119,122|120,121]="b" )[122,123] }[124,125] }[126,127] ;[127,128] ([129,130] )[130,131] =>[132,134] {[135,136] string[137,154|138,153]="not a directive" }[155,156] ;[156,157] end=157
```

## parses: tree

```
Program[0,157] sourceType="module"
  body[0]: FunctionDeclaration[0,22]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,22]
      body: ExpressionStatement[15,20]
        expression: Literal[16,19] value="x" raw="'x'"
  body[1]: FunctionDeclaration[23,64]
    id: Identifier[32,33] name="g"
    body: BlockStatement[36,64]
      body[0]: ExpressionStatement[38,51] directive="use strict"
        expression: Literal[38,50] value="use strict" raw="'use strict'"
      body[1]: ExpressionStatement[52,58]
        expression: Literal[53,56] value="y" raw="'y'"
      body[2]: ExpressionStatement[59,62]
        expression: Literal[59,62] value="z" raw="'z'"
  body[2]: ExpressionStatement[65,101]
    expression: AssignmentExpression[65,100] operator="="
      left: Identifier[65,66] name="x"
      right: ObjectExpression[69,100]
        properties: Property[71,98] method kind="init"
          key: Identifier[71,72] name="m"
          value: FunctionExpression[72,98]
            body: BlockStatement[75,98]
              body[0]: ExpressionStatement[77,90] directive="use strict"
                expression: Literal[77,89] value="use strict" raw="'use strict'"
              body[1]: ExpressionStatement[91,96]
                expression: Literal[92,95] value="a" raw="'a'"
  body[3]: ClassDeclaration[102,127]
    id: Identifier[108,109] name="K"
    body: ClassBody[110,127]
      body: MethodDefinition[112,125] kind="method"
        key: Identifier[112,113] name="m"
        value: FunctionExpression[113,125]
          body: BlockStatement[116,125]
            body: ExpressionStatement[118,123]
              expression: Literal[119,122] value="b" raw="'b'"
  body[4]: EmptyStatement[127,128]
  body[5]: ExpressionStatement[129,157]
    expression: ArrowFunctionExpression[129,156]
      body: BlockStatement[135,156]
        body: ExpressionStatement[137,154] directive="not a directive"
          expression: Literal[137,154] value="not a directive" raw="'not a directive'"
```

## prints {"mode":"beautify"}: code

```
function f() {
  ;"x";
}
function g() {
  "use strict";
  ;;"y";
  "z";
}
x =
  {
    m() {
      "use strict";
      ;;"a";
    }
  };
class K {
  m() {
    ;"b";
  }
}
() => {
  "not a directive";
};
```

## prints {"mode":"minify"}: code

```
function f(){;"x"}function g(){"use strict";;"y";"z"}x={m(){"use strict";;"a"}};class K{m(){;"b"}}()=>{"not a directive"};
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
function f(){}function g(){"use strict"}x={m(){"use strict"}};class K{m(){}}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
function f(){}function g(){"use strict"}x={m(){"use strict"}};class K{m(){}}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
function f(){}function g(){'use strict'}x={m(){'use strict'}};class K{m(){}}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
function f(){}function g(){"use strict"}x={m(){"use strict"}}
class K{m(){}}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
function f(){}function g(){"use strict"}x={m(){"use strict"}};class K{m(){}}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
function f(){}function g(){"use strict"}x={m(){"use strict"}};class K{m(){}}
```

## prints {"mode":"copy"}: code

```
function f() { ('x') } function g() { 'use strict'; ('y'); 'z' } x = { m() { 'use strict'; ('a') } }; class K { m() { ('b') } }; () => { 'not a directive' };
```
