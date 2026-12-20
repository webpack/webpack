## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] name[17,20] name[21,24] ([24,25] )[25,26] {[27,28] }[28,29] name[30,36] name[37,40] name[41,44] ([44,45] name[45,46] )[46,47] {[48,49] }[49,50] name[51,54] name[55,58] ([58,59] )[59,60] {[61,62] }[62,63] name[64,67] name[68,71] ([71,72] name[72,73] )[73,74] {[75,76] }[76,77] }[77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: ClassDeclaration[0,78]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,78]
      body[0]: MethodDefinition[10,29] static kind="get"
        key: Identifier[21,24] name="foo"
        value: FunctionExpression[24,29]
          body: BlockStatement[27,29]
      body[1]: MethodDefinition[30,50] static kind="set"
        key: Identifier[41,44] name="foo"
        value: FunctionExpression[44,50]
          params: Identifier[45,46] name="v"
          body: BlockStatement[48,50]
      body[2]: MethodDefinition[51,63] kind="get"
        key: Identifier[55,58] name="foo"
        value: FunctionExpression[58,63]
          body: BlockStatement[61,63]
      body[3]: MethodDefinition[64,77] kind="set"
        key: Identifier[68,71] name="foo"
        value: FunctionExpression[71,77]
          params: Identifier[72,73] name="v"
          body: BlockStatement[75,77]
```

## prints {"mode":"beautify"}: code

```
class A {
  static get foo() {}
  static set foo(v) {}
  get foo() {}
  set foo(v) {}
}
```

## prints {"mode":"minify"}: code

```
class A{static get foo(){}static set foo(v){}get foo(){}set foo(v){}}
```

## prints {"mode":"copy"}: code

```
class A { static get foo() {} static set foo(v) {} get foo() {} set foo(v) {}}
```
