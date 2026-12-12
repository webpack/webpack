## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,19] =[20,21] {[22,23] name[25,32] :[32,33] function[34,42] ([43,44] )[44,45] {[46,47] name[50,53] .[53,54] name[54,58] ([58,59] string[59,62|60,61]="v" )[62,63] ;[63,64] return[67,73] num[74,75] ;[75,76] }[78,79] }[80,81] ;[81,82] var[83,86] name[87,88] =[89,90] num[91,101]=4294967283 ;[101,102] var[103,106] name[107,110] =[111,112] name[113,119] ([119,120] num[120,121] )[121,122] ;[122,123] function[124,132] name[133,134] ([134,135] name[135,136] )[136,137] {[138,139] try[141,144] {[145,146] name[149,156] .[156,157] name[157,160] ([160,161] name[161,162] ([162,163] )[163,164] )[164,165] ;[165,166] }[168,169] catch[170,175] ([176,177] name[177,178] )[178,179] {[180,181] name[184,191] .[191,192] name[192,195] ([195,196] name[196,197] .[197,198] name[198,202] )[202,203] ;[203,204] }[206,207] }[208,209] name[210,211] ([211,212] function[212,220] ([221,222] )[222,223] {[224,225] return[227,233] [[234,235] name[235,236] &[237,238] num[239,240] |[241,242] num[243,244] ,[244,245] num[246,247] |[248,249] name[250,251] &[252,253] num[254,255] ,[255,256] name[257,258] <</>>/>>>[259,261] num[262,263] ^[264,265] num[266,267] ,[267,268] num[269,270] ^[271,272] name[273,274] <</>>/>>>[275,277] num[278,279] ,[279,280] ([281,282] name[282,283] ^[284,285] num[286,287] )[287,288] |[289,290] num[291,292] ][292,293] ;[293,294] }[295,296] )[296,297] ;[297,298] name[299,300] ([300,301] function[301,309] ([310,311] )[311,312] {[313,314] return[316,322] [[323,324] ([324,325] name[325,326] &[327,328] num[329,330] |[331,332] num[333,334] )[334,335] |[336,337] num[338,339] ,[339,340] num[341,342] |[343,344] ([345,346] num[346,347] |[348,349] name[350,351] <</>>/>>>[352,354] num[355,356] )[356,357] ,[357,358] ([359,360] ([360,361] name[361,362] &[363,364] num[365,366] )[366,367] ^[368,369] num[370,371] )[371,372] ^[373,374] num[375,376] ,[376,377] ([378,379] name[379,380] &[381,382] num[383,384] |[385,386] num[387,388] )[388,389] |[390,391] num[392,393] ][393,394] ;[394,395] }[396,397] )[397,398] ;[398,399] name[400,401] ([401,402] function[402,410] ([411,412] )[412,413] {[414,415] return[417,423] [[424,425] ([425,426] name[426,427] <</>>/>>>[428,431] num[432,433] )[433,434] |[435,436] num[437,438] ,[438,439] ([440,441] name[441,442] <</>>/>>>[443,446] num[447,448] |[449,450] num[451,452] )[452,453] |[454,455] num[456,457] ,[457,458] ([459,460] name[460,461] |[462,463] num[464,465] )[465,466] |[467,468] num[469,470] ,[470,471] num[472,473] ^[474,475] ([476,477] name[477,478] |[479,480] num[481,482] )[482,483] ][483,484] ;[484,485] }[486,487] )[487,488] ;[488,489] name[490,491] ([491,492] function[492,500] ([501,502] )[502,503] {[504,505] return[507,513] [[514,515] ([515,516] name[516,517] &[518,519] num[520,521] |[522,523] num[524,525] )[525,526] &[527,528] num[529,530] ,[530,531] ([532,533] name[533,534] &[535,536] num[537,538] |[539,540] num[541,542] )[542,543] *[544,545] num[546,547] ,[547,548] +/-[549,550] ([550,551] name[551,552] &[553,554] num[555,556] |[557,558] num[559,560] )[560,561] ,[561,562] ([563,564] name[564,565] &[566,567] num[568,569] |[570,571] num[572,573] )[573,574] in[575,577] [[578,579] num[579,580] ][580,581] ,[581,582] name[583,584] &[585,586] num[587,588] &[589,590] num[591,592] ,[592,593] ([594,595] name[595,596] &[597,598] num[599,600] |[601,602] num[603,604] |[605,606] num[607,608] )[608,609] &[610,611] num[612,613] ][613,614] ;[614,615] }[616,617] )[617,618] ;[618,619] name[620,621] ([621,622] function[622,630] ([631,632] )[632,633] {[634,635] return[637,643] name[644,647] &[648,649] name[650,656] ([656,657] num[657,658] )[658,659] |[660,661] num[662,663] ;[663,664] }[665,666] )[666,667] ;[667,668] name[669,670] ([670,671] function[671,679] ([680,681] )[681,682] {[683,684] return[686,692] name[693,696] .[696,697] name[697,701] ([701,702] string[702,704|703,703]="" )[704,705] ;[705,706] }[707,708] )[708,709] ;[709,710] end=711
```

## parses: tree

```
Program[0,711] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,82] kind="var"
    declarations: VariableDeclarator[18,81]
      id: Identifier[18,19] name="v"
      init: ObjectExpression[22,81]
        properties: Property[25,79] kind="init"
          key: Identifier[25,32] name="valueOf"
          value: FunctionExpression[34,79]
            body: BlockStatement[46,79]
              body[0]: ExpressionStatement[50,64]
                expression: CallExpression[50,63]
                  callee: MemberExpression[50,58]
                    object: Identifier[50,53] name="log"
                    property: Identifier[54,58] name="push"
                  arguments: Literal[59,62] value="v" raw="\"v\""
              body[1]: ReturnStatement[67,76]
                argument: Literal[74,75] value=6 raw="6"
  body[2]: VariableDeclaration[83,102] kind="var"
    declarations: VariableDeclarator[87,101]
      id: Identifier[87,88] name="x"
      init: Literal[91,101] value=4294967283 raw="0xfffffff3"
  body[3]: VariableDeclaration[103,123] kind="var"
    declarations: VariableDeclarator[107,122]
      id: Identifier[107,110] name="big"
      init: CallExpression[113,122]
        callee: Identifier[113,119] name="BigInt"
        arguments: Literal[120,121] value=5 raw="5"
  body[4]: FunctionDeclaration[124,209]
    id: Identifier[133,134] name="t"
    params: Identifier[135,136] name="f"
    body: BlockStatement[138,209]
      body: TryStatement[141,207]
        block: BlockStatement[145,169]
          body: ExpressionStatement[149,166]
            expression: CallExpression[149,165]
              callee: MemberExpression[149,160]
                object: Identifier[149,156] name="console"
                property: Identifier[157,160] name="log"
              arguments: CallExpression[161,164]
                callee: Identifier[161,162] name="f"
        handler: CatchClause[170,207]
          param: Identifier[177,178] name="e"
          body: BlockStatement[180,207]
            body: ExpressionStatement[184,204]
              expression: CallExpression[184,203]
                callee: MemberExpression[184,195]
                  object: Identifier[184,191] name="console"
                  property: Identifier[192,195] name="log"
                arguments: MemberExpression[196,202]
                  object: Identifier[196,197] name="e"
                  property: Identifier[198,202] name="name"
  body[5]: ExpressionStatement[210,298]
    expression: CallExpression[210,297]
      callee: Identifier[210,211] name="t"
      arguments: FunctionExpression[212,296]
        body: BlockStatement[224,296]
          body: ReturnStatement[227,294]
            argument: ArrayExpression[234,293]
              elements[0]: BinaryExpression[235,244] operator="|"
                left: BinaryExpression[235,240] operator="&"
                  left: Identifier[235,236] name="v"
                  right: Literal[239,240] value=5 raw="5"
                right: Literal[243,244] value=0 raw="0"
              elements[1]: BinaryExpression[246,255] operator="|"
                left: Literal[246,247] value=0 raw="0"
                right: BinaryExpression[250,255] operator="&"
                  left: Identifier[250,251] name="v"
                  right: Literal[254,255] value=3 raw="3"
              elements[2]: BinaryExpression[257,267] operator="^"
                left: BinaryExpression[257,263] operator="<<"
                  left: Identifier[257,258] name="v"
                  right: Literal[262,263] value=1 raw="1"
                right: Literal[266,267] value=0 raw="0"
              elements[3]: BinaryExpression[269,279] operator="^"
                left: Literal[269,270] value=0 raw="0"
                right: BinaryExpression[273,279] operator=">>"
                  left: Identifier[273,274] name="v"
                  right: Literal[278,279] value=1 raw="1"
              elements[4]: BinaryExpression[281,292] operator="|"
                left: BinaryExpression[282,287] operator="^"
                  left: Identifier[282,283] name="v"
                  right: Literal[286,287] value=1 raw="1"
                right: Literal[291,292] value=0 raw="0"
  body[6]: ExpressionStatement[299,399]
    expression: CallExpression[299,398]
      callee: Identifier[299,300] name="t"
      arguments: FunctionExpression[301,397]
        body: BlockStatement[313,397]
          body: ReturnStatement[316,395]
            argument: ArrayExpression[323,394]
              elements[0]: BinaryExpression[324,339] operator="|"
                left: BinaryExpression[325,334] operator="|"
                  left: BinaryExpression[325,330] operator="&"
                    left: Identifier[325,326] name="x"
                    right: Literal[329,330] value=7 raw="7"
                  right: Literal[333,334] value=0 raw="0"
                right: Literal[338,339] value=0 raw="0"
              elements[1]: BinaryExpression[341,357] operator="|"
                left: Literal[341,342] value=0 raw="0"
                right: BinaryExpression[346,356] operator="|"
                  left: Literal[346,347] value=0 raw="0"
                  right: BinaryExpression[350,356] operator="<<"
                    left: Identifier[350,351] name="x"
                    right: Literal[355,356] value=2 raw="2"
              elements[2]: BinaryExpression[359,376] operator="^"
                left: BinaryExpression[360,371] operator="^"
                  left: BinaryExpression[361,366] operator="&"
                    left: Identifier[361,362] name="x"
                    right: Literal[365,366] value=7 raw="7"
                  right: Literal[370,371] value=5 raw="5"
                right: Literal[375,376] value=5 raw="5"
              elements[3]: BinaryExpression[378,393] operator="|"
                left: BinaryExpression[379,388] operator="|"
                  left: BinaryExpression[379,384] operator="&"
                    left: Identifier[379,380] name="x"
                    right: Literal[383,384] value=1 raw="1"
                  right: Literal[387,388] value=1 raw="1"
                right: Literal[392,393] value=0 raw="0"
  body[7]: ExpressionStatement[400,489]
    expression: CallExpression[400,488]
      callee: Identifier[400,401] name="t"
      arguments: FunctionExpression[402,487]
        body: BlockStatement[414,487]
          body: ReturnStatement[417,485]
            argument: ArrayExpression[424,484]
              elements[0]: BinaryExpression[425,438] operator="|"
                left: BinaryExpression[426,433] operator=">>>"
                  left: Identifier[426,427] name="x"
                  right: Literal[432,433] value=1 raw="1"
                right: Literal[437,438] value=0 raw="0"
              elements[1]: BinaryExpression[440,457] operator="|"
                left: BinaryExpression[441,452] operator="|"
                  left: BinaryExpression[441,448] operator=">>>"
                    left: Identifier[441,442] name="x"
                    right: Literal[447,448] value=1 raw="1"
                  right: Literal[451,452] value=0 raw="0"
                right: Literal[456,457] value=0 raw="0"
              elements[2]: BinaryExpression[459,470] operator="|"
                left: BinaryExpression[460,465] operator="|"
                  left: Identifier[460,461] name="x"
                  right: Literal[464,465] value=1 raw="1"
                right: Literal[469,470] value=0 raw="0"
              elements[3]: BinaryExpression[472,483] operator="^"
                left: Literal[472,473] value=0 raw="0"
                right: BinaryExpression[477,482] operator="|"
                  left: Identifier[477,478] name="x"
                  right: Literal[481,482] value=1 raw="1"
  body[8]: ExpressionStatement[490,619]
    expression: CallExpression[490,618]
      callee: Identifier[490,491] name="t"
      arguments: FunctionExpression[492,617]
        body: BlockStatement[504,617]
          body: ReturnStatement[507,615]
            argument: ArrayExpression[514,614]
              elements[0]: BinaryExpression[515,530] operator="&"
                left: BinaryExpression[516,525] operator="|"
                  left: BinaryExpression[516,521] operator="&"
                    left: Identifier[516,517] name="x"
                    right: Literal[520,521] value=1 raw="1"
                  right: Literal[524,525] value=0 raw="0"
                right: Literal[529,530] value=3 raw="3"
              elements[1]: BinaryExpression[532,547] operator="*"
                left: BinaryExpression[533,542] operator="|"
                  left: BinaryExpression[533,538] operator="&"
                    left: Identifier[533,534] name="x"
                    right: Literal[537,538] value=1 raw="1"
                  right: Literal[541,542] value=0 raw="0"
                right: Literal[546,547] value=2 raw="2"
              elements[2]: UnaryExpression[549,561] prefix operator="-"
                argument: BinaryExpression[551,560] operator="|"
                  left: BinaryExpression[551,556] operator="&"
                    left: Identifier[551,552] name="x"
                    right: Literal[555,556] value=1 raw="1"
                  right: Literal[559,560] value=0 raw="0"
              elements[3]: BinaryExpression[563,581] operator="in"
                left: BinaryExpression[564,573] operator="|"
                  left: BinaryExpression[564,569] operator="&"
                    left: Identifier[564,565] name="x"
                    right: Literal[568,569] value=1 raw="1"
                  right: Literal[572,573] value=0 raw="0"
                right: ArrayExpression[578,581]
                  elements: Literal[579,580] value=1 raw="1"
              elements[4]: BinaryExpression[583,592] operator="&"
                left: BinaryExpression[583,588] operator="&"
                  left: Identifier[583,584] name="x"
                  right: Literal[587,588] value=1 raw="1"
                right: Literal[591,592] value=2 raw="2"
              elements[5]: BinaryExpression[594,613] operator="&"
                left: BinaryExpression[595,608] operator="|"
                  left: BinaryExpression[595,604] operator="|"
                    left: BinaryExpression[595,600] operator="&"
                      left: Identifier[595,596] name="x"
                      right: Literal[599,600] value=7 raw="7"
                    right: Literal[603,604] value=0 raw="0"
                  right: Literal[607,608] value=0 raw="0"
                right: Literal[612,613] value=3 raw="3"
  body[9]: ExpressionStatement[620,668]
    expression: CallExpression[620,667]
      callee: Identifier[620,621] name="t"
      arguments: FunctionExpression[622,666]
        body: BlockStatement[634,666]
          body: ReturnStatement[637,664]
            argument: BinaryExpression[644,663] operator="|"
              left: BinaryExpression[644,659] operator="&"
                left: Identifier[644,647] name="big"
                right: CallExpression[650,659]
                  callee: Identifier[650,656] name="BigInt"
                  arguments: Literal[657,658] value=1 raw="1"
              right: Literal[662,663] value=0 raw="0"
  body[10]: ExpressionStatement[669,710]
    expression: CallExpression[669,709]
      callee: Identifier[669,670] name="t"
      arguments: FunctionExpression[671,708]
        body: BlockStatement[683,708]
          body: ReturnStatement[686,706]
            argument: CallExpression[693,705]
              callee: MemberExpression[693,701]
                object: Identifier[693,696] name="log"
                property: Identifier[697,701] name="join"
              arguments: Literal[702,704] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
