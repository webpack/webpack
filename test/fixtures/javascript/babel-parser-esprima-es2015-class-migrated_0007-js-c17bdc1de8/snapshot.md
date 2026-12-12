## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,10] ([10,11] )[11,12] {[12,13] }[13,14] ;[14,15] name[15,16] ([16,17] )[17,18] {[18,19] }[19,20] ;[20,21] }[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ClassDeclaration[0,22]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,22]
      body[0]: MethodDefinition[9,14] kind="method"
        key: Identifier[9,10] name="a"
        value: FunctionExpression[10,14]
          body: BlockStatement[12,14]
      body[1]: MethodDefinition[15,20] kind="method"
        key: Identifier[15,16] name="b"
        value: FunctionExpression[16,20]
          body: BlockStatement[18,20]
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
class A {a(){};b(){};}

```
