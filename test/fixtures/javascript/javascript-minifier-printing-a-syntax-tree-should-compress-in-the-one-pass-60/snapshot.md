## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] class[11,16] name[17,18] {[19,20] name[21,27] {[28,29] name[30,31] ([31,32] name[32,33] )[33,34] }[35,36] name[37,38] =[39,40] name[41,42] }[43,44] name[45,46] ([46,47] )[47,48] ;[48,49] var[50,53] name[54,55] =[56,57] num[58,59] ;[59,60] function[61,69] name[70,71] ([71,72] )[72,73] {[73,74] return[75,81] name[82,83] }[84,85] name[86,87] ([87,88] )[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ClassDeclaration[11,44]
    id: Identifier[17,18] name="C"
    body: ClassBody[19,44]
      body[0]: StaticBlock[21,36]
        body: ExpressionStatement[30,34]
          expression: CallExpression[30,34]
            callee: Identifier[30,31] name="h"
            arguments: Identifier[32,33] name="a"
      body[1]: PropertyDefinition[37,42]
        key: Identifier[37,38] name="x"
        value: Identifier[41,42] name="a"
  body[2]: ExpressionStatement[45,49]
    expression: CallExpression[45,48]
      callee: Identifier[45,46] name="h"
  body[3]: VariableDeclaration[50,60] kind="var"
    declarations: VariableDeclarator[54,59]
      id: Identifier[54,55] name="b"
      init: Literal[58,59] value=2 raw="2"
  body[4]: FunctionDeclaration[61,85]
    id: Identifier[70,71] name="q"
    body: BlockStatement[73,85]
      body: ReturnStatement[75,83]
        argument: Identifier[82,83] name="b"
  body[5]: ExpressionStatement[86,89]
    expression: CallExpression[86,89]
      callee: Identifier[86,87] name="h"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
class C {
  static {
    h(a);
  }
  x=a;
}
h();
var b = 2;
function q() {
  return b;
}
h();
```

## prints {"mode":"minify"}: code

```
var a=1;class C{static{h(a)}x=a}h();var b=2;function q(){return b}h();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"toplevel":true}: code

```
var a=1;class C{static{h(a)}x=a}h();var b=2;function q(){return b}h();
```

## prints {"mode":"copy"}: code

```
var a = 1; class C { static { h(a) } x = a } h(); var b = 2; function q(){ return b } h()
```
