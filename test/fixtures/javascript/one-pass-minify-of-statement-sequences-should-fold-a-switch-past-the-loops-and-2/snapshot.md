## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] switch[14,20] ([20,21] num[21,22] )[22,23] {[23,24] case[24,28] num[29,30] :[30,31] return[31,37] name[38,39] ;[39,40] case[40,44] num[45,46] :[46,47] name[47,48] ([48,49] )[49,50] }[50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="s"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,52]
      body: SwitchStatement[14,51]
        discriminant: Literal[21,22] value=1 raw="1"
        cases[0]: SwitchCase[24,40]
          test: Literal[29,30] value=1 raw="1"
          consequent: ReturnStatement[31,40]
            argument: Identifier[38,39] name="x"
        cases[1]: SwitchCase[40,50]
          test: Literal[45,46] value=2 raw="2"
          consequent: ExpressionStatement[47,50]
            expression: CallExpression[47,50]
              callee: Identifier[47,48] name="y"
```

## prints {"mode":"beautify"}: code

```
function s(x) {
  switch (1) {
    case 1:
      return x;
    case 2:
      y();
  }
}
```

## prints {"mode":"minify"}: code

```
function s(x){switch(1){case 1:return x;case 2:y()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(c){return c}
```

## prints {"mode":"copy"}: code

```
function s(x){switch(1){case 1:return x;case 2:y()}}
```
