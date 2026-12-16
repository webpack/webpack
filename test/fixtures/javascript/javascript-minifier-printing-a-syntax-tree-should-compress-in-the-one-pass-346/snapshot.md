## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] name[26,27] ([27,28] name[28,29] .[29,30] name[30,31] )[31,32] }[32,33] )[33,34] ([34,35] {[35,36] name[36,37] :[37,38] num[38,39] }[39,40] ,[40,41] name[41,42] ([42,43] )[43,44] )[44,45] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,46]
      body: ExpressionStatement[13,45]
        expression: CallExpression[13,45]
          callee: FunctionExpression[14,33]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,33]
              body: ExpressionStatement[26,32]
                expression: CallExpression[26,32]
                  callee: Identifier[26,27] name="g"
                  arguments: MemberExpression[28,31]
                    object: Identifier[28,29] name="o"
                    property: Identifier[30,31] name="a"
          arguments[0]: ObjectExpression[35,40]
            properties: Property[36,39] kind="init"
              key: Identifier[36,37] name="a"
              value: Literal[38,39] value=1 raw="1"
          arguments[1]: CallExpression[41,44]
            callee: Identifier[41,42] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function (o) {
      g(o.a);
    }
  )({ a: 1 }, h());
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){g(o.a)})({a:1},h())}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){h(),g(1)}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){g(o.a)})({a:1},h())}
```
