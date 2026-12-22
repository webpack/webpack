## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] [[6,7] num[7,8] ][8,9] ;[9,10] function[10,18] name[19,20] ([20,21] )[21,22] {[22,23] return[23,29] num[30,31] }[31,32] name[32,39] .[39,40] name[40,43] ([43,44] [[44,45] num[45,47] ,[47,48] ...[48,51] [[51,52] ][52,53] ,[53,54] num[54,56] ,[56,57] ...[57,60] [[60,61] num[61,63] ,[63,64] num[64,66] ][66,67] ,[67,68] num[68,70] ][70,71] [[71,72] string[72,80|73,79]="length" ][80,81] ,[81,82] [[82,83] num[83,85] ,[85,86] ...[86,89] [[89,90] ][90,91] ,[91,92] num[92,94] ,[94,95] ...[95,98] [[98,99] num[99,101] ,[101,102] num[102,104] ][104,105] ,[105,106] num[106,108] ][108,109] [[109,110] num[110,111] ][111,112] ,[112,113] [[113,114] ...[114,117] [[117,118] ][118,119] ,[119,120] num[120,122] ,[122,123] num[123,125] ][125,126] [[126,127] num[127,128] ][128,129] ,[129,130] [[130,131] ...[131,134] [[134,135] num[135,137] ,[137,138] ...[138,141] [[141,142] string[142,145|143,144]="s" ][145,146] ][146,147] ][147,148] [[148,149] num[149,150] ][150,151] ,[151,152] [[152,153] ...[153,156] [[156,157] num[157,159] ,[159,160] num[160,162] ][162,163] ][163,164] [[164,165] num[165,166] ][166,167] ,[167,168] [[168,169] num[169,171] ,[171,172] ...[172,175] name[175,176] ][176,177] [[177,178] num[178,179] ][179,180] ,[180,181] [[181,182] ...[182,185] [[185,186] name[186,187] ([187,188] )[188,189] ][189,190] ,[190,191] num[191,192] ][192,193] [[193,194] num[194,195] ][195,196] ,[196,197] [[197,198] ...[198,201] [[201,202] name[202,203] ([203,204] )[204,205] ][205,206] ][206,207] [[207,208] num[208,209] ][209,210] ,[210,211] [[211,212] ...[212,215] [[215,216] num[216,218] ,[218,219] num[219,221] ][221,222] ][222,223] .[223,224] name[224,230] )[230,231] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: ArrayExpression[6,9]
        elements: Literal[7,8] value=1 raw="1"
  body[1]: FunctionDeclaration[10,32]
    id: Identifier[19,20] name="y"
    body: BlockStatement[22,32]
      body: ReturnStatement[23,31]
        argument: Literal[30,31] value=7 raw="7"
  body[2]: ExpressionStatement[32,231]
    expression: CallExpression[32,231]
      callee: MemberExpression[32,43]
        object: Identifier[32,39] name="console"
        property: Identifier[40,43] name="log"
      arguments[0]: MemberExpression[44,81] computed
        object: ArrayExpression[44,71]
          elements[0]: Literal[45,47] value=10 raw="10"
          elements[1]: SpreadElement[48,53]
            argument: ArrayExpression[51,53]
          elements[2]: Literal[54,56] value=20 raw="20"
          elements[3]: SpreadElement[57,67]
            argument: ArrayExpression[60,67]
              elements[0]: Literal[61,63] value=30 raw="30"
              elements[1]: Literal[64,66] value=40 raw="40"
          elements[4]: Literal[68,70] value=50 raw="50"
        property: Literal[72,80] value="length" raw="\"length\""
      arguments[1]: MemberExpression[82,112] computed
        object: ArrayExpression[82,109]
          elements[0]: Literal[83,85] value=10 raw="10"
          elements[1]: SpreadElement[86,91]
            argument: ArrayExpression[89,91]
          elements[2]: Literal[92,94] value=20 raw="20"
          elements[3]: SpreadElement[95,105]
            argument: ArrayExpression[98,105]
              elements[0]: Literal[99,101] value=30 raw="30"
              elements[1]: Literal[102,104] value=40 raw="40"
          elements[4]: Literal[106,108] value=50 raw="50"
        property: Literal[110,111] value=3 raw="3"
      arguments[2]: MemberExpression[113,129] computed
        object: ArrayExpression[113,126]
          elements[0]: SpreadElement[114,119]
            argument: ArrayExpression[117,119]
          elements[1]: Literal[120,122] value=10 raw="10"
          elements[2]: Literal[123,125] value=20 raw="20"
        property: Literal[127,128] value=1 raw="1"
      arguments[3]: MemberExpression[130,151] computed
        object: ArrayExpression[130,148]
          elements: SpreadElement[131,147]
            argument: ArrayExpression[134,147]
              elements[0]: Literal[135,137] value=10 raw="10"
              elements[1]: SpreadElement[138,146]
                argument: ArrayExpression[141,146]
                  elements: Literal[142,145] value="s" raw="\"s\""
        property: Literal[149,150] value=1 raw="1"
      arguments[4]: MemberExpression[152,167] computed
        object: ArrayExpression[152,164]
          elements: SpreadElement[153,163]
            argument: ArrayExpression[156,163]
              elements[0]: Literal[157,159] value=10 raw="10"
              elements[1]: Literal[160,162] value=20 raw="20"
        property: Literal[165,166] value=5 raw="5"
      arguments[5]: MemberExpression[168,180] computed
        object: ArrayExpression[168,177]
          elements[0]: Literal[169,171] value=10 raw="10"
          elements[1]: SpreadElement[172,176]
            argument: Identifier[175,176] name="a"
        property: Literal[178,179] value=1 raw="1"
      arguments[6]: MemberExpression[181,196] computed
        object: ArrayExpression[181,193]
          elements[0]: SpreadElement[182,190]
            argument: ArrayExpression[185,190]
              elements: CallExpression[186,189]
                callee: Identifier[186,187] name="y"
          elements[1]: Literal[191,192] value=2 raw="2"
        property: Literal[194,195] value=1 raw="1"
      arguments[7]: MemberExpression[197,210] computed
        object: ArrayExpression[197,207]
          elements: SpreadElement[198,206]
            argument: ArrayExpression[201,206]
              elements: CallExpression[202,205]
                callee: Identifier[202,203] name="y"
        property: Literal[208,209] value=0 raw="0"
      arguments[8]: MemberExpression[211,230]
        object: ArrayExpression[211,223]
          elements: SpreadElement[212,222]
            argument: ArrayExpression[215,222]
              elements[0]: Literal[216,218] value=10 raw="10"
              elements[1]: Literal[219,221] value=20 raw="20"
        property: Identifier[224,230] name="length"
