## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[14,19] name[20,21] =[22,23] !/~[24,25] num[25,26] ,[26,27] name[28,29] =[30,31] +/-[32,33] string[33,36|34,35]="1" ,[36,37] name[38,39] =[40,41] typeof[42,48] num[49,50] ,[50,51] name[52,53] =[54,55] typeof[56,62] null[63,67] ,[67,68] name[69,70] =[71,72] +/-[73,74] num[74,75] ,[75,76] name[77,78] =[79,80] !/~[81,82] num[82,83] ,[83,84] name[85,86] =[87,88] num[89,90] &&[91,93] num[94,95] ,[95,96] name[97,98] =[99,100] num[101,102] ||[103,105] num[106,107] ,[107,108] name[109,110] =[111,112] null[113,117] ??[118,120] num[121,122] ,[122,123] name[124,125] =[126,127] num[128,129] ?[130,131] num[132,133] :[134,135] num[136,137] ,[137,138] name[139,140] =[141,142] num[143,144] ==/!=/===/!==[145,148] num[149,150] ,[150,151] name[152,153] =[154,155] num[156,157] instanceof[158,168] num[169,170] ,[170,171] name[172,173] =[174,175] num[176,177] ?[178,179] num[180,181] :[182,183] num[184,185] ;[185,186] name[187,188] ([188,189] name[189,190] ,[190,191] name[192,193] ,[193,194] name[195,196] ,[196,197] name[198,199] ,[199,200] name[201,202] ,[202,203] name[204,205] ,[205,206] name[207,208] ,[208,209] name[210,211] ,[211,212] name[213,214] ,[214,215] name[216,217] ,[217,218] name[219,220] ,[220,221] name[222,223] ,[223,224] name[225,226] )[226,227] }[228,229] end=229
```

## parses: tree

```
Program[0,229] sourceType="module"
  body: FunctionDeclaration[0,229]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,229]
      body[0]: VariableDeclaration[14,186] kind="const"
        declarations[0]: VariableDeclarator[20,26]
          id: Identifier[20,21] name="a"
          init: UnaryExpression[24,26] prefix operator="~"
            argument: Literal[25,26] value=3 raw="3"
        declarations[1]: VariableDeclarator[28,36]
          id: Identifier[28,29] name="b"
          init: UnaryExpression[32,36] prefix operator="+"
            argument: Literal[33,36] value="1" raw="'1'"
        declarations[2]: VariableDeclarator[38,50]
          id: Identifier[38,39] name="c"
          init: UnaryExpression[42,50] prefix operator="typeof"
            argument: Literal[49,50] value=1 raw="1"
        declarations[3]: VariableDeclarator[52,67]
          id: Identifier[52,53] name="d"
          init: UnaryExpression[56,67] prefix operator="typeof"
            argument: Literal[63,67] raw="null"
        declarations[4]: VariableDeclarator[69,75]
          id: Identifier[69,70] name="e"
          init: UnaryExpression[73,75] prefix operator="-"
            argument: Literal[74,75] value=1 raw="1"
        declarations[5]: VariableDeclarator[77,83]
          id: Identifier[77,78] name="h"
          init: UnaryExpression[81,83] prefix operator="!"
            argument: Literal[82,83] value=0 raw="0"
        declarations[6]: VariableDeclarator[85,95]
          id: Identifier[85,86] name="i"
          init: LogicalExpression[89,95] operator="&&"
            left: Literal[89,90] value=1 raw="1"
            right: Literal[94,95] value=2 raw="2"
        declarations[7]: VariableDeclarator[97,107]
          id: Identifier[97,98] name="j"
          init: LogicalExpression[101,107] operator="||"
            left: Literal[101,102] value=0 raw="0"
            right: Literal[106,107] value=3 raw="3"
        declarations[8]: VariableDeclarator[109,122]
          id: Identifier[109,110] name="k"
          init: LogicalExpression[113,122] operator="??"
            left: Literal[113,117] raw="null"
            right: Literal[121,122] value=5 raw="5"
        declarations[9]: VariableDeclarator[124,137]
          id: Identifier[124,125] name="l"
          init: ConditionalExpression[128,137]
            test: Literal[128,129] value=1 raw="1"
            consequent: Literal[132,133] value=6 raw="6"
            alternate: Literal[136,137] value=7 raw="7"
        declarations[10]: VariableDeclarator[139,150]
          id: Identifier[139,140] name="m"
          init: BinaryExpression[143,150] operator="==="
            left: Literal[143,144] value=1 raw="1"
            right: Literal[149,150] value=1 raw="1"
        declarations[11]: VariableDeclarator[152,170]
          id: Identifier[152,153] name="n"
          init: BinaryExpression[156,170] operator="instanceof"
            left: Literal[156,157] value=1 raw="1"
            right: Literal[169,170] value=2 raw="2"
        declarations[12]: VariableDeclarator[172,185]
          id: Identifier[172,173] name="p"
          init: ConditionalExpression[176,185]
            test: Literal[176,177] value=0 raw="0"
            consequent: Literal[180,181] value=8 raw="8"
            alternate: Literal[184,185] value=9 raw="9"
      body[1]: ExpressionStatement[187,227]
        expression: CallExpression[187,227]
          callee: Identifier[187,188] name="g"
          arguments[0]: Identifier[189,190] name="a"
          arguments[1]: Identifier[192,193] name="b"
          arguments[2]: Identifier[195,196] name="c"
          arguments[3]: Identifier[198,199] name="d"
          arguments[4]: Identifier[201,202] name="e"
          arguments[5]: Identifier[204,205] name="h"
          arguments[6]: Identifier[207,208] name="i"
          arguments[7]: Identifier[210,211] name="j"
          arguments[8]: Identifier[213,214] name="k"
          arguments[9]: Identifier[216,217] name="l"
          arguments[10]: Identifier[219,220] name="m"
          arguments[11]: Identifier[222,223] name="n"
          arguments[12]: Identifier[225,226] name="p"
```

## prints {"mode":"beautify"}: code

```
function f() {
  const a = ~3,
  b = +"1",
  c = typeof 1,
  d = typeof null,
  e = -1,
  h = !0,
  i = 1 && 2,
  j = 0 || 3,
  k = null ?? 5,
  l = 1 ? 6 : 7,
  m = 1 === 1,
  n = 1 instanceof 2,
  p = 0 ? 8 : 9;
  g(a, b, c, d, e, h, i, j, k, l, m, n, p);
}
```

## prints {"mode":"minify"}: code

```
function f(){const a=~3,b=+"1",c=typeof 1,d=typeof null,e=-1,h=!0,i=1&&2,j=0||3,k=null??5,l=1?6:7,m=1===1,n=1 instanceof 2,p=0?8:9;g(a,b,c,d,e,h,i,j,k,l,m,n,p)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g(-4,1,"number","object",-1,!0,2,3,5,6,!0,1 instanceof 2,9)}
```

## prints {"mode":"copy"}: code

```
function f(){ const a = ~3, b = +'1', c = typeof 1, d = typeof null, e = -1, h = !0, i = 1 && 2, j = 0 || 3, k = null ?? 5, l = 1 ? 6 : 7, m = 1 === 1, n = 1 instanceof 2, p = 0 ? 8 : 9; g(a, b, c, d, e, h, i, j, k, l, m, n, p) }
```
