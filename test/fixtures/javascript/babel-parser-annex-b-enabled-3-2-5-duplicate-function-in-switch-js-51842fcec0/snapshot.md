## tokenizes: tokens

```
switch[0,6] ([7,8] num[8,9] )[9,10] {[11,12] case[15,19] num[20,21] :[21,22] function[27,35] name[36,37] ([37,38] )[38,39] {[40,41] }[41,42] case[45,49] num[50,51] :[51,52] function[57,65] name[66,67] ([67,68] )[68,69] {[70,71] }[71,72] }[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="script"
  body: SwitchStatement[0,74]
    discriminant: Literal[8,9] value=0 raw="0"
    cases[0]: SwitchCase[15,42]
      test: Literal[20,21] value=1 raw="1"
      consequent: FunctionDeclaration[27,42]
        id: Identifier[36,37] name="f"
        body: BlockStatement[40,42]
    cases[1]: SwitchCase[45,72]
      test: Literal[50,51] value=2 raw="2"
      consequent: FunctionDeclaration[57,72]
        id: Identifier[66,67] name="f"
        body: BlockStatement[70,72]
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'f' has already been declared (5:13)
```
