## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] num[14,15] ,[15,16] num[17,18] ,[18,19] num[20,21] ][21,22] ;[22,23] name[24,34] .[34,35] name[35,40] =[41,42] function[43,51] ([52,53] )[53,54] {[55,56] var[58,61] name[62,67] =[68,69] name[70,76] ;[76,77] name[79,84] [[84,85] num[85,86] ][86,87] =[88,89] name[90,95] [[95,96] num[96,97] ][97,98] =[99,100] name[101,106] [[106,107] num[107,108] ][108,109] =[110,111] num[112,113] ;[113,114] return[116,122] name[123,128] ;[128,129] }[130,131] ;[131,132] name[133,140] .[140,141] name[141,144] ([144,145] name[145,155] .[155,156] name[156,161] ([161,162] )[162,163] ==/!=/===/!==[164,167] name[168,174] ,[174,175] name[176,182] .[182,183] name[183,187] ([187,188] string[188,191|189,190]="," )[191,192] )[192,193] ;[193,194] var[195,198] name[199,206] =[207,208] [[209,210] num[210,211] ][211,212] ;[212,213] name[214,224] .[224,225] name[225,229] =[230,231] function[232,240] ([241,242] )[242,243] {[244,245] var[247,250] name[251,256] =[257,258] name[259,266] ;[266,267] name[269,276] =[277,278] [[279,280] num[280,281] ][281,282] ;[282,283] return[285,291] name[292,297] [[297,298] num[298,299] ][299,300] ;[300,301] }[302,303] ;[303,304] name[305,312] .[312,313] name[313,316] ([316,317] name[317,327] .[327,328] name[328,332] ([332,333] )[333,334] ,[334,335] name[336,343] [[343,344] num[344,345] ][345,346] )[346,347] ;[347,348] var[349,352] name[353,363] =[364,365] [[366,367] num[367,368] ][368,369] ;[369,370] name[371,381] .[381,382] name[382,386] =[387,388] function[389,397] ([398,399] )[399,400] {[401,402] var[404,407] name[408,413] =[414,415] name[416,426] ;[426,427] name[429,434] [[434,435] num[435,436] ][436,437] ++/--[437,439] ;[439,440] return[442,448] name[449,454] ;[454,455] }[456,457] ;[457,458] name[459,466] .[466,467] name[467,470] ([470,471] name[471,481] .[481,482] name[482,486] ([486,487] )[487,488] ==/!=/===/!==[489,492] name[493,503] .[503,504] name[504,508] ([508,509] )[509,510] )[510,511] ;[511,512] name[513,520] .[520,521] name[521,524] ([524,525] name[525,530] ([530,531] )[531,532] )[532,533] ;[533,534] var[535,538] name[539,544] =[545,546] [[547,548] num[548,549] ][549,550] ;[550,551] function[552,560] name[561,566] ([566,567] )[567,568] {[569,570] var[572,575] name[576,581] =[582,583] name[584,589] ;[589,590] name[592,599] .[599,600] name[600,603] ([603,604] string[604,611|605,610]="early" )[611,612] ;[612,613] return[615,621] name[622,627] ;[627,628] }[629,630] name[631,638] .[638,639] name[639,642] ([642,643] name[643,648] ([648,649] )[649,650] )[650,651] ;[651,652] name[653,663] .[663,664] name[664,674] =[675,676] ([677,678] name[678,683] )[683,684] =>[685,687] ([688,689] )[689,690] =>[691,693] {[694,695] var[697,700] name[701,706] =[707,708] name[709,714] ;[714,715] name[717,724] .[724,725] name[725,728] ([728,729] name[729,734] ,[734,735] name[736,741] )[741,742] ;[742,743] return[745,751] name[752,757] ;[757,758] }[759,760] ;[760,761] name[762,769] .[769,770] name[770,773] ([773,774] name[774,784] .[784,785] name[785,795] ([795,796] num[796,797] )[797,798] ([798,799] )[799,800] )[800,801] ;[801,802] end=803
```

## parses: tree

```
Program[0,803] sourceType="module"
  body[0]: VariableDeclaration[0,23] kind="var"
    declarations: VariableDeclarator[4,22]
      id: Identifier[4,10] name="values"
      init: ArrayExpression[13,22]
        elements[0]: Literal[14,15] value=1 raw="1"
        elements[1]: Literal[17,18] value=1 raw="1"
        elements[2]: Literal[20,21] value=1 raw="1"
  body[1]: ExpressionStatement[24,132]
    expression: AssignmentExpression[24,131] operator="="
      left: MemberExpression[24,40]
        object: Identifier[24,34] name="globalThis"
        property: Identifier[35,40] name="reset"
      right: FunctionExpression[43,131]
        body: BlockStatement[55,131]
          body[0]: VariableDeclaration[58,77] kind="var"
            declarations: VariableDeclarator[62,76]
              id: Identifier[62,67] name="local"
              init: Identifier[70,76] name="values"
          body[1]: ExpressionStatement[79,114]
            expression: AssignmentExpression[79,113] operator="="
              left: MemberExpression[79,87] computed
                object: Identifier[79,84] name="local"
                property: Literal[85,86] value=0 raw="0"
              right: AssignmentExpression[90,113] operator="="
                left: MemberExpression[90,98] computed
                  object: Identifier[90,95] name="local"
                  property: Literal[96,97] value=1 raw="1"
                right: AssignmentExpression[101,113] operator="="
                  left: MemberExpression[101,109] computed
                    object: Identifier[101,106] name="local"
                    property: Literal[107,108] value=2 raw="2"
                  right: Literal[112,113] value=0 raw="0"
          body[2]: ReturnStatement[116,129]
            argument: Identifier[123,128] name="local"
  body[2]: ExpressionStatement[133,194]
    expression: CallExpression[133,193]
      callee: MemberExpression[133,144]
        object: Identifier[133,140] name="console"
        property: Identifier[141,144] name="log"
      arguments[0]: BinaryExpression[145,174] operator="==="
        left: CallExpression[145,163]
          callee: MemberExpression[145,161]
            object: Identifier[145,155] name="globalThis"
            property: Identifier[156,161] name="reset"
        right: Identifier[168,174] name="values"
      arguments[1]: CallExpression[176,192]
        callee: MemberExpression[176,187]
          object: Identifier[176,182] name="values"
          property: Identifier[183,187] name="join"
        arguments: Literal[188,191] value="," raw="\",\""
  body[3]: VariableDeclaration[195,213] kind="var"
    declarations: VariableDeclarator[199,212]
      id: Identifier[199,206] name="current"
      init: ArrayExpression[209,212]
        elements: Literal[210,211] value=1 raw="1"
  body[4]: ExpressionStatement[214,304]
    expression: AssignmentExpression[214,303] operator="="
      left: MemberExpression[214,229]
        object: Identifier[214,224] name="globalThis"
        property: Identifier[225,229] name="keep"
      right: FunctionExpression[232,303]
        body: BlockStatement[244,303]
          body[0]: VariableDeclaration[247,267] kind="var"
            declarations: VariableDeclarator[251,266]
              id: Identifier[251,256] name="local"
              init: Identifier[259,266] name="current"
          body[1]: ExpressionStatement[269,283]
            expression: AssignmentExpression[269,282] operator="="
              left: Identifier[269,276] name="current"
              right: ArrayExpression[279,282]
                elements: Literal[280,281] value=2 raw="2"
          body[2]: ReturnStatement[285,301]
            argument: MemberExpression[292,300] computed
              object: Identifier[292,297] name="local"
              property: Literal[298,299] value=0 raw="0"
  body[5]: ExpressionStatement[305,348]
    expression: CallExpression[305,347]
      callee: MemberExpression[305,316]
        object: Identifier[305,312] name="console"
        property: Identifier[313,316] name="log"
      arguments[0]: CallExpression[317,334]
        callee: MemberExpression[317,332]
          object: Identifier[317,327] name="globalThis"
          property: Identifier[328,332] name="keep"
      arguments[1]: MemberExpression[336,346] computed
        object: Identifier[336,343] name="current"
        property: Literal[344,345] value=0 raw="0"
  body[6]: VariableDeclaration[349,370] kind="var"
    declarations: VariableDeclarator[353,369]
      id: Identifier[353,363] name="sharedOnly"
      init: ArrayExpression[366,369]
        elements: Literal[367,368] value=0 raw="0"
  body[7]: ExpressionStatement[371,458]
    expression: AssignmentExpression[371,457] operator="="
      left: MemberExpression[371,386]
        object: Identifier[371,381] name="globalThis"
        property: Identifier[382,386] name="take"
      right: FunctionExpression[389,457]
        body: BlockStatement[401,457]
          body[0]: VariableDeclaration[404,427] kind="var"
            declarations: VariableDeclarator[408,426]
              id: Identifier[408,413] name="alias"
              init: Identifier[416,426] name="sharedOnly"
          body[1]: ExpressionStatement[429,440]
            expression: UpdateExpression[429,439] operator="++"
              argument: MemberExpression[429,437] computed
                object: Identifier[429,434] name="alias"
                property: Literal[435,436] value=0 raw="0"
          body[2]: ReturnStatement[442,455]
            argument: Identifier[449,454] name="alias"
  body[8]: ExpressionStatement[459,512]
    expression: CallExpression[459,511]
      callee: MemberExpression[459,470]
        object: Identifier[459,466] name="console"
        property: Identifier[467,470] name="log"
      arguments: BinaryExpression[471,510] operator="==="
        left: CallExpression[471,488]
          callee: MemberExpression[471,486]
            object: Identifier[471,481] name="globalThis"
            property: Identifier[482,486] name="take"
        right: CallExpression[493,510]
          callee: MemberExpression[493,508]
            object: Identifier[493,503] name="globalThis"
            property: Identifier[504,508] name="take"
  body[9]: ExpressionStatement[513,534]
    expression: CallExpression[513,533]
      callee: MemberExpression[513,524]
        object: Identifier[513,520] name="console"
        property: Identifier[521,524] name="log"
      arguments: CallExpression[525,532]
        callee: Identifier[525,530] name="early"
  body[10]: VariableDeclaration[535,551] kind="var"
    declarations: VariableDeclarator[539,550]
      id: Identifier[539,544] name="later"
      init: ArrayExpression[547,550]
        elements: Literal[548,549] value=3 raw="3"
  body[11]: FunctionDeclaration[552,630]
    id: Identifier[561,566] name="early"
    body: BlockStatement[569,630]
      body[0]: VariableDeclaration[572,590] kind="var"
        declarations: VariableDeclarator[576,589]
          id: Identifier[576,581] name="alias"
          init: Identifier[584,589] name="later"
      body[1]: ExpressionStatement[592,613]
        expression: CallExpression[592,612]
          callee: MemberExpression[592,603]
            object: Identifier[592,599] name="console"
            property: Identifier[600,603] name="log"
          arguments: Literal[604,611] value="early" raw="\"early\""
      body[2]: ReturnStatement[615,628]
        argument: Identifier[622,627] name="alias"
  body[12]: ExpressionStatement[631,652]
    expression: CallExpression[631,651]
      callee: MemberExpression[631,642]
        object: Identifier[631,638] name="console"
        property: Identifier[639,642] name="log"
      arguments: CallExpression[643,650]
        callee: Identifier[643,648] name="early"
  body[13]: ExpressionStatement[653,761]
    expression: AssignmentExpression[653,760] operator="="
      left: MemberExpression[653,674]
        object: Identifier[653,663] name="globalThis"
        property: Identifier[664,674] name="makeReader"
      right: ArrowFunctionExpression[677,760] expression
        params: Identifier[678,683] name="value"
        body: ArrowFunctionExpression[688,760]
          body: BlockStatement[694,760]
            body[0]: VariableDeclaration[697,715] kind="var"
              declarations: VariableDeclarator[701,714]
                id: Identifier[701,706] name="alias"
                init: Identifier[709,714] name="value"
            body[1]: ExpressionStatement[717,743]
              expression: CallExpression[717,742]
                callee: MemberExpression[717,728]
                  object: Identifier[717,724] name="console"
                  property: Identifier[725,728] name="log"
                arguments[0]: Identifier[729,734] name="alias"
                arguments[1]: Identifier[736,741] name="alias"
            body[2]: ReturnStatement[745,758]
              argument: Identifier[752,757] name="alias"
  body[14]: ExpressionStatement[762,802]
    expression: CallExpression[762,801]
      callee: MemberExpression[762,773]
        object: Identifier[762,769] name="console"
        property: Identifier[770,773] name="log"
      arguments: CallExpression[774,800]
        callee: CallExpression[774,798]
          callee: MemberExpression[774,795]
            object: Identifier[774,784] name="globalThis"
            property: Identifier[785,795] name="makeReader"
          arguments: Literal[796,797] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
