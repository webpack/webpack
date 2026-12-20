## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,15] ([15,16] )[16,17] {[17,18] }[18,19] ;[19,20] }[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ClassDeclaration[0,21]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,21]
      body: MethodDefinition[9,19] kind="method"
        key: Identifier[9,15] name="static"
        value: FunctionExpression[15,19]
          body: BlockStatement[17,19]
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
class A {static(){};}

```
