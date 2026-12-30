## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,23] )[23,24] {[24,25] default[25,32] :[32,33] name[33,36] ([36,37] )[37,38] }[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,40]
      body: SwitchStatement[13,39]
        discriminant: Identifier[20,23] name="foo"
        cases: SwitchCase[25,38]
          consequent: ExpressionStatement[33,38]
            expression: CallExpression[33,38]
              callee: Identifier[33,36] name="baz"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (foo) {
    default:
      baz();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(foo){default:baz()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){foo,baz()}
```

## prints {"mode":"copy"}: code

```
function f(){switch(foo){default:baz()}}
```
