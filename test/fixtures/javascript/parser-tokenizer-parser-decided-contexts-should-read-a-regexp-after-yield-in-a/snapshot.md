## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] *[10,11] name[11,12] ([12,13] )[13,14] {[15,16] name[17,22] /[23,24] name[24,26] /[26,27] name[27,28] ;[28,29] }[30,31] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ClassDeclaration[0,33]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,33]
      body: MethodDefinition[10,31] kind="method"
        key: Identifier[11,12] name="g"
        value: FunctionExpression[12,31] generator
          body: BlockStatement[15,31]
            body: ExpressionStatement[17,29]
              expression: YieldExpression[17,28]
                argument: Literal[23,28] raw="/re/g"
```

## prints {"mode":"beautify"}: code

```
class A {
  * g() {
    yield /re/g;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{*g(){yield/re/g}}
```

## prints {"mode":"copy"}: code

```
class A { *g() { yield /re/g; } }
```
