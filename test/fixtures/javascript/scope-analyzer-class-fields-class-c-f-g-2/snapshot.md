## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="f" =[13,14] name[15,16] }[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ClassDeclaration[0,18]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,18]
      body: PropertyDefinition[10,16]
        key: PrivateIdentifier[10,12] name="f"
        value: Identifier[15,16] name="g"
```

## prints {"mode":"beautify"}: code

```
class C {
  #f=g;
}
```

## prints {"mode":"minify"}: code

```
class C{#f=g}
```

## prints {"mode":"copy"}: code

```
class C { #f = g }
```
