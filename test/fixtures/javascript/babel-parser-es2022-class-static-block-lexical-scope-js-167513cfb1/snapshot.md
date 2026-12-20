## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] ([22,23] )[23,24] {[25,26] }[26,27] name[30,36] {[37,38] const[43,48] name[49,50] =[51,52] {[53,54] }[54,55] ;[55,56] }[59,60] }[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: ClassDeclaration[0,62]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,62]
      body[0]: MethodDefinition[12,27] static kind="method"
        key: Identifier[19,22] name="foo"
        value: FunctionExpression[22,27]
          body: BlockStatement[25,27]
      body[1]: StaticBlock[30,60]
        body: VariableDeclaration[43,56] kind="const"
          declarations: VariableDeclarator[49,55]
            id: Identifier[49,50] name="C"
            init: ObjectExpression[53,55]
```

## prints {"mode":"beautify"}: code

```
class C {
  static foo() {}
  static {
    const C = {};
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static foo(){}static{const C={}}}
```

## prints {"mode":"copy"}: code

```
class C {
  static foo() {}
  static {
    const C = {};
  }
}

```
