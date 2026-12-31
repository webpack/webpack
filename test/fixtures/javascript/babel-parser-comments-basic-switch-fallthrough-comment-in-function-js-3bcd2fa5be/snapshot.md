## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,16] )[16,17] {[18,19] switch[24,30] ([30,31] name[31,34] )[34,35] {[36,37] comment[46,52|48,52|46,48]// case[61,65] num[66,67] :[67,68] comment[81,97|83,97|81,83]// case[106,110] num[111,112] :[112,113] name[126,130] ([130,131] )[131,132] ;[132,133] }[138,139] }[140,141] end=142
```

## parses: tree

```
Program[0,142] sourceType="module"
  body: FunctionDeclaration[0,141]
    id: Identifier[9,12] name="bar"
    params: Identifier[13,16] name="foo"
    body: BlockStatement[18,141]
      body: SwitchStatement[24,139]
        discriminant: Identifier[31,34] name="foo"
        cases[0]: SwitchCase[61,68]
          test: Literal[66,67] value=1 raw="1"
        cases[1]: SwitchCase[106,133]
          test: Literal[111,112] value=2 raw="2"
          consequent: ExpressionStatement[126,133]
            expression: CallExpression[126,132]
              callee: Identifier[126,130] name="doIt"
```

## prints {"mode":"beautify"}: code

```
function bar(foo) {
  switch (foo) {
    case 1:
    case 2:
      doIt();
  }
}
```

## prints {"mode":"minify"}: code

```
function bar(foo){switch(foo){case 1:case 2:doIt()}}
```

## prints {"mode":"copy"}: code

```
function bar(foo) {
    switch(foo) {
        // foo
        case 1:
            // falls through
        case 2:
            doIt();
    }
}

```
