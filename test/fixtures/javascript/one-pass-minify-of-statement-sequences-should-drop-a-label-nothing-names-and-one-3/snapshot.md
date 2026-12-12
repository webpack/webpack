## tokenizes: tokens

```
name[0,1] :[1,2] name[2,3] :[3,4] for[4,7] ([7,8] var[8,11] name[12,13] =[13,14] num[14,15] ;[15,16] name[16,17] </>/<=/>=[17,18] num[18,19] ;[19,20] name[20,21] ++/--[21,23] )[23,24] {[24,25] if[25,27] ([27,28] name[28,29] ==/!=/===/!==[29,31] num[31,32] )[32,33] continue[33,41] name[42,43] ;[43,44] name[44,51] .[51,52] name[52,55] ([55,56] name[56,57] )[57,58] }[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: LabeledStatement[0,59]
    label: Identifier[0,1] name="A"
    body: LabeledStatement[2,59]
      label: Identifier[2,3] name="B"
      body: ForStatement[4,59]
        init: VariableDeclaration[8,15] kind="var"
          declarations: VariableDeclarator[12,15]
            id: Identifier[12,13] name="i"
            init: Literal[14,15] value=0 raw="0"
        test: BinaryExpression[16,19] operator="<"
          left: Identifier[16,17] name="i"
          right: Literal[18,19] value=3 raw="3"
        update: UpdateExpression[20,23] operator="++"
          argument: Identifier[20,21] name="i"
        body: BlockStatement[24,59]
          body[0]: IfStatement[25,44]
            test: BinaryExpression[28,32] operator="=="
              left: Identifier[28,29] name="i"
              right: Literal[31,32] value=1 raw="1"
            consequent: ContinueStatement[33,44]
              label: Identifier[42,43] name="A"
          body[1]: ExpressionStatement[44,58]
            expression: CallExpression[44,58]
              callee: MemberExpression[44,55]
                object: Identifier[44,51] name="console"
                property: Identifier[52,55] name="log"
              arguments: Identifier[56,57] name="i"
```

## prints {"mode":"beautify"}: code

```
A: B: for (var i = 0; i < 3; i++) {
  if (i == 1) continue A;
  console.log(i);
}
```

## prints {"mode":"minify"}: code

```
A:B:for(var i=0;i<3;i++){if(i==1)continue A;console.log(i)}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
for(var i=0;i<3;i++)i==1||console.log(i);
```

## prints {"mode":"copy"}: code

```
A:B:for(var i=0;i<3;i++){if(i==1)continue A;console.log(i)}
```