```

## prints {"mode":"beautify"}: code

```
var a = [1];
function y() {
  return 7;
}
console.log(
  [10, ...[], 20, ...[30, 40], 50]["length"],
  [10, ...[], 20, ...[30, 40], 50][3],
  [...[], 10, 20][1],
  [...[10, ...["s"]]][1],
  [...[10, 20]][5],
  [10, ...a][1],
  [...[y()], 2][1],
  [...[y()]][0],
  [...[10, 20]].length
);
```

## prints {"mode":"minify"}: code

```
var a=[1];function y(){return 7}console.log([10,...[],20,...[30,40],50]["length"],[10,...[],20,...[30,40],50][3],[...[],10,20][1],[...[10,...["s"]]][1],[...[10,20]][5],[10,...a][1],[...[y()],2][1],[...[y()]][0],[...[10,20]].length);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=[1];function y(){return 7}console.log(5,40,20,"s",void 0,[10,...a][1],[y(),2][1],y(),2);
```

## prints {"mode":"copy"}: code

```
var a=[1];function y(){return 7}console.log([10,...[],20,...[30,40],50]["length"],[10,...[],20,...[30,40],50][3],[...[],10,20][1],[...[10,...["s"]]][1],[...[10,20]][5],[10,...a][1],[...[y()],2][1],[...[y()]][0],[...[10,20]].length)
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module"}: code

```
console.log(5,40,20,"s",void 0,1,2,7,2);
```
