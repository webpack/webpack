## tokenizes: tokens

```
name[0,7] .[7,8] name[8,22] =[23,24] function[25,33] ([34,35] name[37,42] =[43,44] name[45,49] .[49,50] name[50,55] ([55,56] string[56,59|57,58]="_" )[59,60] .[60,61] name[61,65] ([65,66] string[66,69|67,68]="-" )[69,70] ,[70,71] name[73,77] =[78,79] string[80,85|81,84]="x_y" )[86,87] {[88,89] return[91,97] name[98,103] ;[103,104] }[105,106] ;[106,107] try[108,111] {[112,113] name[115,122] .[122,123] name[123,126] ([126,127] name[127,134] .[134,135] name[135,149] ([149,150] name[150,159] ,[159,160] string[161,166|162,165]="x_y" )[166,167] )[167,168] ;[168,169] }[170,171] catch[172,177] ([178,179] name[179,184] )[184,185] {[186,187] name[189,196] .[196,197] name[197,200] ([200,201] string[201,208|202,207]="later" ,[208,209] name[210,215] .[215,216] name[216,220] )[220,221] ;[221,222] }[223,224] name[225,232] .[232,233] name[233,246] =[247,248] function[249,257] ([258,259] name[259,264] =[265,266] name[267,272] .[272,273] name[273,278] ([278,279] string[279,282|280,281]="_" )[282,283] .[283,284] name[284,288] ([288,289] string[289,292|290,291]="-" )[292,293] )[293,294] {[295,296] return[298,304] name[305,310] ;[310,311] }[312,313] ;[313,314] try[315,318] {[319,320] name[322,329] .[329,330] name[330,333] ([333,334] name[334,341] .[341,342] name[342,355] ([355,356] )[356,357] )[357,358] ;[358,359] }[360,361] catch[362,367] ([368,369] name[369,374] )[374,375] {[376,377] name[379,386] .[386,387] name[387,390] ([390,391] string[391,397|392,396]="self" ,[397,398] name[399,404] .[404,405] name[405,409] )[409,410] ;[410,411] }[412,413] name[414,421] .[421,422] name[422,442] =[443,444] function[445,453] ([454,455] name[457,462] =[463,464] ([465,466] ([466,467] )[467,468] =>[469,471] name[472,476] .[476,477] name[477,482] ([482,483] string[483,486|484,485]="_" )[486,487] .[487,488] name[488,492] ([492,493] string[493,496|494,495]="-" )[496,497] )[497,498] ([498,499] )[499,500] ,[500,501] name[503,507] =[508,509] string[510,515|511,514]="x_y" )[516,517] {[518,519] return[521,527] name[528,533] ;[533,534] }[535,536] ;[536,537] try[538,541] {[542,543] name[545,552] .[552,553] name[553,556] ([556,557] name[557,564] .[564,565] name[565,585] ([585,586] name[586,595] ,[595,596] string[597,602|598,601]="x_y" )[602,603] )[603,604] ;[604,605] }[606,607] catch[608,613] ([614,615] name[615,620] )[620,621] {[622,623] name[625,632] .[632,633] name[633,636] ([636,637] string[637,651|638,650]="nested later" ,[651,652] name[653,658] .[658,659] name[659,663] )[663,664] ;[664,665] }[666,667] name[668,675] .[675,676] name[676,695] =[696,697] function[698,706] ([707,708] name[710,715] =[716,717] ([718,719] ([719,720] )[720,721] =>[722,724] name[725,730] .[730,731] name[731,736] ([736,737] string[737,740|738,739]="_" )[740,741] .[741,742] name[742,746] ([746,747] string[747,750|748,749]="-" )[750,751] )[751,752] ([752,753] )[753,754] )[755,756] {[757,758] return[760,766] name[767,772] ;[772,773] }[774,775] ;[775,776] try[777,780] {[781,782] name[784,791] .[791,792] name[792,795] ([795,796] name[796,803] .[803,804] name[804,823] ([823,824] )[824,825] )[825,826] ;[826,827] }[828,829] catch[830,835] ([836,837] name[837,842] )[842,843] {[844,845] name[847,854] .[854,855] name[855,858] ([858,859] string[859,872|860,871]="nested self" ,[872,873] name[874,879] .[879,880] name[880,884] )[884,885] ;[885,886] }[887,888] end=889
```

## parses: tree

