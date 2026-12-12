## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] [[10,11] name[11,16] ][16,17] }[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ClassDeclaration[0,19]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,19]
      body: PropertyDefinition[10,17] computed
        key: Identifier[11,16] name="fname"
```

## prints {"mode":"beautify"}: code

```
class C {
  [fname];
}
```

## prints {"mode":"minify"}: code

```
class C{[fname]}
```

## prints {"mode":"copy"}: code

```
class C { [fname] }
```
