## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] name[17,20] name[21,24] ([24,25] )[25,26] {[27,28] }[28,29] name[30,33] name[34,37] ([37,38] )[38,39] {[40,41] }[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ClassDeclaration[0,43]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,43]
      body[0]: MethodDefinition[10,29] static kind="get"
        key: Identifier[21,24] name="foo"
        value: FunctionExpression[24,29]
          body: BlockStatement[27,29]
      body[1]: MethodDefinition[30,42] kind="get"
        key: Identifier[34,37] name="foo"
        value: FunctionExpression[37,42]
          body: BlockStatement[40,42]
```

## prints {"mode":"beautify"}: code

```
class A {
  static get foo() {}
  get foo() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static get foo(){}get foo(){}}
```

## prints {"mode":"copy"}: code

```
class A { static get foo() {} get foo() {}}
```
