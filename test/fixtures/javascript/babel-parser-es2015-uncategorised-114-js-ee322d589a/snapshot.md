## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] name[17,20] ([20,21] )[21,22] {[23,24] }[24,25] }[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ClassDeclaration[0,26]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,26]
      body: MethodDefinition[10,25] static kind="method"
        key: Identifier[17,20] name="get"
        value: FunctionExpression[20,25]
          body: BlockStatement[23,25]
```

## prints {"mode":"beautify"}: code

```
class A {
  static get() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static get(){}}
```

## prints {"mode":"copy"}: code

```
class A { static get() {}}
```
