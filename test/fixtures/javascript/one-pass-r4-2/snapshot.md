## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,13] ,[13,14] name[15,16] )[16,17] {[18,19] if[21,23] ([24,25] name[25,26] ==/!=/===/!==[27,30] num[31,32] )[32,33] return[34,40] true[41,45] ;[45,46] return[48,54] name[55,56] .[56,57] name[57,63] ;[63,64] }[65,66] function[67,75] name[76,79] ([79,80] name[80,81] ,[81,82] name[83,84] )[84,85] {[86,87] if[89,91] ([92,93] name[93,94] </>/<=/>=[95,96] num[97,98] )[98,99] return[100,106] name[107,108] .[108,109] name[109,115] ;[115,116] return[118,124] false[125,130] ;[130,131] }[132,133] function[134,142] name[143,149] ([149,150] name[150,151] ,[151,152] name[153,154] )[154,155] {[156,157] if[159,161] ([162,163] name[163,164] ==/!=/===/!==[165,168] num[169,170] )[170,171] return[172,178] true[179,183] ;[183,184] else[186,190] return[191,197] name[198,199] .[199,200] name[200,206] ;[206,207] }[208,209] function[210,218] name[219,226] ([226,227] name[227,228] ,[228,229] name[230,231] )[231,232] {[233,234] if[236,238] ([239,240] name[240,241] </>/<=/>=[242,243] num[244,245] )[245,246] return[247,253] name[254,255] .[255,256] name[256,262] ;[262,263] else[265,269] return[270,276] false[277,282] ;[282,283] }[284,285] function[286,294] name[295,302] ([302,303] name[303,304] ,[304,305] name[306,307] ,[307,308] name[309,310] )[310,311] {[312,313] if[315,317] ([318,319] name[319,320] ?[321,322] name[323,324] </>/<=/>=[325,326] num[327,328] :[329,330] name[331,332] </>/<=/>=[333,334] num[335,336] )[336,337] return[338,344] true[345,349] ;[349,350] return[352,358] name[359,360] .[360,361] name[361,367] ;[367,368] }[369,370] function[371,379] name[380,387] ([387,388] name[388,389] ,[389,390] name[391,392] ,[392,393] name[394,395] )[395,396] {[397,398] if[400,402] ([403,404] ([404,405] name[405,406] =[407,408] name[409,410] ?[411,412] name[413,414] </>/<=/>=[415,416] num[417,418] :[419,420] name[421,422] </>/<=/>=[423,424] num[425,426] )[426,427] )[427,428] return[429,435] true[436,440] ;[440,441] return[443,449] name[450,451] .[451,452] name[452,458] ;[458,459] }[460,461] function[462,470] name[471,476] ([476,477] name[477,478] ,[478,479] name[480,481] )[481,482] {[483,484] if[486,488] ([489,490] name[490,491] )[491,492] return[493,499] true[500,504] ;[504,505] return[507,513] name[514,515] .[515,516] name[516,522] ;[522,523] }[524,525] for[526,529] ([530,531] const[531,536] name[537,538] name[539,541] [[542,543] num[543,544] ,[544,545] num[546,547] ,[547,548] num[549,550] ,[550,551] +/-[552,553] num[553,554] ,[554,555] num[556,558] ][558,559] )[559,560] {[561,562] name[564,571] .[571,572] name[572,575] ([575,576] name[576,578] ([578,579] name[579,580] ,[580,581] string[582,586|583,585]="ab" )[586,587] ,[587,588] name[589,592] ([592,593] name[593,594] ,[594,595] string[596,600|597,599]="ab" )[600,601] ,[601,602] name[603,609] ([609,610] name[610,611] ,[611,612] string[613,617|614,616]="ab" )[617,618] ,[618,619] name[620,627] ([627,628] name[628,629] ,[629,630] string[631,635|632,634]="ab" )[635,636] )[636,637] ;[637,638] name[640,647] .[647,648] name[648,651] ([651,652] name[652,659] ([659,660] name[660,661] ,[661,662] name[663,664] ,[664,665] string[666,670|667,669]="ab" )[670,671] ,[671,672] name[673,680] ([680,681] name[681,682] ,[682,683] name[684,685] ,[685,686] string[687,691|688,690]="ab" )[691,692] ,[692,693] name[694,699] ([699,700] name[700,701] ,[701,702] string[703,707|704,706]="ab" )[707,708] )[708,709] ;[709,710] }[711,712] end=713
```

## parses: tree

```
Program[0,713] sourceType="module"
  body[0]: FunctionDeclaration[0,66]
    id: Identifier[9,11] name="or"
    params[0]: Identifier[12,13] name="t"
    params[1]: Identifier[15,16] name="e"
    body: BlockStatement[18,66]
      body[0]: IfStatement[21,46]
        test: BinaryExpression[25,32] operator="==="
          left: Identifier[25,26] name="t"
          right: Literal[31,32] value=0 raw="0"
        consequent: ReturnStatement[34,46]
          argument: Literal[41,45] value=true raw="true"
      body[1]: ReturnStatement[48,64]
        argument: MemberExpression[55,63]
          object: Identifier[55,56] name="e"
          property: Identifier[57,63] name="length"
  body[1]: FunctionDeclaration[67,133]
    id: Identifier[76,79] name="and"
    params[0]: Identifier[80,81] name="t"
    params[1]: Identifier[83,84] name="e"
    body: BlockStatement[86,133]
      body[0]: IfStatement[89,116]
        test: BinaryExpression[93,98] operator=">"
          left: Identifier[93,94] name="t"
          right: Literal[97,98] value=1 raw="1"
        consequent: ReturnStatement[100,116]
          argument: MemberExpression[107,115]
            object: Identifier[107,108] name="e"
            property: Identifier[109,115] name="length"
      body[1]: ReturnStatement[118,131]
        argument: Literal[125,130] value=false raw="false"
  body[2]: FunctionDeclaration[134,209]
    id: Identifier[143,149] name="orElse"
    params[0]: Identifier[150,151] name="t"
    params[1]: Identifier[153,154] name="e"
    body: BlockStatement[156,209]
      body: IfStatement[159,207]
        test: BinaryExpression[163,170] operator="==="
          left: Identifier[163,164] name="t"
          right: Literal[169,170] value=0 raw="0"
        consequent: ReturnStatement[172,184]
          argument: Literal[179,183] value=true raw="true"
        alternate: ReturnStatement[191,207]
          argument: MemberExpression[198,206]
            object: Identifier[198,199] name="e"
            property: Identifier[200,206] name="length"
  body[3]: FunctionDeclaration[210,285]
    id: Identifier[219,226] name="andElse"
    params[0]: Identifier[227,228] name="t"
    params[1]: Identifier[230,231] name="e"
    body: BlockStatement[233,285]
      body: IfStatement[236,283]
        test: BinaryExpression[240,245] operator=">"
          left: Identifier[240,241] name="t"
          right: Literal[244,245] value=1 raw="1"
        consequent: ReturnStatement[247,263]
          argument: MemberExpression[254,262]
            object: Identifier[254,255] name="e"
            property: Identifier[256,262] name="length"
        alternate: ReturnStatement[270,283]
          argument: Literal[277,282] value=false raw="false"
  body[4]: FunctionDeclaration[286,370]
    id: Identifier[295,302] name="wrapped"
    params[0]: Identifier[303,304] name="a"
    params[1]: Identifier[306,307] name="b"
    params[2]: Identifier[309,310] name="e"
    body: BlockStatement[312,370]
      body[0]: IfStatement[315,350]
        test: ConditionalExpression[319,336]
          test: Identifier[319,320] name="a"
          consequent: BinaryExpression[323,328] operator="<"
            left: Identifier[323,324] name="b"
            right: Literal[327,328] value=0 raw="0"
          alternate: BinaryExpression[331,336] operator=">"
            left: Identifier[331,332] name="b"
            right: Literal[335,336] value=9 raw="9"
        consequent: ReturnStatement[338,350]
          argument: Literal[345,349] value=true raw="true"
      body[1]: ReturnStatement[352,368]
        argument: MemberExpression[359,367]
          object: Identifier[359,360] name="e"
          property: Identifier[361,367] name="length"
  body[5]: FunctionDeclaration[371,461]
    id: Identifier[380,387] name="setting"
    params[0]: Identifier[388,389] name="a"
    params[1]: Identifier[391,392] name="b"
    params[2]: Identifier[394,395] name="e"
    body: BlockStatement[397,461]
      body[0]: IfStatement[400,441]
        test: AssignmentExpression[405,426] operator="="
          left: Identifier[405,406] name="a"
          right: ConditionalExpression[409,426]
            test: Identifier[409,410] name="b"
            consequent: BinaryExpression[413,418] operator="<"
              left: Identifier[413,414] name="b"
              right: Literal[417,418] value=0 raw="0"
            alternate: BinaryExpression[421,426] operator=">"
              left: Identifier[421,422] name="b"
              right: Literal[425,426] value=9 raw="9"
        consequent: ReturnStatement[429,441]
          argument: Literal[436,440] value=true raw="true"
      body[1]: ReturnStatement[443,459]
        argument: MemberExpression[450,458]
          object: Identifier[450,451] name="e"
          property: Identifier[452,458] name="length"
  body[6]: FunctionDeclaration[462,525]
    id: Identifier[471,476] name="value"
    params[0]: Identifier[477,478] name="t"
    params[1]: Identifier[480,481] name="e"
    body: BlockStatement[483,525]
      body[0]: IfStatement[486,505]
        test: Identifier[490,491] name="t"
        consequent: ReturnStatement[493,505]
          argument: Literal[500,504] value=true raw="true"
      body[1]: ReturnStatement[507,523]
        argument: MemberExpression[514,522]
          object: Identifier[514,515] name="e"
          property: Identifier[516,522] name="length"
  body[7]: ForOfStatement[526,712]
    left: VariableDeclaration[531,538] kind="const"
      declarations: VariableDeclarator[537,538]
        id: Identifier[537,538] name="t"
    right: ArrayExpression[542,559]
      elements[0]: Literal[543,544] value=0 raw="0"
      elements[1]: Literal[546,547] value=1 raw="1"
      elements[2]: Literal[549,550] value=2 raw="2"
      elements[3]: UnaryExpression[552,554] prefix operator="-"
        argument: Literal[553,554] value=1 raw="1"
      elements[4]: Literal[556,558] value=10 raw="10"
    body: BlockStatement[561,712]
      body[0]: ExpressionStatement[564,638]
        expression: CallExpression[564,637]
          callee: MemberExpression[564,575]
            object: Identifier[564,571] name="console"
            property: Identifier[572,575] name="log"
          arguments[0]: CallExpression[576,587]
            callee: Identifier[576,578] name="or"
            arguments[0]: Identifier[579,580] name="t"
            arguments[1]: Literal[582,586] value="ab" raw="\"ab\""
          arguments[1]: CallExpression[589,601]
            callee: Identifier[589,592] name="and"
            arguments[0]: Identifier[593,594] name="t"
            arguments[1]: Literal[596,600] value="ab" raw="\"ab\""
          arguments[2]: CallExpression[603,618]
            callee: Identifier[603,609] name="orElse"
            arguments[0]: Identifier[610,611] name="t"
            arguments[1]: Literal[613,617] value="ab" raw="\"ab\""
          arguments[3]: CallExpression[620,636]
            callee: Identifier[620,627] name="andElse"
            arguments[0]: Identifier[628,629] name="t"
            arguments[1]: Literal[631,635] value="ab" raw="\"ab\""
      body[1]: ExpressionStatement[640,710]
        expression: CallExpression[640,709]
          callee: MemberExpression[640,651]
            object: Identifier[640,647] name="console"
            property: Identifier[648,651] name="log"
          arguments[0]: CallExpression[652,671]
            callee: Identifier[652,659] name="wrapped"
            arguments[0]: Identifier[660,661] name="t"
            arguments[1]: Identifier[663,664] name="t"
            arguments[2]: Literal[666,670] value="ab" raw="\"ab\""
          arguments[1]: CallExpression[673,692]
            callee: Identifier[673,680] name="setting"
            arguments[0]: Identifier[681,682] name="t"
            arguments[1]: Identifier[684,685] name="t"
            arguments[2]: Literal[687,691] value="ab" raw="\"ab\""
          arguments[2]: CallExpression[694,708]
            callee: Identifier[694,699] name="value"
            arguments[0]: Identifier[700,701] name="t"
            arguments[1]: Literal[703,707] value="ab" raw="\"ab\""
