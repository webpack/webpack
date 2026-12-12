## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] ([16,17] class[17,22] {[23,24] }[24,25] )[25,26] {[27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ClassDeclaration[0,29]
    id: Identifier[6,7] name="A"
    superClass: ClassExpression[17,25]
      body: ClassBody[23,25]
    body: ClassBody[27,29]
```

## prints {"mode":"beautify"}: code

```
class A extends class {} {}
```

## prints {"mode":"minify"}: code

```
class A extends class{}{}
```

## prints {"mode":"copy"}: code

```
class A extends (class {}) {}
```
