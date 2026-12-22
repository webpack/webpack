## tokenizes: tokens

```
comment[0,71|2,71|0,2]// name[72,82] .[82,83] name[83,88] =[89,90] [[91,92] ][92,93] ;[93,94] name[95,105] .[105,106] name[106,110] =[111,112] function[113,121] ([122,123] name[123,128] )[128,129] {[130,131] name[133,143] .[143,144] name[144,149] .[149,150] name[150,154] ([154,155] name[155,160] )[160,161] ;[161,162] return[164,170] name[171,176] ;[176,177] }[178,179] ;[179,180] name[181,191] .[191,192] name[192,198] =[199,200] function[201,209] ([210,211] name[211,216] )[216,217] {[218,219] ([221,222] ([222,223] name[223,227] )[227,228] =>[229,231] {[232,233] ([236,237] ([237,238] name[238,243] ,[243,244] name[245,251] )[251,252] =>[253,255] {[256,257] return[261,267] name[268,274] ;[274,275] }[278,279] )[279,280] ([280,281] name[281,285] ,[285,286] name[287,297] .[297,298] name[298,302] ([302,303] name[303,308] )[308,309] )[309,310] ;[310,311] }[313,314] )[314,315] ([315,316] string[316,323|317,322]="wrong" )[323,324] ;[324,325] return[327,333] name[334,339] ;[339,340] }[341,342] ;[342,343] name[344,354] .[354,355] name[355,361] =[362,363] function[364,372] ([373,374] name[374,379] )[379,380] {[381,382] ([384,385] ([385,386] name[386,390] )[390,391] =>[392,394] {[395,396] ([399,400] ([400,401] name[401,406] ,[406,407] name[408,414] )[414,415] =>[416,418] {[419,420] name[424,434] .[434,435] name[435,439] ([439,440] name[440,446] )[446,447] ;[447,448] }[451,452] )[452,453] ([453,454] name[454,458] ,[458,459] name[460,470] .[470,471] name[471,475] ([475,476] name[476,481] )[481,482] )[482,483] ;[483,484] }[486,487] )[487,488] ([488,489] string[489,496|490,495]="wrong" )[496,497] ;[497,498] return[500,506] name[507,512] ;[512,513] }[514,515] ;[515,516] name[517,524] .[524,525] name[525,528] ([528,529] name[531,535] .[535,536] name[536,545] ([545,546] [[546,547] typeof[550,556] name[557,567] .[567,568] name[568,574] ([574,575] num[575,576] )[576,577] ,[577,578] name[581,591] .[591,592] name[592,598] ([598,599] num[599,600] )[600,601] ,[601,602] typeof[605,611] name[612,622] .[622,623] name[623,629] ([629,630] num[630,631] )[631,632] ,[632,633] name[636,646] .[646,647] name[647,653] ([653,654] num[654,655] )[655,656] ,[656,657] name[660,670] .[670,671] name[671,676] ][678,679] )[679,680] )[681,682] ;[682,683] end=684
```

## parses: tree

