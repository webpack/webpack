## tokenizes: tokens

```
name[0,1] :[1,2] {[2,3] for[3,6] ([6,7] var[7,10] name[11,12] =[12,13] num[13,14] ;[14,15] name[15,16] </>/<=/>=[16,17] num[17,18] ;[18,19] name[19,20] ++/--[20,22] )[22,23] {[23,24] if[24,26] ([26,27] name[27,28] ==/!=/===/!==[28,30] num[30,31] )[31,32] break[32,37] name[38,39] ;[39,40] name[40,47] .[47,48] name[48,51] ([51,52] name[52,53] )[53,54] }[54,55] name[55,62] .[62,63] name[63,66] ([66,67] string[67,74|68,73]="after" )[74,75] }[75,76] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body: LabeledStatement[0,76]
    label: Identifier[0,1] name="L"
    body: BlockStatement[2,76]
      body[0]: ForStatement[3,55]
        init: VariableDeclaration[7,14] kind="var"
          declarations: VariableDeclarator[11,14]
            id: Identifier[11,12] name="i"
            init: Literal[13,14] value=0 raw="0"
        test: BinaryExpression[15,18] operator="<"
          left: Identifier[15,16] name="i"
          right: Literal[17,18] value=3 raw="3"
        update: UpdateExpression[19,22] operator="++"
          argument: Identifier[19,20] name="i"
        body: BlockStatement[23,55]
          body[0]: IfStatement[24,40]
            test: BinaryExpression[27,31] operator="=="
              left: Identifier[27,28] name="i"
              right: Literal[30,31] value=1 raw="1"
            consequent: BreakStatement[32,40]
              label: Identifier[38,39] name="L"
          body[1]: ExpressionStatement[40,54]
            expression: CallExpression[40,54]
              callee: MemberExpression[40,51]
                object: Identifier[40,47] name="console"
                property: Identifier[48,51] name="log"
              arguments: Identifier[52,53] name="i"
      body[1]: ExpressionStatement[55,75]
        expression: CallExpression[55,75]
          callee: MemberExpression[55,66]
            object: Identifier[55,62] name="console"
            property: Identifier[63,66] name="log"
          arguments: Literal[67,74] value="after" raw="\"after\""
```

## prints {"mode":"beautify"}: code

```
L: {
  for (var i = 0; i < 3; i++) {
    if (i == 1) break L;
    console.log(i);
  }
  console.log("after");
}
```

## prints {"mode":"minify"}: code

```
L:{for(var i=0;i<3;i++){if(i==1)break L;console.log(i)}console.log("after")}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
o:{for(var i=0;i<3;i++){if(i==1)break o;console.log(i)}console.log("after")}
```

## prints {"mode":"copy"}: code

```
L:{for(var i=0;i<3;i++){if(i==1)break L;console.log(i)}console.log("after")}
```
