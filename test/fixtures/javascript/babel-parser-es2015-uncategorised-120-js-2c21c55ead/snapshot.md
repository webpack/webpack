## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] name[17,20] ([20,21] name[21,22] )[22,23] {[24,25] }[25,26] ;[26,27] }[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ClassDeclaration[0,28]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,28]
      body: MethodDefinition[10,26] static kind="method"
        key: Identifier[17,20] name="set"
        value: FunctionExpression[20,26]
          params: Identifier[21,22] name="v"
          body: BlockStatement[24,26]
```

## prints {"mode":"beautify"}: code

```
class A {
  static set(v) {}
}
```

## prints {"mode":"minify"}: code

```
class A{static set(v){}}
```

## prints {"mode":"copy"}: code

```
class A { static set(v) {};}
```
