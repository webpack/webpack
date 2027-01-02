## tokenizes: tokens

```
([0,1] {[1,2] num[2,3] :[3,4] {[4,5] name[5,13] ([13,14] )[14,15] {[15,16] }[16,17] }[17,18] /[18,19] num[19,20] }[20,21] )[21,22] ;[22,23] comment[23,36|25,34|23,25]/* name[36,37] ([37,38] {[38,39] name[39,40] :[40,41] name[41,42] ([42,43] )[43,44] }[44,45] .[45,46] name[46,47] )[47,48] ;[48,49] name[49,50] =[50,51] +/-[51,52] {[52,53] }[53,54] /[54,55] num[55,56] ;[56,57] +/-[57,58] function[58,66] ([66,67] )[67,68] {[68,69] }[69,70] /[70,71] num[71,72] ;[72,73] do[73,75] {[75,76] }[76,77] while[77,82] ([82,83] num[83,84] )[84,85] ;[85,86] name[86,87] ([87,88] )[88,89] ;[89,90] do[90,92] ;[92,93] while[93,98] ([98,99] num[99,100] )[100,101] ;[101,102] name[102,103] ([103,104] )[104,105] ;[105,106] if[106,108] ([108,109] name[109,110] )[110,111] do[111,113] {[113,114] }[114,115] while[115,120] ([120,121] num[121,122] )[122,123] ;[123,124] else[124,128] name[129,130] ([130,131] )[131,132] ;[132,133] do[133,135] name[136,137] ([137,138] )[138,139] ;[139,140] while[140,145] ([145,146] num[146,147] )[147,148] end=148
```

## parses: tree

```
Program[0,148] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: ObjectExpression[1,21]
      properties: Property[2,20] kind="init"
        key: Literal[2,3] value=1 raw="1"
        value: BinaryExpression[4,20] operator="/"
          left: ObjectExpression[4,18]
            properties: Property[5,17] method kind="init"
              key: Identifier[5,13] name="toString"
              value: FunctionExpression[13,17]
                body: BlockStatement[15,17]
          right: Literal[19,20] value=2 raw="2"
  body[1]: ExpressionStatement[36,49]
    expression: CallExpression[36,48]
      callee: Identifier[36,37] name="f"
      arguments: MemberExpression[38,47]
        object: ObjectExpression[38,45]
          properties: Property[39,44] kind="init"
            key: Identifier[39,40] name="a"
            value: CallExpression[41,44]
              callee: Identifier[41,42] name="g"
        property: Identifier[46,47] name="b"
  body[2]: ExpressionStatement[49,57]
    expression: AssignmentExpression[49,56] operator="="
      left: Identifier[49,50] name="x"
      right: BinaryExpression[51,56] operator="/"
        left: UnaryExpression[51,54] prefix operator="+"
          argument: ObjectExpression[52,54]
        right: Literal[55,56] value=2 raw="2"
  body[3]: ExpressionStatement[57,73]
    expression: BinaryExpression[57,72] operator="/"
      left: UnaryExpression[57,70] prefix operator="+"
        argument: FunctionExpression[58,70]
          body: BlockStatement[68,70]
      right: Literal[71,72] value=3 raw="3"
  body[4]: DoWhileStatement[73,86]
    body: BlockStatement[75,77]
    test: Literal[83,84] value=0 raw="0"
  body[5]: ExpressionStatement[86,90]
    expression: CallExpression[86,89]
      callee: Identifier[86,87] name="a"
  body[6]: DoWhileStatement[90,102]
    body: EmptyStatement[92,93]
    test: Literal[99,100] value=0 raw="0"
  body[7]: ExpressionStatement[102,106]
    expression: CallExpression[102,105]
      callee: Identifier[102,103] name="b"
  body[8]: IfStatement[106,133]
    test: Identifier[109,110] name="x"
    consequent: DoWhileStatement[111,124]
      body: BlockStatement[113,115]
      test: Literal[121,122] value=0 raw="0"
    alternate: ExpressionStatement[129,133]
      expression: CallExpression[129,132]
        callee: Identifier[129,130] name="c"
  body[9]: DoWhileStatement[133,148]
    body: ExpressionStatement[136,140]
      expression: CallExpression[136,139]
        callee: Identifier[136,137] name="g"
    test: Literal[146,147] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
({ 1: { toString() {} } / 2 });
f({ a: g() }.b);
x = +{} / 2;
+function () {} / 3;
do {} while (0);
a();
do {} while (0);
b();
if (x) do {} while (0); else c();
do {
  g();
} while (0);
```

## prints {"mode":"minify"}: code

```
({1:{toString(){}}/2});f({a:g()}.b);x=+{}/2;+function(){}/3;do{}while(0);a();do{}while(0);b();if(x)do{}while(0);else c();do{g()}while(0);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
({toString(){}})/2;g();x=+{}/2;+function(){};a();b();x||c();g();
```

## prints {"mode":"minify","compress":{},"mangle":true,"sourceType":"module","module":true}: code

```
({toString(){}})/2;g();x=+{}/2;+function(){};a();b();x||c();g();
```

## prints {"mode":"copy"}: code

```
({1:{toString(){}}/2});/*@__PURE__*/f({a:g()}.b);x=+{}/2;+function(){}/3;do{}while(0);a();do;while(0);b();if(x)do{}while(0);else c();do g();while(0)
```
