## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] ([16,17] )[17,18] {[19,20] }[20,21] }[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ClassDeclaration[0,23]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,23]
      body: MethodDefinition[10,21] kind="method"
        key: Identifier[10,16] name="static"
        value: FunctionExpression[16,21]
          body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
class A {
  static() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static(){}}
```

## prints {"mode":"copy"}: code

```
class A { static() {} }
```
