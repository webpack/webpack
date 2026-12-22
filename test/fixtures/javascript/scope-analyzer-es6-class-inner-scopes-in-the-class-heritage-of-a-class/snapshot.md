## tokenizes: tokens

```
([0,1] class[1,6] extends[7,14] function[15,23] ([24,25] )[25,26] {[27,28] }[28,29] {[30,31] }[31,32] )[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: ClassExpression[1,32]
      superClass: FunctionExpression[15,29]
        body: BlockStatement[27,29]
      body: ClassBody[30,32]
```

## prints {"mode":"beautify"}: code

```
(class extends function () {} {});
```

## prints {"mode":"minify"}: code

```
(class extends function(){}{});
```

## prints {"mode":"copy"}: code

```
(class extends function () {} {})
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 class ClassExpression@1
      #3 function FunctionExpression@15
        arguments
```
