## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] switch[14,20] ([20,21] name[21,22] )[22,23] {[23,24] case[24,28] typeof[29,35] name[36,37] :[37,38] name[38,43] :[43,44] function[44,52] name[53,54] ([54,55] )[55,56] {[56,57] }[57,58] ;[58,59] return[59,65] num[66,67] }[67,68] return[68,74] num[75,76] }[76,77] end=77
```

## parses: tree

```
Program[0,77] sourceType="script"
  body: FunctionDeclaration[0,77]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,77]
      body[0]: SwitchStatement[14,68]
        discriminant: Identifier[21,22] name="x"
        cases: SwitchCase[24,67]
          test: UnaryExpression[29,37] prefix operator="typeof"
            argument: Identifier[36,37] name="q"
          consequent[0]: LabeledStatement[38,58]
            label: Identifier[38,43] name="label"
            body: FunctionDeclaration[44,58]
              id: Identifier[53,54] name="q"
              body: BlockStatement[56,58]
          consequent[1]: EmptyStatement[58,59]
          consequent[2]: ReturnStatement[59,67]
            argument: Literal[66,67] value=1 raw="1"
      body[1]: ReturnStatement[68,76]
        argument: Literal[75,76] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:44)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){switch(n){case typeof t:n:function t(){}return 1}return 2}
```
