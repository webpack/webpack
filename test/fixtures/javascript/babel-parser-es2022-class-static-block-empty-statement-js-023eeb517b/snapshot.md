## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] ([22,23] )[23,24] {[25,26] }[26,27] name[30,36] {[37,38] }[38,39] }[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ClassDeclaration[0,41]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,41]
      body[0]: MethodDefinition[12,27] static kind="method"
        key: Identifier[19,22] name="foo"
        value: FunctionExpression[22,27]
          body: BlockStatement[25,27]
      body[1]: StaticBlock[30,39]
```

## prints {"mode":"beautify"}: code

```
class C {
  static foo() {}
  static {}
}
```

## prints {"mode":"minify"}: code

```
class C{static foo(){}static{}}
```

## prints {"mode":"copy"}: code

```
class C {
  static foo() {}
  static {}
}

```
