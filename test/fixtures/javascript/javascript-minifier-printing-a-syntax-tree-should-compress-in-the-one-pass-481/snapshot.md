## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[13,18] name[19,20] =[20,21] [[21,22] num[22,23] ,[23,24] num[24,25] ][25,26] ;[26,27] name[27,28] =[28,29] name[29,30] [[30,31] num[31,32] ][32,33] ;[33,34] name[34,35] ([35,36] {[36,37] [[37,38] name[38,39] [[39,40] num[40,41] ][41,42] ][42,43] :[43,44] num[44,45] }[45,46] )[46,47] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="g"
    body: BlockStatement[12,48]
      body[0]: VariableDeclaration[13,27] kind="const"
        declarations: VariableDeclarator[19,26]
          id: Identifier[19,20] name="a"
          init: ArrayExpression[21,26]
            elements[0]: Literal[22,23] value=1 raw="1"
            elements[1]: Literal[24,25] value=2 raw="2"
      body[1]: ExpressionStatement[27,34]
        expression: AssignmentExpression[27,33] operator="="
          left: Identifier[27,28] name="x"
          right: MemberExpression[29,33] computed
            object: Identifier[29,30] name="a"
            property: Literal[31,32] value=0 raw="0"
      body[2]: ExpressionStatement[34,47]
        expression: CallExpression[34,47]
          callee: Identifier[34,35] name="f"
          arguments: ObjectExpression[36,46]
            properties: Property[37,45] computed kind="init"
              key: MemberExpression[38,42] computed
                object: Identifier[38,39] name="a"
                property: Literal[40,41] value=1 raw="1"
              value: Literal[44,45] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function g() {
  const a = [1, 2];
  x = a[0];
  f({ [a[1]]: 1 });
}
```

## prints {"mode":"minify"}: code

```
function g(){const a=[1,2];x=a[0];f({[a[1]]:1})}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function g(){x=1,f({[2]:1})}
```

## prints {"mode":"copy"}: code

```
function g(){const a=[1,2];x=a[0];f({[a[1]]:1})}
```