```
Program[0,684] sourceType="module"
  body[0]: ExpressionStatement[72,94]
    expression: AssignmentExpression[72,93] operator="="
      left: MemberExpression[72,88]
        object: Identifier[72,82] name="globalThis"
        property: Identifier[83,88] name="order"
      right: ArrayExpression[91,93]
  body[1]: ExpressionStatement[95,180]
    expression: AssignmentExpression[95,179] operator="="
      left: MemberExpression[95,110]
        object: Identifier[95,105] name="globalThis"
        property: Identifier[106,110] name="note"
      right: FunctionExpression[113,179]
        params: Identifier[123,128] name="value"
        body: BlockStatement[130,179]
          body[0]: ExpressionStatement[133,162]
            expression: CallExpression[133,161]
              callee: MemberExpression[133,154]
                object: MemberExpression[133,149]
                  object: Identifier[133,143] name="globalThis"
                  property: Identifier[144,149] name="order"
                property: Identifier[150,154] name="push"
              arguments: Identifier[155,160] name="value"
          body[1]: ReturnStatement[164,177]
            argument: Identifier[171,176] name="value"
  body[2]: ExpressionStatement[181,343]
    expression: AssignmentExpression[181,342] operator="="
      left: MemberExpression[181,198]
        object: Identifier[181,191] name="globalThis"
        property: Identifier[192,198] name="check0"
      right: FunctionExpression[201,342]
        params: Identifier[211,216] name="value"
        body: BlockStatement[218,342]
          body[0]: ExpressionStatement[221,325]
            expression: CallExpression[221,324]
              callee: ArrowFunctionExpression[222,314]
                params: Identifier[223,227] name="kept"
                body: BlockStatement[232,314]
                  body: ExpressionStatement[236,311]
                    expression: CallExpression[236,310]
                      callee: ArrowFunctionExpression[237,279]
                        params[0]: Identifier[238,243] name="first"
                        params[1]: Identifier[245,251] name="second"
                        body: BlockStatement[256,279]
                          body: ReturnStatement[261,275]
                            argument: Identifier[268,274] name="second"
                      arguments[0]: Identifier[281,285] name="kept"
                      arguments[1]: CallExpression[287,309]
                        callee: MemberExpression[287,302]
                          object: Identifier[287,297] name="globalThis"
                          property: Identifier[298,302] name="note"
                        arguments: Identifier[303,308] name="value"
              arguments: Literal[316,323] value="wrong" raw="\"wrong\""
          body[1]: ReturnStatement[327,340]
            argument: Identifier[334,339] name="value"
  body[3]: ExpressionStatement[344,516]
    expression: AssignmentExpression[344,515] operator="="
      left: MemberExpression[344,361]
        object: Identifier[344,354] name="globalThis"
        property: Identifier[355,361] name="check1"
      right: FunctionExpression[364,515]
        params: Identifier[374,379] name="value"
        body: BlockStatement[381,515]
          body[0]: ExpressionStatement[384,498]
            expression: CallExpression[384,497]
              callee: ArrowFunctionExpression[385,487]
                params: Identifier[386,390] name="kept"
                body: BlockStatement[395,487]
                  body: ExpressionStatement[399,484]
                    expression: CallExpression[399,483]
                      callee: ArrowFunctionExpression[400,452]
                        params[0]: Identifier[401,406] name="first"
                        params[1]: Identifier[408,414] name="second"
                        body: BlockStatement[419,452]
                          body: ExpressionStatement[424,448]
                            expression: CallExpression[424,447]
                              callee: MemberExpression[424,439]
                                object: Identifier[424,434] name="globalThis"
                                property: Identifier[435,439] name="note"
                              arguments: Identifier[440,446] name="second"
                      arguments[0]: Identifier[454,458] name="kept"
                      arguments[1]: CallExpression[460,482]
                        callee: MemberExpression[460,475]
                          object: Identifier[460,470] name="globalThis"
                          property: Identifier[471,475] name="note"
                        arguments: Identifier[476,481] name="value"
              arguments: Literal[489,496] value="wrong" raw="\"wrong\""
          body[1]: ReturnStatement[500,513]
            argument: Identifier[507,512] name="value"
  body[4]: ExpressionStatement[517,683]
    expression: CallExpression[517,682]
      callee: MemberExpression[517,528]
        object: Identifier[517,524] name="console"
        property: Identifier[525,528] name="log"
      arguments: CallExpression[531,680]
        callee: MemberExpression[531,545]
          object: Identifier[531,535] name="JSON"
          property: Identifier[536,545] name="stringify"
        arguments: ArrayExpression[546,679]
          elements[0]: UnaryExpression[550,577] prefix operator="typeof"
            argument: CallExpression[557,577]
              callee: MemberExpression[557,574]
                object: Identifier[557,567] name="globalThis"
                property: Identifier[568,574] name="check0"
              arguments: Literal[575,576] value=1 raw="1"
          elements[1]: CallExpression[581,601]
            callee: MemberExpression[581,598]
              object: Identifier[581,591] name="globalThis"
              property: Identifier[592,598] name="check0"
            arguments: Literal[599,600] value=0 raw="0"
          elements[2]: UnaryExpression[605,632] prefix operator="typeof"
            argument: CallExpression[612,632]
              callee: MemberExpression[612,629]
                object: Identifier[612,622] name="globalThis"
                property: Identifier[623,629] name="check1"
              arguments: Literal[630,631] value=1 raw="1"
          elements[3]: CallExpression[636,656]
            callee: MemberExpression[636,653]
              object: Identifier[636,646] name="globalThis"
              property: Identifier[647,653] name="check1"
            arguments: Literal[654,655] value=0 raw="0"
          elements[4]: MemberExpression[660,676]
            object: Identifier[660,670] name="globalThis"
            property: Identifier[671,676] name="order"
```

