## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,15] name[16,22] ([22,23] )[23,24] {[24,25] }[25,26] ;[26,27] }[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ClassDeclaration[0,28]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,28]
      body: MethodDefinition[9,26] static kind="method"
        key: Identifier[16,22] name="static"
        value: FunctionExpression[22,26]
          body: BlockStatement[24,26]
```

## prints {"mode":"beautify"}: code

```
class A {
  static static() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static static(){}}
```

## prints {"mode":"copy"}: code

```
class A {static static(){};}

```
