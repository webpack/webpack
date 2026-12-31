## tokenizes: tokens

```
name[0,3] name[4,5] =[5,6] num[6,7] ,[7,8] name[8,9] =[9,10] ([10,11] name[11,12] =[12,13] num[13,14] )[14,15] ;[15,16] switch[16,22] ([22,23] true[23,27] )[27,28] {[28,29] case[29,33] name[34,35] ==/!=/===/!==[35,37] num[37,38] :[38,39] name[39,46] .[46,47] name[47,50] ([50,51] string[51,56|52,55]="bad" )[56,57] ;[57,58] break[58,63] ;[63,64] case[64,68] name[69,70] ==/!=/===/!==[70,72] num[72,73] :[73,74] name[74,81] .[81,82] name[82,85] ([85,86] name[86,87] ,[87,88] name[88,89] )[89,90] }[90,91] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="let"
    declarations[0]: VariableDeclarator[4,7]
      id: Identifier[4,5] name="i"
      init: Literal[6,7] value=1 raw="1"
    declarations[1]: VariableDeclarator[8,15]
      id: Identifier[8,9] name="j"
      init: AssignmentExpression[11,14] operator="="
        left: Identifier[11,12] name="i"
        right: Literal[13,14] value=2 raw="2"
  body[1]: SwitchStatement[16,91]
    discriminant: Literal[23,27] value=true raw="true"
    cases[0]: SwitchCase[29,64]
      test: BinaryExpression[34,38] operator="=="
        left: Identifier[34,35] name="i"
        right: Literal[37,38] value=1 raw="1"
      consequent[0]: ExpressionStatement[39,58]
        expression: CallExpression[39,57]
          callee: MemberExpression[39,50]
            object: Identifier[39,46] name="console"
            property: Identifier[47,50] name="log"
          arguments: Literal[51,56] value="bad" raw="'bad'"
      consequent[1]: BreakStatement[58,64]
    cases[1]: SwitchCase[64,90]
      test: BinaryExpression[69,73] operator="=="
        left: Identifier[69,70] name="i"
        right: Literal[72,73] value=2 raw="2"
      consequent: ExpressionStatement[74,90]
        expression: CallExpression[74,90]
          callee: MemberExpression[74,85]
            object: Identifier[74,81] name="console"
            property: Identifier[82,85] name="log"
          arguments[0]: Identifier[86,87] name="i"
          arguments[1]: Identifier[88,89] name="j"
```

## prints {"mode":"beautify"}: code

```
let i = 1, j = i = 2;
switch (true) {
  case i == 1:
    console.log("bad");
    break;
  case i == 2:
    console.log(i, j);
}
```

## prints {"mode":"minify"}: code

```
let i=1,j=i=2;switch(true){case i==1:console.log("bad");break;case i==2:console.log(i,j)}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
let i=1,j=i=2;switch(!0){case i==1:console.log(`bad`);break;case i==2:console.log(i,j)}
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"programLiterals"}}: code

```
console.log(2,2);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"programLiterals"}}: check

```
{"profiles":51,"actualScript":14,"actualModule":37,"recovered":true}
```

## prints {"mode":"copy"}: code

```
let i=1,j=(i=2);switch(true){case i==1:console.log('bad');break;case i==2:console.log(i,j)}

```
