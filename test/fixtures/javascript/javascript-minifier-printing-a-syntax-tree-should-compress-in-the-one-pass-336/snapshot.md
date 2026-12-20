## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] name[26,27] ([27,28] name[28,29] )[29,30] }[30,31] )[31,32] ([32,33] {[33,34] name[34,35] }[35,36] )[36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,38]
      body: ExpressionStatement[13,37]
        expression: CallExpression[13,37]
          callee: FunctionExpression[14,31]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,31]
              body: ExpressionStatement[26,30]
                expression: CallExpression[26,30]
                  callee: Identifier[26,27] name="g"
                  arguments: Identifier[28,29] name="o"
          arguments: ObjectExpression[33,36]
            properties: Property[34,35] shorthand kind="init"
              key: Identifier[34,35] name="h"
              value: Identifier[34,35] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function (o) {
      g(o);
    }
  )({ h: h });
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){g(o)})({h:h})}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g({h:h})}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){g(o)})({h})}
```
