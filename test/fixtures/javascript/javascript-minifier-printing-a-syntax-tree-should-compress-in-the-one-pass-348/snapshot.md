## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] name[26,27] ([27,28] )[28,29] ;[29,30] name[30,31] ([31,32] name[32,33] )[33,34] }[34,35] )[35,36] ([36,37] {[37,38] name[38,39] :[39,40] num[40,41] }[41,42] )[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,44]
      body: ExpressionStatement[13,43]
        expression: CallExpression[13,43]
          callee: FunctionExpression[14,35]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,35]
              body[0]: ExpressionStatement[26,30]
                expression: CallExpression[26,29]
                  callee: Identifier[26,27] name="h"
              body[1]: ExpressionStatement[30,34]
                expression: CallExpression[30,34]
                  callee: Identifier[30,31] name="g"
                  arguments: Identifier[32,33] name="o"
          arguments: ObjectExpression[37,42]
            properties: Property[38,41] kind="init"
              key: Identifier[38,39] name="a"
              value: Literal[40,41] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function (o) {
      h();
      g(o);
    }
  )({ a: 1 });
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){h();g(o)})({a:1})}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){h(),g({a:1})}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){h();g(o)})({a:1})}
```
