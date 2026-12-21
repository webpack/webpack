## tokenizes: tokens

```
name[0,3] name[4,5] ,[5,6] name[6,7] ;[7,8] name[9,10] =[11,12] name[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="let"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclarator[6,7]
      id: Identifier[6,7] name="b"
  body[1]: ExpressionStatement[9,15]
    expression: AssignmentExpression[9,14] operator="="
      left: Identifier[9,10] name="b"
      right: Identifier[13,14] name="a"
```

## prints {"mode":"beautify"}: code

```
let a, b;
b = a;
```

## prints {"mode":"minify"}: code

```
let a,b;b=a;
```

## prints {"mode":"copy"}: code

```
let a,b; b = a;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 13#1
    b [6,7] <- 9#1
```
