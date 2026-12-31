## tokenizes: tokens

```
name[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] switch[8,14] ([14,15] true[15,19] )[19,20] {[20,21] case[21,25] ([26,27] name[27,33] ([33,34] )[34,35] ,[35,36] false[36,41] )[41,42] :[42,43] name[43,50] .[50,51] name[51,54] ([54,55] string[55,60|56,59]="bad" )[60,61] ;[61,62] break[62,67] ;[67,68] case[68,72] name[73,74] ==/!=/===/!==[74,76] num[76,77] :[77,78] name[78,85] .[85,86] name[86,89] ([89,90] name[90,91] )[91,92] ;[92,93] break[93,98] ;[98,99] case[99,103] name[104,105] ==/!=/===/!==[105,107] num[107,108] :[108,109] name[109,116] .[116,117] name[117,120] ([120,121] string[121,126|122,125]="old" )[126,127] }[127,128] end=129
```

## parses: tree

```
Program[0,129] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="let"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="i"
      init: Literal[6,7] value=1 raw="1"
  body[1]: SwitchStatement[8,128]
    discriminant: Literal[15,19] value=true raw="true"
    cases[0]: SwitchCase[21,68]
      test: SequenceExpression[27,41]
        expressions[0]: CallExpression[27,35]
          callee: Identifier[27,33] name="change"
        expressions[1]: Literal[36,41] value=false raw="false"
      consequent[0]: ExpressionStatement[43,62]
        expression: CallExpression[43,61]
          callee: MemberExpression[43,54]
            object: Identifier[43,50] name="console"
            property: Identifier[51,54] name="log"
          arguments: Literal[55,60] value="bad" raw="\"bad\""
      consequent[1]: BreakStatement[62,68]
    cases[1]: SwitchCase[68,99]
      test: BinaryExpression[73,77] operator="=="
        left: Identifier[73,74] name="i"
        right: Literal[76,77] value=9 raw="9"
      consequent[0]: ExpressionStatement[78,93]
        expression: CallExpression[78,92]
          callee: MemberExpression[78,89]
            object: Identifier[78,85] name="console"
            property: Identifier[86,89] name="log"
          arguments: Identifier[90,91] name="i"
      consequent[1]: BreakStatement[93,99]
    cases[2]: SwitchCase[99,127]
      test: BinaryExpression[104,108] operator="=="
        left: Identifier[104,105] name="i"
        right: Literal[107,108] value=1 raw="1"
      consequent: ExpressionStatement[109,127]
        expression: CallExpression[109,127]
          callee: MemberExpression[109,120]
            object: Identifier[109,116] name="console"
            property: Identifier[117,120] name="log"
          arguments: Literal[121,126] value="old" raw="\"old\""
```

## prints {"mode":"beautify"}: code

```
let i = 1;
switch (true) {
  case change(), false:
    console.log("bad");
    break;
  case i == 9:
    console.log(i);
    break;
  case i == 1:
    console.log("old");
}
```

## prints {"mode":"minify"}: code

```
let i=1;switch(true){case change(),false:console.log("bad");break;case i==9:console.log(i);break;case i==1:console.log("old")}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
let i=1;switch(!0){case change(),!1:console.log(`bad`);break;case i==9:console.log(i);break;case i==1:console.log(`old`)}
```

## prints {"mode":"copy"}: code

```
let i=1;switch(true){case (change(),false):console.log("bad");break;case i==9:console.log(i);break;case i==1:console.log("old")}

```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false}: code

```
let i=1;switch(!0){case change(),!1:console.log(`bad`);break;case i==9:console.log(i);break;case i==1:console.log(`old`)}
```
