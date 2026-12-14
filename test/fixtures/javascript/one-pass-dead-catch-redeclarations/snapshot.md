## tokenizes: tokens

```
name[0,7] .[7,8] name[8,13] =[14,15] function[16,24] ([25,26] )[26,27] {[28,29] throw[30,35] string[36,44|37,43]="caught" ;[44,45] }[46,47] ;[47,48] function[49,57] name[58,64] ([64,65] )[65,66] {[67,68] try[70,73] {[74,75] name[76,83] .[83,84] name[84,89] ([89,90] )[90,91] ;[91,92] }[93,94] catch[95,100] ([101,102] name[102,107] )[107,108] {[109,110] if[113,115] ([116,117] num[117,118] )[118,119] {[120,121] try[125,128] {[129,130] name[131,138] .[138,139] name[139,144] ([144,145] )[145,146] ;[146,147] }[148,149] catch[150,155] ([156,157] name[157,162] )[162,163] {[164,165] var[166,169] name[170,175] ;[175,176] }[177,178] }[181,182] return[185,191] name[192,197] ;[197,198] }[200,201] }[202,203] function[204,212] name[213,217] ([217,218] )[218,219] {[220,221] try[223,226] {[227,228] name[229,236] .[236,237] name[237,242] ([242,243] )[243,244] ;[244,245] }[246,247] catch[248,253] ([254,255] name[255,260] )[260,261] {[262,263] if[266,268] ([269,270] num[270,271] )[271,272] {[273,274] var[275,278] name[279,284] ;[284,285] }[286,287] }[289,290] }[291,292] name[293,300] .[300,301] name[301,310] =[311,312] name[313,319] ;[319,320] name[321,328] .[328,329] name[329,332] ([332,333] string[333,341|334,340]="nested" ,[341,342] name[343,350] .[350,351] name[351,360] ([360,361] )[361,362] )[362,363] ;[363,364] name[365,372] .[372,373] name[373,382] =[383,384] name[385,389] ;[389,390] name[391,398] .[398,399] name[399,402] ([402,403] string[403,409|404,408]="bare" ,[409,410] name[411,418] .[418,419] name[419,428] ([428,429] )[429,430] )[430,431] ;[431,432] delete[433,439] name[440,447] .[447,448] name[448,453] ;[453,454] delete[455,461] name[462,469] .[469,470] name[470,479] ;[479,480] end=481
```

## parses: tree

