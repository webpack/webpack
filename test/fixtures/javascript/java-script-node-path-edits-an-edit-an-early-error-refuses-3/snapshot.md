## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] =[12,13] name[14,15] ;[15,16] }[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ClassDeclaration[0,18]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,18]
      body: PropertyDefinition[10,16]
        key: Identifier[10,11] name="x"
        value: Identifier[14,15] name="y"
```

## prints {"mode":"beautify"}: code

```
class C {
  x=y;
}
```

## prints {"mode":"minify"}: code

```
class C{x=y}
```

## prints {"mode":"copy"}: code

```
class C { x = y; }

```