```
Program[0,889] sourceType="module"
  body[0]: ExpressionStatement[0,107]
    expression: AssignmentExpression[0,106] operator="="
      left: MemberExpression[0,22]
        object: Identifier[0,7] name="console"
        property: Identifier[8,22] name="laterSplitJoin"
      right: FunctionExpression[25,106]
        params[0]: AssignmentPattern[37,70]
          left: Identifier[37,42] name="value"
          right: CallExpression[45,70]
            callee: MemberExpression[45,65]
              object: CallExpression[45,60]
                callee: MemberExpression[45,55]
                  object: Identifier[45,49] name="text"
                  property: Identifier[50,55] name="split"
                arguments: Literal[56,59] value="_" raw="\"_\""
              property: Identifier[61,65] name="join"
            arguments: Literal[66,69] value="-" raw="\"-\""
        params[1]: AssignmentPattern[73,85]
          left: Identifier[73,77] name="text"
          right: Literal[80,85] value="x_y" raw="\"x_y\""
        body: BlockStatement[88,106]
          body: ReturnStatement[91,104]
            argument: Identifier[98,103] name="value"
  body[1]: TryStatement[108,224]
    block: BlockStatement[112,171]
      body: ExpressionStatement[115,169]
        expression: CallExpression[115,168]
          callee: MemberExpression[115,126]
            object: Identifier[115,122] name="console"
            property: Identifier[123,126] name="log"
          arguments: CallExpression[127,167]
            callee: MemberExpression[127,149]
              object: Identifier[127,134] name="console"
              property: Identifier[135,149] name="laterSplitJoin"
            arguments[0]: Identifier[150,159] name="undefined"
            arguments[1]: Literal[161,166] value="x_y" raw="\"x_y\""
    handler: CatchClause[172,224]
      param: Identifier[179,184] name="error"
      body: BlockStatement[186,224]
        body: ExpressionStatement[189,222]
          expression: CallExpression[189,221]
            callee: MemberExpression[189,200]
              object: Identifier[189,196] name="console"
              property: Identifier[197,200] name="log"
            arguments[0]: Literal[201,208] value="later" raw="\"later\""
            arguments[1]: MemberExpression[210,220]
              object: Identifier[210,215] name="error"
              property: Identifier[216,220] name="name"
  body[2]: ExpressionStatement[225,314]
    expression: AssignmentExpression[225,313] operator="="
      left: MemberExpression[225,246]
        object: Identifier[225,232] name="console"
        property: Identifier[233,246] name="selfSplitJoin"
      right: FunctionExpression[249,313]
        params: AssignmentPattern[259,293]
          left: Identifier[259,264] name="value"
          right: CallExpression[267,293]
            callee: MemberExpression[267,288]
              object: CallExpression[267,283]
                callee: MemberExpression[267,278]
                  object: Identifier[267,272] name="value"
                  property: Identifier[273,278] name="split"
                arguments: Literal[279,282] value="_" raw="\"_\""
              property: Identifier[284,288] name="join"
            arguments: Literal[289,292] value="-" raw="\"-\""
        body: BlockStatement[295,313]
          body: ReturnStatement[298,311]
            argument: Identifier[305,310] name="value"
  body[3]: TryStatement[315,413]
    block: BlockStatement[319,361]
      body: ExpressionStatement[322,359]
        expression: CallExpression[322,358]
          callee: MemberExpression[322,333]
            object: Identifier[322,329] name="console"
            property: Identifier[330,333] name="log"
          arguments: CallExpression[334,357]
            callee: MemberExpression[334,355]
              object: Identifier[334,341] name="console"
              property: Identifier[342,355] name="selfSplitJoin"
    handler: CatchClause[362,413]
      param: Identifier[369,374] name="error"
      body: BlockStatement[376,413]
        body: ExpressionStatement[379,411]
          expression: CallExpression[379,410]
            callee: MemberExpression[379,390]
              object: Identifier[379,386] name="console"
              property: Identifier[387,390] name="log"
            arguments[0]: Literal[391,397] value="self" raw="\"self\""
            arguments[1]: MemberExpression[399,409]
              object: Identifier[399,404] name="error"
              property: Identifier[405,409] name="name"
  body[4]: ExpressionStatement[414,537]
    expression: AssignmentExpression[414,536] operator="="
      left: MemberExpression[414,442]
        object: Identifier[414,421] name="console"
        property: Identifier[422,442] name="nestedLaterSplitJoin"
      right: FunctionExpression[445,536]
        params[0]: AssignmentPattern[457,500]
          left: Identifier[457,462] name="value"
          right: CallExpression[465,500]
            callee: ArrowFunctionExpression[466,497] expression
              body: CallExpression[472,497]
                callee: MemberExpression[472,492]
                  object: CallExpression[472,487]
                    callee: MemberExpression[472,482]
                      object: Identifier[472,476] name="text"
                      property: Identifier[477,482] name="split"
                    arguments: Literal[483,486] value="_" raw="\"_\""
                  property: Identifier[488,492] name="join"
                arguments: Literal[493,496] value="-" raw="\"-\""
        params[1]: AssignmentPattern[503,515]
          left: Identifier[503,507] name="text"
          right: Literal[510,515] value="x_y" raw="\"x_y\""
        body: BlockStatement[518,536]
          body: ReturnStatement[521,534]
            argument: Identifier[528,533] name="value"
  body[5]: TryStatement[538,667]
    block: BlockStatement[542,607]
      body: ExpressionStatement[545,605]
        expression: CallExpression[545,604]
          callee: MemberExpression[545,556]
            object: Identifier[545,552] name="console"
            property: Identifier[553,556] name="log"
          arguments: CallExpression[557,603]
            callee: MemberExpression[557,585]
              object: Identifier[557,564] name="console"
              property: Identifier[565,585] name="nestedLaterSplitJoin"
            arguments[0]: Identifier[586,595] name="undefined"
            arguments[1]: Literal[597,602] value="x_y" raw="\"x_y\""
    handler: CatchClause[608,667]
      param: Identifier[615,620] name="error"
      body: BlockStatement[622,667]
        body: ExpressionStatement[625,665]
          expression: CallExpression[625,664]
            callee: MemberExpression[625,636]
              object: Identifier[625,632] name="console"
              property: Identifier[633,636] name="log"
            arguments[0]: Literal[637,651] value="nested later" raw="\"nested later\""
            arguments[1]: MemberExpression[653,663]
              object: Identifier[653,658] name="error"
              property: Identifier[659,663] name="name"
  body[6]: ExpressionStatement[668,776]
    expression: AssignmentExpression[668,775] operator="="
      left: MemberExpression[668,695]
        object: Identifier[668,675] name="console"
        property: Identifier[676,695] name="nestedSelfSplitJoin"
      right: FunctionExpression[698,775]
        params: AssignmentPattern[710,754]
          left: Identifier[710,715] name="value"
          right: CallExpression[718,754]
            callee: ArrowFunctionExpression[719,751] expression
              body: CallExpression[725,751]
                callee: MemberExpression[725,746]
                  object: CallExpression[725,741]
                    callee: MemberExpression[725,736]
                      object: Identifier[725,730] name="value"
                      property: Identifier[731,736] name="split"
                    arguments: Literal[737,740] value="_" raw="\"_\""
                  property: Identifier[742,746] name="join"
                arguments: Literal[747,750] value="-" raw="\"-\""
        body: BlockStatement[757,775]
          body: ReturnStatement[760,773]
            argument: Identifier[767,772] name="value"
  body[7]: TryStatement[777,888]
    block: BlockStatement[781,829]
      body: ExpressionStatement[784,827]
        expression: CallExpression[784,826]
          callee: MemberExpression[784,795]
            object: Identifier[784,791] name="console"
            property: Identifier[792,795] name="log"
          arguments: CallExpression[796,825]
            callee: MemberExpression[796,823]
              object: Identifier[796,803] name="console"
              property: Identifier[804,823] name="nestedSelfSplitJoin"
    handler: CatchClause[830,888]
      param: Identifier[837,842] name="error"
      body: BlockStatement[844,888]
        body: ExpressionStatement[847,886]
          expression: CallExpression[847,885]
            callee: MemberExpression[847,858]
              object: Identifier[847,854] name="console"
              property: Identifier[855,858] name="log"
            arguments[0]: Literal[859,872] value="nested self" raw="\"nested self\""
            arguments[1]: MemberExpression[874,884]
              object: Identifier[874,879] name="error"
              property: Identifier[880,884] name="name"
```

