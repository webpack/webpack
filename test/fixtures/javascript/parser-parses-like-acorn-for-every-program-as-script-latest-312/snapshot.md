## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] new[16,19] name[20,21] {[22,23] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ClassDeclaration[0,24]
    id: Identifier[6,7] name="A"
    superClass: NewExpression[16,21]
      callee: Identifier[20,21] name="B"
    body: ClassBody[22,24]
```

## prints {"mode":"beautify"}: code

```
class A extends(new B()){}
```

## prints {"mode":"copy"}: code

```
class A extends new B {}
```

## prints {"mode":"minify"}: code

```
class A extends(new B){}
```
