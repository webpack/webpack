## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] =[12,13] name[14,15] }[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ClassDeclaration[0,17]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,17]
      body: PropertyDefinition[10,15]
        key: Identifier[10,11] name="f"
        value: Identifier[14,15] name="g"
```

## prints {"mode":"beautify"}: code

```
class C {
  f=g;
}
```

## prints {"mode":"minify"}: code

```
class C{f=g}
```

## prints {"mode":"copy"}: code

```
class C { f = g }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    C [6,7]
    #2 class ClassDeclaration@0
      C [6,7]
      #3 class-field-initializer Identifier@14
free: g 14#3
```
