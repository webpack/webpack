## tokenizes: tokens

```
new[0,3] function[4,12] ([12,13] {[13,14] name[14,15] :[15,16] name[17,18] =[19,20] num[21,22] }[22,23] =[24,25] {[26,27] }[27,28] )[28,29] {[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: NewExpression[0,32]
      callee: FunctionExpression[4,32]
        params: AssignmentPattern[13,28]
          left: ObjectPattern[13,23]
            properties: Property[14,22] kind="init"
              key: Identifier[14,15] name="b"
              value: AssignmentPattern[17,22]
                left: Identifier[17,18] name="a"
                right: Literal[21,22] value=0 raw="0"
          right: ObjectExpression[26,28]
        body: BlockStatement[30,32]
```

## prints {"mode":"beautify"}: code

```
new function ({ b: a = 0 } = {}) {}();
```

## prints {"mode":"minify"}: code

```
new function({b:a=0}={}){};
```

## prints {"mode":"copy"}: code

```
new function({b: a = 0} = {}) {}
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@4
      arguments
      a [17,18] <- 17#2 17#2
```
