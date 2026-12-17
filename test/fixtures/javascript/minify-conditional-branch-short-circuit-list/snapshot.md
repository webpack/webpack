## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,23] ,[23,24] name[25,34] )[34,35] {[36,37] if[39,41] ([42,43] name[43,53] )[53,54] {[55,56] name[59,66] .[66,67] name[67,70] ([70,71] string[71,80|72,79]="default" )[80,81] ;[81,82] }[84,85] else[86,90] {[91,92] name[95,102] .[102,103] name[103,106] ([106,107] string[107,114|108,113]="start" )[114,115] ;[115,116] if[119,121] ([122,123] !/~[123,124] name[124,133] )[133,134] name[135,142] .[142,143] name[143,146] ([146,147] string[147,154|148,153]="guard" )[154,155] ;[155,156] name[159,166] .[166,167] name[167,170] ([170,171] string[171,176|172,175]="end" )[176,177] ;[177,178] }[180,181] }[182,183] name[184,187] ([187,188] true[188,192] ,[192,193] false[194,199] )[199,200] ;[200,201] name[202,205] ([205,206] false[206,211] ,[211,212] false[213,218] )[218,219] ;[219,220] name[221,224] ([224,225] false[225,230] ,[230,231] true[232,236] )[236,237] ;[237,238] function[240,248] name[249,257] ([257,258] name[258,262] ,[262,263] name[264,268] )[268,269] {[270,271] if[273,275] ([276,277] name[277,281] )[281,282] {[283,284] name[287,294] .[294,295] name[295,298] ([298,299] string[299,306|300,305]="first" )[306,307] ;[307,308] }[310,311] else[312,316] {[317,318] name[321,328] .[328,329] name[329,332] ([332,333] string[333,341|334,340]="second" )[341,342] ;[342,343] if[346,348] ([349,350] name[350,354] )[354,355] return[356,362] ;[362,363] name[366,373] .[373,374] name[374,377] ([377,378] string[378,385|379,384]="third" )[385,386] ;[386,387] }[389,390] name[392,399] .[399,400] name[400,403] ([403,404] string[404,411|405,410]="after" )[411,412] ;[412,413] }[414,415] name[416,424] ([424,425] false[425,430] ,[430,431] true[432,436] )[436,437] ;[437,438] name[439,447] ([447,448] false[448,453] ,[453,454] false[455,460] )[460,461] ;[461,462] end=463
```

## parses: tree

```
Program[0,463] sourceType="module"
  body[0]: FunctionDeclaration[0,183]
    id: Identifier[9,12] name="run"
    params[0]: Identifier[13,23] name="useDefault"
    params[1]: Identifier[25,34] name="allErrors"
    body: BlockStatement[36,183]
      body: IfStatement[39,181]
        test: Identifier[43,53] name="useDefault"
        consequent: BlockStatement[55,85]
          body: ExpressionStatement[59,82]
            expression: CallExpression[59,81]
              callee: MemberExpression[59,70]
                object: Identifier[59,66] name="console"
                property: Identifier[67,70] name="log"
              arguments: Literal[71,80] value="default" raw="\"default\""
        alternate: BlockStatement[91,181]
          body[0]: ExpressionStatement[95,116]
            expression: CallExpression[95,115]
              callee: MemberExpression[95,106]
                object: Identifier[95,102] name="console"
                property: Identifier[103,106] name="log"
              arguments: Literal[107,114] value="start" raw="\"start\""
          body[1]: IfStatement[119,156]
            test: UnaryExpression[123,133] prefix operator="!"
              argument: Identifier[124,133] name="allErrors"
            consequent: ExpressionStatement[135,156]
              expression: CallExpression[135,155]
                callee: MemberExpression[135,146]
                  object: Identifier[135,142] name="console"
                  property: Identifier[143,146] name="log"
                arguments: Literal[147,154] value="guard" raw="\"guard\""
          body[2]: ExpressionStatement[159,178]
            expression: CallExpression[159,177]
              callee: MemberExpression[159,170]
                object: Identifier[159,166] name="console"
                property: Identifier[167,170] name="log"
              arguments: Literal[171,176] value="end" raw="\"end\""
  body[1]: ExpressionStatement[184,201]
    expression: CallExpression[184,200]
      callee: Identifier[184,187] name="run"
      arguments[0]: Literal[188,192] value=true raw="true"
      arguments[1]: Literal[194,199] value=false raw="false"
  body[2]: ExpressionStatement[202,220]
    expression: CallExpression[202,219]
      callee: Identifier[202,205] name="run"
      arguments[0]: Literal[206,211] value=false raw="false"
      arguments[1]: Literal[213,218] value=false raw="false"
  body[3]: ExpressionStatement[221,238]
    expression: CallExpression[221,237]
      callee: Identifier[221,224] name="run"
      arguments[0]: Literal[225,230] value=false raw="false"
      arguments[1]: Literal[232,236] value=true raw="true"
  body[4]: FunctionDeclaration[240,415]
    id: Identifier[249,257] name="withExit"
    params[0]: Identifier[258,262] name="test"
    params[1]: Identifier[264,268] name="stop"
    body: BlockStatement[270,415]
      body[0]: IfStatement[273,390]
        test: Identifier[277,281] name="test"
        consequent: BlockStatement[283,311]
          body: ExpressionStatement[287,308]
            expression: CallExpression[287,307]
              callee: MemberExpression[287,298]
                object: Identifier[287,294] name="console"
                property: Identifier[295,298] name="log"
              arguments: Literal[299,306] value="first" raw="\"first\""
        alternate: BlockStatement[317,390]
          body[0]: ExpressionStatement[321,343]
            expression: CallExpression[321,342]
              callee: MemberExpression[321,332]
                object: Identifier[321,328] name="console"
                property: Identifier[329,332] name="log"
              arguments: Literal[333,341] value="second" raw="\"second\""
          body[1]: IfStatement[346,363]
            test: Identifier[350,354] name="stop"
            consequent: ReturnStatement[356,363]
          body[2]: ExpressionStatement[366,387]
            expression: CallExpression[366,386]
              callee: MemberExpression[366,377]
                object: Identifier[366,373] name="console"
                property: Identifier[374,377] name="log"
              arguments: Literal[378,385] value="third" raw="\"third\""
      body[1]: ExpressionStatement[392,413]
        expression: CallExpression[392,412]
          callee: MemberExpression[392,403]
            object: Identifier[392,399] name="console"
            property: Identifier[400,403] name="log"
          arguments: Literal[404,411] value="after" raw="\"after\""
  body[5]: ExpressionStatement[416,438]
    expression: CallExpression[416,437]
      callee: Identifier[416,424] name="withExit"
      arguments[0]: Literal[425,430] value=false raw="false"
      arguments[1]: Literal[432,436] value=true raw="true"
  body[6]: ExpressionStatement[439,462]
    expression: CallExpression[439,461]
      callee: Identifier[439,447] name="withExit"
      arguments[0]: Literal[448,453] value=false raw="false"
      arguments[1]: Literal[455,460] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function run(useDefault, allErrors) {
  if (useDefault) {
    console.log("default");
  } else {
    console.log("start");
    if (!allErrors) console.log("guard");
    console.log("end");
  }
}
run(true, false);
run(false, false);
run(false, true);

