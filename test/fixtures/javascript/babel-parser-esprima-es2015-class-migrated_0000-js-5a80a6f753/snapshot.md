## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] }[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ClassDeclaration[0,10]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,10]
```

## prints {"mode":"beautify"}: code

```
class A {}
```

## prints {"mode":"minify"}: code

```
class A{}
```

## prints {"mode":"copy"}: code

```
class A {}

```
