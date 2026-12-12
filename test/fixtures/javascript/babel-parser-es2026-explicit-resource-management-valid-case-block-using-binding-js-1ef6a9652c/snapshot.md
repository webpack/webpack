## tokenizes: tokens

```
switch[0,6] ([6,7] num[7,8] )[8,9] {[10,11] case[14,18] num[19,20] :[20,21] {[26,27] {[34,35] }[35,36] name[43,48] name[49,50] =[51,52] name[53,56] ([56,57] )[57,58] ;[58,59] }[64,65] default[68,75] :[75,76] {[81,82] {[89,90] }[90,91] name[98,103] name[104,105] =[106,107] name[108,111] ([111,112] )[112,113] ;[113,114] }[119,120] }[121,122] end=123
```

## parses: tree

```
Program[0,123] sourceType="module"
  body: SwitchStatement[0,122]
    discriminant: Literal[7,8] value=1 raw="1"
    cases[0]: SwitchCase[14,65]
      test: Literal[19,20] value=1 raw="1"
      consequent: BlockStatement[26,65]
        body[0]: BlockStatement[34,36]
        body[1]: VariableDeclaration[43,59] kind="using"
          declarations: VariableDeclarator[49,58]
            id: Identifier[49,50] name="x"
            init: CallExpression[53,58]
              callee: Identifier[53,56] name="bar"
    cases[1]: SwitchCase[68,120]
      consequent: BlockStatement[81,120]
        body[0]: BlockStatement[89,91]
        body[1]: VariableDeclaration[98,114] kind="using"
          declarations: VariableDeclarator[104,113]
            id: Identifier[104,105] name="x"
            init: CallExpression[108,113]
              callee: Identifier[108,111] name="bar"
```

## prints {"mode":"beautify"}: code

```
switch (1) {
  case 1:
  {
    {}
    using x = bar();
  }
  default:
  {
    {}
    using x = bar();
  }
}
```

## prints {"mode":"minify"}: code

```
switch(1){case 1:{{}using x=bar()}default:{{}using x=bar()}}
```

## prints {"mode":"copy"}: code

```
switch(1) {
  case 1:
    {
      {}
      using x = bar();
    }
  default:
    {
      {}
      using x = bar();
    }
}

```
