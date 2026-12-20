## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,12] =[13,14] num[15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="x"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[11,17]
    expression: AssignmentExpression[11,16] operator="="
      left: Identifier[11,12] name="x"
      right: Literal[15,16] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
let x = 1;
x = 2;
```

## prints {"mode":"minify"}: code

```
let x=1;x=2;
```

## prints {"mode":"copy"}: code

```
let x = 1; x = 2;

```
