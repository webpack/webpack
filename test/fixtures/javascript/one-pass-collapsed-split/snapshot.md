## tokenizes: tokens

```
function[0,8] name[9,20] ([20,21] )[21,22] {[23,24] const[26,31] name[32,33] =[34,35] string[36,41|37,40]="a,b" ;[41,42] return[44,50] name[51,52] .[52,53] name[53,58] ([58,59] string[59,62|60,61]="," )[62,63] .[63,64] name[64,70] ;[70,71] }[72,73] function[74,82] name[83,93] ([93,94] )[94,95] {[96,97] const[99,104] name[105,106] =[107,108] string[109,114|110,113]="a,b" ;[114,115] return[117,123] name[124,125] .[125,126] name[126,131] ([131,132] string[132,135|133,134]="," )[135,136] [[136,137] num[137,138] ][138,139] ;[139,140] }[141,142] function[143,151] name[152,162] ([162,163] )[163,164] {[165,166] const[168,173] name[174,175] =[176,177] string[178,183|179,182]="a,b" ;[183,184] return[186,192] name[193,194] .[194,195] name[195,200] ([200,201] string[201,204|202,203]="," ,[204,205] num[206,207] )[207,208] [[208,209] num[209,210] ][210,211] ;[211,212] }[213,214] function[215,223] name[224,240] ([240,241] )[241,242] {[243,244] const[246,251] name[252,253] =[254,255] string[256,261|257,260]="a,b" ;[261,262] return[264,270] name[271,272] .[272,273] name[273,278] ([278,279] string[279,282|280,281]="," )[282,283] [[283,284] num[284,285] ][285,286] .[286,287] name[287,293] ;[293,294] }[295,296] function[297,305] name[306,315] ([315,316] )[316,317] {[318,319] const[321,326] name[327,328] =[329,330] string[331,336|332,335]="a,b" ;[336,337] return[339,345] name[346,347] .[347,348] name[348,353] ([353,354] string[354,357|355,356]="," )[357,358] .[358,359] name[359,363] ([363,364] string[364,367|365,366]="-" )[367,368] ;[368,369] }[370,371] function[372,380] name[381,394] ([394,395] )[395,396] {[397,398] const[400,405] name[406,407] =[408,409] `[410,411] template[411,414] `[414,415] ;[415,416] return[418,424] name[425,426] .[426,427] name[427,432] ([432,433] string[433,436|434,435]="," )[436,437] [[437,438] num[438,439] ][439,440] ;[440,441] }[442,443] function[444,452] name[453,472] ([472,473] )[473,474] {[475,476] return[478,484] `[485,486] template[486,488] ${[488,490] string[490,493|491,492]="b" }[493,494] template[494,494] `[494,495] .[495,496] name[496,501] ([501,502] string[502,505|503,504]="," )[505,506] [[506,507] num[507,508] ][508,509] ;[509,510] }[511,512] function[513,521] name[522,542] ([542,543] name[543,544] )[544,545] {[546,547] const[549,554] name[555,556] =[557,558] `[559,560] template[560,562] ${[562,564] name[564,565] }[565,566] template[566,566] `[566,567] ;[567,568] return[570,576] name[577,578] .[578,579] name[579,584] ([584,585] string[585,588|586,587]="," )[588,589] [[589,590] num[590,591] ][591,592] ;[592,593] }[594,595] function[596,604] name[605,617] ([617,618] )[618,619] {[620,621] const[623,628] name[629,630] =[631,632] string[633,638|634,637]="a,b" ;[638,639] return[641,647] name[648,649] .[649,650] name[650,655] ([655,656] string[656,659|657,658]="," )[659,660] [[660,661] num[661,662] ][662,663] ==/!=/===/!==[664,667] string[668,671|669,670]="b" ;[671,672] }[673,674] name[675,682] .[682,683] name[683,686] ([686,687] name[689,700] ([700,701] )[701,702] ,[702,703] name[705,715] ([715,716] )[716,717] ,[717,718] name[720,730] ([730,731] )[731,732] ,[732,733] name[735,751] ([751,752] )[752,753] ,[753,754] name[756,765] ([765,766] )[766,767] ,[767,768] name[770,783] ([783,784] )[784,785] ,[785,786] name[788,807] ([807,808] )[808,809] ,[809,810] name[812,832] ([832,833] string[833,836|834,835]="b" )[836,837] ,[837,838] name[840,852] ([852,853] )[853,854] )[855,856] ;[856,857] end=858
```

