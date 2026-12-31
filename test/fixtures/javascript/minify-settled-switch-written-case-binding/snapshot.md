## tokenizes: tokens

```
name[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] switch[8,14] ([14,15] true[15,19] )[19,20] {[20,21] case[21,25] ([25,26] name[26,27] =[27,28] num[28,29] ,[29,30] name[30,31] ==/!=/===/!==[31,33] num[33,34] )[34,35] :[35,36] name[36,43] .[43,44] name[44,47] ([47,48] string[48,53|49,52]="bad" )[53,54] ;[54,55] break[55,60] ;[60,61] case[61,65] name[66,67] ==/!=/===/!==[67,69] num[69,70] :[70,71] name[71,78] .[78,79] name[79,82] ([82,83] name[83,84] )[84,85] }[85,86] ;[86,87] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="let"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="i"
      init: Literal[6,7] value=1 raw="1"
  body[1]: SwitchStatement[8,86]
    discriminant: Literal[15,19] value=true raw="true"
    cases[0]: SwitchCase[21,61]
      test: SequenceExpression[26,34]
        expressions[0]: AssignmentExpression[26,29] operator="="
          left: Identifier[26,27] name="i"
          right: Literal[28,29] value=2 raw="2"
        expressions[1]: BinaryExpression[30,34] operator="=="
          left: Identifier[30,31] name="i"
          right: Literal[33,34] value=3 raw="3"
      consequent[0]: ExpressionStatement[36,55]
        expression: CallExpression[36,54]
          callee: MemberExpression[36,47]
            object: Identifier[36,43] name="console"
            property: Identifier[44,47] name="log"
          arguments: Literal[48,53] value="bad" raw="'bad'"
      consequent[1]: BreakStatement[55,61]
    cases[1]: SwitchCase[61,85]
      test: BinaryExpression[66,70] operator="=="
        left: Identifier[66,67] name="i"
        right: Literal[69,70] value=2 raw="2"
      consequent: ExpressionStatement[71,85]
        expression: CallExpression[71,85]
          callee: MemberExpression[71,82]
            object: Identifier[71,78] name="console"
            property: Identifier[79,82] name="log"
          arguments: Identifier[83,84] name="i"
  body[2]: EmptyStatement[86,87]
```

## prints {"mode":"beautify"}: code

```
let i = 1;
switch (true) {
  case i = 2, i == 3:
    console.log("bad");
    break;
  case i == 2:
    console.log(i);
}
```

## prints {"mode":"minify"}: code

```
let i=1;switch(true){case i=2,i==3:console.log("bad");break;case i==2:console.log(i)}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
let i=1;switch(!0){case i=2,i==3:console.log(`bad`);break;case i==2:console.log(i)}
```

## prints {"mode":"copy"}: code

```
let i=1;switch(true){case(i=2,i==3):console.log('bad');break;case i==2:console.log(i)};

```
