## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,21] )[21,22] {[23,24] try[26,29] {[30,31] return[34,40] name[41,44] ([44,45] )[45,46] ;[46,47] }[49,50] catch[51,56] ([57,58] name[58,63] )[63,64] {[65,66] return[69,75] ([76,77] function[77,85] ([86,87] name[87,92] )[92,93] {[94,95] return[99,105] name[106,111] instanceof[112,122] name[123,128] ;[128,129] }[132,133] )[133,134] ([134,135] name[135,140] )[140,141] ?[145,146] name[147,152] .[152,153] name[153,160] :[164,165] string[166,175|167,174]="unknown" ;[175,176] }[178,179] }[180,181] name[182,189] .[189,190] name[190,193] ([193,194] name[194,202] ([202,203] ([203,204] )[204,205] =>[206,208] num[209,210] )[210,211] )[211,212] ;[212,213] name[214,221] .[221,222] name[222,225] ([225,226] name[228,236] ([236,237] ([237,238] )[238,239] =>[240,242] {[243,244] throw[247,252] new[253,256] name[257,262] ([262,263] string[263,269|264,268]="boom" )[269,270] ;[270,271] }[273,274] )[274,275] )[276,277] ;[277,278] name[279,286] .[286,287] name[287,290] ([290,291] name[293,301] ([301,302] ([302,303] )[303,304] =>[305,307] {[308,309] throw[312,317] num[318,319] ;[319,320] }[322,323] )[323,324] )[325,326] ;[326,327] function[328,336] name[337,344] ([344,345] name[345,348] )[348,349] {[350,351] try[353,356] {[357,358] return[361,367] name[368,371] ([371,372] )[372,373] ;[373,374] }[376,377] catch[378,383] ([384,385] name[385,390] )[390,391] {[392,393] return[396,402] ([403,404] function[404,412] ([413,414] name[414,419] )[419,420] {[421,422] return[426,432] typeof[433,439] name[440,445] ==/!=/===/!==[446,449] string[450,458|451,457]="object" &&[459,461] name[462,467] ==/!=/===/!==[468,471] null[472,476] &&[477,479] string[480,489|481,488]="message" in[490,492] name[493,498] ;[498,499] }[502,503] )[503,504] ([504,505] name[505,510] )[510,511] ?[515,516] name[517,522] .[522,523] name[523,530] :[534,535] string[536,545|537,544]="unknown" ;[545,546] }[548,549] }[550,551] name[552,559] .[559,560] name[560,563] ([563,564] name[566,573] ([573,574] ([574,575] )[575,576] =>[577,579] {[580,581] throw[584,589] null[590,594] ;[594,595] }[597,598] )[598,599] ,[599,600] name[602,609] ([609,610] ([610,611] )[611,612] =>[613,615] {[616,617] throw[620,625] new[626,629] name[630,635] ([635,636] string[636,642|637,641]="boom" )[642,643] ;[643,644] }[646,647] )[647,648] )[649,650] ;[650,651] end=652
```

## parses: tree

```
Program[0,652] sourceType="module"
  body[0]: FunctionDeclaration[0,181]
    id: Identifier[9,17] name="describe"
    params: Identifier[18,21] name="run"
    body: BlockStatement[23,181]
      body: TryStatement[26,179]
        block: BlockStatement[30,50]
          body: ReturnStatement[34,47]
            argument: CallExpression[41,46]
              callee: Identifier[41,44] name="run"
        handler: CatchClause[51,179]
          param: Identifier[58,63] name="error"
          body: BlockStatement[65,179]
            body: ReturnStatement[69,176]
              argument: ConditionalExpression[76,175]
                test: CallExpression[76,141]
                  callee: FunctionExpression[77,133]
                    params: Identifier[87,92] name="value"
                    body: BlockStatement[94,133]
                      body: ReturnStatement[99,129]
                        argument: BinaryExpression[106,128] operator="instanceof"
                          left: Identifier[106,111] name="value"
                          right: Identifier[123,128] name="Error"
                  arguments: Identifier[135,140] name="error"
                consequent: MemberExpression[147,160]
                  object: Identifier[147,152] name="error"
                  property: Identifier[153,160] name="message"
                alternate: Literal[166,175] value="unknown" raw="\"unknown\""
  body[1]: ExpressionStatement[182,213]
    expression: CallExpression[182,212]
      callee: MemberExpression[182,193]
        object: Identifier[182,189] name="console"
        property: Identifier[190,193] name="log"
      arguments: CallExpression[194,211]
        callee: Identifier[194,202] name="describe"
        arguments: ArrowFunctionExpression[203,210] expression
          body: Literal[209,210] value=1 raw="1"
  body[2]: ExpressionStatement[214,278]
    expression: CallExpression[214,277]
      callee: MemberExpression[214,225]
        object: Identifier[214,221] name="console"
        property: Identifier[222,225] name="log"
      arguments: CallExpression[228,275]
        callee: Identifier[228,236] name="describe"
        arguments: ArrowFunctionExpression[237,274]
          body: BlockStatement[243,274]
            body: ThrowStatement[247,271]
              argument: NewExpression[253,270]
                callee: Identifier[257,262] name="Error"
                arguments: Literal[263,269] value="boom" raw="\"boom\""
  body[3]: ExpressionStatement[279,327]
    expression: CallExpression[279,326]
      callee: MemberExpression[279,290]
        object: Identifier[279,286] name="console"
        property: Identifier[287,290] name="log"
      arguments: CallExpression[293,324]
        callee: Identifier[293,301] name="describe"
        arguments: ArrowFunctionExpression[302,323]
          body: BlockStatement[308,323]
            body: ThrowStatement[312,320]
              argument: Literal[318,319] value=1 raw="1"
  body[4]: FunctionDeclaration[328,551]
    id: Identifier[337,344] name="message"
    params: Identifier[345,348] name="run"
    body: BlockStatement[350,551]
      body: TryStatement[353,549]
        block: BlockStatement[357,377]
          body: ReturnStatement[361,374]
            argument: CallExpression[368,373]
              callee: Identifier[368,371] name="run"
        handler: CatchClause[378,549]
          param: Identifier[385,390] name="error"
          body: BlockStatement[392,549]
            body: ReturnStatement[396,546]
              argument: ConditionalExpression[403,545]
                test: CallExpression[403,511]
                  callee: FunctionExpression[404,503]
                    params: Identifier[414,419] name="value"
                    body: BlockStatement[421,503]
                      body: ReturnStatement[426,499]
                        argument: LogicalExpression[433,498] operator="&&"
                          left: LogicalExpression[433,476] operator="&&"
                            left: BinaryExpression[433,458] operator="==="
                              left: UnaryExpression[433,445] prefix operator="typeof"
                                argument: Identifier[440,445] name="value"
                              right: Literal[450,458] value="object" raw="\"object\""
                            right: BinaryExpression[462,476] operator="!=="
                              left: Identifier[462,467] name="value"
                              right: Literal[472,476] raw="null"
                          right: BinaryExpression[480,498] operator="in"
                            left: Literal[480,489] value="message" raw="\"message\""
                            right: Identifier[493,498] name="value"
                  arguments: Identifier[505,510] name="error"
                consequent: MemberExpression[517,530]
                  object: Identifier[517,522] name="error"
                  property: Identifier[523,530] name="message"
                alternate: Literal[536,545] value="unknown" raw="\"unknown\""
  body[5]: ExpressionStatement[552,651]
    expression: CallExpression[552,650]
      callee: MemberExpression[552,563]
        object: Identifier[552,559] name="console"
        property: Identifier[560,563] name="log"
      arguments[0]: CallExpression[566,599]
        callee: Identifier[566,573] name="message"
        arguments: ArrowFunctionExpression[574,598]
          body: BlockStatement[580,598]
            body: ThrowStatement[584,595]
              argument: Literal[590,594] raw="null"
      arguments[1]: CallExpression[602,648]
        callee: Identifier[602,609] name="message"
        arguments: ArrowFunctionExpression[610,647]
          body: BlockStatement[616,647]
            body: ThrowStatement[620,644]
              argument: NewExpression[626,643]
                callee: Identifier[630,635] name="Error"
                arguments: Literal[636,642] value="boom" raw="\"boom\""
