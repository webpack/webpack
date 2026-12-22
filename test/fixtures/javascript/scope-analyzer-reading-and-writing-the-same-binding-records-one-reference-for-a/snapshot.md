## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,12] _=[13,15] num[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="x"
      init: Literal[8,9] value=0 raw="0"
  body[1]: ExpressionStatement[11,18]
    expression: AssignmentExpression[11,17] operator="+="
      left: Identifier[11,12] name="x"
      right: Literal[16,17] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let x = 0;
x += 1;
```

## prints {"mode":"minify"}: code

```
let x=0;x+=1;
```

## prints {"mode":"copy"}: code

```
let x = 0; x += 1;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    x [4,5] <- 4#1 11#1
```
