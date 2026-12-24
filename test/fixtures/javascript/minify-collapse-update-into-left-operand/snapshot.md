## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] ,[19,20] name[21,26] )[26,27] {[28,29] if[31,33] ([34,35] name[35,40] )[40,41] {[42,43] name[46,51] ++/--[51,53] ;[53,54] return[57,63] name[64,69] /[70,71] name[72,77] ;[77,78] }[80,81] }[82,83] function[84,92] name[93,97] ([97,98] name[98,103] ,[103,104] name[105,108] )[108,109] {[110,111] if[113,115] ([116,117] name[117,120] )[120,121] {[122,123] name[126,131] ++/--[131,133] ;[133,134] return[137,143] name[144,149] ?[150,151] string[152,158|153,157]="some" :[159,160] string[161,167|162,166]="none" ;[167,168] }[170,171] }[172,173] function[174,182] name[183,189] ([189,190] name[190,195] ,[195,196] name[197,205] )[205,206] {[207,208] if[210,212] ([213,214] name[214,222] )[222,223] {[224,225] name[228,233] ++/--[233,235] ;[235,236] return[239,245] name[246,251] ||[252,254] name[255,263] ;[263,264] }[266,267] }[268,269] function[270,278] name[279,283] ([283,284] name[284,289] ,[289,290] name[291,294] )[294,295] {[296,297] if[299,301] ([302,303] name[303,306] )[306,307] {[308,309] name[312,317] ++/--[317,319] ;[319,320] return[323,329] name[330,335] .[335,336] name[336,344] ([344,345] )[345,346] ;[346,347] }[349,350] }[351,352] function[353,361] name[362,368] ([368,369] name[369,374] ,[374,375] name[376,379] )[379,380] {[381,382] if[384,386] ([387,388] name[388,391] )[391,392] {[393,394] name[397,402] ++/--[402,404] ;[404,405] return[408,414] +/-[415,416] name[416,421] ;[421,422] }[424,425] }[426,427] function[428,436] name[437,443] ([443,444] name[444,449] ,[449,450] name[451,454] )[454,455] {[456,457] if[459,461] ([462,463] name[463,466] )[466,467] {[468,469] name[472,477] ++/--[477,479] ;[479,480] return[483,489] name[490,495] **[496,498] num[499,500] ;[500,501] }[503,504] }[505,506] function[507,515] name[516,520] ([520,521] name[521,526] ,[526,527] name[528,531] )[531,532] {[533,534] if[536,538] ([539,540] name[540,543] )[543,544] {[545,546] name[549,554] ++/--[554,556] ;[556,557] return[560,566] num[567,568] +/-[569,570] name[571,576] ;[576,577] }[579,580] }[581,582] name[583,590] .[590,591] name[591,594] ([594,595] name[595,599] ([599,600] num[600,601] ,[601,602] num[603,604] )[604,605] ,[605,606] name[607,611] ([611,612] +/-[612,613] num[613,614] ,[614,615] num[616,617] )[617,618] ,[618,619] name[620,626] ([626,627] num[627,628] ,[628,629] string[630,640|631,639]="fallback" )[640,641] ,[641,642] name[643,647] ([647,648] num[648,649] ,[649,650] num[651,652] )[652,653] )[653,654] ;[654,655] name[656,663] .[663,664] name[664,667] ([667,668] name[668,674] ([674,675] num[675,676] ,[676,677] num[678,679] )[679,680] ,[680,681] name[682,688] ([688,689] num[689,690] ,[690,691] num[692,693] )[693,694] ,[694,695] name[696,700] ([700,701] num[701,702] ,[702,703] num[704,705] )[705,706] )[706,707] ;[707,708] end=709
```

## parses: tree

```
Program[0,709] sourceType="module"
  body[0]: FunctionDeclaration[0,83]
    id: Identifier[9,13] name="half"
    params[0]: Identifier[14,19] name="count"
    params[1]: Identifier[21,26] name="scale"
    body: BlockStatement[28,83]
      body: IfStatement[31,81]
        test: Identifier[35,40] name="scale"
        consequent: BlockStatement[42,81]
          body[0]: ExpressionStatement[46,54]
            expression: UpdateExpression[46,53] operator="++"
              argument: Identifier[46,51] name="count"
          body[1]: ReturnStatement[57,78]
            argument: BinaryExpression[64,77] operator="/"
              left: Identifier[64,69] name="count"
              right: Identifier[72,77] name="scale"
  body[1]: FunctionDeclaration[84,173]
    id: Identifier[93,97] name="pick"
    params[0]: Identifier[98,103] name="count"
    params[1]: Identifier[105,108] name="any"
    body: BlockStatement[110,173]
      body: IfStatement[113,171]
        test: Identifier[117,120] name="any"
        consequent: BlockStatement[122,171]
          body[0]: ExpressionStatement[126,134]
            expression: UpdateExpression[126,133] operator="++"
              argument: Identifier[126,131] name="count"
          body[1]: ReturnStatement[137,168]
            argument: ConditionalExpression[144,167]
              test: Identifier[144,149] name="count"
              consequent: Literal[152,158] value="some" raw="\"some\""
              alternate: Literal[161,167] value="none" raw="\"none\""
  body[2]: FunctionDeclaration[174,269]
    id: Identifier[183,189] name="either"
    params[0]: Identifier[190,195] name="count"
    params[1]: Identifier[197,205] name="fallback"
    body: BlockStatement[207,269]
      body: IfStatement[210,267]
        test: Identifier[214,222] name="fallback"
        consequent: BlockStatement[224,267]
          body[0]: ExpressionStatement[228,236]
            expression: UpdateExpression[228,235] operator="--"
              argument: Identifier[228,233] name="count"
          body[1]: ReturnStatement[239,264]
            argument: LogicalExpression[246,263] operator="||"
              left: Identifier[246,251] name="count"
              right: Identifier[255,263] name="fallback"
  body[3]: FunctionDeclaration[270,352]
    id: Identifier[279,283] name="text"
    params[0]: Identifier[284,289] name="count"
    params[1]: Identifier[291,294] name="any"
    body: BlockStatement[296,352]
      body: IfStatement[299,350]
        test: Identifier[303,306] name="any"
        consequent: BlockStatement[308,350]
          body[0]: ExpressionStatement[312,320]
            expression: UpdateExpression[312,319] operator="++"
              argument: Identifier[312,317] name="count"
          body[1]: ReturnStatement[323,347]
            argument: CallExpression[330,346]
              callee: MemberExpression[330,344]
                object: Identifier[330,335] name="count"
                property: Identifier[336,344] name="toString"
  body[4]: FunctionDeclaration[353,427]
    id: Identifier[362,368] name="negate"
    params[0]: Identifier[369,374] name="count"
    params[1]: Identifier[376,379] name="any"
    body: BlockStatement[381,427]
      body: IfStatement[384,425]
        test: Identifier[388,391] name="any"
        consequent: BlockStatement[393,425]
          body[0]: ExpressionStatement[397,405]
            expression: UpdateExpression[397,404] operator="--"
              argument: Identifier[397,402] name="count"
          body[1]: ReturnStatement[408,422]
            argument: UnaryExpression[415,421] prefix operator="-"
              argument: Identifier[416,421] name="count"
  body[5]: FunctionDeclaration[428,506]
    id: Identifier[437,443] name="square"
    params[0]: Identifier[444,449] name="count"
    params[1]: Identifier[451,454] name="any"
    body: BlockStatement[456,506]
      body: IfStatement[459,504]
        test: Identifier[463,466] name="any"
        consequent: BlockStatement[468,504]
          body[0]: ExpressionStatement[472,480]
            expression: UpdateExpression[472,479] operator="++"
              argument: Identifier[472,477] name="count"
          body[1]: ReturnStatement[483,501]
            argument: BinaryExpression[490,500] operator="**"
              left: Identifier[490,495] name="count"
              right: Literal[499,500] value=2 raw="2"
  body[6]: FunctionDeclaration[507,582]
    id: Identifier[516,520] name="plus"
    params[0]: Identifier[521,526] name="count"
    params[1]: Identifier[528,531] name="any"
    body: BlockStatement[533,582]
      body: IfStatement[536,580]
        test: Identifier[540,543] name="any"
        consequent: BlockStatement[545,580]
          body[0]: ExpressionStatement[549,557]
            expression: UpdateExpression[549,556] operator="++"
              argument: Identifier[549,554] name="count"
          body[1]: ReturnStatement[560,577]
            argument: BinaryExpression[567,576] operator="+"
              left: Literal[567,568] value=1 raw="1"
              right: Identifier[571,576] name="count"
  body[7]: ExpressionStatement[583,655]
    expression: CallExpression[583,654]
      callee: MemberExpression[583,594]
        object: Identifier[583,590] name="console"
        property: Identifier[591,594] name="log"
      arguments[0]: CallExpression[595,605]
        callee: Identifier[595,599] name="half"
        arguments[0]: Literal[600,601] value=1 raw="1"
        arguments[1]: Literal[603,604] value=2 raw="2"
      arguments[1]: CallExpression[607,618]
        callee: Identifier[607,611] name="pick"
        arguments[0]: UnaryExpression[612,614] prefix operator="-"
          argument: Literal[613,614] value=1 raw="1"
        arguments[1]: Literal[616,617] value=1 raw="1"
      arguments[2]: CallExpression[620,641]
        callee: Identifier[620,626] name="either"
        arguments[0]: Literal[627,628] value=1 raw="1"
        arguments[1]: Literal[630,640] value="fallback" raw="\"fallback\""
      arguments[3]: CallExpression[643,653]
        callee: Identifier[643,647] name="text"
        arguments[0]: Literal[648,649] value=1 raw="1"
        arguments[1]: Literal[651,652] value=1 raw="1"
  body[8]: ExpressionStatement[656,708]
    expression: CallExpression[656,707]
      callee: MemberExpression[656,667]
        object: Identifier[656,663] name="console"
        property: Identifier[664,667] name="log"
      arguments[0]: CallExpression[668,680]
        callee: Identifier[668,674] name="negate"
        arguments[0]: Literal[675,676] value=1 raw="1"
        arguments[1]: Literal[678,679] value=1 raw="1"
      arguments[1]: CallExpression[682,694]
        callee: Identifier[682,688] name="square"
        arguments[0]: Literal[689,690] value=1 raw="1"
        arguments[1]: Literal[692,693] value=1 raw="1"
      arguments[2]: CallExpression[696,706]
        callee: Identifier[696,700] name="plus"
        arguments[0]: Literal[701,702] value=1 raw="1"
        arguments[1]: Literal[704,705] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function half(count, scale) {
  if (scale) {
    count++;
    return count / scale;
  }
}
function pick(count, any) {
  if (any) {
    count++;
    return count ? "some" : "none";
  }
}
function either(count, fallback) {
  if (fallback) {
    count--;
    return count || fallback;
  }
}
function text(count, any) {
  if (any) {
    count++;
    return count.toString();
  }
}
function negate(count, any) {
  if (any) {
    count--;
    return -count;
  }
}
function square(count, any) {
  if (any) {
    count++;
    return count ** 2;
  }
}
function plus(count, any) {
  if (any) {
    count++;
    return 1 + count;
  }
}
console.log(half(1, 2), pick(-1, 1), either(1, "fallback"), text(1, 1));
console.log(negate(1, 1), square(1, 1), plus(1, 1));
```

## prints {"mode":"minify"}: code

```
function half(count,scale){if(scale){count++;return count/scale}}function pick(count,any){if(any){count++;return count?"some":"none"}}function either(count,fallback){if(fallback){count--;return count||fallback}}function text(count,any){if(any){count++;return count.toString()}}function negate(count,any){if(any){count--;return-count}}function square(count,any){if(any){count++;return count**2}}function plus(count,any){if(any){count++;return 1+count}}console.log(half(1,2),pick(-1,1),either(1,"fallback"),text(1,1));console.log(negate(1,1),square(1,1),plus(1,1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function half(count,scale){if(scale)return++count/scale}function pick(count,any){if(any)return++count?"some":"none"}function either(count,fallback){if(fallback)return--count||fallback}function text(count,any){if(any)return count++,count.toString()}function negate(count,any){if(any)return count--,-count}function square(count,any){if(any)return count++,count**2}function plus(count,any){if(any)return count++,1+count}console.log(half(1,2),pick(-1,1),either(1,"fallback"),text(1,1)),console.log(negate(1,1),square(1,1),plus(1,1));
```

## prints {"mode":"copy"}: code

```
function half(count, scale) {
	if (scale) {
		count++;
		return count / scale;
	}
}
function pick(count, any) {
	if (any) {
		count++;
		return count ? "some" : "none";
	}
}
function either(count, fallback) {
	if (fallback) {
		count--;
		return count || fallback;
	}
}
function text(count, any) {
	if (any) {
		count++;
		return count.toString();
	}
}
function negate(count, any) {
	if (any) {
		count--;
		return -count;
	}
}
function square(count, any) {
	if (any) {
		count++;
		return count ** 2;
	}
}
function plus(count, any) {
	if (any) {
		count++;
		return 1 + count;
	}
}
console.log(half(1, 2), pick(-1, 1), either(1, "fallback"), text(1, 1));
console.log(negate(1, 1), square(1, 1), plus(1, 1));

```