var values = [1, 1, 1];
globalThis.reset =
  function() {
    var local = values;
    local[0] = local[1] = local[2] = 0;
    return local;
  };
console.log(globalThis.reset() === values, values.join(","));
var current = [1];
globalThis.keep =
  function() {
    var local = current;
    current = [2];
    return local[0];
  };
console.log(globalThis.keep(), current[0]);
var sharedOnly = [0];
globalThis.take =
  function() {
    var alias = sharedOnly;
    alias[0]++;
    return alias;
  };
console.log(globalThis.take() === globalThis.take());
console.log(early());
var later = [3];
function early() {
  var alias = later;
  console.log("early");
  return alias;
}
console.log(early());
globalThis.makeReader =
  value => () => {
    var alias = value;
    console.log(alias, alias);
    return alias;
  };
console.log(globalThis.makeReader(4)());
```

## prints {"mode":"minify"}: code

```
var values=[1,1,1];globalThis.reset=function(){var local=values;local[0]=local[1]=local[2]=0;return local};console.log(globalThis.reset()===values,values.join(","));var current=[1];globalThis.keep=function(){var local=current;current=[2];return local[0]};console.log(globalThis.keep(),current[0]);var sharedOnly=[0];globalThis.take=function(){var alias=sharedOnly;alias[0]++;return alias};console.log(globalThis.take()===globalThis.take());console.log(early());var later=[3];function early(){var alias=later;console.log("early");return alias}console.log(early());globalThis.makeReader=value=>()=>{var alias=value;console.log(alias,alias);return alias};console.log(globalThis.makeReader(4)());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var values=[1,1,1];globalThis.reset=function(){return values[0]=values[1]=values[2]=0,values},console.log(globalThis.reset()===values,values.join(","));var current=[1];globalThis.keep=function(){var local=current;return current=[2],local[0]},console.log(globalThis.keep(),current[0]);var sharedOnly=[0];globalThis.take=function(){return sharedOnly[0]++,sharedOnly},console.log(globalThis.take()===globalThis.take()),console.log(early());var later=[3];function early(){return console.log("early"),later}console.log(early()),globalThis.makeReader=value=>()=>(console.log(value,value),value),console.log(globalThis.makeReader(4)());
```

## prints {"mode":"copy"}: code

```
var values = [1, 1, 1];
globalThis.reset = function () {
	var local = values;
	local[0] = local[1] = local[2] = 0;
	return local;
};
console.log(globalThis.reset() === values, values.join(","));
var current = [1];
globalThis.keep = function () {
	var local = current;
	current = [2];
	return local[0];
};
console.log(globalThis.keep(), current[0]);
var sharedOnly = [0];
globalThis.take = function () {
	var alias = sharedOnly;
	alias[0]++;
	return alias;
};
console.log(globalThis.take() === globalThis.take());
console.log(early());
var later = [3];
function early() {
	var alias = later;
	console.log("early");
	return alias;
}
console.log(early());
globalThis.makeReader = (value) => () => {
	var alias = value;
	console.log(alias, alias);
	return alias;
};
console.log(globalThis.makeReader(4)());

```
