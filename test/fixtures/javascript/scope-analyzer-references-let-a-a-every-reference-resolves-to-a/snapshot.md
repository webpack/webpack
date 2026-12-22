## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] [[7,8] name[8,9] ][9,10] =[11,12] [[13,14] ][14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[7,16]
    expression: AssignmentExpression[7,15] operator="="
      left: ArrayPattern[7,10]
        elements: Identifier[8,9] name="a"
      right: ArrayExpression[13,15]
```

## prints {"mode":"beautify"}: code

```
let a;
[a] = [];
```

## prints {"mode":"minify"}: code

```
let a;[a]=[];
```

## prints {"mode":"copy"}: code

```
let a; [a] = [];
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 8#1
```
