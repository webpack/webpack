## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] *[9,10] name[10,13] ([13,14] name[14,15] )[15,16] {[17,18] name[19,24] name[25,26] ;[26,27] }[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ClassDeclaration[0,30]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,30]
      body: MethodDefinition[9,29] kind="method"
        key: Identifier[10,13] name="gen"
        value: FunctionExpression[13,29] generator
          params: Identifier[14,15] name="v"
          body: BlockStatement[17,29]
            body: ExpressionStatement[19,27]
              expression: YieldExpression[19,26]
                argument: Identifier[25,26] name="v"
```

## prints {"mode":"beautify"}: code

```
class A {
  * gen(v) {
    yield v;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{*gen(v){yield v}}
```

## prints {"mode":"copy"}: code

```
class A {*gen(v) { yield v; }}
```
