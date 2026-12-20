## tokenizes: tokens

```
switch[0,6] ([7,8] num[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] name[21,22] :[22,23] function[24,32] name[33,34] ([34,35] )[35,36] {[37,38] }[38,39] case[40,44] num[45,46] :[46,47] name[48,51] name[52,53] ;[53,54] }[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="script"
  body: SwitchStatement[0,56]
    discriminant: Literal[8,9] value=0 raw="0"
    cases[0]: SwitchCase[13,39]
      test: Literal[18,19] value=1 raw="1"
      consequent: LabeledStatement[21,39]
        label: Identifier[21,22] name="l"
        body: FunctionDeclaration[24,39]
          id: Identifier[33,34] name="f"
          body: BlockStatement[37,39]
    cases[1]: SwitchCase[40,54]
      test: Literal[45,46] value=2 raw="2"
      consequent: VariableDeclaration[48,54] kind="let"
        declarations: VariableDeclarator[52,53]
          id: Identifier[52,53] name="f"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:24)
```
