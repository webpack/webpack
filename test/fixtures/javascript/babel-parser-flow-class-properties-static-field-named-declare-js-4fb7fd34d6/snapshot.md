## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,26] }[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ClassDeclaration[0,28]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,28]
      body: PropertyDefinition[12,26] static
        key: Identifier[19,26] name="declare"
```

## prints {"mode":"beautify"}: code

```
class A {
  static declare;
}
```

## prints {"mode":"minify"}: code

```
class A{static declare}
```

## prints {"mode":"copy"}: code

```
class A {
  static declare
}

```
