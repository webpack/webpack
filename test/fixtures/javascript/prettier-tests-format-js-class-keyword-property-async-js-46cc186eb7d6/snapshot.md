## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,17] ;[17,18] name[21,24] ([24,25] )[25,26] {[27,28] }[28,29] ;[29,30] }[31,32] class[34,39] name[40,41] {[42,43] name[46,51] =[52,53] num[54,55] ;[55,56] name[59,62] ([62,63] )[63,64] {[65,66] }[66,67] }[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: ClassDeclaration[0,32]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,32]
      body[0]: PropertyDefinition[12,18]
        key: Identifier[12,17] name="async"
      body[1]: MethodDefinition[21,29] kind="method"
        key: Identifier[21,24] name="foo"
        value: FunctionExpression[24,29]
          body: BlockStatement[27,29]
  body[1]: ClassDeclaration[34,69]
    id: Identifier[40,41] name="B"
    body: ClassBody[42,69]
      body[0]: PropertyDefinition[46,56]
        key: Identifier[46,51] name="async"
        value: Literal[54,55] value=1 raw="1"
      body[1]: MethodDefinition[59,67] kind="method"
        key: Identifier[59,62] name="foo"
        value: FunctionExpression[62,67]
          body: BlockStatement[65,67]
```

## prints {"mode":"beautify"}: code

```
class A {
  async;
  foo() {}
}

class B {
  async=1;
  foo() {}
}
```

## prints {"mode":"minify"}: code

```
class A{async;foo(){}}class B{async=1;foo(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  async;
  foo() {};
}

class B {
  async = 1;
  foo() {}
}

```
