## tokenizes: tokens

```
name[0,1] :[1,2] for[2,5] ([5,6] var[6,9] name[10,11] =[11,12] num[12,13] ;[13,14] name[14,15] </>/<=/>=[15,16] num[16,17] ;[17,18] name[18,19] ++/--[19,21] )[21,22] {[22,23] switch[23,29] ([29,30] name[30,31] )[31,32] {[32,33] case[33,37] num[38,39] :[39,40] continue[40,48] name[49,50] ;[50,51] case[51,55] num[56,57] :[57,58] break[58,63] name[64,65] }[65,66] name[66,73] .[73,74] name[74,77] ([77,78] name[78,79] )[79,80] }[80,81] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body: LabeledStatement[0,81]
    label: Identifier[0,1] name="L"
    body: ForStatement[2,81]
      init: VariableDeclaration[6,13] kind="var"
        declarations: VariableDeclarator[10,13]
          id: Identifier[10,11] name="i"
          init: Literal[12,13] value=0 raw="0"
      test: BinaryExpression[14,17] operator="<"
        left: Identifier[14,15] name="i"
        right: Literal[16,17] value=3 raw="3"
      update: UpdateExpression[18,21] operator="++"
        argument: Identifier[18,19] name="i"
      body: BlockStatement[22,81]
        body[0]: SwitchStatement[23,66]
          discriminant: Identifier[30,31] name="i"
          cases[0]: SwitchCase[33,51]
            test: Literal[38,39] value=1 raw="1"
            consequent: ContinueStatement[40,51]
              label: Identifier[49,50] name="L"
          cases[1]: SwitchCase[51,65]
            test: Literal[56,57] value=2 raw="2"
            consequent: BreakStatement[58,65]
              label: Identifier[64,65] name="L"
        body[1]: ExpressionStatement[66,80]
          expression: CallExpression[66,80]
            callee: MemberExpression[66,77]
              object: Identifier[66,73] name="console"
              property: Identifier[74,77] name="log"
            arguments: Identifier[78,79] name="i"
```

## prints {"mode":"beautify"}: code

```
L: for (var i = 0; i < 3; i++) {
  switch (i) {
    case 1:
      continue L;
    case 2:
      break L;
  }
  console.log(i);
}
```

## prints {"mode":"minify"}: code

```
L:for(var i=0;i<3;i++){switch(i){case 1:continue L;case 2:break L}console.log(i)}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
i:for(var i=0;i<3;i++){switch(i){case 1:continue;case 2:break i}console.log(i)}
```

## prints {"mode":"copy"}: code

```
L:for(var i=0;i<3;i++){switch(i){case 1:continue L;case 2:break L}console.log(i)}
```