## prints {"mode":"beautify"}: code

```
console.laterSplitJoin = function (
  value = text.split("_").join("-"),
  text = "x_y"
) {
  return value;
};
try {
  console.log(console.laterSplitJoin(undefined, "x_y"));
} catch (error) {
  console.log("later", error.name);
}
console.selfSplitJoin = function (value = value.split("_").join("-")) {
  return value;
};
try {
  console.log(console.selfSplitJoin());
} catch (error) {
  console.log("self", error.name);
}
console.nestedLaterSplitJoin = function (
  value = (() => text.split("_").join("-"))(),
  text = "x_y"
) {
  return value;
};
try {
  console.log(console.nestedLaterSplitJoin(undefined, "x_y"));
} catch (error) {
  console.log("nested later", error.name);
}
console.nestedSelfSplitJoin = function (
  value = (() => value.split("_").join("-"))()
) {
  return value;
};
try {
  console.log(console.nestedSelfSplitJoin());
} catch (error) {
  console.log("nested self", error.name);
}
```

## prints {"mode":"minify"}: code

```
console.laterSplitJoin=function(value=text.split("_").join("-"),text="x_y"){return value};try{console.log(console.laterSplitJoin(undefined,"x_y"))}catch(error){console.log("later",error.name)}console.selfSplitJoin=function(value=value.split("_").join("-")){return value};try{console.log(console.selfSplitJoin())}catch(error){console.log("self",error.name)}console.nestedLaterSplitJoin=function(value=(()=>text.split("_").join("-"))(),text="x_y"){return value};try{console.log(console.nestedLaterSplitJoin(undefined,"x_y"))}catch(error){console.log("nested later",error.name)}console.nestedSelfSplitJoin=function(value=(()=>value.split("_").join("-"))()){return value};try{console.log(console.nestedSelfSplitJoin())}catch(error){console.log("nested self",error.name)}
```

