## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,15] name[16,17] ([17,18] )[18,19] {[19,20] }[20,21] name[22,28] name[29,32] name[33,34] ([34,35] )[35,36] {[36,37] }[37,38] name[39,45] name[46,49] name[50,51] ([51,52] name[52,53] )[53,54] {[54,55] }[55,56] }[57,58] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: ClassDeclaration[0,58]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,58]
      body[0]: MethodDefinition[9,21] static kind="method"
        key: Identifier[16,17] name="a"
        value: FunctionExpression[17,21]
          body: BlockStatement[19,21]
      body[1]: MethodDefinition[22,38] static kind="get"
        key: Identifier[33,34] name="a"
        value: FunctionExpression[34,38]
          body: BlockStatement[36,38]
      body[2]: MethodDefinition[39,56] static kind="set"
        key: Identifier[50,51] name="a"
        value: FunctionExpression[51,56]
          params: Identifier[52,53] name="b"
          body: BlockStatement[54,56]
```

## prints {"mode":"beautify"}: code

```
class A {
  static a() {}
  static get a() {}
  static set a(b) {}
}
```

## prints {"mode":"minify"}: code

```
class A{static a(){}static get a(){}static set a(b){}}
```

## prints {"mode":"copy"}: code

```
class A {static a(){} static get a(){} static set a(b){} }

```
