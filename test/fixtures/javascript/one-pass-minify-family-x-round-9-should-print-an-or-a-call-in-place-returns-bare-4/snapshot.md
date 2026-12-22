## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[27,28] return[28,34] name[35,36] .[36,37] name[37,38] +/-[38,39] name[39,40] .[40,41] name[41,42] }[42,43] return[43,49] name[50,51] +/-[51,52] name[52,53] ([53,54] name[54,55] )[55,56] }[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: FunctionDeclaration[0,57]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="e"
    body: BlockStatement[13,57]
      body[0]: FunctionDeclaration[14,43]
        id: Identifier[23,24] name="h"
        params: Identifier[25,26] name="e"
        body: BlockStatement[27,43]
          body: ReturnStatement[28,42]
            argument: BinaryExpression[35,42] operator="+"
              left: MemberExpression[35,38]
                object: Identifier[35,36] name="e"
                property: Identifier[37,38] name="a"
              right: MemberExpression[39,42]
                object: Identifier[39,40] name="e"
                property: Identifier[41,42] name="b"
      body[1]: ReturnStatement[43,56]
        argument: BinaryExpression[50,56] operator="+"
          left: Identifier[50,51] name="c"
          right: CallExpression[52,56]
            callee: Identifier[52,53] name="h"
            arguments: Identifier[54,55] name="e"
```

## prints {"mode":"beautify"}: code

```
function f(e) {
  function h(e) {
    return e.a + e.b;
  }
  return c + h(e);
}
```

## prints {"mode":"minify"}: code

```
function f(e){function h(e){return e.a+e.b}return c+h(e)}
```

## prints {"mode":"copy"}: code

```
function f(e){function h(e){return e.a+e.b}return c+h(e)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(e){return c+(e.a+e.b)}
```
