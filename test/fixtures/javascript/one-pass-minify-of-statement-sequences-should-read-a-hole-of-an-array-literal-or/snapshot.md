## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] [[6,7] ][7,8] ;[8,9] function[9,17] name[18,19] ([19,20] )[20,21] {[21,22] }[22,23] name[23,30] .[30,31] name[31,34] ([34,35] [[35,36] num[36,37] ,[37,38] num[38,39] ,[39,40] ,[40,41] num[41,42] ][42,43] [[43,44] num[44,45] ][45,46] ,[46,47] [[47,48] num[48,49] ,[49,50] ,[50,51] num[51,52] ][52,53] [[53,54] num[54,55] +/-[55,56] num[56,57] ][57,58] ,[58,59] [[59,60] ,[60,61] name[61,62] ([62,63] )[63,64] ][64,65] [[65,66] num[66,67] ][67,68] ,[68,69] [[69,70] ,[70,71] num[71,72] ][72,73] [[73,74] num[74,75] ][75,76] ,[76,77] [[77,78] num[78,80] ,[80,81] num[81,83] ][83,84] [[84,85] num[85,86] ][86,87] ,[87,88] [[88,89] ][89,90] [[90,91] num[91,92] ][92,93] ,[93,94] [[94,95] num[95,96] ][96,97] [[97,98] num[98,99] ][99,100] ,[100,101] [[101,102] name[102,103] ([103,104] )[104,105] ,[105,106] num[106,107] ][107,108] [[108,109] num[109,110] ][110,111] ,[111,112] [[112,113] ,[113,114] num[114,115] ][115,116] [[116,117] +/-[117,118] num[118,119] ][119,120] ,[120,121] [[121,122] ,[122,123] num[123,124] ][124,125] [[125,126] num[126,129] ][129,130] ,[130,131] [[131,132] ,[132,133] comment[133,141|135,139|133,135]/* num[141,142] ][142,143] [[143,144] num[144,145] ][145,146] ,[146,147] [[147,148] ,[148,149] ...[149,152] name[152,153] ][153,154] [[154,155] num[155,156] ][156,157] ,[157,158] [[158,159] num[159,160] ,[160,161] ...[161,164] name[164,165] ][165,166] [[166,167] num[167,168] ][168,169] )[169,170] ;[170,171] try[171,174] {[174,175] [[175,176] ,[176,177] ][177,178] [[178,179] num[179,180] ][180,181] .[181,182] name[182,183] }[183,184] catch[184,189] ([189,190] name[190,191] )[191,192] {[192,193] name[193,200] .[200,201] name[201,204] ([204,205] name[205,206] .[206,207] name[207,211] )[211,212] }[212,213] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="var"
    declarations: VariableDeclarator[4,8]
      id: Identifier[4,5] name="a"
      init: ArrayExpression[6,8]
  body[1]: FunctionDeclaration[9,23]
    id: Identifier[18,19] name="y"
    body: BlockStatement[21,23]
  body[2]: ExpressionStatement[23,171]
    expression: CallExpression[23,170]
      callee: MemberExpression[23,34]
        object: Identifier[23,30] name="console"
        property: Identifier[31,34] name="log"
      arguments[0]: MemberExpression[35,46] computed
        object: ArrayExpression[35,43]
          elements[0]: Literal[36,37] value=1 raw="1"
          elements[1]: Literal[38,39] value=2 raw="2"
          elements[2]: null
          elements[3]: Literal[41,42] value=3 raw="3"
        property: Literal[44,45] value=2 raw="2"
      arguments[1]: MemberExpression[47,58] computed
        object: ArrayExpression[47,53]
          elements[0]: Literal[48,49] value=1 raw="1"
          elements[1]: null
          elements[2]: Literal[51,52] value=2 raw="2"
        property: BinaryExpression[54,57] operator="+"
          left: Literal[54,55] value=1 raw="1"
          right: Literal[56,57] value=0 raw="0"
      arguments[2]: MemberExpression[59,68] computed
        object: ArrayExpression[59,65]
          elements[0]: null
          elements[1]: CallExpression[61,64]
            callee: Identifier[61,62] name="y"
        property: Literal[66,67] value=0 raw="0"
      arguments[3]: MemberExpression[69,76] computed
        object: ArrayExpression[69,73]
          elements[0]: null
          elements[1]: Literal[71,72] value=1 raw="1"
        property: Literal[74,75] value=5 raw="5"
      arguments[4]: MemberExpression[77,87] computed
        object: ArrayExpression[77,84]
          elements[0]: Literal[78,80] value=10 raw="10"
          elements[1]: Literal[81,83] value=20 raw="20"
        property: Literal[85,86] value=2 raw="2"
      arguments[5]: MemberExpression[88,93] computed
        object: ArrayExpression[88,90]
        property: Literal[91,92] value=1 raw="1"
      arguments[6]: MemberExpression[94,100] computed
        object: ArrayExpression[94,97]
          elements: Literal[95,96] value=1 raw="1"
        property: Literal[98,99] value=5 raw="5"
      arguments[7]: MemberExpression[101,111] computed
        object: ArrayExpression[101,108]
          elements[0]: CallExpression[102,105]
            callee: Identifier[102,103] name="y"
          elements[1]: Literal[106,107] value=1 raw="1"
        property: Literal[109,110] value=2 raw="2"
      arguments[8]: MemberExpression[112,120] computed
        object: ArrayExpression[112,116]
          elements[0]: null
          elements[1]: Literal[114,115] value=1 raw="1"
        property: UnaryExpression[117,119] prefix operator="-"
          argument: Literal[118,119] value=1 raw="1"
      arguments[9]: MemberExpression[121,130] computed
        object: ArrayExpression[121,125]
          elements[0]: null
          elements[1]: Literal[123,124] value=1 raw="1"
        property: Literal[126,129] value=0.5 raw="0.5"
      arguments[10]: MemberExpression[131,146] computed
        object: ArrayExpression[131,143]
          elements[0]: null
          elements[1]: Literal[141,142] value=1 raw="1"
        property: Literal[144,145] value=0 raw="0"
      arguments[11]: MemberExpression[147,157] computed
        object: ArrayExpression[147,154]
          elements[0]: null
          elements[1]: SpreadElement[149,153]
            argument: Identifier[152,153] name="a"
        property: Literal[155,156] value=0 raw="0"
      arguments[12]: MemberExpression[158,169] computed
        object: ArrayExpression[158,166]
          elements[0]: Literal[159,160] value=1 raw="1"
          elements[1]: SpreadElement[161,165]
            argument: Identifier[164,165] name="a"
        property: Literal[167,168] value=3 raw="3"
  body[3]: TryStatement[171,213]
    block: BlockStatement[174,184]
      body: ExpressionStatement[175,183]
        expression: MemberExpression[175,183]
          object: MemberExpression[175,181] computed
            object: ArrayExpression[175,178]
              elements: null
            property: Literal[179,180] value=0 raw="0"
          property: Identifier[182,183] name="x"
    handler: CatchClause[184,213]
      param: Identifier[190,191] name="e"
      body: BlockStatement[192,213]
        body: ExpressionStatement[193,212]
          expression: CallExpression[193,212]
            callee: MemberExpression[193,204]
              object: Identifier[193,200] name="console"
              property: Identifier[201,204] name="log"
            arguments: MemberExpression[205,211]
              object: Identifier[205,206] name="e"
              property: Identifier[207,211] name="name"
