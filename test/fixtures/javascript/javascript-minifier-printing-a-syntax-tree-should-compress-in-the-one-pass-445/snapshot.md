## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,21] )[21,22] {[22,23] case[23,27] num[28,29] :[29,30] comment[30,38|32,36|30,32]/* name[38,39] ([39,40] )[40,41] }[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,43]
      body: SwitchStatement[13,42]
        discriminant: Identifier[20,21] name="d"
        cases: SwitchCase[23,41]
          test: Literal[28,29] value=1 raw="1"
          consequent: ExpressionStatement[38,41]
            expression: CallExpression[38,41]
              callee: Identifier[38,39] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (d) {
    case 1:
      g();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(d){case 1:g()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(d===1)/*! k */g()}
```

## prints {"mode":"copy"}: code

```
function f(){switch(d){case 1:/*! k */g()}}
```
