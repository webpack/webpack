## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,23] )[23,24] {[24,25] case[25,29] string[29,34|30,33]="bar" :[34,35] name[35,38] ([38,39] )[39,40] ;[40,41] break[41,46] }[46,47] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,48]
      body: SwitchStatement[13,47]
        discriminant: Identifier[20,23] name="foo"
        cases: SwitchCase[25,46]
          test: Literal[29,34] value="bar" raw="\"bar\""
          consequent[0]: ExpressionStatement[35,41]
            expression: CallExpression[35,40]
              callee: Identifier[35,38] name="baz"
          consequent[1]: BreakStatement[41,46]
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (foo) {
    case "bar":
      baz();
      break;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(foo){case"bar":baz();break}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){foo==="bar"&&baz()}
```

## prints {"mode":"copy"}: code

```
function f(){switch(foo){case"bar":baz();break}}
```
