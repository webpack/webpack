## tokenizes: tokens

```
name[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] switch[8,14] ([14,15] ([15,16] name[16,22] ([22,23] )[23,24] ,[24,25] true[25,29] )[29,30] )[30,31] {[31,32] case[32,36] name[37,38] ==/!=/===/!==[38,40] num[40,41] :[41,42] name[42,49] .[49,50] name[50,53] ([53,54] string[54,59|55,58]="old" )[59,60] ;[60,61] break[61,66] ;[66,67] case[67,71] name[72,73] ==/!=/===/!==[73,75] num[75,76] :[76,77] name[77,84] .[84,85] name[85,88] ([88,89] name[89,90] )[90,91] ;[91,92] break[92,97] }[97,98] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="let"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="i"
      init: Literal[6,7] value=1 raw="1"
  body[1]: SwitchStatement[8,98]
    discriminant: SequenceExpression[16,29]
      expressions[0]: CallExpression[16,24]
        callee: Identifier[16,22] name="change"
      expressions[1]: Literal[25,29] value=true raw="true"
    cases[0]: SwitchCase[32,67]
      test: BinaryExpression[37,41] operator="=="
        left: Identifier[37,38] name="i"
        right: Literal[40,41] value=1 raw="1"
      consequent[0]: ExpressionStatement[42,61]
        expression: CallExpression[42,60]
          callee: MemberExpression[42,53]
            object: Identifier[42,49] name="console"
            property: Identifier[50,53] name="log"
          arguments: Literal[54,59] value="old" raw="\"old\""
      consequent[1]: BreakStatement[61,67]
    cases[1]: SwitchCase[67,97]
      test: BinaryExpression[72,76] operator="=="
        left: Identifier[72,73] name="i"
        right: Literal[75,76] value=9 raw="9"
      consequent[0]: ExpressionStatement[77,92]
        expression: CallExpression[77,91]
          callee: MemberExpression[77,88]
            object: Identifier[77,84] name="console"
            property: Identifier[85,88] name="log"
          arguments: Identifier[89,90] name="i"
      consequent[1]: BreakStatement[92,97]
```

## prints {"mode":"beautify"}: code

```
let i = 1;
switch (change(), true) {
  case i == 1:
    console.log("old");
    break;
  case i == 9:
    console.log(i);
    break;
}
```

## prints {"mode":"minify"}: code

```
let i=1;switch(change(),true){case i==1:console.log("old");break;case i==9:console.log(i);break}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
let i=1;switch(change(),!0){case i==1:console.log(`old`);break;case i==9:console.log(i)}
```

## prints {"mode":"copy"}: code

```
let i=1;switch((change(),true)){case i==1:console.log("old");break;case i==9:console.log(i);break}

```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false}: code

```
let i=1;switch(change(),!0){case i==1:console.log(`old`);break;case i==9:console.log(i)}
```
