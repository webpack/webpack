## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,23] )[23,24] {[24,25] case[25,29] string[29,34|30,33]="bar" :[34,35] name[35,38] ([38,39] )[39,40] }[40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,42]
      body: SwitchStatement[13,41]
        discriminant: Identifier[20,23] name="foo"
        cases: SwitchCase[25,40]
          test: Literal[29,34] value="bar" raw="\"bar\""
          consequent: ExpressionStatement[35,40]
            expression: CallExpression[35,40]
              callee: Identifier[35,38] name="baz"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (foo) {
    case "bar":
      baz();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(foo){case"bar":baz()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){foo==="bar"&&baz()}
```

## prints {"mode":"copy"}: code

```
function f(){switch(foo){case"bar":baz()}}
```
