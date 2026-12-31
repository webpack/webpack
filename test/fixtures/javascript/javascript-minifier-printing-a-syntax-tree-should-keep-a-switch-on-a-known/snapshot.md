## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] num[20,21] )[21,22] {[22,23] comment[23,34|25,32|23,25]/* case[34,38] num[39,40] :[40,41] name[41,42] ([42,43] )[43,44] }[44,45] }[45,46] name[46,47] ([47,48] )[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,46]
      body: SwitchStatement[13,45]
        discriminant: Literal[20,21] value=1 raw="1"
        cases: SwitchCase[34,44]
          test: Literal[39,40] value=1 raw="1"
          consequent: ExpressionStatement[41,44]
            expression: CallExpression[41,44]
              callee: Identifier[41,42] name="a"
  body[1]: ExpressionStatement[46,49]
    expression: CallExpression[46,49]
      callee: Identifier[46,47] name="f"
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
function f(){switch(1){/*! keep */case 1:a()}}f();
```

## prints {"mode":"copy"}: code

```
function f(){switch(1){/*! keep */case 1:a()}}f()
```
