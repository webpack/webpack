## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[16,17] var[18,21] name[22,23] =[24,25] name[26,27] +/-[28,29] name[30,31] ,[31,32] name[33,34] =[35,36] +/-[37,38] name[38,39] ,[39,40] name[41,42] =[43,44] name[45,46] in[47,49] name[50,51] ,[51,52] name[53,54] =[55,56] name[57,58] instanceof[59,69] name[70,71] ,[71,72] name[73,74] =[75,76] `[77,78] template[78,78] ${[78,80] name[80,81] }[81,82] template[82,82] `[82,83] ,[83,84] name[85,86] =[87,88] !/~[89,90] name[90,91] ,[91,92] name[93,94] =[95,96] typeof[97,103] name[104,105] ,[105,106] name[107,108] =[109,110] name[111,112] </>/<=/>=[113,114] name[115,116] ,[116,117] name[118,119] =[120,121] `[122,123] template[123,123] ${[123,125] num[125,126] }[126,127] template[127,127] `[127,128] ,[128,129] name[130,131] =[132,133] name[134,135] &&[136,138] name[139,140] ,[140,141] name[142,143] =[144,145] +/-[146,147] name[147,148] ,[148,149] name[150,151] =[152,153] name[154,155] ==/!=/===/!==[156,158] name[159,160] ,[160,161] name[162,163] =[164,165] !/~[166,167] name[167,168] ,[168,169] name[170,171] =[172,173] name[174,175] *[176,177] num[178,179] ;[179,180] }[181,182] end=182
```

## parses: tree

```
Program[0,182] sourceType="module"
  body: FunctionDeclaration[0,182]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[16,182]
      body: VariableDeclaration[18,180] kind="var"
        declarations[0]: VariableDeclarator[22,31]
          id: Identifier[22,23] name="p"
          init: BinaryExpression[26,31] operator="+"
            left: Identifier[26,27] name="a"
            right: Identifier[30,31] name="b"
        declarations[1]: VariableDeclarator[33,39]
          id: Identifier[33,34] name="q"
          init: UnaryExpression[37,39] prefix operator="-"
            argument: Identifier[38,39] name="a"
        declarations[2]: VariableDeclarator[41,51]
          id: Identifier[41,42] name="r"
          init: BinaryExpression[45,51] operator="in"
            left: Identifier[45,46] name="a"
            right: Identifier[50,51] name="b"
        declarations[3]: VariableDeclarator[53,71]
          id: Identifier[53,54] name="s"
          init: BinaryExpression[57,71] operator="instanceof"
            left: Identifier[57,58] name="a"
            right: Identifier[70,71] name="b"
        declarations[4]: VariableDeclarator[73,83]
          id: Identifier[73,74] name="t"
          init: TemplateLiteral[77,83]
            quasis[0]: TemplateElement[78,78] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[82,82] value={"raw":"","cooked":""} tail
            expressions: Identifier[80,81] name="a"
        declarations[5]: VariableDeclarator[85,91]
          id: Identifier[85,86] name="u"
          init: UnaryExpression[89,91] prefix operator="!"
            argument: Identifier[90,91] name="a"
        declarations[6]: VariableDeclarator[93,105]
          id: Identifier[93,94] name="v"
          init: UnaryExpression[97,105] prefix operator="typeof"
            argument: Identifier[104,105] name="a"
        declarations[7]: VariableDeclarator[107,116]
          id: Identifier[107,108] name="w"
          init: BinaryExpression[111,116] operator="<"
            left: Identifier[111,112] name="a"
            right: Identifier[115,116] name="b"
        declarations[8]: VariableDeclarator[118,128]
          id: Identifier[118,119] name="x"
          init: TemplateLiteral[122,128]
            quasis[0]: TemplateElement[123,123] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[127,127] value={"raw":"","cooked":""} tail
            expressions: Literal[125,126] value=1 raw="1"
        declarations[9]: VariableDeclarator[130,140]
          id: Identifier[130,131] name="y"
          init: LogicalExpression[134,140] operator="&&"
            left: Identifier[134,135] name="a"
            right: Identifier[139,140] name="b"
        declarations[10]: VariableDeclarator[142,148]
          id: Identifier[142,143] name="c"
          init: UnaryExpression[146,148] prefix operator="+"
            argument: Identifier[147,148] name="a"
        declarations[11]: VariableDeclarator[150,160]
          id: Identifier[150,151] name="d"
          init: BinaryExpression[154,160] operator="=="
            left: Identifier[154,155] name="a"
            right: Identifier[159,160] name="b"
        declarations[12]: VariableDeclarator[162,168]
          id: Identifier[162,163] name="e"
          init: UnaryExpression[166,168] prefix operator="~"
            argument: Identifier[167,168] name="a"
        declarations[13]: VariableDeclarator[170,179]
          id: Identifier[170,171] name="h"
          init: BinaryExpression[174,179] operator="*"
            left: Identifier[174,175] name="a"
            right: Literal[178,179] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  var p = a + b,
  q = -a,
  r = a in b,
  s = a instanceof b,
  t = `${a}`,
  u = !a,
  v = typeof a,
  w = a < b,
  x = `${1}`,
  y = a && b,
  c = +a,
  d = a == b,
  e = ~a,
  h = a * 2;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){var p=a+b,q=-a,r=a in b,s=a instanceof b,t=`${a}`,u=!a,v=typeof a,w=a<b,x=`${1}`,y=a&&b,c=+a,d=a==b,e=~a,h=a*2}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(e,t){e+t,-e,e in t,e instanceof t,`${e}`,e<t,+e,e==t,~e,e*2}
```

## prints {"mode":"copy"}: code

```
function f(a, b){ var p = a + b, q = -a, r = a in b, s = a instanceof b, t = `${a}`, u = !a, v = typeof a, w = a < b, x = `${1}`, y = a && b, c = +a, d = a == b, e = ~a, h = a * 2; }
```
