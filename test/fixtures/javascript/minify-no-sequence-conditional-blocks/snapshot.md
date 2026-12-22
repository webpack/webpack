## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] )[17,18] {[19,20] if[22,24] ([25,26] name[26,30] )[30,31] {[32,33] name[36,43] .[43,44] name[44,47] ([47,48] string[48,54|49,53]="then" )[54,55] ;[55,56] name[59,66] .[66,67] name[67,70] ([70,71] string[71,77|72,76]="tail" )[77,78] ;[78,79] }[81,82] else[83,87] {[88,89] name[92,99] .[99,100] name[100,103] ([103,104] string[104,110|105,109]="else" )[110,111] ;[111,112] }[114,115] }[116,117] name[118,121] ([121,122] true[122,126] )[126,127] ;[127,128] name[129,132] ([132,133] false[133,138] )[138,139] ;[139,140] function[142,150] name[151,158] ([158,159] name[159,163] )[163,164] {[165,166] if[168,170] ([171,172] name[172,176] )[176,177] {[178,179] name[182,189] .[189,190] name[190,193] ([193,194] string[194,208|195,207]="before class" )[208,209] ;[209,210] ([213,214] class[214,219] extends[220,227] name[228,246] {[247,248] name[249,255] name[256,261] =[262,263] void[264,268] num[269,270] ;[270,271] }[272,273] )[273,274] ;[274,275] }[277,278] else[279,283] {[284,285] name[288,295] .[295,296] name[296,299] ([299,300] string[300,313|301,312]="after class" )[313,314] ;[314,315] }[317,318] }[319,320] try[321,324] {[325,326] name[328,335] ([335,336] true[336,340] )[340,341] ;[341,342] }[343,344] catch[345,350] ([351,352] name[352,357] )[357,358] {[359,360] name[362,369] .[369,370] name[370,373] ([373,374] name[374,379] .[379,380] name[380,384] )[384,385] ;[385,386] }[387,388] name[389,396] ([396,397] false[397,402] )[402,403] ;[403,404] end=405
```

## parses: tree

```
Program[0,405] sourceType="module"
  body[0]: FunctionDeclaration[0,117]
    id: Identifier[9,12] name="run"
    params: Identifier[13,17] name="test"
    body: BlockStatement[19,117]
      body: IfStatement[22,115]
        test: Identifier[26,30] name="test"
        consequent: BlockStatement[32,82]
          body[0]: ExpressionStatement[36,56]
            expression: CallExpression[36,55]
              callee: MemberExpression[36,47]
                object: Identifier[36,43] name="console"
                property: Identifier[44,47] name="log"
              arguments: Literal[48,54] value="then" raw="\"then\""
          body[1]: ExpressionStatement[59,79]
            expression: CallExpression[59,78]
              callee: MemberExpression[59,70]
                object: Identifier[59,66] name="console"
                property: Identifier[67,70] name="log"
              arguments: Literal[71,77] value="tail" raw="\"tail\""
        alternate: BlockStatement[88,115]
          body: ExpressionStatement[92,112]
            expression: CallExpression[92,111]
              callee: MemberExpression[92,103]
                object: Identifier[92,99] name="console"
                property: Identifier[100,103] name="log"
              arguments: Literal[104,110] value="else" raw="\"else\""
  body[1]: ExpressionStatement[118,128]
    expression: CallExpression[118,127]
      callee: Identifier[118,121] name="run"
      arguments: Literal[122,126] value=true raw="true"
  body[2]: ExpressionStatement[129,140]
    expression: CallExpression[129,139]
      callee: Identifier[129,132] name="run"
      arguments: Literal[133,138] value=false raw="false"
  body[3]: FunctionDeclaration[142,320]
    id: Identifier[151,158] name="guarded"
    params: Identifier[159,163] name="test"
    body: BlockStatement[165,320]
      body: IfStatement[168,318]
        test: Identifier[172,176] name="test"
        consequent: BlockStatement[178,278]
          body[0]: ExpressionStatement[182,210]
            expression: CallExpression[182,209]
              callee: MemberExpression[182,193]
                object: Identifier[182,189] name="console"
                property: Identifier[190,193] name="log"
              arguments: Literal[194,208] value="before class" raw="\"before class\""
          body[1]: ExpressionStatement[213,275]
            expression: ClassExpression[214,273]
              superClass: Identifier[228,246] name="missingConstructor"
              body: ClassBody[247,273]
                body: PropertyDefinition[249,271] static
                  key: Identifier[256,261] name="value"
                  value: UnaryExpression[264,270] prefix operator="void"
                    argument: Literal[269,270] value=0 raw="0"
        alternate: BlockStatement[284,318]
          body: ExpressionStatement[288,315]
            expression: CallExpression[288,314]
              callee: MemberExpression[288,299]
                object: Identifier[288,295] name="console"
                property: Identifier[296,299] name="log"
              arguments: Literal[300,313] value="after class" raw="\"after class\""
  body[4]: TryStatement[321,388]
    block: BlockStatement[325,344]
      body: ExpressionStatement[328,342]
        expression: CallExpression[328,341]
          callee: Identifier[328,335] name="guarded"
          arguments: Literal[336,340] value=true raw="true"
    handler: CatchClause[345,388]
      param: Identifier[352,357] name="error"
      body: BlockStatement[359,388]
        body: ExpressionStatement[362,386]
          expression: CallExpression[362,385]
            callee: MemberExpression[362,373]
              object: Identifier[362,369] name="console"
              property: Identifier[370,373] name="log"
            arguments: MemberExpression[374,384]
              object: Identifier[374,379] name="error"
              property: Identifier[380,384] name="name"
  body[5]: ExpressionStatement[389,404]
    expression: CallExpression[389,403]
      callee: Identifier[389,396] name="guarded"
      arguments: Literal[397,402] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function run(test) {
  if (test) {
    console.log("then");
    console.log("tail");
  } else {
    console.log("else");
  }
}
run(true);
run(false);

