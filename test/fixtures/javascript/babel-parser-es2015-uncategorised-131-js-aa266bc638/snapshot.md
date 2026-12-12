## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,13] ([13,14] )[14,15] {[16,17] }[17,18] name[19,22] ([22,23] )[23,24] {[25,26] }[26,27] }[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ClassDeclaration[0,28]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,28]
      body[0]: MethodDefinition[10,18] kind="method"
        key: Identifier[10,13] name="foo"
        value: FunctionExpression[13,18]
          body: BlockStatement[16,18]
      body[1]: MethodDefinition[19,27] kind="method"
        key: Identifier[19,22] name="bar"
        value: FunctionExpression[22,27]
          body: BlockStatement[25,27]
```

## prints {"mode":"beautify"}: code

```
class A {
  foo() {}
  bar() {}
}
```

## prints {"mode":"minify"}: code

```
class A{foo(){}bar(){}}
```

## prints {"mode":"copy"}: code

```
class A { foo() {} bar() {}}
```