## parses: tree

```
Program[0,858] sourceType="module"
  body[0]: FunctionDeclaration[0,73]
    id: Identifier[9,20] name="splitLength"
    body: BlockStatement[23,73]
      body[0]: VariableDeclaration[26,42] kind="const"
        declarations: VariableDeclarator[32,41]
          id: Identifier[32,33] name="s"
          init: Literal[36,41] value="a,b" raw="\"a,b\""
      body[1]: ReturnStatement[44,71]
        argument: MemberExpression[51,70]
          object: CallExpression[51,63]
            callee: MemberExpression[51,58]
              object: Identifier[51,52] name="s"
              property: Identifier[53,58] name="split"
            arguments: Literal[59,62] value="," raw="\",\""
          property: Identifier[64,70] name="length"
  body[1]: FunctionDeclaration[74,142]
    id: Identifier[83,93] name="splitIndex"
    body: BlockStatement[96,142]
      body[0]: VariableDeclaration[99,115] kind="const"
        declarations: VariableDeclarator[105,114]
          id: Identifier[105,106] name="s"
          init: Literal[109,114] value="a,b" raw="\"a,b\""
      body[1]: ReturnStatement[117,140]
        argument: MemberExpression[124,139] computed
          object: CallExpression[124,136]
            callee: MemberExpression[124,131]
              object: Identifier[124,125] name="s"
              property: Identifier[126,131] name="split"
            arguments: Literal[132,135] value="," raw="\",\""
          property: Literal[137,138] value=1 raw="1"
  body[2]: FunctionDeclaration[143,214]
    id: Identifier[152,162] name="splitLimit"
    body: BlockStatement[165,214]
      body[0]: VariableDeclaration[168,184] kind="const"
        declarations: VariableDeclarator[174,183]
          id: Identifier[174,175] name="s"
          init: Literal[178,183] value="a,b" raw="\"a,b\""
      body[1]: ReturnStatement[186,212]
        argument: MemberExpression[193,211] computed
          object: CallExpression[193,208]
            callee: MemberExpression[193,200]
              object: Identifier[193,194] name="s"
              property: Identifier[195,200] name="split"
            arguments[0]: Literal[201,204] value="," raw="\",\""
            arguments[1]: Literal[206,207] value=1 raw="1"
          property: Literal[209,210] value=0 raw="0"
  body[3]: FunctionDeclaration[215,296]
    id: Identifier[224,240] name="splitIndexLength"
    body: BlockStatement[243,296]
      body[0]: VariableDeclaration[246,262] kind="const"
        declarations: VariableDeclarator[252,261]
          id: Identifier[252,253] name="s"
          init: Literal[256,261] value="a,b" raw="\"a,b\""
      body[1]: ReturnStatement[264,294]
        argument: MemberExpression[271,293]
          object: MemberExpression[271,286] computed
            object: CallExpression[271,283]
              callee: MemberExpression[271,278]
                object: Identifier[271,272] name="s"
                property: Identifier[273,278] name="split"
              arguments: Literal[279,282] value="," raw="\",\""
            property: Literal[284,285] value=1 raw="1"
          property: Identifier[287,293] name="length"
  body[4]: FunctionDeclaration[297,371]
    id: Identifier[306,315] name="splitJoin"
    body: BlockStatement[318,371]
      body[0]: VariableDeclaration[321,337] kind="const"
        declarations: VariableDeclarator[327,336]
          id: Identifier[327,328] name="s"
          init: Literal[331,336] value="a,b" raw="\"a,b\""
      body[1]: ReturnStatement[339,369]
        argument: CallExpression[346,368]
          callee: MemberExpression[346,363]
            object: CallExpression[346,358]
              callee: MemberExpression[346,353]
                object: Identifier[346,347] name="s"
                property: Identifier[348,353] name="split"
              arguments: Literal[354,357] value="," raw="\",\""
            property: Identifier[359,363] name="join"
          arguments: Literal[364,367] value="-" raw="\"-\""
  body[5]: FunctionDeclaration[372,443]
    id: Identifier[381,394] name="splitTemplate"
    body: BlockStatement[397,443]
      body[0]: VariableDeclaration[400,416] kind="const"
        declarations: VariableDeclarator[406,415]
          id: Identifier[406,407] name="s"
          init: TemplateLiteral[410,415]
            quasis: TemplateElement[411,414] value={"raw":"a,b","cooked":"a,b"} tail
      body[1]: ReturnStatement[418,441]
        argument: MemberExpression[425,440] computed
          object: CallExpression[425,437]
            callee: MemberExpression[425,432]
              object: Identifier[425,426] name="s"
              property: Identifier[427,432] name="split"
            arguments: Literal[433,436] value="," raw="\",\""
          property: Literal[438,439] value=1 raw="1"
  body[6]: FunctionDeclaration[444,512]
    id: Identifier[453,472] name="splitTemplateDirect"
    body: BlockStatement[475,512]
      body: ReturnStatement[478,510]
        argument: MemberExpression[485,509] computed
          object: CallExpression[485,506]
            callee: MemberExpression[485,501]
              object: TemplateLiteral[485,495]
                quasis[0]: TemplateElement[486,488] value={"raw":"a,","cooked":"a,"}
                quasis[1]: TemplateElement[494,494] value={"raw":"","cooked":""} tail
                expressions: Literal[490,493] value="b" raw="\"b\""
              property: Identifier[496,501] name="split"
            arguments: Literal[502,505] value="," raw="\",\""
          property: Literal[507,508] value=1 raw="1"
  body[7]: FunctionDeclaration[513,595]
    id: Identifier[522,542] name="splitTemplateDynamic"
    params: Identifier[543,544] name="x"
    body: BlockStatement[546,595]
      body[0]: VariableDeclaration[549,568] kind="const"
        declarations: VariableDeclarator[555,567]
          id: Identifier[555,556] name="s"
          init: TemplateLiteral[559,567]
            quasis[0]: TemplateElement[560,562] value={"raw":"a,","cooked":"a,"}
            quasis[1]: TemplateElement[566,566] value={"raw":"","cooked":""} tail
            expressions: Identifier[564,565] name="x"
      body[1]: ReturnStatement[570,593]
        argument: MemberExpression[577,592] computed
          object: CallExpression[577,589]
            callee: MemberExpression[577,584]
              object: Identifier[577,578] name="s"
              property: Identifier[579,584] name="split"
            arguments: Literal[585,588] value="," raw="\",\""
          property: Literal[590,591] value=1 raw="1"
  body[8]: FunctionDeclaration[596,674]
    id: Identifier[605,617] name="splitCompare"
    body: BlockStatement[620,674]
      body[0]: VariableDeclaration[623,639] kind="const"
        declarations: VariableDeclarator[629,638]
          id: Identifier[629,630] name="s"
          init: Literal[633,638] value="a,b" raw="\"a,b\""
      body[1]: ReturnStatement[641,672]
        argument: BinaryExpression[648,671] operator="==="
          left: MemberExpression[648,663] computed
            object: CallExpression[648,660]
              callee: MemberExpression[648,655]
                object: Identifier[648,649] name="s"
                property: Identifier[650,655] name="split"
              arguments: Literal[656,659] value="," raw="\",\""
            property: Literal[661,662] value=1 raw="1"
          right: Literal[668,671] value="b" raw="\"b\""
  body[9]: ExpressionStatement[675,857]
    expression: CallExpression[675,856]
      callee: MemberExpression[675,686]
        object: Identifier[675,682] name="console"
        property: Identifier[683,686] name="log"
      arguments[0]: CallExpression[689,702]
        callee: Identifier[689,700] name="splitLength"
      arguments[1]: CallExpression[705,717]
        callee: Identifier[705,715] name="splitIndex"
      arguments[2]: CallExpression[720,732]
        callee: Identifier[720,730] name="splitLimit"
      arguments[3]: CallExpression[735,753]
        callee: Identifier[735,751] name="splitIndexLength"
      arguments[4]: CallExpression[756,767]
        callee: Identifier[756,765] name="splitJoin"
      arguments[5]: CallExpression[770,785]
        callee: Identifier[770,783] name="splitTemplate"
      arguments[6]: CallExpression[788,809]
        callee: Identifier[788,807] name="splitTemplateDirect"
      arguments[7]: CallExpression[812,837]
        callee: Identifier[812,832] name="splitTemplateDynamic"
        arguments: Literal[833,836] value="b" raw="\"b\""
      arguments[8]: CallExpression[840,854]
        callee: Identifier[840,852] name="splitCompare"
```

