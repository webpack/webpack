## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] name[16,21] {[22,23] name[24,25] :[25,26] num[27,28] }[29,30] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,32]
      body: ExpressionStatement[16,30]
        expression: YieldExpression[16,30]
          argument: ObjectExpression[22,30]
            properties: Property[24,28] kind="init"
              key: Identifier[24,25] name="a"
              value: Literal[27,28] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function* g() {
  yield { a: 1 };
}
```

## prints {"mode":"minify"}: code

```
function*g(){yield{a:1}}
```

## prints {"mode":"copy"}: code

```
function* g() { yield { a: 1 } }
```
