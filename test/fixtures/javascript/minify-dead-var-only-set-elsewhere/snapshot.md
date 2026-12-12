## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] )[25,26] {[27,28] name[30,33] .[33,34] name[34,38] ([38,39] string[39,42|40,41]="g" )[42,43] ;[43,44] }[45,46] function[47,55] name[56,62] ([62,63] )[63,64] {[65,66] name[68,69] ([69,70] )[70,71] ;[71,72] name[74,75] =[76,77] num[78,80] ;[80,81] throw[83,88] new[89,92] name[93,98] ([98,99] string[99,107|100,106]="thrown" )[107,108] ;[108,109] if[111,113] ([114,115] name[115,116] )[116,117] {[118,119] var[122,125] name[126,127] ;[127,128] }[130,131] }[132,133] function[134,142] name[143,147] ([147,148] )[148,149] {[150,151] name[153,154] ([154,155] )[155,156] ;[156,157] name[159,160] =[161,162] num[163,165] ;[165,166] throw[168,173] new[174,177] name[178,183] ([183,184] string[184,190|185,189]="kept" )[190,191] ;[191,192] if[194,196] ([197,198] name[198,199] )[199,200] {[201,202] var[205,208] name[209,210] ,[210,211] name[212,213] ;[213,214] }[216,217] }[218,219] try[220,223] {[224,225] name[227,233] ([233,234] )[234,235] ;[235,236] }[237,238] catch[239,244] ([245,246] name[246,251] )[251,252] {[253,254] name[256,259] .[259,260] name[260,264] ([264,265] name[265,270] .[270,271] name[271,278] )[278,279] ;[279,280] }[281,282] try[283,286] {[287,288] name[290,294] ([294,295] )[295,296] ;[296,297] }[298,299] catch[300,305] ([306,307] name[307,312] )[312,313] {[314,315] name[317,320] .[320,321] name[321,325] ([325,326] name[326,331] instanceof[332,342] name[343,352] )[352,353] ;[353,354] }[355,356] name[357,364] .[364,365] name[365,368] ([368,369] name[369,372] .[372,373] name[373,377] ([377,378] )[378,379] ,[379,380] typeof[381,387] name[388,389] )[389,390] ;[390,391] end=392
```

## parses: tree

```
Program[0,392] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,46]
    id: Identifier[23,24] name="g"
    body: BlockStatement[27,46]
      body: ExpressionStatement[30,44]
        expression: CallExpression[30,43]
          callee: MemberExpression[30,38]
            object: Identifier[30,33] name="log"
            property: Identifier[34,38] name="push"
          arguments: Literal[39,42] value="g" raw="\"g\""
  body[2]: FunctionDeclaration[47,133]
    id: Identifier[56,62] name="thrown"
    body: BlockStatement[65,133]
      body[0]: ExpressionStatement[68,72]
        expression: CallExpression[68,71]
          callee: Identifier[68,69] name="g"
      body[1]: ExpressionStatement[74,81]
        expression: AssignmentExpression[74,80] operator="="
          left: Identifier[74,75] name="x"
          right: Literal[78,80] value=10 raw="10"
      body[2]: ThrowStatement[83,109]
        argument: NewExpression[89,108]
          callee: Identifier[93,98] name="Error"
          arguments: Literal[99,107] value="thrown" raw="\"thrown\""
      body[3]: IfStatement[111,131]
        test: Identifier[115,116] name="x"
        consequent: BlockStatement[118,131]
          body: VariableDeclaration[122,128] kind="var"
            declarations: VariableDeclarator[126,127]
              id: Identifier[126,127] name="x"
  body[3]: FunctionDeclaration[134,219]
    id: Identifier[143,147] name="kept"
    body: BlockStatement[150,219]
      body[0]: ExpressionStatement[153,157]
        expression: CallExpression[153,156]
          callee: Identifier[153,154] name="g"
      body[1]: ExpressionStatement[159,166]
        expression: AssignmentExpression[159,165] operator="="
          left: Identifier[159,160] name="x"
          right: Literal[163,165] value=10 raw="10"
      body[2]: ThrowStatement[168,192]
        argument: NewExpression[174,191]
          callee: Identifier[178,183] name="Error"
          arguments: Literal[184,190] value="kept" raw="\"kept\""
      body[3]: IfStatement[194,217]
        test: Identifier[198,199] name="x"
        consequent: BlockStatement[201,217]
          body: VariableDeclaration[205,214] kind="var"
            declarations[0]: VariableDeclarator[209,210]
              id: Identifier[209,210] name="x"
            declarations[1]: VariableDeclarator[212,213]
              id: Identifier[212,213] name="g"
  body[4]: TryStatement[220,282]
    block: BlockStatement[224,238]
      body: ExpressionStatement[227,236]
        expression: CallExpression[227,235]
          callee: Identifier[227,233] name="thrown"
    handler: CatchClause[239,282]
      param: Identifier[246,251] name="error"
      body: BlockStatement[253,282]
        body: ExpressionStatement[256,280]
          expression: CallExpression[256,279]
            callee: MemberExpression[256,264]
              object: Identifier[256,259] name="log"
              property: Identifier[260,264] name="push"
            arguments: MemberExpression[265,278]
              object: Identifier[265,270] name="error"
              property: Identifier[271,278] name="message"
  body[5]: TryStatement[283,356]
    block: BlockStatement[287,299]
      body: ExpressionStatement[290,297]
        expression: CallExpression[290,296]
          callee: Identifier[290,294] name="kept"
    handler: CatchClause[300,356]
      param: Identifier[307,312] name="error"
      body: BlockStatement[314,356]
        body: ExpressionStatement[317,354]
          expression: CallExpression[317,353]
            callee: MemberExpression[317,325]
              object: Identifier[317,320] name="log"
              property: Identifier[321,325] name="push"
            arguments: BinaryExpression[326,352] operator="instanceof"
              left: Identifier[326,331] name="error"
              right: Identifier[343,352] name="TypeError"
  body[6]: ExpressionStatement[357,391]
    expression: CallExpression[357,390]
      callee: MemberExpression[357,368]
        object: Identifier[357,364] name="console"
        property: Identifier[365,368] name="log"
      arguments[0]: CallExpression[369,379]
        callee: MemberExpression[369,377]
          object: Identifier[369,372] name="log"
          property: Identifier[373,377] name="join"
      arguments[1]: UnaryExpression[381,389] prefix operator="typeof"
        argument: Identifier[388,389] name="x"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function g() {
  log.push("g");
}
function thrown() {
  g();
  x = 10;
  throw new Error("thrown");
  if (x) {
    var x;
  }
}
function kept() {
  g();
  x = 10;
  throw new Error("kept");
  if (x) {
    var x, g;
  }
}
try {
  thrown();
} catch (error) {
  log.push(error.message);
}
try {
  kept();
} catch (error) {
  log.push(error instanceof TypeError);
}
console.log(log.join(), typeof x);
```

## prints {"mode":"minify"}: code

```
var log=[];function g(){log.push("g")}function thrown(){g();x=10;throw new Error("thrown");if(x){var x}}function kept(){g();x=10;throw new Error("kept");if(x){var x,g}}try{thrown()}catch(error){log.push(error.message)}try{kept()}catch(error){log.push(error instanceof TypeError)}console.log(log.join(),typeof x);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function g(){log.push("g")}function thrown(){g();throw Error("thrown")}function kept(){(void 0)();throw Error("kept")}try{thrown()}catch(error){log.push(error.message)}try{kept()}catch(error){log.push(error instanceof TypeError)}console.log(log.join(),typeof x);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function g(){log.push(`g`)}function thrown(){g();throw Error(`thrown`)}function kept(){(void 0)();throw Error(`kept`)}try{thrown()}catch(error){log.push(error.message)}try{kept()}catch(error){log.push(error instanceof TypeError)}console.log(log.join(),typeof x);
```

## prints {"mode":"copy"}: code

```
var log = [];
function g() {
	log.push("g");
}
function thrown() {
	g();
	x = 10;
	throw new Error("thrown");
	if (x) {
		var x;
	}
}
function kept() {
	g();
	x = 10;
	throw new Error("kept");
	if (x) {
		var x, g;
	}
}
try {
	thrown();
} catch (error) {
	log.push(error.message);
}
try {
	kept();
} catch (error) {
	log.push(error instanceof TypeError);
}
console.log(log.join(), typeof x);

```
