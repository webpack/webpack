## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,13] ([13,14] )[14,15] {[16,17] }[17,18] name[19,22] name[23,26] ([26,27] )[27,28] {[29,30] }[30,31] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ClassDeclaration[0,33]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,33]
      body[0]: MethodDefinition[10,18] kind="method"
        key: Identifier[10,13] name="foo"
        value: FunctionExpression[13,18]
          body: BlockStatement[16,18]
      body[1]: MethodDefinition[19,31] kind="get"
        key: Identifier[23,26] name="foo"
        value: FunctionExpression[26,31]
          body: BlockStatement[29,31]
```

## prints {"mode":"beautify"}: code

```
class A {
  foo() {}
  get foo() {}
}
```

## prints {"mode":"minify"}: code

```
class A{foo(){}get foo(){}}
```

## prints {"mode":"copy"}: code

```
class A { foo() {} get foo() {} }
```
