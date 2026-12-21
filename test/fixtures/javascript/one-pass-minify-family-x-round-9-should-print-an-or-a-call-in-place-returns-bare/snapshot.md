## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[27,28] return[28,34] name[35,36] .[36,37] name[37,38] &&[38,40] name[40,41] .[41,42] name[42,43] }[43,44] if[44,46] ([46,47] name[47,48] &&[48,50] name[50,51] ([51,52] name[52,53] )[53,54] )[54,55] name[55,56] ([56,57] )[57,58] }[58,59] end=59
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
            argument: LogicalExpression[35,43] operator="&&"
              left: MemberExpression[35,38]
                object: Identifier[35,36] name="e"
                property: Identifier[37,38] name="a"
              right: MemberExpression[40,43]
                object: Identifier[40,41] name="e"
                property: Identifier[42,43] name="b"
      body[1]: IfStatement[44,58]
        test: LogicalExpression[47,54] operator="&&"
          left: Identifier[47,48] name="c"
          right: CallExpression[50,54]
            callee: Identifier[50,51] name="h"
            arguments: Identifier[52,53] name="e"
        consequent: ExpressionStatement[55,58]
          expression: CallExpression[55,58]
            callee: Identifier[55,56] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(e) {
  function h(e) {
    return e.a && e.b;
  }
  if (c && h(e)) g();
}
```

## prints {"mode":"minify"}: code

```
function f(e){function h(e){return e.a&&e.b}if(c&&h(e))g()}
```

## prints {"mode":"copy"}: code

```
function f(e){function h(e){return e.a&&e.b}if(c&&h(e))g()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(e){c&&e.a&&e.b&&g()}
```
