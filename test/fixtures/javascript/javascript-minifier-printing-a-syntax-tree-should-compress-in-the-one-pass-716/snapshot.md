## tokenizes: tokens

```
name[0,1] =[1,2] false[2,7] .[7,8] name[8,16] ([16,17] )[17,18] ;[18,19] name[19,20] =[20,21] name[21,24] .[24,25] name[25,33] ([33,34] )[34,35] ;[35,36] name[36,37] =[37,38] ([38,39] num[39,40] /[40,41] num[41,42] )[42,43] .[43,44] name[44,52] ([52,53] )[53,54] ;[54,55] name[55,56] =[56,57] name[57,63] ([63,64] void[64,68] num[69,70] )[70,71] ;[71,72] name[72,73] =[73,74] name[74,80] .[80,81] name[81,93] ([93,94] void[94,98] num[99,100] )[100,101] ;[101,102] name[102,103] =[103,104] [[104,105] num[105,106] ,[106,107] ,[107,108] ,[108,109] ][109,110] +/-[110,111] string[111,113|112,112]="" ;[113,114] name[114,115] =[115,116] `[116,117] template[117,117] ${[117,119] num[119,121]=1n }[121,122] template[122,122] `[122,123] end=123
```

## parses: tree

```
Program[0,123] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,18] operator="="
      left: Identifier[0,1] name="a"
      right: CallExpression[2,18]
        callee: MemberExpression[2,16]
          object: Literal[2,7] value=false raw="false"
          property: Identifier[8,16] name="toString"
  body[1]: ExpressionStatement[19,36]
    expression: AssignmentExpression[19,35] operator="="
      left: Identifier[19,20] name="b"
      right: CallExpression[21,35]
        callee: MemberExpression[21,33]
          object: Identifier[21,24] name="NaN"
          property: Identifier[25,33] name="toString"
  body[2]: ExpressionStatement[36,55]
    expression: AssignmentExpression[36,54] operator="="
      left: Identifier[36,37] name="c"
      right: CallExpression[38,54]
        callee: MemberExpression[38,52]
          object: BinaryExpression[39,42] operator="/"
            left: Literal[39,40] value=1 raw="1"
            right: Literal[41,42] value=0 raw="0"
          property: Identifier[44,52] name="toString"
  body[3]: ExpressionStatement[55,72]
    expression: AssignmentExpression[55,71] operator="="
      left: Identifier[55,56] name="d"
      right: CallExpression[57,71]
        callee: Identifier[57,63] name="Number"
        arguments: UnaryExpression[64,70] prefix operator="void"
          argument: Literal[69,70] value=0 raw="0"
  body[4]: ExpressionStatement[72,102]
    expression: AssignmentExpression[72,101] operator="="
      left: Identifier[72,73] name="e"
      right: CallExpression[74,101]
        callee: MemberExpression[74,93]
          object: Identifier[74,80] name="String"
          property: Identifier[81,93] name="fromCharCode"
        arguments: UnaryExpression[94,100] prefix operator="void"
          argument: Literal[99,100] value=0 raw="0"
  body[5]: ExpressionStatement[102,114]
    expression: AssignmentExpression[102,113] operator="="
      left: Identifier[102,103] name="f"
      right: BinaryExpression[104,113] operator="+"
        left: ArrayExpression[104,110]
          elements[0]: Literal[105,106] value=1 raw="1"
          elements[1]: null
          elements[2]: null
        right: Literal[111,113] raw="\"\""
  body[6]: ExpressionStatement[114,123]
    expression: AssignmentExpression[114,123] operator="="
      left: Identifier[114,115] name="g"
      right: TemplateLiteral[116,123]
        quasis[0]: TemplateElement[117,117] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[122,122] value={"raw":"","cooked":""} tail
        expressions: Literal[119,121] value=1n raw="1n"
```

## prints {"mode":"beautify"}: code

```
a = false.toString();
b = NaN.toString();
c = (1 / 0).toString();
d = Number(void 0);
e = String.fromCharCode(void 0);
f = [1, , ,] + "";
g = `${1n}`;
```

## prints {"mode":"minify"}: code

```
a=false.toString();b=NaN.toString();c=(1/0).toString();d=Number(void 0);e=String.fromCharCode(void 0);f=[1,,,]+"";g=`${1n}`;
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
a="false",b="NaN",c="Infinity",d=NaN,e="\0",f="1,,",g="1";
```

## prints {"mode":"copy"}: code

```
a=false.toString();b=NaN.toString();c=(1/0).toString();d=Number(void 0);e=String.fromCharCode(void 0);f=[1,,,]+"";g=`${1n}`
```
