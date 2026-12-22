## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] }[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ClassDeclaration[0,13]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,13]
      body: PropertyDefinition[10,11]
        key: Identifier[10,11] name="f"
```

## prints {"mode":"beautify"}: code

```
class C {
  f;
}
```

## prints {"mode":"minify"}: code

```
class C{f}
```

## prints {"mode":"copy"}: code

```
class C { f }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    C [6,7]
    #2 class ClassDeclaration@0
      C [6,7]
```
