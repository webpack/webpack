## tokenizes: tokens

```
name[0,1] :[1,2] for[2,5] ([5,6] var[6,9] name[10,11] =[11,12] num[12,13] ;[13,14] name[14,15] </>/<=/>=[15,16] num[16,17] ;[17,18] name[18,19] ++/--[19,21] )[21,22] switch[22,28] ([28,29] name[29,30] )[30,31] {[31,32] case[32,36] num[37,38] :[38,39] break[39,44] name[45,46] ;[46,47] default[47,54] :[54,55] name[55,62] .[62,63] name[63,66] ([66,67] name[67,68] )[68,69] }[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: LabeledStatement[0,70]
    label: Identifier[0,1] name="L"
    body: ForStatement[2,70]
      init: VariableDeclaration[6,13] kind="var"
        declarations: VariableDeclarator[10,13]
          id: Identifier[10,11] name="i"
          init: Literal[12,13] value=0 raw="0"
      test: BinaryExpression[14,17] operator="<"
        left: Identifier[14,15] name="i"
        right: Literal[16,17] value=3 raw="3"
      update: UpdateExpression[18,21] operator="++"
        argument: Identifier[18,19] name="i"
      body: SwitchStatement[22,70]
        discriminant: Identifier[29,30] name="i"
        cases[0]: SwitchCase[32,47]
          test: Literal[37,38] value=1 raw="1"
          consequent: BreakStatement[39,47]
            label: Identifier[45,46] name="L"
        cases[1]: SwitchCase[47,69]
          consequent: ExpressionStatement[55,69]
            expression: CallExpression[55,69]
              callee: MemberExpression[55,66]
                object: Identifier[55,62] name="console"
                property: Identifier[63,66] name="log"
              arguments: Identifier[67,68] name="i"
```

## prints {"mode":"beautify"}: code

```
L: for (var i = 0; i < 3; i++) switch (i) {
  case 1:
  break L;
  default:
  console.log(i);
}
```

## prints {"mode":"minify"}: code

```
L:for(var i=0;i<3;i++)switch(i){case 1:break L;default:console.log(i)}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
i:for(var i=0;i<3;i++){if(i===1)break i;console.log(i)}
```

## prints {"mode":"copy"}: code

```
L:for(var i=0;i<3;i++)switch(i){case 1:break L;default:console.log(i)}
```
