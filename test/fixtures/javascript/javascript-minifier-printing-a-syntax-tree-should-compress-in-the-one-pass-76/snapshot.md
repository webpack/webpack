## tokenizes: tokens

```
name[0,1] =[1,2] `[2,3] template[3,3] `[3,4] .[4,5] name[5,11] ;[11,12] name[12,13] =[13,14] `[14,15] template[15,18] `[18,19] [[19,20] num[20,21] ][21,22] ;[22,23] name[23,24] =[24,25] string[25,30|26,29]="abc" [[30,31] num[31,32] ][32,33] ;[33,34] name[34,35] =[35,36] string[36,39|37,38]="a" [[39,40] num[40,41] ][41,42] ;[42,43] name[43,44] =[44,45] +/-[45,46] void[46,50] num[51,52] ;[52,53] name[53,54] =[54,55] void[55,59] num[60,61] *[61,62] num[62,63] ;[63,64] name[64,65] =[65,66] void[66,70] num[71,72] +/-[72,73] void[73,77] num[78,79] ;[79,80] name[80,81] =[81,82] void[82,86] num[87,88] |[88,89] num[89,90] ;[90,91] name[91,92] =[92,93] void[93,97] num[98,99] </>/<=/>=[99,100] num[100,101] ;[101,102] name[102,103] =[103,104] void[104,108] num[109,110] ==/!=/===/!==[110,112] null[112,116] ;[116,117] name[117,118] =[118,119] void[119,123] name[124,125] ([125,126] )[126,127] +/-[127,128] num[128,129] end=129
```

## parses: tree

```
Program[0,129] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: Identifier[0,1] name="a"
      right: MemberExpression[2,11]
        object: TemplateLiteral[2,4]
          quasis: TemplateElement[3,3] value={"raw":"","cooked":""} tail
        property: Identifier[5,11] name="length"
  body[1]: ExpressionStatement[12,23]
    expression: AssignmentExpression[12,22] operator="="
      left: Identifier[12,13] name="b"
      right: MemberExpression[14,22] computed
        object: TemplateLiteral[14,19]
          quasis: TemplateElement[15,18] value={"raw":"abc","cooked":"abc"} tail
        property: Literal[20,21] value=1 raw="1"
  body[2]: ExpressionStatement[23,34]
    expression: AssignmentExpression[23,33] operator="="
      left: Identifier[23,24] name="c"
      right: MemberExpression[25,33] computed
        object: Literal[25,30] value="abc" raw="\"abc\""
        property: Literal[31,32] value=3 raw="3"
  body[3]: ExpressionStatement[34,43]
    expression: AssignmentExpression[34,42] operator="="
      left: Identifier[34,35] name="d"
      right: MemberExpression[36,42] computed
        object: Literal[36,39] value="a" raw="\"a\""
        property: Literal[40,41] value=1 raw="1"
  body[4]: ExpressionStatement[43,53]
    expression: AssignmentExpression[43,52] operator="="
      left: Identifier[43,44] name="e"
      right: UnaryExpression[45,52] prefix operator="+"
        argument: UnaryExpression[46,52] prefix operator="void"
          argument: Literal[51,52] value=0 raw="0"
  body[5]: ExpressionStatement[53,64]
    expression: AssignmentExpression[53,63] operator="="
      left: Identifier[53,54] name="f"
      right: BinaryExpression[55,63] operator="*"
        left: UnaryExpression[55,61] prefix operator="void"
          argument: Literal[60,61] value=0 raw="0"
        right: Literal[62,63] value=2 raw="2"
  body[6]: ExpressionStatement[64,80]
    expression: AssignmentExpression[64,79] operator="="
      left: Identifier[64,65] name="g"
      right: BinaryExpression[66,79] operator="+"
        left: UnaryExpression[66,72] prefix operator="void"
          argument: Literal[71,72] value=0 raw="0"
        right: UnaryExpression[73,79] prefix operator="void"
          argument: Literal[78,79] value=0 raw="0"
  body[7]: ExpressionStatement[80,91]
    expression: AssignmentExpression[80,90] operator="="
      left: Identifier[80,81] name="h"
      right: BinaryExpression[82,90] operator="|"
        left: UnaryExpression[82,88] prefix operator="void"
          argument: Literal[87,88] value=0 raw="0"
        right: Literal[89,90] value=0 raw="0"
  body[8]: ExpressionStatement[91,102]
    expression: AssignmentExpression[91,101] operator="="
      left: Identifier[91,92] name="i"
      right: BinaryExpression[93,101] operator="<"
        left: UnaryExpression[93,99] prefix operator="void"
          argument: Literal[98,99] value=0 raw="0"
        right: Literal[100,101] value=1 raw="1"
  body[9]: ExpressionStatement[102,117]
    expression: AssignmentExpression[102,116] operator="="
      left: Identifier[102,103] name="j"
      right: BinaryExpression[104,116] operator="=="
        left: UnaryExpression[104,110] prefix operator="void"
          argument: Literal[109,110] value=0 raw="0"
        right: Literal[112,116] raw="null"
  body[10]: ExpressionStatement[117,129]
    expression: AssignmentExpression[117,129] operator="="
      left: Identifier[117,118] name="k"
      right: BinaryExpression[119,129] operator="+"
        left: UnaryExpression[119,127] prefix operator="void"
          argument: CallExpression[124,127]
            callee: Identifier[124,125] name="f"
        right: Literal[128,129] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
a = ``.length;
b = `abc`[1];
c = "abc"[3];
d = "a"[1];
e = +void 0;
f = void 0 * 2;
g = void 0 + void 0;
h = void 0 | 0;
i = void 0 < 1;
j = void 0 == null;
k = void f() + 1;
```

## prints {"mode":"minify"}: code

```
a=``.length;b=`abc`[1];c="abc"[3];d="a"[1];e=+void 0;f=void 0*2;g=void 0+void 0;h=void 0|0;i=void 0<1;j=void 0==null;k=void f()+1;
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
a=0,b="b",c=void 0,d="a"[1],e=NaN,f=NaN,g=NaN,h=0,i=!1,j=!0,k=void f()+1;
```

## prints {"mode":"copy"}: code

```
a=``.length;b=`abc`[1];c="abc"[3];d="a"[1];e=+void 0;f=void 0*2;g=void 0+void 0;h=void 0|0;i=void 0<1;j=void 0==null;k=void f()+1
```
