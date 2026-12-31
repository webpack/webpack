## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] num[20,21] )[21,22] {[22,23] comment[23,33|25,31|23,25]/* case[33,37] num[38,39] :[39,40] name[40,41] ([41,42] )[42,43] }[43,44] }[44,45] name[45,46] ([46,47] )[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,45]
      body: SwitchStatement[13,44]
        discriminant: Literal[20,21] value=1 raw="1"
        cases: SwitchCase[33,43]
          test: Literal[38,39] value=1 raw="1"
          consequent: ExpressionStatement[40,43]
            expression: CallExpression[40,43]
              callee: Identifier[40,41] name="a"
  body[1]: ExpressionStatement[45,48]
    expression: CallExpression[45,48]
      callee: Identifier[45,46] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (1) {
    case 1:
      a();
  }
}
f();
```

## prints {"mode":"minify"}: code

```
function f(){switch(1){case 1:a()}}f();
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(){a()}f();
```

## prints {"mode":"copy"}: code

```
function f(){switch(1){/* drop */case 1:a()}}f()
```
