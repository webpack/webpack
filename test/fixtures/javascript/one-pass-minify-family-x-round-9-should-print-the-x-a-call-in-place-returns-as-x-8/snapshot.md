## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] function[16,24] name[25,26] ([26,27] name[27,28] )[28,29] {[29,30] return[30,36] !/~[37,38] !/~[38,39] ([39,40] name[40,41] ==/!=/===/!==[41,44] name[44,45] )[45,46] }[46,47] if[47,49] ([49,50] name[50,51] ([51,52] name[52,53] )[53,54] )[54,55] name[55,56] ([56,57] )[57,58] }[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: FunctionDeclaration[0,59]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="t"
    params[1]: Identifier[13,14] name="u"
    body: BlockStatement[15,59]
      body[0]: FunctionDeclaration[16,47]
        id: Identifier[25,26] name="h"
        params: Identifier[27,28] name="t"
        body: BlockStatement[29,47]
          body: ReturnStatement[30,46]
            argument: UnaryExpression[37,46] prefix operator="!"
              argument: UnaryExpression[38,46] prefix operator="!"
                argument: BinaryExpression[40,45] operator="==="
                  left: Identifier[40,41] name="t"
                  right: Identifier[44,45] name="u"
      body[1]: IfStatement[47,58]
        test: CallExpression[50,54]
          callee: Identifier[50,51] name="h"
          arguments: Identifier[52,53] name="t"
        consequent: ExpressionStatement[55,58]
          expression: CallExpression[55,58]
            callee: Identifier[55,56] name="k"
```

## prints {"mode":"beautify"}: code

```
function f(t, u) {
  function h(t) {
    return !!(t === u);
  }
  if (h(t)) k();
}
```

## prints {"mode":"minify"}: code

```
function f(t,u){function h(t){return!!(t===u)}if(h(t))k()}
```

## prints {"mode":"copy"}: code

```
function f(t,u){function h(t){return !!(t===u)}if(h(t))k()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t,u){t===u&&k()}
```
