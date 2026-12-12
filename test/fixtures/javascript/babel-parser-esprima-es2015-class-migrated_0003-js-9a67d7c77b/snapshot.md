## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] ;[9,10] ;[10,11] }[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ClassDeclaration[0,12]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,12]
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
class A {;;}

```
