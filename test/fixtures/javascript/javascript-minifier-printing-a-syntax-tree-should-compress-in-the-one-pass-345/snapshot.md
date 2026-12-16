## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] name[26,27] ([27,28] name[28,29] )[29,30] }[30,31] )[31,32] ([32,33] [[33,34] `[34,35] template[35,36] ${[36,38] name[38,39] }[39,40] template[40,40] `[40,41] ][41,42] )[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,44]
      body: ExpressionStatement[13,43]
        expression: CallExpression[13,43]
          callee: FunctionExpression[14,31]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,31]
              body: ExpressionStatement[26,30]
                expression: CallExpression[26,30]
                  callee: Identifier[26,27] name="g"
                  arguments: Identifier[28,29] name="o"
          arguments: ArrayExpression[33,42]
            elements: TemplateLiteral[34,41]
              quasis[0]: TemplateElement[35,36] value={"raw":"t","cooked":"t"}
              quasis[1]: TemplateElement[40,40] value={"raw":"","cooked":""} tail
              expressions: Identifier[38,39] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function (o) {
      g(o);
    }
  )([`t${h}`]);
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){g(o)})([`t${h}`])}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g([`t${h}`])}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){g(o)})([`t${h}`])}
```