var v =
  {
    valueOf: function() {
      log.push("v");
      return 6;
    }
  };
var x = 4294967283;
var big = BigInt(5);
function t(f) {
  try {
    console.log(f());
  } catch (e) {
    console.log(e.name);
  }
}
t(
  function() {
    return [v & 5 | 0, 0 | v & 3, v << 1 ^ 0, 0 ^ v >> 1, v ^ 1 | 0];
  }
);
t(
  function() {
    return [x & 7 | 0 | 0, 0 | (0 | x << 2), x & 7 ^ 5 ^ 5, x & 1 | 1 | 0];
  }
);
t(
  function() {
    return [x >>> 1 | 0, x >>> 1 | 0 | 0, x | 1 | 0, 0 ^ (x | 1)];
  }
);
t(
  function() {
    return [
      (x & 1 | 0) & 3,
      (x & 1 | 0) * 2,
      -(x & 1 | 0),
      (x & 1 | 0) in [1],
      x & 1 & 2,
      (x & 7 | 0 | 0) & 3
    ];
  }
);
t(
  function() {
    return big & BigInt(1) | 0;
  }
);
t(
  function() {
    return log.join("");
  }
);
```

## prints {"mode":"minify"}: code

```
var log=[];var v={valueOf:function(){log.push("v");return 6}};var x=4294967283;var big=BigInt(5);function t(f){try{console.log(f())}catch(e){console.log(e.name)}}t(function(){return[v&5|0,0|v&3,v<<1^0,0^v>>1,v^1|0]});t(function(){return[x&7|0|0,0|(0|x<<2),x&7^5^5,x&1|1|0]});t(function(){return[x>>>1|0,x>>>1|0|0,x|1|0,0^(x|1)]});t(function(){return[(x&1|0)&3,(x&1|0)*2,-(x&1|0),(x&1|0)in[1],x&1&2,(x&7|0|0)&3]});t(function(){return big&BigInt(1)|0});t(function(){return log.join("")});
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[],v={valueOf:function(){return log.push("v"),6}},x=4294967283,big=BigInt(5);function t(f){try{console.log(f())}catch(e){console.log(e.name)}}t(function(){return[v&5,v&3,v<<1,v>>1,v^1]}),t(function(){return[3,-52,3,1]}),t(function(){return[x>>>1|0,x>>>1|0|0,-13,-13]}),t(function(){return[1,2,-1,1 in[1],0,3]}),t(function(){return big&BigInt(1)|0}),t(function(){return log.join("")});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],v={valueOf:function(){return log.push("v"),6}},x=4294967283,big=BigInt(5);function t(f){try{console.log(f())}catch(e){console.log(e.name)}}t(function(){return[v&5,v&3,v<<1,v>>1,v^1]}),t(function(){return[x&7,x<<2,x&7,x&1|1]}),t(function(){return[x>>>1|0,x>>>1|0,x|1,x|1]}),t(function(){return[(x&1)&3,(x&1)*2,-(x&1),(x&1)in[1],x&0,(x&7|0)&3]}),t(function(){return big&BigInt(1)|0}),t(function(){return log.join("")});
```

## prints {"mode":"copy"}: code

```
var log = [];
var v = {
	valueOf: function () {
		log.push("v");
		return 6;
	}
};
var x = 0xfffffff3;
var big = BigInt(5);
function t(f) {
	try {
		console.log(f());
	} catch (e) {
		console.log(e.name);
	}
}
t(function () {
	return [v & 5 | 0, 0 | v & 3, v << 1 ^ 0, 0 ^ v >> 1, (v ^ 1) | 0];
});
t(function () {
	return [(x & 7 | 0) | 0, 0 | (0 | x << 2), ((x & 7) ^ 5) ^ 5, (x & 1 | 1) | 0];
});
t(function () {
	return [(x >>> 1) | 0, (x >>> 1 | 0) | 0, (x | 1) | 0, 0 ^ (x | 1)];
});
t(function () {
	return [(x & 1 | 0) & 3, (x & 1 | 0) * 2, -(x & 1 | 0), (x & 1 | 0) in [1], x & 1 & 2, (x & 7 | 0 | 0) & 3];
});
t(function () {
	return big & BigInt(1) | 0;
});
t(function () {
	return log.join("");
});

```
