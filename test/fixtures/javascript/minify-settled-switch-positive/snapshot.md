## tokenizes: tokens

```
name[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] switch[8,14] ([14,15] true[15,19] )[19,20] {[20,21] case[21,25] name[26,27] ==/!=/===/!==[27,29] num[29,30] :[30,31] name[31,38] .[38,39] name[39,42] ([42,43] name[43,44] )[44,45] ;[45,46] break[46,51] ;[51,52] case[52,56] name[57,58] ==/!=/===/!==[58,60] num[60,61] :[61,62] name[62,69] .[69,70] name[70,73] ([73,74] num[74,75] )[75,76] ;[76,77] break[77,82] ;[82,83] case[83,87] name[88,89] ==/!=/===/!==[89,91] num[91,92] :[92,93] name[93,100] .[100,101] name[101,104] ([104,105] name[105,106] )[106,107] }[107,108] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="let"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="i"
      init: Literal[6,7] value=1 raw="1"
  body[1]: SwitchStatement[8,108]
    discriminant: Literal[15,19] value=true raw="true"
    cases[0]: SwitchCase[21,52]
      test: BinaryExpression[26,30] operator="=="
        left: Identifier[26,27] name="i"
        right: Literal[29,30] value=3 raw="3"
      consequent[0]: ExpressionStatement[31,46]
        expression: CallExpression[31,45]
          callee: MemberExpression[31,42]
            object: Identifier[31,38] name="console"
            property: Identifier[39,42] name="log"
          arguments: Identifier[43,44] name="i"
      consequent[1]: BreakStatement[46,52]
    cases[1]: SwitchCase[52,83]
      test: BinaryExpression[57,61] operator="=="
        left: Identifier[57,58] name="i"
        right: Literal[60,61] value=5 raw="5"
      consequent[0]: ExpressionStatement[62,77]
        expression: CallExpression[62,76]
          callee: MemberExpression[62,73]
            object: Identifier[62,69] name="console"
            property: Identifier[70,73] name="log"
          arguments: Literal[74,75] value=5 raw="5"
      consequent[1]: BreakStatement[77,83]
    cases[2]: SwitchCase[83,107]
      test: BinaryExpression[88,92] operator="=="
        left: Identifier[88,89] name="i"
        right: Literal[91,92] value=1 raw="1"
      consequent: ExpressionStatement[93,107]
        expression: CallExpression[93,107]
          callee: MemberExpression[93,104]
            object: Identifier[93,100] name="console"
            property: Identifier[101,104] name="log"
          arguments: Identifier[105,106] name="i"
```

## prints {"mode":"beautify"}: code

```
let i = 1;
switch (true) {
  case i == 3:
    console.log(i);
    break;
  case i == 5:
    console.log(5);
    break;
  case i == 1:
    console.log(i);
}
```

## prints {"mode":"minify"}: code

```
let i=1;switch(true){case i==3:console.log(i);break;case i==5:console.log(5);break;case i==1:console.log(i)}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
let i=1;console.log(i);
```

## prints {"mode":"copy"}: code

```
let i=1;switch(true){case i==3:console.log(i);break;case i==5:console.log(5);break;case i==1:console.log(i)}

```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false}: code

```
let i=1;console.log(i);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"map":true}: code

```
let i=1;console.log(i);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"map":true}: map

```
1:0 let  <- 1:0
1:4 i= <- 1:4 i
1:6 1; <- 1:6
1:8 console.log( <- 1:93 console
1:20 i); <- 1:105 i
```
