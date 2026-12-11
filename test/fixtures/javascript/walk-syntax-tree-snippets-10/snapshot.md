## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] name[13,14] =[15,16] num[17,18] }[19,20] ,[20,21] [[22,23] name[23,24] ][24,25] ,[25,26] ...[27,30] name[30,31] )[31,32] {[33,34] return[35,41] name[42,43] ;[43,44] }[45,46] function[47,55] name[56,57] ([57,58] )[58,59] {[60,61] string[62,74|63,73]="use strict" ;[74,75] }[76,77] class[78,83] name[84,85] {[86,87] privateId[88,90|89,90]="x" ;[90,91] name[92,98] {[99,100] name[101,103] ([103,104] num[104,105] )[105,106] ;[106,107] }[108,109] }[110,111] end=111
```

## parses: tree

```
Program[0,111] sourceType="module"
  body[0]: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    params[0]: ObjectPattern[11,20]
      properties: Property[13,18] shorthand kind="init"
        key: Identifier[13,14] name="a"
        value: AssignmentPattern[13,18]
          left: Identifier[13,14] name="a"
          right: Literal[17,18] value=1 raw="1"
    params[1]: ArrayPattern[22,25]
      elements: Identifier[23,24] name="b"
    params[2]: RestElement[27,31]
      argument: Identifier[30,31] name="c"
    body: BlockStatement[33,46]
      body: ReturnStatement[35,44]
        argument: Identifier[42,43] name="a"
  body[1]: FunctionDeclaration[47,77]
    id: Identifier[56,57] name="g"
    body: BlockStatement[60,77]
      body: ExpressionStatement[62,75] directive="use strict"
        expression: Literal[62,74] value="use strict" raw="'use strict'"
  body[2]: ClassDeclaration[78,111]
    id: Identifier[84,85] name="K"
    body: ClassBody[86,111]
      body[0]: PropertyDefinition[88,91]
        key: PrivateIdentifier[88,90] name="x"
      body[1]: StaticBlock[92,109]
        body: ExpressionStatement[101,107]
          expression: CallExpression[101,106]
            callee: Identifier[101,103] name="fn"
            arguments: Literal[104,105] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f({ a = 1 }, [b], ...c) {
  return a;
}
function g() {
  "use strict";
}
class K {
  #x;
  static {
    fn(1);
  }
}
```

## prints {"mode":"minify"}: code

```
function f({a=1},[b],...c){return a}function g(){"use strict"}class K{#x;static{fn(1)}}
```

## prints {"mode":"copy"}: code

```
function f({ a = 1 }, [b], ...c) { return a; } function g() { 'use strict'; } class K { #x; static { fn(1); } }
```
