## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] name[26,27] ([27,28] name[28,29] )[29,30] }[30,31] )[31,32] ([32,33] {[33,34] name[34,35] :[35,36] [[36,37] num[37,38] ,[38,39] {[39,40] name[40,41] :[41,42] +/-[42,43] num[43,44] }[44,45] ][45,46] }[46,47] )[47,48] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,49]
      body: ExpressionStatement[13,48]
        expression: CallExpression[13,48]
          callee: FunctionExpression[14,31]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,31]
              body: ExpressionStatement[26,30]
                expression: CallExpression[26,30]
                  callee: Identifier[26,27] name="g"
                  arguments: Identifier[28,29] name="o"
          arguments: ObjectExpression[33,47]
            properties: Property[34,46] kind="init"
              key: Identifier[34,35] name="a"
              value: ArrayExpression[36,46]
                elements[0]: Literal[37,38] value=1 raw="1"
                elements[1]: ObjectExpression[39,45]
                  properties: Property[40,44] kind="init"
                    key: Identifier[40,41] name="b"
                    value: UnaryExpression[42,44] prefix operator="-"
                      argument: Literal[43,44] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function (o) {
      g(o);
    }
  )({ a: [1, { b: -1 }] });
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){g(o)})({a:[1,{b:-1}]})}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g({a:[1,{b:-1}]})}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){g(o)})({a:[1,{b:-1}]})}
```
