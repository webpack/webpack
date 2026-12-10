## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] class[16,21] name[22,23] extends[24,31] name[32,33] {[34,35] }[35,36] {[37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ClassDeclaration[0,39]
    id: Identifier[6,7] name="A"
    superClass: ClassExpression[16,36]
      id: Identifier[22,23] name="B"
      superClass: Identifier[32,33] name="C"
      body: ClassBody[34,36]
    body: ClassBody[37,39]
```

## prints {"mode":"beautify"}: code

```
class A extends class B extends C {} {}
```

## prints {"mode":"minify"}: code

```
class A extends class B extends C{}{}
```
