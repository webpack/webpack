## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] var[11,14] name[15,16] =[17,18] {[19,20] num[21,22] :[22,23] num[24,25] &&[26,28] ([29,30] ([30,31] num[31,32] ,[32,33] +/-[34,35] num[35,36] )[36,37] ||[38,40] num[41,42] )[42,43] ,[43,44] num[45,46] :[46,47] num[48,49] &&[50,52] ([53,54] ([54,55] ([55,56] name[56,57] =[58,59] num[60,61] )[61,62] ,[62,63] num[64,65] )[65,66] ||[67,69] num[70,71] )[71,72] }[73,74] ;[74,75] var[76,79] name[80,81] =[82,83] [[84,85] num[85,86] &&[87,89] ([90,91] ([91,92] num[92,93] ,[93,94] +/-[95,96] num[96,97] )[97,98] ||[99,101] num[102,103] )[103,104] ][104,105] ;[105,106] name[107,114] .[114,115] name[115,118] ([118,119] name[119,120] [[120,121] num[121,122] ][122,123] ,[123,124] name[125,126] [[126,127] num[127,128] ][128,129] ,[129,130] name[131,132] [[132,133] num[133,134] ][134,135] ,[135,136] name[137,138] )[138,139] ;[139,140] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=0 raw="0"
  body[1]: VariableDeclaration[11,75] kind="var"
    declarations: VariableDeclarator[15,74]
      id: Identifier[15,16] name="o"
      init: ObjectExpression[19,74]
        properties[0]: Property[21,43] kind="init"
          key: Literal[21,22] value=3 raw="3"
          value: LogicalExpression[24,43] operator="&&"
            left: Literal[24,25] value=1 raw="1"
            right: LogicalExpression[30,42] operator="||"
              left: SequenceExpression[31,36]
                expressions[0]: Literal[31,32] value=0 raw="0"
                expressions[1]: UnaryExpression[34,36] prefix operator="-"
                  argument: Literal[35,36] value=3 raw="3"
              right: Literal[41,42] value=0 raw="0"
        properties[1]: Property[45,72] kind="init"
          key: Literal[45,46] value=4 raw="4"
          value: LogicalExpression[48,72] operator="&&"
            left: Literal[48,49] value=1 raw="1"
            right: LogicalExpression[54,71] operator="||"
              left: SequenceExpression[55,65]
                expressions[0]: AssignmentExpression[56,61] operator="="
                  left: Identifier[56,57] name="c"
                  right: Literal[60,61] value=1 raw="1"
                expressions[1]: Literal[64,65] value=4 raw="4"
              right: Literal[70,71] value=0 raw="0"
  body[2]: VariableDeclaration[76,106] kind="var"
    declarations: VariableDeclarator[80,105]
      id: Identifier[80,81] name="a"
      init: ArrayExpression[84,105]
        elements: LogicalExpression[85,104] operator="&&"
          left: Literal[85,86] value=1 raw="1"
          right: LogicalExpression[91,103] operator="||"
            left: SequenceExpression[92,97]
              expressions[0]: Literal[92,93] value=0 raw="0"
              expressions[1]: UnaryExpression[95,97] prefix operator="-"
                argument: Literal[96,97] value=5 raw="5"
            right: Literal[102,103] value=0 raw="0"
  body[3]: ExpressionStatement[107,140]
    expression: CallExpression[107,139]
      callee: MemberExpression[107,118]
        object: Identifier[107,114] name="console"
        property: Identifier[115,118] name="log"
      arguments[0]: MemberExpression[119,123] computed
        object: Identifier[119,120] name="o"
        property: Literal[121,122] value=3 raw="3"
      arguments[1]: MemberExpression[125,129] computed
        object: Identifier[125,126] name="o"
        property: Literal[127,128] value=4 raw="4"
      arguments[2]: MemberExpression[131,135] computed
        object: Identifier[131,132] name="a"
        property: Literal[133,134] value=0 raw="0"
      arguments[3]: Identifier[137,138] name="c"
```

## prints {"mode":"beautify"}: code

```
var c = 0;
var o = { 3: 1 && ((0, -3) || 0), 4: 1 && ((c = 1, 4) || 0) };
var a = [1 && ((0, -5) || 0)];
console.log(o[3], o[4], a[0], c);
```

## prints {"mode":"minify"}: code

```
var c=0;var o={3:1&&((0,-3)||0),4:1&&((c=1,4)||0)};var a=[1&&((0,-5)||0)];console.log(o[3],o[4],a[0],c);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var c=0,o={3:(0,-3),4:(c=1,4)},a=[(0,-5)];console.log(o[3],o[4],a[0],c);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var c=0,o={3:(0,-3),4:(c=1,4)},a=[(0,-5)];console.log(o[3],o[4],a[0],c);
```

## prints {"mode":"copy"}: code

```
var c = 0;
var o = { 3: 1 && ((0, -3) || 0), 4: 1 && (((c = 1), 4) || 0) };
var a = [1 && ((0, -5) || 0)];
console.log(o[3], o[4], a[0], c);

```
