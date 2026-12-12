## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] name[17,23] ([23,24] )[24,25] {[26,27] }[27,28] name[29,34] name[35,40] ([40,41] )[41,42] {[43,44] }[44,45] name[46,49] name[50,53] ([53,54] )[54,55] {[56,57] }[57,58] name[59,62] name[63,66] ([66,67] name[67,68] )[68,69] {[70,71] }[71,72] }[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: ClassDeclaration[0,74]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,74]
      body[0]: MethodDefinition[10,28] static kind="method"
        key: Identifier[17,23] name="static"
        value: FunctionExpression[23,28]
          body: BlockStatement[26,28]
      body[1]: MethodDefinition[29,45] kind="method"
        key: Identifier[35,40] name="async"
        value: FunctionExpression[40,45] async
          body: BlockStatement[43,45]
      body[2]: MethodDefinition[46,58] kind="get"
        key: Identifier[50,53] name="get"
        value: FunctionExpression[53,58]
          body: BlockStatement[56,58]
      body[3]: MethodDefinition[59,72] kind="set"
        key: Identifier[63,66] name="set"
        value: FunctionExpression[66,72]
          params: Identifier[67,68] name="v"
          body: BlockStatement[70,72]
```

## prints {"mode":"beautify"}: code

```
class A {
  static static() {}
  async async() {}
  get get() {}
  set set(v) {}
}
```

## prints {"mode":"minify"}: code

```
class A{static static(){}async async(){}get get(){}set set(v){}}
```

## prints {"mode":"copy"}: code

```
class A { static static() {} async async() {} get get() {} set set(v) {} }
```