function withExit(test, stop) {
  if (test) {
    console.log("first");
  } else {
    console.log("second");
    if (stop) return;
    console.log("third");
  }
  console.log("after");
}
withExit(false, true);
withExit(false, false);
```

## prints {"mode":"minify"}: code

```
function run(useDefault,allErrors){if(useDefault){console.log("default")}else{console.log("start");if(!allErrors)console.log("guard");console.log("end")}}run(true,false);run(false,false);run(false,true);function withExit(test,stop){if(test){console.log("first")}else{console.log("second");if(stop)return;console.log("third")}console.log("after")}withExit(false,true);withExit(false,false);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(useDefault,allErrors){useDefault?console.log("default"):(console.log("start"),allErrors||console.log("guard"),console.log("end"))}run(!0,!1),run(!1,!1),run(!1,!0);function withExit(test,stop){if(test)console.log("first");else{console.log("second");if(stop)return;console.log("third")}console.log("after")}withExit(!1,!0),withExit(!1,!1);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function run(e,l){e?console.log("default"):(console.log("start"),l||console.log("guard"),console.log("end"))}run(!0,!1),run(!1,!1),run(!1,!0);function withExit(e,l){if(e)console.log("first");else{console.log("second");if(l)return;console.log("third")}console.log("after")}withExit(!1,!0),withExit(!1,!1);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function run(useDefault,allErrors){useDefault?console.log("default"):(console.log("start"),allErrors||console.log("guard"),console.log("end"))}run(!0,!1),run(!1,!1),run(!1,!0);function withExit(test,stop){if(test)console.log("first");else{console.log("second");if(stop)return;console.log("third")}console.log("after")}withExit(!1,!0),withExit(!1,!1);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function e(e,l){e?console.log("default"):(console.log("start"),l||console.log("guard"),console.log("end"))}e(!0,!1),e(!1,!1),e(!1,!0);function l(e,l){if(e)console.log("first");else{console.log("second");if(l)return;console.log("third")}console.log("after")}l(!1,!0),l(!1,!1);
```

## prints {"mode":"copy"}: code

```
function run(useDefault, allErrors) {
	if (useDefault) {
		console.log("default");
	} else {
		console.log("start");
		if (!allErrors) console.log("guard");
		console.log("end");
	}
}
run(true, false);
run(false, false);
run(false, true);

function withExit(test, stop) {
	if (test) {
		console.log("first");
	} else {
		console.log("second");
		if (stop) return;
		console.log("third");
	}
	console.log("after");
}
withExit(false, true);
withExit(false, false);

```
