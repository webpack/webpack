## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] name[17,20] name[21,22] ([22,23] name[23,24] )[24,25] {[26,27] }[27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ClassDeclaration[0,29]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,29]
      body: MethodDefinition[10,28] static kind="set"
        key: Identifier[21,22] name="a"
        value: FunctionExpression[22,28]
          params: Identifier[23,24] name="v"
          body: BlockStatement[26,28]
```

## prints {"mode":"beautify"}: code

```
class A {
  static set a(v) {}
}
```

## prints {"mode":"minify"}: code

```
class A{static set a(v){}}
```

## prints {"mode":"copy"}: code

```
class A { static set a(v) {}}
```
