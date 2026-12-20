## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ,[9,10] name[12,13] =[14,15] num[16,17] ;[17,18] if[19,21] ([22,23] num[23,24] )[24,25] {[26,27] var[29,32] name[33,34] =[35,36] num[37,38] ,[38,39] [[42,43] name[43,44] ,[44,45] name[46,47] ,[47,48] name[49,50] =[51,52] name[53,58] ][58,59] =[60,61] [[62,63] num[63,64] ,[64,65] num[66,67] ,[67,68] num[69,70] ][70,71] ,[71,72] name[75,76] =[77,78] num[79,80] ;[80,81] }[82,83] var[84,87] name[88,93] =[94,95] num[96,97] ;[97,98] name[99,106] .[106,107] name[107,110] ([110,111] name[111,112] ,[112,113] name[114,115] ,[115,116] name[117,118] ,[118,119] name[120,121] ,[121,122] name[123,124] ,[124,125] name[126,131] )[131,132] ;[132,133] function[134,142] name[143,147] ([147,148] )[148,149] {[150,151] if[153,155] ([156,157] false[157,162] )[162,163] {[164,165] var[168,171] [[172,173] name[173,174] ,[174,175] ...[176,179] name[179,180] ][180,181] =[182,183] [[184,185] num[185,186] ,[186,187] num[188,189] ][189,190] ;[190,191] }[193,194] return[196,202] [[203,204] name[204,205] ,[205,206] name[207,208] ][208,209] ;[209,210] }[211,212] function[213,221] name[222,230] ([230,231] )[231,232] {[233,234] if[236,238] ([239,240] num[240,241] )[241,242] {[243,244] var[247,250] [[251,252] name[252,253] ][253,254] =[255,256] [[257,258] num[258,259] ][259,260] ;[260,261] }[263,264] name[266,267] =[268,269] num[270,271] ;[271,272] return[274,280] name[281,282] ;[282,283] }[284,285] function[286,294] name[295,300] ([300,301] )[301,302] {[303,304] if[306,308] ([309,310] !/~[310,311] num[311,312] )[312,313] {[314,315] var[318,321] [[322,323] name[323,324] ][324,325] =[326,327] [[328,329] num[329,330] ][330,331] ;[331,332] }[334,335] return[337,343] typeof[344,350] name[351,352] ;[352,353] }[354,355] name[356,363] .[363,364] name[364,367] ([367,368] name[368,372] ([372,373] )[373,374] ,[374,375] name[376,384] ([384,385] )[385,386] ,[386,387] name[388,393] ([393,394] )[394,395] )[395,396] ;[396,397] if[398,400] ([401,402] num[402,403] )[403,404] {[405,406] var[408,411] {[412,413] name[416,417] =[418,419] num[420,421] ,[421,422] name[425,426] :[426,427] [[428,429] name[429,430] ,[430,431] ,[432,433] {[434,435] name[436,437] ,[437,438] name[439,440] :[440,441] name[442,443] =[444,445] num[446,447] }[448,449] ][449,450] =[451,452] [[453,454] num[454,455] ,[455,456] num[457,458] ,[458,459] {[460,461] name[462,463] :[463,464] num[465,466] }[467,468] ][468,469] }[471,472] =[473,474] {[475,476] }[476,477] ;[477,478] }[479,480] name[481,488] .[488,489] name[489,492] ([492,493] name[493,494] ,[494,495] name[496,497] ,[497,498] name[499,500] ,[500,501] name[502,503] )[503,504] ;[504,505] if[506,508] ([509,510] num[510,511] )[511,512] {[513,514] var[516,519] {[520,521] name[522,527] }[528,529] =[530,531] {[532,533] name[534,539] :[539,540] num[541,542] }[543,544] ;[544,545] }[546,547] name[548,555] .[555,556] name[556,559] ([559,560] name[560,564] .[564,565] name[565,574] ([574,575] {[575,576] name[577,582] }[583,584] )[584,585] ,[585,586] name[587,592] )[592,593] ;[593,594] end=595
```

## parses: tree

```
Program[0,595] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="b"
      init: Literal[8,9] value=7 raw="7"
    declarations[1]: VariableDeclarator[12,17]
      id: Identifier[12,13] name="y"
      init: Literal[16,17] value=8 raw="8"
  body[1]: IfStatement[19,83]
    test: Literal[23,24] value=0 raw="0"
    consequent: BlockStatement[26,83]
      body: VariableDeclaration[29,81] kind="var"
        declarations[0]: VariableDeclarator[33,38]
          id: Identifier[33,34] name="a"
          init: Literal[37,38] value=1 raw="1"
        declarations[1]: VariableDeclarator[42,71]
          id: ArrayPattern[42,59]
            elements[0]: Identifier[43,44] name="x"
            elements[1]: Identifier[46,47] name="y"
            elements[2]: AssignmentPattern[49,58]
              left: Identifier[49,50] name="z"
              right: Identifier[53,58] name="later"
          init: ArrayExpression[62,71]
            elements[0]: Literal[63,64] value=2 raw="2"
            elements[1]: Literal[66,67] value=3 raw="3"
            elements[2]: Literal[69,70] value=4 raw="4"
        declarations[2]: VariableDeclarator[75,80]
          id: Identifier[75,76] name="b"
          init: Literal[79,80] value=5 raw="5"
  body[2]: VariableDeclaration[84,98] kind="var"
    declarations: VariableDeclarator[88,97]
      id: Identifier[88,93] name="later"
      init: Literal[96,97] value=9 raw="9"
  body[3]: ExpressionStatement[99,133]
    expression: CallExpression[99,132]
      callee: MemberExpression[99,110]
        object: Identifier[99,106] name="console"
        property: Identifier[107,110] name="log"
      arguments[0]: Identifier[111,112] name="a"
      arguments[1]: Identifier[114,115] name="x"
      arguments[2]: Identifier[117,118] name="y"
      arguments[3]: Identifier[120,121] name="z"
      arguments[4]: Identifier[123,124] name="b"
      arguments[5]: Identifier[126,131] name="later"
  body[4]: FunctionDeclaration[134,212]
    id: Identifier[143,147] name="rest"
    body: BlockStatement[150,212]
      body[0]: IfStatement[153,194]
        test: Literal[157,162] value=false raw="false"
        consequent: BlockStatement[164,194]
          body: VariableDeclaration[168,191] kind="var"
            declarations: VariableDeclarator[172,190]
              id: ArrayPattern[172,181]
                elements[0]: Identifier[173,174] name="m"
                elements[1]: RestElement[176,180]
                  argument: Identifier[179,180] name="n"
              init: ArrayExpression[184,190]
                elements[0]: Literal[185,186] value=1 raw="1"
                elements[1]: Literal[188,189] value=2 raw="2"
      body[1]: ReturnStatement[196,210]
        argument: ArrayExpression[203,209]
          elements[0]: Identifier[204,205] name="m"
          elements[1]: Identifier[207,208] name="n"
  body[5]: FunctionDeclaration[213,285]
    id: Identifier[222,230] name="setLater"
    body: BlockStatement[233,285]
      body[0]: IfStatement[236,264]
        test: Literal[240,241] value=0 raw="0"
        consequent: BlockStatement[243,264]
          body: VariableDeclaration[247,261] kind="var"
            declarations: VariableDeclarator[251,260]
              id: ArrayPattern[251,254]
                elements: Identifier[252,253] name="k"
              init: ArrayExpression[257,260]
                elements: Literal[258,259] value=1 raw="1"
      body[1]: ExpressionStatement[266,272]
        expression: AssignmentExpression[266,271] operator="="
          left: Identifier[266,267] name="k"
          right: Literal[270,271] value=5 raw="5"
      body[2]: ReturnStatement[274,283]
        argument: Identifier[281,282] name="k"
  body[6]: FunctionDeclaration[286,355]
    id: Identifier[295,300] name="typed"
    body: BlockStatement[303,355]
      body[0]: IfStatement[306,335]
        test: UnaryExpression[310,312] prefix operator="!"
          argument: Literal[311,312] value=1 raw="1"
        consequent: BlockStatement[314,335]
          body: VariableDeclaration[318,332] kind="var"
            declarations: VariableDeclarator[322,331]
              id: ArrayPattern[322,325]
                elements: Identifier[323,324] name="t"
              init: ArrayExpression[328,331]
                elements: Literal[329,330] value=1 raw="1"
      body[1]: ReturnStatement[337,353]
        argument: UnaryExpression[344,352] prefix operator="typeof"
          argument: Identifier[351,352] name="t"
  body[7]: ExpressionStatement[356,397]
    expression: CallExpression[356,396]
      callee: MemberExpression[356,367]
        object: Identifier[356,363] name="console"
        property: Identifier[364,367] name="log"
      arguments[0]: CallExpression[368,374]
        callee: Identifier[368,372] name="rest"
      arguments[1]: CallExpression[376,386]
        callee: Identifier[376,384] name="setLater"
      arguments[2]: CallExpression[388,395]
        callee: Identifier[388,393] name="typed"
  body[8]: IfStatement[398,480]
    test: Literal[402,403] value=0 raw="0"
    consequent: BlockStatement[405,480]
      body: VariableDeclaration[408,478] kind="var"
        declarations: VariableDeclarator[412,477]
          id: ObjectPattern[412,472]
            properties[0]: Property[416,421] shorthand kind="init"
              key: Identifier[416,417] name="w"
              value: AssignmentPattern[416,421]
                left: Identifier[416,417] name="w"
                right: Literal[420,421] value=0 raw="0"
            properties[1]: Property[425,469] kind="init"
              key: Identifier[425,426] name="v"
              value: AssignmentPattern[428,469]
                left: ArrayPattern[428,450]
                  elements[0]: Identifier[429,430] name="u"
                  elements[1]: null
                  elements[2]: ObjectPattern[434,449]
                    properties[0]: Property[436,437] shorthand kind="init"
                      key: Identifier[436,437] name="s"
                      value: Identifier[436,437] name="s"
                    properties[1]: Property[439,447] kind="init"
                      key: Identifier[439,440] name="p"
                      value: AssignmentPattern[442,447]
                        left: Identifier[442,443] name="r"
                        right: Literal[446,447] value=7 raw="7"
                right: ArrayExpression[453,469]
                  elements[0]: Literal[454,455] value=1 raw="1"
                  elements[1]: Literal[457,458] value=2 raw="2"
                  elements[2]: ObjectExpression[460,468]
                    properties: Property[462,466] kind="init"
                      key: Identifier[462,463] name="s"
                      value: Literal[465,466] value=3 raw="3"
          init: ObjectExpression[475,477]
  body[9]: ExpressionStatement[481,505]
    expression: CallExpression[481,504]
      callee: MemberExpression[481,492]
        object: Identifier[481,488] name="console"
        property: Identifier[489,492] name="log"
      arguments[0]: Identifier[493,494] name="w"
      arguments[1]: Identifier[496,497] name="r"
      arguments[2]: Identifier[499,500] name="u"
      arguments[3]: Identifier[502,503] name="s"
  body[10]: IfStatement[506,547]
    test: Literal[510,511] value=0 raw="0"
    consequent: BlockStatement[513,547]
      body: VariableDeclaration[516,545] kind="var"
        declarations: VariableDeclarator[520,544]
          id: ObjectPattern[520,529]
            properties: Property[522,527] shorthand kind="init"
              key: Identifier[522,527] name="shown"
              value: Identifier[522,527] name="shown"
          init: ObjectExpression[532,544]
            properties: Property[534,542] kind="init"
              key: Identifier[534,539] name="shown"
              value: Literal[541,542] value=1 raw="1"
  body[11]: ExpressionStatement[548,594]
    expression: CallExpression[548,593]
      callee: MemberExpression[548,559]
        object: Identifier[548,555] name="console"
        property: Identifier[556,559] name="log"
      arguments[0]: CallExpression[560,585]
        callee: MemberExpression[560,574]
          object: Identifier[560,564] name="JSON"
          property: Identifier[565,574] name="stringify"
        arguments: ObjectExpression[575,584]
          properties: Property[577,582] shorthand kind="init"
            key: Identifier[577,582] name="shown"
            value: Identifier[577,582] name="shown"
      arguments[1]: Identifier[587,592] name="shown"
