## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] switch[14,20] ([20,21] num[21,22] )[22,23] {[23,24] case[24,28] num[29,30] :[30,31] name[31,32] ([32,33] )[33,34] }[34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="s"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,36]
      body: SwitchStatement[14,35]
        discriminant: Literal[21,22] value=1 raw="1"
        cases: SwitchCase[24,34]
          test: Literal[29,30] value=2 raw="2"
          consequent: ExpressionStatement[31,34]
            expression: CallExpression[31,34]
              callee: Identifier[31,32] name="y"
```

## prints {"mode":"beautify"}: code

```
function s(x) {
  switch (1) {
    case 2:
      y();
  }
}
```

## prints {"mode":"minify"}: code

```
function s(x){switch(1){case 2:y()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(c){}
```

## prints {"mode":"copy"}: code

```
function s(x){switch(1){case 2:y()}}
```
