## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] with[25,29] ([30,31] name[31,34] )[34,35] {[36,37] name[44,51] ;[51,52] }[58,59] }[64,65] ([65,66] )[66,67] )[67,68] ;[68,69] end=73
```

## parses: tree

```
Program[0,73] sourceType="script"
  body: ExpressionStatement[5,69]
    expression: CallExpression[6,67]
      callee: FunctionExpression[6,65]
        body: BlockStatement[18,65]
          body: WithStatement[25,59]
            object: Identifier[31,34] name="obj"
            body: BlockStatement[36,59]
              body: ExpressionStatement[44,52]
                expression: Identifier[44,51] name="testing"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (3:5)
```

## parses {"entry":"analyzeScope","options":{"sourceType":"script"}}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      #3 with WithStatement@25
free: obj 31#2, testing 44#3
```
