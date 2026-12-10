## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] {[6,7] name[7,10] :[10,11] num[11,12] }[12,13] ;[13,14] with[14,18] ([18,19] name[19,20] )[20,21] name[21,28] .[28,29] name[29,32] ([32,33] delete[33,39] name[40,43] )[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="script"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[6,13]
        properties: Property[7,12] kind="init"
          key: Identifier[7,10] name="NaN"
          value: Literal[11,12] value=1 raw="1"
  body[1]: WithStatement[14,44]
    object: Identifier[19,20] name="o"
    body: ExpressionStatement[21,44]
      expression: CallExpression[21,44]
        callee: MemberExpression[21,32]
          object: Identifier[21,28] name="console"
          property: Identifier[29,32] name="log"
        arguments: UnaryExpression[33,43] prefix operator="delete"
          argument: Identifier[40,43] name="NaN"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:14)
```

## prints {"mode":"minify","compress":{}}: code

```
var o={NaN:1};with(o)console.log(delete NaN);
```
