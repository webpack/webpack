## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,24] name[27,30] ([30,31] )[31,32] {[33,34] }[34,35] }[36,37] class[39,44] name[45,46] {[47,48] name[51,56] name[59,62] ([62,63] )[63,64] {[65,66] }[66,67] }[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: ClassDeclaration[0,37]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,37]
      body[0]: PropertyDefinition[12,24] static
        key: Identifier[19,24] name="async"
      body[1]: MethodDefinition[27,35] kind="method"
        key: Identifier[27,30] name="foo"
        value: FunctionExpression[30,35]
          body: BlockStatement[33,35]
  body[1]: ClassDeclaration[39,69]
    id: Identifier[45,46] name="B"
    body: ClassBody[47,69]
      body[0]: PropertyDefinition[51,56]
        key: Identifier[51,56] name="async"
      body[1]: MethodDefinition[59,67] kind="method"
        key: Identifier[59,62] name="foo"
        value: FunctionExpression[62,67]
          body: BlockStatement[65,67]
```

## prints {"mode":"beautify"}: code

```
class A {
  static async;
  foo() {}
}

class B {
  async;
  foo() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static async;foo(){}}class B{async;foo(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  static async
  foo() {}
}

class B {
  async
  foo() {}
}

```
