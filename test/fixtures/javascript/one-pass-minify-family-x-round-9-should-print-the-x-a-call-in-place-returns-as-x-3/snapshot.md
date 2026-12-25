## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[27,28] return[28,34] !/~[35,36] !/~[36,37] ([37,38] name[38,39] .[39,40] name[40,41] ||[41,43] name[43,44] .[44,45] name[45,46] )[46,47] }[47,48] if[48,50] ([50,51] name[51,52] ||[52,54] name[54,55] ([55,56] name[56,57] )[57,58] )[58,59] name[59,60] ([60,61] )[61,62] }[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: FunctionDeclaration[0,63]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="t"
    body: BlockStatement[13,63]
      body[0]: FunctionDeclaration[14,48]
        id: Identifier[23,24] name="h"
        params: Identifier[25,26] name="t"
        body: BlockStatement[27,48]
          body: ReturnStatement[28,47]
            argument: UnaryExpression[35,47] prefix operator="!"
              argument: UnaryExpression[36,47] prefix operator="!"
                argument: LogicalExpression[38,46] operator="||"
                  left: MemberExpression[38,41]
                    object: Identifier[38,39] name="t"
                    property: Identifier[40,41] name="a"
                  right: MemberExpression[43,46]
                    object: Identifier[43,44] name="t"
                    property: Identifier[45,46] name="b"
      body[1]: IfStatement[48,62]
        test: LogicalExpression[51,58] operator="||"
          left: Identifier[51,52] name="c"
          right: CallExpression[54,58]
            callee: Identifier[54,55] name="h"
            arguments: Identifier[56,57] name="t"
        consequent: ExpressionStatement[59,62]
          expression: CallExpression[59,62]
            callee: Identifier[59,60] name="k"
```

## prints {"mode":"beautify"}: code

```
function f(t) {
  function h(t) {
    return !!(t.a || t.b);
  }
  if (c || h(t)) k();
}
```

## prints {"mode":"minify"}: code

```
function f(t){function h(t){return!!(t.a||t.b)}if(c||h(t))k()}
```

## prints {"mode":"copy"}: code

```
function f(t){function h(t){return !!(t.a||t.b)}if(c||h(t))k()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t){(c||t.a||t.b)&&k()}
```
