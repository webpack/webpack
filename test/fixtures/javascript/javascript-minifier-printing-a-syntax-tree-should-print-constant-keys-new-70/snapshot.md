## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] var[21,24] name[25,26] ;[26,27] name[27,28] =[28,29] name[29,30] ([30,31] )[31,32] ;[32,33] name[33,34] ([34,35] name[35,36] ,[36,37] name[37,38] )[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExportNamedDeclaration[0,40]
    declaration: FunctionDeclaration[7,40]
      id: Identifier[16,17] name="f"
      params: Identifier[18,19] name="r"
      body: BlockStatement[20,40]
        body[0]: VariableDeclaration[21,27] kind="var"
          declarations: VariableDeclarator[25,26]
            id: Identifier[25,26] name="h"
        body[1]: ExpressionStatement[27,33]
          expression: AssignmentExpression[27,32] operator="="
            left: Identifier[27,28] name="h"
            right: CallExpression[29,32]
              callee: Identifier[29,30] name="r"
        body[2]: ExpressionStatement[33,39]
          expression: CallExpression[33,39]
            callee: Identifier[33,34] name="g"
            arguments[0]: Identifier[35,36] name="h"
            arguments[1]: Identifier[37,38] name="h"
```

## prints {"mode":"beautify"}: code

```
export function f(r) {
  var h;
  h = r();
  g(h, h);
}
```

## prints {"mode":"minify"}: code

```
export function f(r){var h;h=r();g(h,h)}
```

## prints {"mode":"minify","compress":{"join_vars":false},"mangle":{},"module":true}: code

```
export function f(h){var r;r=h(),g(r,r)}
```

## prints {"mode":"copy"}: code

```
export function f(r){var h;h=r();g(h,h)}
```
