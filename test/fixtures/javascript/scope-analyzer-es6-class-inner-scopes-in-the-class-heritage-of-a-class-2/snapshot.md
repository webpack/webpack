## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] function[16,24] ([25,26] )[26,27] {[28,29] }[29,30] {[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ClassDeclaration[0,33]
    id: Identifier[6,7] name="C"
    superClass: FunctionExpression[16,30]
      body: BlockStatement[28,30]
    body: ClassBody[31,33]
```

## prints {"mode":"beautify"}: code

```
class C extends function () {} {}
```

## prints {"mode":"minify"}: code

```
class C extends function(){}{}
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    C [6,7]
    #2 class ClassDeclaration@0
      C [6,7]
      #3 function FunctionExpression@16
        arguments
```
