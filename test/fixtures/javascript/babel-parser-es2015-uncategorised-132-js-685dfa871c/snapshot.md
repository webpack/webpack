## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,13] name[14,17] ([17,18] )[18,19] {[20,21] }[21,22] name[23,26] name[27,30] ([30,31] name[31,32] )[32,33] {[34,35] }[35,36] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ClassDeclaration[0,37]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,37]
      body[0]: MethodDefinition[10,22] kind="get"
        key: Identifier[14,17] name="foo"
        value: FunctionExpression[17,22]
          body: BlockStatement[20,22]
      body[1]: MethodDefinition[23,36] kind="set"
        key: Identifier[27,30] name="foo"
        value: FunctionExpression[30,36]
          params: Identifier[31,32] name="v"
          body: BlockStatement[34,36]
```

## prints {"mode":"beautify"}: code

```
class A {
  get foo() {}
  set foo(v) {}
}
```

## prints {"mode":"minify"}: code

```
class A{get foo(){}set foo(v){}}
```

## prints {"mode":"copy"}: code

```
class A { get foo() {} set foo(v) {}}
```