```

## prints {"mode":"beautify"}: code

```
function describe(run) {
  try {
    return run();
  } catch (error) {
    return function(value) {
      return value instanceof Error;
    }(error) ? error.message : "unknown";
  }
}
console.log(describe(() => 1));
console.log(
  describe(
    () => {
      throw new Error("boom");
    }
  )
);
console.log(
  describe(
    () => {
      throw 1;
    }
  )
);
function message(run) {
  try {
    return run();
  } catch (error) {
    return function(value) {
      return typeof value === "object" && value !== null && "message" in value;
    }(error) ? error.message : "unknown";
  }
}
console.log(
  message(
    () => {
      throw null;
    }
  ),
  message(
    () => {
      throw new Error("boom");
    }
  )
);
```

## prints {"mode":"minify"}: code

```
function describe(run){try{return run()}catch(error){return function(value){return value instanceof Error}(error)?error.message:"unknown"}}console.log(describe(()=>1));console.log(describe(()=>{throw new Error("boom")}));console.log(describe(()=>{throw 1}));function message(run){try{return run()}catch(error){return function(value){return typeof value==="object"&&value!==null&&"message"in value}(error)?error.message:"unknown"}}console.log(message(()=>{throw null}),message(()=>{throw new Error("boom")}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function describe(run){try{return run()}catch(error){return error instanceof Error?error.message:"unknown"}}console.log(describe(()=>1)),console.log(describe(()=>{throw Error("boom")})),console.log(describe(()=>{throw 1}));function message(run){try{return run()}catch(error){return"object"==typeof error&&error&&"message"in error?error.message:"unknown"}}console.log(message(()=>{throw null}),message(()=>{throw Error("boom")}));
```

## prints {"mode":"copy"}: code

```
function describe(run) {
	try {
		return run();
	} catch (error) {
		return (function (value) {
			return value instanceof Error;
		})(error)
			? error.message
			: "unknown";
	}
}
console.log(describe(() => 1));
console.log(
	describe(() => {
		throw new Error("boom");
	})
);
console.log(
	describe(() => {
		throw 1;
	})
);
function message(run) {
	try {
		return run();
	} catch (error) {
		return (function (value) {
			return typeof value === "object" && value !== null && "message" in value;
		})(error)
			? error.message
			: "unknown";
	}
}
console.log(
	message(() => {
		throw null;
	}),
	message(() => {
		throw new Error("boom");
	})
);

```
