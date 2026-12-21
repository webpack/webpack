## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] class[10,15] name[16,17] extends[18,25] name[26,27] {[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: VariableDeclaration[0,30] kind="const"
    declarations: VariableDeclarator[6,30]
      id: Identifier[6,7] name="A"
      init: ClassExpression[10,30]
        id: Identifier[16,17] name="A"
        superClass: Identifier[26,27] name="A"
        body: ClassBody[28,30]
```

## prints {"mode":"beautify"}: code

```
const A = class A extends A {};
```

## prints {"mode":"minify"}: code

```
const A=class A extends A{};
```

## prints {"mode":"copy"}: code

```
const A = class A extends A {}
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    A [6,7] <- 6#1
    #2 class ClassExpression@10
      A [16,17] <- 26#2
```