```
Program[0,481] sourceType="module"
  body[0]: ExpressionStatement[0,48]
    expression: AssignmentExpression[0,47] operator="="
      left: MemberExpression[0,13]
        object: Identifier[0,7] name="console"
        property: Identifier[8,13] name="raise"
      right: FunctionExpression[16,47]
        body: BlockStatement[28,47]
          body: ThrowStatement[30,45]
            argument: Literal[36,44] value="caught" raw="\"caught\""
  body[1]: FunctionDeclaration[49,203]
    id: Identifier[58,64] name="nested"
    body: BlockStatement[67,203]
      body: TryStatement[70,201]
        block: BlockStatement[74,94]
          body: ExpressionStatement[76,92]
            expression: CallExpression[76,91]
              callee: MemberExpression[76,89]
                object: Identifier[76,83] name="console"
                property: Identifier[84,89] name="raise"
        handler: CatchClause[95,201]
          param: Identifier[102,107] name="error"
          body: BlockStatement[109,201]
            body[0]: IfStatement[113,182]
              test: Literal[117,118] value=0 raw="0"
              consequent: BlockStatement[120,182]
                body: TryStatement[125,178]
                  block: BlockStatement[129,149]
                    body: ExpressionStatement[131,147]
                      expression: CallExpression[131,146]
                        callee: MemberExpression[131,144]
                          object: Identifier[131,138] name="console"
                          property: Identifier[139,144] name="raise"
                  handler: CatchClause[150,178]
                    param: Identifier[157,162] name="error"
                    body: BlockStatement[164,178]
                      body: VariableDeclaration[166,176] kind="var"
                        declarations: VariableDeclarator[170,175]
                          id: Identifier[170,175] name="error"
            body[1]: ReturnStatement[185,198]
              argument: Identifier[192,197] name="error"
  body[2]: FunctionDeclaration[204,292]
    id: Identifier[213,217] name="bare"
    body: BlockStatement[220,292]
      body: TryStatement[223,290]
        block: BlockStatement[227,247]
          body: ExpressionStatement[229,245]
            expression: CallExpression[229,244]
              callee: MemberExpression[229,242]
                object: Identifier[229,236] name="console"
                property: Identifier[237,242] name="raise"
        handler: CatchClause[248,290]
          param: Identifier[255,260] name="error"
          body: BlockStatement[262,290]
            body: IfStatement[266,287]
              test: Literal[270,271] value=0 raw="0"
              consequent: BlockStatement[273,287]
                body: VariableDeclaration[275,285] kind="var"
                  declarations: VariableDeclarator[279,284]
                    id: Identifier[279,284] name="error"
  body[3]: ExpressionStatement[293,320]
    expression: AssignmentExpression[293,319] operator="="
      left: MemberExpression[293,310]
        object: Identifier[293,300] name="console"
        property: Identifier[301,310] name="runCaught"
      right: Identifier[313,319] name="nested"
  body[4]: ExpressionStatement[321,364]
    expression: CallExpression[321,363]
      callee: MemberExpression[321,332]
        object: Identifier[321,328] name="console"
        property: Identifier[329,332] name="log"
      arguments[0]: Literal[333,341] value="nested" raw="\"nested\""
      arguments[1]: CallExpression[343,362]
        callee: MemberExpression[343,360]
          object: Identifier[343,350] name="console"
          property: Identifier[351,360] name="runCaught"
  body[5]: ExpressionStatement[365,390]
    expression: AssignmentExpression[365,389] operator="="
      left: MemberExpression[365,382]
        object: Identifier[365,372] name="console"
        property: Identifier[373,382] name="runCaught"
      right: Identifier[385,389] name="bare"
  body[6]: ExpressionStatement[391,432]
    expression: CallExpression[391,431]
      callee: MemberExpression[391,402]
        object: Identifier[391,398] name="console"
        property: Identifier[399,402] name="log"
      arguments[0]: Literal[403,409] value="bare" raw="\"bare\""
      arguments[1]: CallExpression[411,430]
        callee: MemberExpression[411,428]
          object: Identifier[411,418] name="console"
          property: Identifier[419,428] name="runCaught"
  body[7]: ExpressionStatement[433,454]
    expression: UnaryExpression[433,453] prefix operator="delete"
      argument: MemberExpression[440,453]
        object: Identifier[440,447] name="console"
        property: Identifier[448,453] name="raise"
  body[8]: ExpressionStatement[455,480]
    expression: UnaryExpression[455,479] prefix operator="delete"
      argument: MemberExpression[462,479]
        object: Identifier[462,469] name="console"
        property: Identifier[470,479] name="runCaught"
```

## prints {"mode":"beautify"}: code

```
console.raise =
  function() {
    throw "caught";
  };
function nested() {
  try {
    console.raise();
  } catch (error) {
    if (0) {
      try {
        console.raise();
      } catch (error) {
        var error;
      }
    }
    return error;
  }
}
function bare() {
  try {
    console.raise();
  } catch (error) {
    if (0) {
      var error;
    }
  }
}
console.runCaught = nested;
console.log("nested", console.runCaught());
console.runCaught = bare;
console.log("bare", console.runCaught());
delete console.raise;
delete console.runCaught;
```

## prints {"mode":"minify"}: code

```
console.raise=function(){throw"caught"};function nested(){try{console.raise()}catch(error){if(0){try{console.raise()}catch(error){var error}}return error}}function bare(){try{console.raise()}catch(error){if(0){var error}}}console.runCaught=nested;console.log("nested",console.runCaught());console.runCaught=bare;console.log("bare",console.runCaught());delete console.raise;delete console.runCaught;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.raise=function(){throw"caught"},console.runCaught=function(){try{console.raise()}catch(error){return error}},console.log("nested",console.runCaught()),console.runCaught=function(){try{console.raise()}catch(error){}},console.log("bare",console.runCaught()),delete console.raise,delete console.runCaught;
```

## prints {"mode":"copy"}: code

```
console.raise = function () { throw "caught"; };
function nested() {
	try { console.raise(); } catch (error) {
		if (0) {
			try { console.raise(); } catch (error) { var error; }
		}
		return error;
	}
}
function bare() {
	try { console.raise(); } catch (error) {
		if (0) { var error; }
	}
}
console.runCaught = nested;
console.log("nested", console.runCaught());
console.runCaught = bare;
console.log("bare", console.runCaught());
delete console.raise;
delete console.runCaught;

```
