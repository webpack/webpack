## tokenizes: tokens

```
name[0,3] name[4,5] ,[5,6] name[6,7] ;[7,8] [[9,10] name[10,11] ][11,12] =[13,14] name[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="let"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclarator[6,7]
      id: Identifier[6,7] name="b"
  body[1]: ExpressionStatement[9,17]
    expression: AssignmentExpression[9,16] operator="="
      left: ArrayPattern[9,12]
        elements: Identifier[10,11] name="b"
      right: Identifier[15,16] name="a"
```

## prints {"mode":"beautify"}: code

```
let a, b;
[b] = a;
```

## prints {"mode":"minify"}: code

```
let a,b;[b]=a;
```

## prints {"mode":"copy"}: code

```
let a,b; [b] = a;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 15#1
    b [6,7] <- 10#1
```
