## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,10] ([10,11] )[11,12] {[12,13] }[13,14] name[14,15] ([15,16] )[16,17] {[17,18] }[18,19] }[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ClassDeclaration[0,20]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,20]
      body[0]: MethodDefinition[9,14] kind="method"
        key: Identifier[9,10] name="a"
        value: FunctionExpression[10,14]
          body: BlockStatement[12,14]
      body[1]: MethodDefinition[14,19] kind="method"
        key: Identifier[14,15] name="b"
        value: FunctionExpression[15,19]
          body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
class A {
  a() {}
  b() {}
}
```

## prints {"mode":"minify"}: code

```
class A{a(){}b(){}}
```

## prints {"mode":"copy"}: code

```
class A {a(){}b(){}}

```
