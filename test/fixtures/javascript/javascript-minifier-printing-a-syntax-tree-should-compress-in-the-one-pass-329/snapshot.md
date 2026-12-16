## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] name[26,27] ([27,28] name[28,29] .[29,30] name[30,31] )[31,32] }[32,33] )[33,34] ([34,35] {[35,36] name[36,37] :[37,38] num[38,39] }[39,40] )[40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,42]
      body: ExpressionStatement[13,41]
        expression: CallExpression[13,41]
          callee: FunctionExpression[14,33]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,33]
              body: ExpressionStatement[26,32]
                expression: CallExpression[26,32]
                  callee: Identifier[26,27] name="g"
                  arguments: MemberExpression[28,31]
                    object: Identifier[28,29] name="o"
                    property: Identifier[30,31] name="a"
          arguments: ObjectExpression[35,40]
            properties: Property[36,39] kind="init"
              key: Identifier[36,37] name="a"
              value: Literal[38,39] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function (o) {
      g(o.a);
    }
  )({ a: 1 });
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){g(o.a)})({a:1})}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g(1)}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){g(o.a)})({a:1})}
```
