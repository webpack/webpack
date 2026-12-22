## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] name[7,8] =[9,10] num[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[7,13]
    expression: AssignmentExpression[7,12] operator="="
      left: Identifier[7,8] name="a"
      right: Literal[11,12] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
let a;
a = 0;
```

## prints {"mode":"minify"}: code

```
let a;a=0;
```

## prints {"mode":"copy"}: code

```
let a; a = 0;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 7#1
```
