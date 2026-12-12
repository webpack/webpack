## tokenizes: tokens

```
function[0,8] *[9,10] name[10,13] ([13,14] )[14,15] {[16,17] name[18,23] num[24,25] ;[25,26] }[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,28] generator
    id: Identifier[10,13] name="foo"
    body: BlockStatement[16,28]
      body: ExpressionStatement[18,26]
        expression: YieldExpression[18,25]
          argument: Literal[24,25] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function* foo() {
  yield 3;
}
```

## prints {"mode":"minify"}: code

```
function*foo(){yield 3}
```

## prints {"mode":"copy"}: code

```
function *foo() { yield 3; }

```
