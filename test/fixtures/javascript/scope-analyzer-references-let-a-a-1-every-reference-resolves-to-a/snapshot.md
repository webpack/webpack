## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] [[7,8] name[8,9] =[10,11] num[12,13] ][13,14] =[15,16] [[17,18] ][18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[7,20]
    expression: AssignmentExpression[7,19] operator="="
      left: ArrayPattern[7,14]
        elements: AssignmentPattern[8,13]
          left: Identifier[8,9] name="a"
          right: Literal[12,13] value=1 raw="1"
      right: ArrayExpression[17,19]
```

## prints {"mode":"beautify"}: code

```
let a;
[a = 1] = [];
```

## prints {"mode":"minify"}: code

```
let a;[a=1]=[];
```

## prints {"mode":"copy"}: code

```
let a; [a = 1] = [];
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 8#1 8#1
```
