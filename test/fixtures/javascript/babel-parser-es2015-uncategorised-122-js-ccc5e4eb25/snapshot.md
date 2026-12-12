## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] *[17,18] name[18,21] ([21,22] name[22,23] )[23,24] {[25,26] name[27,32] name[33,34] ;[34,35] }[36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ClassDeclaration[0,38]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,38]
      body: MethodDefinition[10,37] static kind="method"
        key: Identifier[18,21] name="gen"
        value: FunctionExpression[21,37] generator
          params: Identifier[22,23] name="v"
          body: BlockStatement[25,37]
            body: ExpressionStatement[27,35]
              expression: YieldExpression[27,34]
                argument: Identifier[33,34] name="v"
```

## prints {"mode":"beautify"}: code

```
class A {
  static * gen(v) {
    yield v;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{static*gen(v){yield v}}
```

## prints {"mode":"copy"}: code

```
class A { static *gen(v) { yield v; }}
```
