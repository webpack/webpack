## tokenizes: tokens

```
var[0,3] name[4,9] ;[9,10] name[10,11] =[11,12] [[12,13] name[13,18] ([18,19] num[19,20] ,[20,21] num[21,22] )[22,23] ,[23,24] name[24,29] ([29,30] )[30,31] ][31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="Array"
  body[1]: ExpressionStatement[10,32]
    expression: AssignmentExpression[10,32] operator="="
      left: Identifier[10,11] name="x"
      right: ArrayExpression[12,32]
        elements[0]: CallExpression[13,23]
          callee: Identifier[13,18] name="Array"
          arguments[0]: Literal[19,20] value=1 raw="1"
          arguments[1]: Literal[21,22] value=2 raw="2"
        elements[1]: CallExpression[24,31]
          callee: Identifier[24,29] name="Array"
```

## prints {"mode":"beautify"}: code

```
var Array;
x = [Array(1, 2), Array()];
```

## prints {"mode":"minify"}: code

```
var Array;x=[Array(1,2),Array()];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
var Array;x=[Array(1,2),Array()];
```

## prints {"mode":"copy"}: code

```
var Array;x=[Array(1,2),Array()]
```
