## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] ;[9,10] }[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ClassDeclaration[0,11]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,11]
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
class A {;}

```
