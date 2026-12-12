## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] ([16,17] name[17,18] ,[18,19] name[20,21] )[21,22] {[23,24] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ClassDeclaration[0,25]
    id: Identifier[6,7] name="A"
    superClass: SequenceExpression[17,21]
      expressions[0]: Identifier[17,18] name="a"
      expressions[1]: Identifier[20,21] name="b"
    body: ClassBody[23,25]
```

## prints {"mode":"beautify"}: code

```
class A extends(a, b){}
```

## prints {"mode":"minify"}: code

```
class A extends(a,b){}
```

## prints {"mode":"copy"}: code

```
class A extends (a, b) {}
```
