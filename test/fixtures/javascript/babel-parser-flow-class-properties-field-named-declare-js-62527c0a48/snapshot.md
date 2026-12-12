## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,19] }[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ClassDeclaration[0,21]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,21]
      body: PropertyDefinition[12,19]
        key: Identifier[12,19] name="declare"
```

## prints {"mode":"beautify"}: code

```
class A {
  declare;
}
```

## prints {"mode":"minify"}: code

```
class A{declare}
```

## prints {"mode":"copy"}: code

```
class A {
  declare
}

```
