## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] +/-[23,24] name[24,25] ;[25,26] name[26,27] ([27,28] [[28,29] name[29,30] ][30,31] [[31,32] num[32,33] ][33,34] )[34,35] ,[35,36] name[36,37] ([37,38] {[38,39] name[39,40] :[40,41] [[41,42] name[42,43] ][43,44] [[44,45] num[45,46] ][46,47] }[47,48] )[48,49] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="g"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,50]
      body[0]: VariableDeclaration[16,26] kind="var"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="r"
          init: BinaryExpression[22,25] operator="+"
            left: Identifier[22,23] name="a"
            right: Identifier[24,25] name="b"
      body[1]: ExpressionStatement[26,49]
        expression: SequenceExpression[26,49]
          expressions[0]: CallExpression[26,35]
            callee: Identifier[26,27] name="h"
            arguments: MemberExpression[28,34] computed
              object: ArrayExpression[28,31]
                elements: Identifier[29,30] name="r"
              property: Literal[32,33] value=0 raw="0"
          expressions[1]: CallExpression[36,49]
            callee: Identifier[36,37] name="k"
            arguments: ObjectExpression[38,48]
              properties: Property[39,47] kind="init"
                key: Identifier[39,40] name="p"
                value: MemberExpression[41,47] computed
                  object: ArrayExpression[41,44]
                    elements: Identifier[42,43] name="r"
                  property: Literal[45,46] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function g(a, b) {
  var r = a + b;
  h([r][0]), k({ p: [r][0] });
}
```

## prints {"mode":"minify"}: code

```
function g(a,b){var r=a+b;h([r][0]),k({p:[r][0]})}
```

## prints {"mode":"copy"}: code

```
function g(a,b){var r=a+b;h([r][0]),k({p:[r][0]})}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(a,b){var r=a+b;h(r),k({p:r})}
```
