## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[27,28] return[28,34] name[35,36] .[36,37] name[37,38] ||[38,40] name[40,41] .[41,42] name[42,43] }[43,44] return[44,50] name[51,52] &&[52,54] name[54,55] ([55,56] name[56,57] )[57,58] }[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: FunctionDeclaration[0,59]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="e"
    body: BlockStatement[13,59]
      body[0]: FunctionDeclaration[14,44]
        id: Identifier[23,24] name="h"
        params: Identifier[25,26] name="e"
        body: BlockStatement[27,44]
          body: ReturnStatement[28,43]
            argument: LogicalExpression[35,43] operator="||"
              left: MemberExpression[35,38]
                object: Identifier[35,36] name="e"
                property: Identifier[37,38] name="a"
              right: MemberExpression[40,43]
                object: Identifier[40,41] name="e"
                property: Identifier[42,43] name="b"
      body[1]: ReturnStatement[44,58]
        argument: LogicalExpression[51,58] operator="&&"
          left: Identifier[51,52] name="c"
          right: CallExpression[54,58]
            callee: Identifier[54,55] name="h"
            arguments: Identifier[56,57] name="e"
```

## prints {"mode":"beautify"}: code

```
function f(e) {
  function h(e) {
    return e.a || e.b;
  }
  return c && h(e);
}
```

## prints {"mode":"minify"}: code

```
function f(e){function h(e){return e.a||e.b}return c&&h(e)}
```

## prints {"mode":"copy"}: code

```
function f(e){function h(e){return e.a||e.b}return c&&h(e)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(e){return c&&(e.a||e.b)}
```