```

## prints {"mode":"beautify"}: code

```
function or(t, e) {
  if (t === 0) return true;
  return e.length;
}
function and(t, e) {
  if (t > 1) return e.length;
  return false;
}
function orElse(t, e) {
  if (t === 0) return true; else return e.length;
}
function andElse(t, e) {
  if (t > 1) return e.length; else return false;
}
function wrapped(a, b, e) {
  if (a ? b < 0 : b > 9) return true;
  return e.length;
}
function setting(a, b, e) {
  if (a = b ? b < 0 : b > 9) return true;
  return e.length;
}
function value(t, e) {
  if (t) return true;
  return e.length;
}
for (const t of [0, 1, 2, -1, 10]) {
  console.log(or(t, "ab"), and(t, "ab"), orElse(t, "ab"), andElse(t, "ab"));
  console.log(wrapped(t, t, "ab"), setting(t, t, "ab"), value(t, "ab"));
}
```

## prints {"mode":"minify"}: code

```
function or(t,e){if(t===0)return true;return e.length}function and(t,e){if(t>1)return e.length;return false}function orElse(t,e){if(t===0)return true;else return e.length}function andElse(t,e){if(t>1)return e.length;else return false}function wrapped(a,b,e){if(a?b<0:b>9)return true;return e.length}function setting(a,b,e){if(a=b?b<0:b>9)return true;return e.length}function value(t,e){if(t)return true;return e.length}for(const t of[0,1,2,-1,10]){console.log(or(t,"ab"),and(t,"ab"),orElse(t,"ab"),andElse(t,"ab"));console.log(wrapped(t,t,"ab"),setting(t,t,"ab"),value(t,"ab"))}
```

## prints {"mode":"copy"}: code

```
function or(t, e) {
	if (t === 0) return true;
	return e.length;
}
function and(t, e) {
	if (t > 1) return e.length;
	return false;
}
function orElse(t, e) {
	if (t === 0) return true;
	else return e.length;
}
function andElse(t, e) {
	if (t > 1) return e.length;
	else return false;
}
function wrapped(a, b, e) {
	if (a ? b < 0 : b > 9) return true;
	return e.length;
}
function setting(a, b, e) {
	if ((a = b ? b < 0 : b > 9)) return true;
	return e.length;
}
function value(t, e) {
	if (t) return true;
	return e.length;
}
for (const t of [0, 1, 2, -1, 10]) {
	console.log(or(t, "ab"), and(t, "ab"), orElse(t, "ab"), andElse(t, "ab"));
	console.log(wrapped(t, t, "ab"), setting(t, t, "ab"), value(t, "ab"));
}

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function or(t,e){return t===0||e.length}function and(t,e){return t>1&&e.length}function orElse(t,e){return t===0||e.length}function andElse(t,e){return t>1&&e.length}function wrapped(a,b,e){return(a?b<0:b>9)||e.length}function setting(a,b,e){return(b?b<0:b>9)||e.length}function value(t,e){return t?!0:e.length}for(let t of[0,1,2,-1,10])console.log(or(t,"ab"),and(t,"ab"),orElse(t,"ab"),andElse(t,"ab")),console.log(wrapped(t,t,"ab"),setting(t,t,"ab"),value(t,"ab"));
```
