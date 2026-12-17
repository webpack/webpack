## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] {[16,17] }[17,18] {[19,20] }[20,21] class[23,28] name[29,30] extends[31,38] [[39,40] ][40,41] {[42,43] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: ClassDeclaration[0,21]
    id: Identifier[6,7] name="A"
    superClass: ObjectExpression[16,18]
    body: ClassBody[19,21]
  body[1]: ClassDeclaration[23,44]
    id: Identifier[29,30] name="C"
    superClass: ArrayExpression[39,41]
    body: ClassBody[42,44]
```

## prints {"mode":"beautify"}: code

```
class A extends({}){}

class C extends([]){}
```

## prints {"mode":"minify"}: code

```
class A extends({}){}class C extends([]){}
```

## prints {"mode":"copy"}: code

```
class A extends {} {}

class C extends [] {}

```