```

## prints {"mode":"beautify"}: code

```
var a = [];
function y() {}
console.log(
  [1, 2, , 3][2],
  [1, , 2][1 + 0],
  [, y()][0],
  [, 1][5],
  [10, 20][2],
  [][1],
  [1][5],
  [y(), 1][2],
  [, 1][-1],
  [, 1][.5],
  [, 1][0],
  [, ...a][0],
  [1, ...a][3]
);
try {
  [,][0].x;
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
var a=[];function y(){}console.log([1,2,,3][2],[1,,2][1+0],[,y()][0],[,1][5],[10,20][2],[][1],[1][5],[y(),1][2],[,1][-1],[,1][.5],[,1][0],[,...a][0],[1,...a][3]);try{[,][0].x}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var a=[];function y(){}console.log(void 0,void 0,void y(),void 0,void 0,[][1],[1][5],void y(),void 0,void 0,[,/*! c */1][0],[,...a][0],[1,...a][3]);try{[,][0].x}catch(o){console.log(o.name)}
```

## prints {"mode":"copy"}: code

```
var a=[];function y(){}console.log([1,2,,3][2],[1,,2][1+0],[,y()][0],[,1][5],[10,20][2],[][1],[1][5],[y(),1][2],[,1][-1],[,1][0.5],[,/*! c */1][0],[,...a][0],[1,...a][3]);try{[,][0].x}catch(e){console.log(e.name)}
```
