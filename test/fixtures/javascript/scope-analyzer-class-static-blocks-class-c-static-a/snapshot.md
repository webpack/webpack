## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] {[17,18] name[19,20] ;[20,21] }[22,23] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ClassDeclaration[0,25]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,25]
      body: StaticBlock[10,23]
        body: ExpressionStatement[19,21]
          expression: Identifier[19,20] name="a"
```

## prints {"mode":"beautify"}: code

```
class C {
  static {
    a;
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static{a}}
```

## prints {"mode":"copy"}: code

```
class C { static { a; } }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    C [6,7]
    #2 class ClassDeclaration@0
      C [6,7]
      #3 class-static-block StaticBlock@10
free: a 19#3
```