```

## prints {"mode":"beautify"}: code

```
var b = 7, y = 8;
if (0) {
  var a = 1, [x, y, z = later] = [2, 3, 4], b = 5;
}
var later = 9;
console.log(a, x, y, z, b, later);
function rest() {
  if (false) {
    var [m, ...n] = [1, 2];
  }
  return [m, n];
}
function setLater() {
  if (0) {
    var [k] = [1];
  }
  k = 5;
  return k;
}
function typed() {
  if (!1) {
    var [t] = [1];
  }
  return typeof t;
}
console.log(rest(), setLater(), typed());
if (0) {
  var { w = 0, v: [u, , { s, p: r = 7 }] = [1, 2, { s: 3 }] } = {};
}
console.log(w, r, u, s);
if (0) {
  var { shown } = { shown: 1 };
}
console.log(JSON.stringify({ shown: shown }), shown);
```

## prints {"mode":"minify"}: code

```
var b=7,y=8;if(0){var a=1,[x,y,z=later]=[2,3,4],b=5}var later=9;console.log(a,x,y,z,b,later);function rest(){if(false){var[m,...n]=[1,2]}return[m,n]}function setLater(){if(0){var[k]=[1]}k=5;return k}function typed(){if(!1){var[t]=[1]}return typeof t}console.log(rest(),setLater(),typed());if(0){var{w=0,v:[u,,{s,p:r=7}]=[1,2,{s:3}]}={}}console.log(w,r,u,s);if(0){var{shown}={shown:1}}console.log(JSON.stringify({shown:shown}),shown);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var later=9,shown;console.log(void 0,void 0,8,void 0,7,later),console.log(function(){return[void 0,void 0]}(),function(){if(0)var[k]=[1];return 5}(),"undefined"),console.log(void 0,void 0,void 0,void 0),console.log(JSON.stringify({shown:shown}),shown);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var b=7,y=8,a,x,z,w,u,s,r,shown,later=9;console.log(a,x,y,z,b,later);function rest(){return[void 0,void 0]}function setLater(){if(0)var[k]=[1];return 5}function typed(){return"undefined"}console.log(rest(),setLater(),typed()),console.log(w,r,u,s),console.log(JSON.stringify({shown:shown}),shown);
```

## prints {"mode":"copy"}: code

```
var b = 7,
	y = 8;
if (0) {
	var a = 1,
		[x, y, z = later] = [2, 3, 4],
		b = 5;
}
var later = 9;
console.log(a, x, y, z, b, later);
function rest() {
	if (false) {
		var [m, ...n] = [1, 2];
	}
	return [m, n];
}
function setLater() {
	if (0) {
		var [k] = [1];
	}
	k = 5;
	return k;
}
function typed() {
	if (!1) {
		var [t] = [1];
	}
	return typeof t;
}
console.log(rest(), setLater(), typed());
if (0) {
	var {
		w = 0,
		v: [u, , { s, p: r = 7 }] = [1, 2, { s: 3 }]
	} = {};
}
console.log(w, r, u, s);
if (0) {
	var { shown } = { shown: 1 };
}
console.log(JSON.stringify({ shown }), shown);

```
