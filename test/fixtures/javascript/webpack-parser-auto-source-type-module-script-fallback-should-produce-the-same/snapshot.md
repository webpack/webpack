## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] if[11,13] ([14,15] name[15,16] )[16,17] return[18,24] ;[24,25] name[26,32] .[32,33] name[33,40] =[41,42] name[43,44] ;[44,45] end=45
```

## parses: tree

```
undefined
```

## parses: errors

```
error[18,24]:illegal-return
```

## prints {"mode":"beautify"}: code

```
throws: 'return' outside of function (2:7)
```

## parses {"options":{"sourceType":"auto"}}: tree

```
Program[0,45] sourceType="script"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="x"
      init: Literal[8,9] value=1 raw="1"
  body[1]: IfStatement[11,25]
    test: Identifier[15,16] name="x"
    consequent: ReturnStatement[18,25]
  body[2]: ExpressionStatement[26,45]
    expression: AssignmentExpression[26,44] operator="="
      left: MemberExpression[26,40]
        object: Identifier[26,32] name="module"
        property: Identifier[33,40] name="exports"
      right: Identifier[43,44] name="x"
```
