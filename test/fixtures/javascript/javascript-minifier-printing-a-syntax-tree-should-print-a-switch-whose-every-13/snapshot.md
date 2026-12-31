## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] switch[14,20] ([20,21] name[21,22] comment[22,30|24,28|22,24]/* )[30,31] {[31,32] default[32,39] :[39,40] name[40,41] ([41,42] )[42,43] }[43,44] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,45]
      body: SwitchStatement[14,44]
        discriminant: Identifier[21,22] name="x"
        cases: SwitchCase[32,43]
          consequent: ExpressionStatement[40,43]
            expression: CallExpression[40,43]
              callee: Identifier[40,41] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  switch (x) {
    default:
      g();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(x){switch(x){default:g()}}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x){switch(x/*! c */){}g()}
```

## prints {"mode":"copy"}: code

```
function f(x){switch(x/*! c */){default:g()}}
```
