## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[14,15] name[16,21] name[22,27] }[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,29] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,29]
      body: ExpressionStatement[16,27]
        expression: YieldExpression[16,27]
          argument: YieldExpression[22,27]
```

## prints {"mode":"beautify"}: code

```
function* g() {
  yield yield;
}
```

## prints {"mode":"minify"}: code

```
function*g(){yield yield}
```

## prints {"mode":"copy"}: code

```
function *g() { yield yield }

```