function guarded(test) {
  if (test) {
    console.log("before class");
    (
      class extends missingConstructor {
        static value=void 0;
      }
    );
  } else {
    console.log("after class");
  }
}
try {
  guarded(true);
} catch (error) {
  console.log(error.name);
}
guarded(false);
```

## prints {"mode":"minify"}: code

```
function run(test){if(test){console.log("then");console.log("tail")}else{console.log("else")}}run(true);run(false);function guarded(test){if(test){console.log("before class");(class extends missingConstructor{static value=void 0})}else{console.log("after class")}}try{guarded(true)}catch(error){console.log(error.name)}guarded(false);
```

## prints {"mode":"minify","ecma":2020,"compress":{"sequences":false,"pure_conversions":false},"mangle":false,"format":{"braces":true},"module":true}: code

```
function run(test){if(test)console.log(`then`),console.log(`tail`);else console.log(`else`)}run(!0);run(!1);function guarded(test){if(test){console.log(`before class`);(class extends missingConstructor{static value})}else console.log(`after class`)}try{guarded(!0)}catch(error){console.log(error.name)}guarded(!1);
```

## prints {"mode":"minify","ecma":2020,"compress":{"sequences":false,"pure_conversions":false},"mangle":true,"format":{"braces":true},"module":true}: code

```
function e(e){if(e)console.log(`then`),console.log(`tail`);else console.log(`else`)}e(!0);e(!1);function o(e){if(e){console.log(`before class`);(class extends missingConstructor{static value})}else console.log(`after class`)}try{o(!0)}catch(e){console.log(e.name)}o(!1);
```

## prints {"mode":"copy"}: code

```
function run(test) {
	if (test) {
		console.log("then");
		console.log("tail");
	} else {
		console.log("else");
	}
}
run(true);
run(false);

function guarded(test) {
	if (test) {
		console.log("before class");
		(class extends missingConstructor { static value = void 0; });
	} else {
		console.log("after class");
	}
}
try {
	guarded(true);
} catch (error) {
	console.log(error.name);
}
guarded(false);

```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{"sequences":false,"pure_conversions":false},"mangle":false,"format":{"braces":true,"ecma":2020}}: code

```
function run(test){if(test)console.log(`then`),console.log(`tail`);else console.log(`else`)}run(!0);run(!1);function guarded(test){if(test){console.log(`before class`);(class extends missingConstructor{static value})}else console.log(`after class`)}try{guarded(!0)}catch(error){console.log(error.name)}guarded(!1);
```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{"sequences":false,"pure_conversions":false},"mangle":true,"format":{"braces":true,"ecma":2020}}: code

```
function e(e){if(e)console.log(`then`),console.log(`tail`);else console.log(`else`)}e(!0);e(!1);function o(e){if(e){console.log(`before class`);(class extends missingConstructor{static value})}else console.log(`after class`)}try{o(!0)}catch(e){console.log(e.name)}o(!1);
```
