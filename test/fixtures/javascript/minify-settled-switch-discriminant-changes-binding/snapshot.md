## tokenizes: tokens

```
name[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] switch[8,14] ([14,15] ([15,16] name[16,17] =[17,18] num[18,19] ,[19,20] true[20,24] )[24,25] )[25,26] {[26,27] case[27,31] name[32,33] ==/!=/===/!==[33,35] num[35,36] :[36,37] name[37,44] .[44,45] name[45,48] ([48,49] string[49,54|50,53]="bad" )[54,55] ;[55,56] break[56,61] ;[61,62] case[62,66] name[67,68] ==/!=/===/!==[68,70] num[70,71] :[71,72] name[72,79] .[79,80] name[80,83] ([83,84] name[84,85] )[85,86] }[86,87] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="let"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="i"
      init: Literal[6,7] value=1 raw="1"
  body[1]: SwitchStatement[8,87]
    discriminant: SequenceExpression[16,24]
      expressions[0]: AssignmentExpression[16,19] operator="="
        left: Identifier[16,17] name="i"
        right: Literal[18,19] value=2 raw="2"
      expressions[1]: Literal[20,24] value=true raw="true"
    cases[0]: SwitchCase[27,62]
      test: BinaryExpression[32,36] operator="=="
        left: Identifier[32,33] name="i"
        right: Literal[35,36] value=1 raw="1"
      consequent[0]: ExpressionStatement[37,56]
        expression: CallExpression[37,55]
          callee: MemberExpression[37,48]
            object: Identifier[37,44] name="console"
            property: Identifier[45,48] name="log"
          arguments: Literal[49,54] value="bad" raw="'bad'"
      consequent[1]: BreakStatement[56,62]
    cases[1]: SwitchCase[62,86]
      test: BinaryExpression[67,71] operator="=="
        left: Identifier[67,68] name="i"
        right: Literal[70,71] value=2 raw="2"
      consequent: ExpressionStatement[72,86]
        expression: CallExpression[72,86]
          callee: MemberExpression[72,83]
            object: Identifier[72,79] name="console"
            property: Identifier[80,83] name="log"
          arguments: Identifier[84,85] name="i"
```

## prints {"mode":"beautify"}: code

```
let i = 1;
switch (i = 2, true) {
  case i == 1:
    console.log("bad");
    break;
  case i == 2:
    console.log(i);
}
```

## prints {"mode":"minify"}: code

```
let i=1;switch(i=2,true){case i==1:console.log("bad");break;case i==2:console.log(i)}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
let i=1;switch(i=2,!0){case i==1:console.log(`bad`);break;case i==2:console.log(i)}
```

## prints {"mode":"copy"}: code

```
let i=1;switch((i=2,true)){case i==1:console.log('bad');break;case i==2:console.log(i)}

```
