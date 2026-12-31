## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] switch[14,20] ([20,21] num[21,22] )[22,23] {[23,24] case[24,28] num[29,30] :[30,31] throw[31,36] name[37,38] ;[38,39] case[39,43] num[44,45] :[45,46] name[46,47] ([47,48] )[48,49] }[49,50] }[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: FunctionDeclaration[0,51]
    id: Identifier[9,10] name="s"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,51]
      body: SwitchStatement[14,50]
        discriminant: Literal[21,22] value=1 raw="1"
        cases[0]: SwitchCase[24,39]
          test: Literal[29,30] value=1 raw="1"
          consequent: ThrowStatement[31,39]
            argument: Identifier[37,38] name="x"
        cases[1]: SwitchCase[39,49]
          test: Literal[44,45] value=2 raw="2"
          consequent: ExpressionStatement[46,49]
            expression: CallExpression[46,49]
              callee: Identifier[46,47] name="y"
```

## prints {"mode":"beautify"}: code

```
function s(x) {
  switch (1) {
    case 1:
      throw x;
    case 2:
      y();
  }
}
```

## prints {"mode":"minify"}: code

```
function s(x){switch(1){case 1:throw x;case 2:y()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(c){throw c}
```

## prints {"mode":"copy"}: code

```
function s(x){switch(1){case 1:throw x;case 2:y()}}
```
