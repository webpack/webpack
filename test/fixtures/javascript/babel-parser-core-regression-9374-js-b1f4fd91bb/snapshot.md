## tokenizes: tokens

```
function[0,8] *[8,9] name[10,14] ([14,15] )[15,16] {[17,18] name[21,26] new[27,30] name[31,34] ([34,35] )[35,36] ;[36,37] }[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,39] generator
    id: Identifier[10,14] name="test"
    body: BlockStatement[17,39]
      body: ExpressionStatement[21,37]
        expression: YieldExpression[21,36]
          argument: NewExpression[27,36]
            callee: Identifier[31,34] name="Foo"
```

## prints {"mode":"beautify"}: code

```
function* test() {
  yield new Foo();
}
```

## prints {"mode":"minify"}: code

```
function*test(){yield new Foo}
```

## prints {"mode":"copy"}: code

```
function* test() {
  yield new Foo();
}

```