## prints {"mode":"beautify"}: code

```
globalThis.order = [];
globalThis.note = function (value) {
  globalThis.order.push(value);
  return value;
};
globalThis.check0 = function (value) {
  (
    (kept) => {
      ((first, second) => second)(kept, globalThis.note(value));
    }
  )("wrong");
  return value;
};
globalThis.check1 = function (value) {
  (
    (kept) => {
      (
        (first, second) => {
          globalThis.note(second);
        }
      )(kept, globalThis.note(value));
    }
  )("wrong");
  return value;
};
console.log(
  JSON.stringify(
    [
      typeof globalThis.check0(1),
      globalThis.check0(0),
      typeof globalThis.check1(1),
      globalThis.check1(0),
      globalThis.order
    ]
  )
);
```

## prints {"mode":"minify"}: code

```
globalThis.order=[];globalThis.note=function(value){globalThis.order.push(value);return value};globalThis.check0=function(value){(kept=>{((first,second)=>second)(kept,globalThis.note(value))})("wrong");return value};globalThis.check1=function(value){(kept=>{((first,second)=>{globalThis.note(second)})(kept,globalThis.note(value))})("wrong");return value};console.log(JSON.stringify([typeof globalThis.check0(1),globalThis.check0(0),typeof globalThis.check1(1),globalThis.check1(0),globalThis.order]));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":false}: code

```
globalThis.order=[],globalThis.note=function(value){return globalThis.order.push(value),value},globalThis.check0=function(value){return(()=>globalThis.note(value))("wrong"),value},globalThis.check1=function(value){return((first,second)=>{globalThis.note(second)})("wrong",globalThis.note(value)),value},console.log(JSON.stringify([typeof globalThis.check0(1),globalThis.check0(0),typeof globalThis.check1(1),globalThis.check1(0),globalThis.order]));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{}}: code

```
globalThis.order=[],globalThis.note=function(e){return globalThis.order.push(e),e},globalThis.check0=function(e){return(l=>globalThis.note(e))("wrong"),e},globalThis.check1=function(e){return((e,l)=>{globalThis.note(l)})("wrong",globalThis.note(e)),e},console.log(JSON.stringify([typeof globalThis.check0(1),globalThis.check0(0),typeof globalThis.check1(1),globalThis.check1(0),globalThis.order]));
```

## prints {"mode":"copy"}: code

```
// A parameter staying takes no name an argument moved beside it reads.
globalThis.order = [];
globalThis.note = function (value) {
	globalThis.order.push(value);
	return value;
};
globalThis.check0 = function (value) {
	((kept) => {
		((first, second) => {
			return second;
		})(kept, globalThis.note(value));
	})("wrong");
	return value;
};
globalThis.check1 = function (value) {
	((kept) => {
		((first, second) => {
			globalThis.note(second);
		})(kept, globalThis.note(value));
	})("wrong");
	return value;
};
console.log(
	JSON.stringify([
		typeof globalThis.check0(1),
		globalThis.check0(0),
		typeof globalThis.check1(1),
		globalThis.check1(0),
		globalThis.order
	])
);

```
