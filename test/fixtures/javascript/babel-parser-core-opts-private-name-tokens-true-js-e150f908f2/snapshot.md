## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="p" }[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ClassDeclaration[0,16]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,16]
      body: PropertyDefinition[12,14]
        key: PrivateIdentifier[12,14] name="p"
```

## prints {"mode":"beautify"}: code

```
class C {
  #p;
}
```

## prints {"mode":"minify"}: code

```
class C{#p}
```

## prints {"mode":"copy"}: code

```
class C {
  #p
}

```
