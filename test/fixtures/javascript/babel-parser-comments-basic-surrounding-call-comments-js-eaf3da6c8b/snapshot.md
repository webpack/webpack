## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] comment[19,31|21,29|19,21]/* name[36,39] ([39,40] )[40,41] ;[41,42] comment[47,58|49,56|47,49]/* }[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: FunctionDeclaration[0,60]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,60]
      body: ExpressionStatement[36,42]
        expression: CallExpression[36,41]
          callee: Identifier[36,39] name="foo"
```

## prints {"mode":"beautify"}: code

```
function a() {
  foo();
}
```

## prints {"mode":"minify"}: code

```
function a(){foo()}
```

## prints {"mode":"copy"}: code

```
function a() {
    /* before */
    foo();
    /* after */
}

```
