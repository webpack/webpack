## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[16,19] name[20,21] =[22,23] function[24,32] ([33,34] )[34,35] {[36,37] return[38,44] name[45,46] .[46,47] name[47,48] }[49,50] ;[50,51] function[52,60] name[61,62] ([62,63] )[63,64] {[65,66] return[67,73] name[74,75] .[75,76] name[76,77] }[78,79] return[80,86] [[87,88] name[88,89] ([89,90] )[90,91] ,[91,92] name[93,94] ([94,95] )[95,96] ,[96,97] ([98,99] ([99,100] )[100,101] =>[102,104] ([105,106] {[106,107] name[108,109] :[109,110] num[111,112] }[113,114] )[114,115] )[115,116] ([116,117] )[117,118] ,[118,119] ([120,121] function[121,129] ([130,131] )[131,132] {[133,134] return[135,141] name[142,143] .[143,144] name[144,145] +/-[146,147] num[148,149] }[150,151] )[151,152] ([152,153] )[153,154] *[155,156] num[157,158] ][158,159] }[160,161] end=161
```

## parses: tree

```
Program[0,161] sourceType="module"
  body: FunctionDeclaration[0,161]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="g"
    body: BlockStatement[14,161]
      body[0]: VariableDeclaration[16,51] kind="var"
        declarations: VariableDeclarator[20,50]
          id: Identifier[20,21] name="h"
          init: FunctionExpression[24,50]
            body: BlockStatement[36,50]
              body: ReturnStatement[38,48]
                argument: MemberExpression[45,48]
                  object: Identifier[45,46] name="g"
                  property: Identifier[47,48] name="a"
      body[1]: FunctionDeclaration[52,79]
        id: Identifier[61,62] name="k"
        body: BlockStatement[65,79]
          body: ReturnStatement[67,77]
            argument: MemberExpression[74,77]
              object: Identifier[74,75] name="g"
              property: Identifier[76,77] name="b"
      body[2]: ReturnStatement[80,159]
        argument: ArrayExpression[87,159]
          elements[0]: CallExpression[88,91]
            callee: Identifier[88,89] name="h"
          elements[1]: CallExpression[93,96]
            callee: Identifier[93,94] name="k"
          elements[2]: CallExpression[98,118]
            callee: ArrowFunctionExpression[99,115] expression
              body: ObjectExpression[106,114]
                properties: Property[108,112] kind="init"
                  key: Identifier[108,109] name="a"
                  value: Literal[111,112] value=1 raw="1"
          elements[3]: BinaryExpression[120,158] operator="*"
            left: CallExpression[120,154]
              callee: FunctionExpression[121,151]
                body: BlockStatement[133,151]
                  body: ReturnStatement[135,149]
                    argument: BinaryExpression[142,149] operator="+"
                      left: MemberExpression[142,145]
                        object: Identifier[142,143] name="g"
                        property: Identifier[144,145] name="c"
                      right: Literal[148,149] value=1 raw="1"
            right: Literal[157,158] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(g) {
  var h =
    function() {
      return g.a;
    };
  function k() {
    return g.b;
  }
  return [
    h(),
    k(),
    (() => ({ a: 1 }))(),
    function() {
        return g.c + 1;
      }() *
      2
  ];
}
```

## prints {"mode":"minify"}: code

```
function f(g){var h=function(){return g.a};function k(){return g.b}return[h(),k(),(()=>({a:1}))(),function(){return g.c+1}()*2]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return[n.a,n.b,{a:1},(n.c+1)*2]}
```

## prints {"mode":"copy"}: code

```
function f(g) { var h = function () { return g.a }; function k() { return g.b } return [h(), k(), (() => ({ a: 1 }))(), (function () { return g.c + 1 })() * 2] }
```
