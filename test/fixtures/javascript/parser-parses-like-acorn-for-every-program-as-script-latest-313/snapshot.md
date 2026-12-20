## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] ([17,18] )[18,19] {[20,21] }[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ClassDeclaration[0,22]
    id: Identifier[6,7] name="A"
    superClass: CallExpression[16,19]
      callee: Identifier[16,17] name="B"
    body: ClassBody[20,22]
```

## prints {"mode":"beautify"}: code

```
class A extends(B()){}
```

## prints {"mode":"copy"}: code

```
class A extends B() {}
```
