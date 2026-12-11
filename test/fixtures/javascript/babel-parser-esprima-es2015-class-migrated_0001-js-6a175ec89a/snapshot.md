## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] num[16,17] {[18,19] }[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ClassDeclaration[0,20]
    id: Identifier[6,7] name="A"
    superClass: Literal[16,17] value=0 raw="0"
    body: ClassBody[18,20]
```

## prints {"mode":"beautify"}: code

```
class A extends(0){}
```

## prints {"mode":"copy"}: code

```
class A extends 0 {}

```
