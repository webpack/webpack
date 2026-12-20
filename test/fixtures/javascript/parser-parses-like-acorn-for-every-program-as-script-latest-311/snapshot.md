## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] null[16,20] {[21,22] }[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ClassDeclaration[0,23]
    id: Identifier[6,7] name="A"
    superClass: Literal[16,20] raw="null"
    body: ClassBody[21,23]
```

## prints {"mode":"beautify"}: code

```
class A extends(null){}
```

## prints {"mode":"copy"}: code

```
class A extends null {}
```
