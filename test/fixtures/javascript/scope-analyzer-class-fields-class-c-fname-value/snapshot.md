## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] [[10,11] name[11,16] ][16,17] =[18,19] name[20,25] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ClassDeclaration[0,27]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,27]
      body: PropertyDefinition[10,25] computed
        key: Identifier[11,16] name="fname"
        value: Identifier[20,25] name="value"
```

## prints {"mode":"beautify"}: code

```
class C {
  [fname]=value;
}
```

## prints {"mode":"minify"}: code

```
class C{[fname]=value}
```

## prints {"mode":"copy"}: code

```
class C { [fname] = value }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    C [6,7]
    #2 class ClassDeclaration@0
      C [6,7]
      #3 class-field-initializer Identifier@20
free: fname 11#2, value 20#3
```
