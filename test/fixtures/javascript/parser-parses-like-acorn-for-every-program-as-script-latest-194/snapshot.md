## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] name[17,18] ([18,19] )[19,20] {[21,22] }[22,23] name[24,30] ([31,32] )[32,33] {[34,35] }[35,36] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ClassDeclaration[0,38]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,38]
      body[0]: MethodDefinition[10,23] static kind="method"
        key: Identifier[17,18] name="m"
        value: FunctionExpression[18,23]
          body: BlockStatement[21,23]
      body[1]: MethodDefinition[24,36] kind="method"
        key: Identifier[24,30] name="static"
        value: FunctionExpression[31,36]
          body: BlockStatement[34,36]
```

## prints {"mode":"beautify"}: code

```
class A {
  static m() {}
  static() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static m(){}static(){}}
```

## prints {"mode":"copy"}: code

```
class A { static
m() {} static
() {} }
```
