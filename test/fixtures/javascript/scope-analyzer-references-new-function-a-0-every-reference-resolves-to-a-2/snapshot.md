## tokenizes: tokens

```
new[0,3] function[4,12] ([12,13] [[13,14] name[14,15] =[16,17] num[18,19] ][19,20] =[21,22] [[23,24] ][24,25] )[25,26] {[27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: NewExpression[0,29]
      callee: FunctionExpression[4,29]
        params: AssignmentPattern[13,25]
          left: ArrayPattern[13,20]
            elements: AssignmentPattern[14,19]
              left: Identifier[14,15] name="a"
              right: Literal[18,19] value=0 raw="0"
          right: ArrayExpression[23,25]
        body: BlockStatement[27,29]
```

## prints {"mode":"beautify"}: code

```
new function ([a = 0] = []) {}();
```

## prints {"mode":"minify"}: code

```
new function([a=0]=[]){};
```

## prints {"mode":"copy"}: code

```
new function([a = 0] = []) {}
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@4
      arguments
      a [14,15] <- 14#2 14#2
```
