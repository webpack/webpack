## tokenizes: tokens

```
var[0,3] {[3,4] name[4,5] =[5,6] void[6,10] num[11,12] ,[12,13] name[13,14] =[14,15] num[15,16] }[16,17] =[17,18] {[18,19] }[19,20] ,[20,21] [[21,22] name[22,23] =[23,24] void[24,28] num[29,30] ][30,31] =[31,32] [[32,33] ][33,34] ;[34,35] function[35,43] name[44,45] ([45,46] name[46,47] =[47,48] void[48,52] num[53,54] ,[54,55] {[55,56] name[56,57] =[57,58] void[58,62] num[63,64] }[64,65] =[65,66] {[66,67] }[67,68] )[68,69] {[69,70] return[70,76] [[76,77] name[77,78] ,[78,79] name[79,80] ][80,81] }[81,82] name[82,89] .[89,90] name[90,93] ([93,94] name[94,95] ,[95,96] name[96,97] ,[97,98] name[98,99] ,[99,100] name[100,101] .[101,102] name[102,108] ,[108,109] name[109,110] ([110,111] )[111,112] )[112,113] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body[0]: VariableDeclaration[0,35] kind="var"
    declarations[0]: VariableDeclarator[3,20]
      id: ObjectPattern[3,17]
        properties[0]: Property[4,12] shorthand kind="init"
          key: Identifier[4,5] name="c"
          value: AssignmentPattern[4,12]
            left: Identifier[4,5] name="c"
            right: UnaryExpression[6,12] prefix operator="void"
              argument: Literal[11,12] value=0 raw="0"
        properties[1]: Property[13,16] shorthand kind="init"
          key: Identifier[13,14] name="d"
          value: AssignmentPattern[13,16]
            left: Identifier[13,14] name="d"
            right: Literal[15,16] value=1 raw="1"
      init: ObjectExpression[18,20]
    declarations[1]: VariableDeclarator[21,34]
      id: ArrayPattern[21,31]
        elements: AssignmentPattern[22,30]
          left: Identifier[22,23] name="x"
          right: UnaryExpression[24,30] prefix operator="void"
            argument: Literal[29,30] value=0 raw="0"
      init: ArrayExpression[32,34]
  body[1]: FunctionDeclaration[35,82]
    id: Identifier[44,45] name="f"
    params[0]: AssignmentPattern[46,54]
      left: Identifier[46,47] name="a"
      right: UnaryExpression[48,54] prefix operator="void"
        argument: Literal[53,54] value=0 raw="0"
    params[1]: AssignmentPattern[55,68]
      left: ObjectPattern[55,65]
        properties: Property[56,64] shorthand kind="init"
          key: Identifier[56,57] name="b"
          value: AssignmentPattern[56,64]
            left: Identifier[56,57] name="b"
            right: UnaryExpression[58,64] prefix operator="void"
              argument: Literal[63,64] value=0 raw="0"
      right: ObjectExpression[66,68]
    body: BlockStatement[69,82]
      body: ReturnStatement[70,81]
        argument: ArrayExpression[76,81]
          elements[0]: Identifier[77,78] name="a"
          elements[1]: Identifier[79,80] name="b"
  body[2]: ExpressionStatement[82,113]
    expression: CallExpression[82,113]
      callee: MemberExpression[82,93]
        object: Identifier[82,89] name="console"
        property: Identifier[90,93] name="log"
      arguments[0]: Identifier[94,95] name="c"
      arguments[1]: Identifier[96,97] name="d"
      arguments[2]: Identifier[98,99] name="x"
      arguments[3]: MemberExpression[100,108]
        object: Identifier[100,101] name="f"
        property: Identifier[102,108] name="length"
      arguments[4]: CallExpression[109,112]
        callee: Identifier[109,110] name="f"
```

## prints {"mode":"beautify"}: code

```
var { c = void 0, d = 1 } = {}, [x = void 0] = [];
function f(a = void 0, { b = void 0 } = {}) {
  return [a, b];
}
console.log(c, d, x, f.length, f());
```

## prints {"mode":"minify"}: code

```
var{c=void 0,d=1}={},[x=void 0]=[];function f(a=void 0,{b=void 0}={}){return[a,b]}console.log(c,d,x,f.length,f());
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":{}}: code

```
var{c,d=1}={},[x]=[];function f(o=void 0,{b:d}={}){return[o,d]}console.log(c,d,x,0,f());
```

## prints {"mode":"minify","ecma":2015,"compress":{},"mangle":{}}: code

```
var{c,d=1}={},[x]=[];function f(o=void 0,{b}={}){return[o,b]}console.log(c,d,x,0,f());
```

## prints {"mode":"copy"}: code

```
var{c=void 0,d=1}={},[x=void 0]=[];function f(a=void 0,{b=void 0}={}){return[a,b]}console.log(c,d,x,f.length,f())
```
