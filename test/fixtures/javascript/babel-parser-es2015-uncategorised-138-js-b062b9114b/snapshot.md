## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,13] name[14,17] ([17,18] name[18,19] )[19,20] {[21,22] }[22,23] name[24,27] name[28,31] ([31,32] )[32,33] {[34,35] }[35,36] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ClassDeclaration[0,38]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,38]
      body[0]: MethodDefinition[10,23] kind="set"
        key: Identifier[14,17] name="foo"
        value: FunctionExpression[17,23]
          params: Identifier[18,19] name="v"
          body: BlockStatement[21,23]
      body[1]: MethodDefinition[24,36] kind="get"
        key: Identifier[28,31] name="foo"
        value: FunctionExpression[31,36]
          body: BlockStatement[34,36]
```

## prints {"mode":"beautify"}: code

```
class A {
  set foo(v) {}
  get foo() {}
}
```

## prints {"mode":"minify"}: code

```
class A{set foo(v){}get foo(){}}
```

## prints {"mode":"copy"}: code

```
class A { set foo(v) {} get foo() {} }
```
