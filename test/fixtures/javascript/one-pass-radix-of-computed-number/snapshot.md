## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[19,22] name[23,24] =[25,26] [[27,28] num[28,32]=94 ,[32,33] num[34,38]=173 ,[38,39] num[40,44]=190 ,[44,45] num[46,50]=239 ][50,51] ;[51,52] var[57,60] name[61,62] =[63,64] num[65,66] ;[66,67] name[72,73] _=[74,76] name[77,78] [[78,79] num[79,80] ][80,81] ;[81,82] name[87,88] _=[89,92] num[93,94] ;[94,95] name[100,101] _=[102,104] name[105,106] [[106,107] num[107,108] ][108,109] ;[109,110] name[115,116] _=[117,120] num[121,122] ;[122,123] name[128,129] _=[130,132] name[133,134] [[134,135] num[135,136] ][136,137] ;[137,138] name[143,144] _=[145,148] num[149,150] ;[150,151] name[156,157] _=[158,160] name[161,162] [[162,163] num[163,164] ][164,165] ;[165,166] return[171,177] name[178,179] ;[179,180] }[181,182] name[183,190] .[190,191] name[191,194] ([194,195] name[195,196] ([196,197] )[197,198] .[198,199] name[199,207] ([207,208] num[208,210] )[210,211] )[211,212] ;[212,213] end=214
```

## parses: tree

```
Program[0,214] sourceType="module"
  body[0]: FunctionDeclaration[0,182]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,182]
      body[0]: VariableDeclaration[19,52] kind="var"
        declarations: VariableDeclarator[23,51]
          id: Identifier[23,24] name="a"
          init: ArrayExpression[27,51]
            elements[0]: Literal[28,32] value=94 raw="0x5e"
            elements[1]: Literal[34,38] value=173 raw="0xad"
            elements[2]: Literal[40,44] value=190 raw="0xbe"
            elements[3]: Literal[46,50] value=239 raw="0xef"
      body[1]: VariableDeclaration[57,67] kind="var"
        declarations: VariableDeclarator[61,66]
          id: Identifier[61,62] name="b"
          init: Literal[65,66] value=0 raw="0"
      body[2]: ExpressionStatement[72,82]
        expression: AssignmentExpression[72,81] operator="|="
          left: Identifier[72,73] name="b"
          right: MemberExpression[77,81] computed
            object: Identifier[77,78] name="a"
            property: Literal[79,80] value=0 raw="0"
      body[3]: ExpressionStatement[87,95]
        expression: AssignmentExpression[87,94] operator="<<="
          left: Identifier[87,88] name="b"
          right: Literal[93,94] value=8 raw="8"
      body[4]: ExpressionStatement[100,110]
        expression: AssignmentExpression[100,109] operator="|="
          left: Identifier[100,101] name="b"
          right: MemberExpression[105,109] computed
            object: Identifier[105,106] name="a"
            property: Literal[107,108] value=1 raw="1"
      body[5]: ExpressionStatement[115,123]
        expression: AssignmentExpression[115,122] operator="<<="
          left: Identifier[115,116] name="b"
          right: Literal[121,122] value=8 raw="8"
      body[6]: ExpressionStatement[128,138]
        expression: AssignmentExpression[128,137] operator="|="
          left: Identifier[128,129] name="b"
          right: MemberExpression[133,137] computed
            object: Identifier[133,134] name="a"
            property: Literal[135,136] value=2 raw="2"
      body[7]: ExpressionStatement[143,151]
        expression: AssignmentExpression[143,150] operator="<<="
          left: Identifier[143,144] name="b"
          right: Literal[149,150] value=8 raw="8"
      body[8]: ExpressionStatement[156,166]
        expression: AssignmentExpression[156,165] operator="|="
          left: Identifier[156,157] name="b"
          right: MemberExpression[161,165] computed
            object: Identifier[161,162] name="a"
            property: Literal[163,164] value=3 raw="3"
      body[9]: ReturnStatement[171,180]
        argument: Identifier[178,179] name="b"
  body[1]: ExpressionStatement[183,213]
    expression: CallExpression[183,212]
      callee: MemberExpression[183,194]
        object: Identifier[183,190] name="console"
        property: Identifier[191,194] name="log"
      arguments: CallExpression[195,211]
        callee: MemberExpression[195,207]
          object: CallExpression[195,198]
            callee: Identifier[195,196] name="f"
          property: Identifier[199,207] name="toString"
        arguments: Literal[208,210] value=16 raw="16"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = [94, 173, 190, 239];
  var b = 0;
  b |= a[0];
  b <<= 8;
  b |= a[1];
  b <<= 8;
  b |= a[2];
  b <<= 8;
  b |= a[3];
  return b;
}
console.log(f().toString(16));
```

## prints {"mode":"minify"}: code

```
function f(){var a=[94,173,190,239];var b=0;b|=a[0];b<<=8;b|=a[1];b<<=8;b|=a[2];b<<=8;b|=a[3];return b}console.log(f().toString(16));
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"sequences":true,"side_effects":true,"toplevel":true,"unsafe":true,"unused":true},"mangle":false}: code

```
console.log("5eadbeef");
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"sequences":true,"side_effects":true,"toplevel":true,"unsafe":true,"unused":true},"mangle":true}: code

```
console.log("5eadbeef");
```

## prints {"mode":"copy"}: code

```
function f() {
    var a = [0x5e, 0xad, 0xbe, 0xef];
    var b = 0;
    b |= a[0];
    b <<= 8;
    b |= a[1];
    b <<= 8;
    b |= a[2];
    b <<= 8;
    b |= a[3];
    return b;
}
console.log(f().toString(16));

```