## prints {"mode":"beautify"}: code

```
function splitLength() {
  const s = "a,b";
  return s.split(",").length;
}
function splitIndex() {
  const s = "a,b";
  return s.split(",")[1];
}
function splitLimit() {
  const s = "a,b";
  return s.split(",", 1)[0];
}
function splitIndexLength() {
  const s = "a,b";
  return s.split(",")[1].length;
}
function splitJoin() {
  const s = "a,b";
  return s.split(",").join("-");
}
function splitTemplate() {
  const s = `a,b`;
  return s.split(",")[1];
}
function splitTemplateDirect() {
  return `a,${"b"}`.split(",")[1];
}
function splitTemplateDynamic(x) {
  const s = `a,${x}`;
  return s.split(",")[1];
}
function splitCompare() {
  const s = "a,b";
  return s.split(",")[1] === "b";
}
console.log(
  splitLength(),
  splitIndex(),
  splitLimit(),
  splitIndexLength(),
  splitJoin(),
  splitTemplate(),
  splitTemplateDirect(),
  splitTemplateDynamic("b"),
  splitCompare()
);
```

## prints {"mode":"minify"}: code

```
function splitLength(){const s="a,b";return s.split(",").length}function splitIndex(){const s="a,b";return s.split(",")[1]}function splitLimit(){const s="a,b";return s.split(",",1)[0]}function splitIndexLength(){const s="a,b";return s.split(",")[1].length}function splitJoin(){const s="a,b";return s.split(",").join("-")}function splitTemplate(){const s=`a,b`;return s.split(",")[1]}function splitTemplateDirect(){return`a,${"b"}`.split(",")[1]}function splitTemplateDynamic(x){const s=`a,${x}`;return s.split(",")[1]}function splitCompare(){const s="a,b";return s.split(",")[1]==="b"}console.log(splitLength(),splitIndex(),splitLimit(),splitIndexLength(),splitJoin(),splitTemplate(),splitTemplateDirect(),splitTemplateDynamic("b"),splitCompare());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(2,"b","a",1,"a-b","b","b","b",!0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function splitLength(){return 2}function splitIndex(){return"b"}function splitLimit(){return"a"}function splitIndexLength(){return 1}function splitJoin(){return"a-b"}function splitTemplate(){return"b"}function splitTemplateDirect(){return"b"}function splitTemplateDynamic(x){return`a,${x}`.split(",")[1]}function splitCompare(){return!0}console.log(splitLength(),splitIndex(),splitLimit(),splitIndexLength(),splitJoin(),splitTemplate(),splitTemplateDirect(),splitTemplateDynamic("b"),splitCompare());
```

## prints {"mode":"copy"}: code

```
function splitLength() {
	const s = "a,b";
	return s.split(",").length;
}
function splitIndex() {
	const s = "a,b";
	return s.split(",")[1];
}
function splitLimit() {
	const s = "a,b";
	return s.split(",", 1)[0];
}
function splitIndexLength() {
	const s = "a,b";
	return s.split(",")[1].length;
}
function splitJoin() {
	const s = "a,b";
	return s.split(",").join("-");
}
function splitTemplate() {
	const s = `a,b`;
	return s.split(",")[1];
}
function splitTemplateDirect() {
	return `a,${"b"}`.split(",")[1];
}
function splitTemplateDynamic(x) {
	const s = `a,${x}`;
	return s.split(",")[1];
}
function splitCompare() {
	const s = "a,b";
	return s.split(",")[1] === "b";
}
console.log(
	splitLength(),
	splitIndex(),
	splitLimit(),
	splitIndexLength(),
	splitJoin(),
	splitTemplate(),
	splitTemplateDirect(),
	splitTemplateDynamic("b"),
	splitCompare()
);

```
