## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[27,28] name[28,29] ([29,30] )[30,31] ;[31,32] return[32,38] !/~[39,40] !/~[40,41] name[41,42] .[42,43] name[43,44] }[44,45] if[45,47] ([47,48] name[48,49] ([49,50] name[50,51] )[51,52] )[52,53] name[53,54] ([54,55] )[55,56] }[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: FunctionDeclaration[0,57]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="t"
    body: BlockStatement[13,57]
      body[0]: FunctionDeclaration[14,45]
        id: Identifier[23,24] name="h"
        params: Identifier[25,26] name="t"
        body: BlockStatement[27,45]
          body[0]: ExpressionStatement[28,32]
            expression: CallExpression[28,31]
              callee: Identifier[28,29] name="g"
          body[1]: ReturnStatement[32,44]
            argument: UnaryExpression[39,44] prefix operator="!"
              argument: UnaryExpression[40,44] prefix operator="!"
                argument: MemberExpression[41,44]
                  object: Identifier[41,42] name="t"
                  property: Identifier[43,44] name="x"
      body[1]: IfStatement[45,56]
        test: CallExpression[48,52]
          callee: Identifier[48,49] name="h"
          arguments: Identifier[50,51] name="t"
        consequent: ExpressionStatement[53,56]
          expression: CallExpression[53,56]
            callee: Identifier[53,54] name="k"
```

## prints {"mode":"beautify"}: code

```
function f(t) {
  function h(t) {
    g();
    return !!t.x;
  }
  if (h(t)) k();
}
```

## prints {"mode":"minify"}: code

```
function f(t){function h(t){g();return!!t.x}if(h(t))k()}
```

## prints {"mode":"copy"}: code

```
function f(t){function h(t){g();return !!t.x}if(h(t))k()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t){g(),!!t.x&&k()}
```
