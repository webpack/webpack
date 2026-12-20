## tokenizes: tokens

```
function[0,8] *[8,9] name[10,13] ([13,14] )[14,15] {[16,17] name[18,23] class[24,29] {[30,31] }[31,32] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,34] generator
    id: Identifier[10,13] name="bar"
    body: BlockStatement[16,34]
      body: ExpressionStatement[18,32]
        expression: YieldExpression[18,32]
          argument: ClassExpression[24,32]
            body: ClassBody[30,32]
```

## prints {"mode":"beautify"}: code

```
function* bar() {
  yield class {};
}
```

## prints {"mode":"minify"}: code

```
function*bar(){yield class{}}
```

## prints {"mode":"copy"}: code

```
function* bar() { yield class {} }

```