## prints {"mode":"minify","module":false,"compress":{"toplevel":true},"mangle":true}: code

```
console.laterSplitJoin=function(e=o.split("_").join("-"),o="x_y"){return e};try{console.log(console.laterSplitJoin(void 0,"x_y"))}catch(e){console.log("later",e.name)}console.selfSplitJoin=function(e=e.split("_").join("-")){return e};try{console.log(console.selfSplitJoin())}catch(e){console.log("self",e.name)}console.nestedLaterSplitJoin=function(e=o.split("_").join("-"),o="x_y"){return e};try{console.log(console.nestedLaterSplitJoin(void 0,"x_y"))}catch(e){console.log("nested later",e.name)}console.nestedSelfSplitJoin=function(e=e.split("_").join("-")){return e};try{console.log(console.nestedSelfSplitJoin())}catch(e){console.log("nested self",e.name)}
```

## prints {"mode":"minify","module":true,"compress":{"toplevel":true},"mangle":true}: code

```
console.laterSplitJoin=function(e=o.split("_").join("-"),o="x_y"){return e};try{console.log(console.laterSplitJoin(void 0,"x_y"))}catch(e){console.log("later",e.name)}console.selfSplitJoin=function(e=e.split("_").join("-")){return e};try{console.log(console.selfSplitJoin())}catch(e){console.log("self",e.name)}console.nestedLaterSplitJoin=function(e=o.split("_").join("-"),o="x_y"){return e};try{console.log(console.nestedLaterSplitJoin(void 0,"x_y"))}catch(e){console.log("nested later",e.name)}console.nestedSelfSplitJoin=function(e=e.split("_").join("-")){return e};try{console.log(console.nestedSelfSplitJoin())}catch(e){console.log("nested self",e.name)}
```

## prints {"mode":"copy"}: code

```
console.laterSplitJoin = function (
	value = text.split("_").join("-"),
	text = "x_y"
) {
	return value;
};
try {
	console.log(console.laterSplitJoin(undefined, "x_y"));
} catch (error) {
	console.log("later", error.name);
}
console.selfSplitJoin = function (value = value.split("_").join("-")) {
	return value;
};
try {
	console.log(console.selfSplitJoin());
} catch (error) {
	console.log("self", error.name);
}
console.nestedLaterSplitJoin = function (
	value = (() => text.split("_").join("-"))(),
	text = "x_y"
) {
	return value;
};
try {
	console.log(console.nestedLaterSplitJoin(undefined, "x_y"));
} catch (error) {
	console.log("nested later", error.name);
}
console.nestedSelfSplitJoin = function (
	value = (() => value.split("_").join("-"))()
) {
	return value;
};
try {
	console.log(console.nestedSelfSplitJoin());
} catch (error) {
	console.log("nested self", error.name);
}

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.laterSplitJoin=function(value=text.split("_").join("-"),text="x_y"){return value};try{console.log(console.laterSplitJoin(void 0,"x_y"))}catch(error){console.log("later",error.name)}console.selfSplitJoin=function(value=value.split("_").join("-")){return value};try{console.log(console.selfSplitJoin())}catch(error){console.log("self",error.name)}console.nestedLaterSplitJoin=function(value=text.split("_").join("-"),text="x_y"){return value};try{console.log(console.nestedLaterSplitJoin(void 0,"x_y"))}catch(error){console.log("nested later",error.name)}console.nestedSelfSplitJoin=function(value=value.split("_").join("-")){return value};try{console.log(console.nestedSelfSplitJoin())}catch(error){console.log("nested self",error.name)}
```
