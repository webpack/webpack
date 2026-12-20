## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] ?.[17,19] name[19,20] {[21,22] }[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ClassDeclaration[0,23]
    id: Identifier[6,7] name="A"
    superClass: ChainExpression[16,20]
      expression: MemberExpression[16,20] optional
        object: Identifier[16,17] name="B"
        property: Identifier[19,20] name="C"
    body: ClassBody[21,23]
```

## prints {"mode":"beautify"}: code

```
class A extends(B?.C){}
```

## prints {"mode":"copy"}: code

```
class A extends B?.C {}
```
