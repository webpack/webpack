## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,12] ([12,13] )[13,14] {[15,16] }[16,17] name[18,24] name[25,28] ([28,29] )[29,30] {[31,32] }[32,33] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ClassDeclaration[0,34]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,34]
      body[0]: MethodDefinition[9,17] kind="method"
        key: Identifier[9,12] name="foo"
        value: FunctionExpression[12,17]
          body: BlockStatement[15,17]
      body[1]: MethodDefinition[18,33] static kind="method"
        key: Identifier[25,28] name="bar"
        value: FunctionExpression[28,33]
          body: BlockStatement[31,33]
```

## prints {"mode":"beautify"}: code

```
class A {
  foo() {}
  static bar() {}
}
```

## prints {"mode":"minify"}: code

```
class A{foo(){}static bar(){}}
```

## prints {"mode":"copy"}: code

```
class A {foo() {} static bar() {}}
```
