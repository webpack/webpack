## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] name[17,20] name[21,24] ([24,25] )[25,26] {[27,28] }[28,29] name[30,36] name[37,40] name[41,44] ([44,45] )[45,46] {[47,48] }[48,49] }[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: ClassDeclaration[0,51]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,51]
      body[0]: MethodDefinition[10,29] static kind="get"
        key: Identifier[21,24] name="foo"
        value: FunctionExpression[24,29]
          body: BlockStatement[27,29]
      body[1]: MethodDefinition[30,49] static kind="get"
        key: Identifier[41,44] name="bar"
        value: FunctionExpression[44,49]
          body: BlockStatement[47,49]
```

## prints {"mode":"beautify"}: code

```
class A {
  static get foo() {}
  static get bar() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static get foo(){}static get bar(){}}
```

## prints {"mode":"copy"}: code

```
class A { static get foo() {} static get bar() {} }
```
