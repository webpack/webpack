## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[27,28] return[28,34] !/~[35,36] name[36,37] .[37,38] name[38,39] }[39,40] if[40,42] ([42,43] name[43,44] ([44,45] name[45,46] )[46,47] )[47,48] name[48,49] ([49,50] )[50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="t"
    body: BlockStatement[13,52]
      body[0]: FunctionDeclaration[14,40]
        id: Identifier[23,24] name="h"
        params: Identifier[25,26] name="t"
        body: BlockStatement[27,40]
          body: ReturnStatement[28,39]
            argument: UnaryExpression[35,39] prefix operator="!"
              argument: MemberExpression[36,39]
                object: Identifier[36,37] name="t"
                property: Identifier[38,39] name="x"
      body[1]: IfStatement[40,51]
        test: CallExpression[43,47]
          callee: Identifier[43,44] name="h"
          arguments: Identifier[45,46] name="t"
        consequent: ExpressionStatement[48,51]
          expression: CallExpression[48,51]
            callee: Identifier[48,49] name="k"
```

## prints {"mode":"beautify"}: code

```
function f(t) {
  function h(t) {
    return !t.x;
  }
  if (h(t)) k();
}
```

## prints {"mode":"minify"}: code

```
function f(t){function h(t){return!t.x}if(h(t))k()}
```

## prints {"mode":"copy"}: code

```
function f(t){function h(t){return !t.x}if(h(t))k()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t){!t.x&&k()}
```
