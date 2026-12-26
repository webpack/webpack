## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,27] ([27,28] )[28,29] {[30,31] if[33,35] ([36,37] name[37,42] =[43,44] num[45,46] )[46,47] {[48,49] if[52,54] ([55,56] ([56,57] {[57,58] }[58,59] )[59,60] ??[61,63] num[64,65] )[65,66] return[67,73] num[74,75] ;[75,76] }[78,79] else[80,84] {[85,86] var[89,92] name[93,99] =[100,101] name[102,109] .[109,110] name[110,113] ([113,114] string[114,120|115,119]="else" )[120,121] ;[121,122] }[124,125] }[126,127] name[128,131] ([131,132] )[132,133] ;[133,134] name[135,142] .[142,143] name[143,146] ([146,147] name[147,152] )[152,153] ;[153,154] function[156,164] name[165,171] ([171,172] name[172,177] )[177,178] {[179,180] try[182,185] {[186,187] throw[190,195] name[196,201] ;[201,202] }[204,205] catch[206,211] ([212,213] name[213,218] )[218,219] {[220,221] if[224,226] ([227,228] name[228,233] )[233,234] {[235,236] name[240,247] .[247,248] name[248,251] ([251,252] string[252,260|253,259]="caught" ,[260,261] name[262,267] )[267,268] ;[268,269] }[272,273] else[274,278] if[279,281] ([282,283] name[283,288] =[289,290] num[291,292] )[292,293] {[294,295] return[299,305] num[306,307] ;[307,308] }[311,312] }[314,315] }[316,317] name[318,324] ([324,325] num[325,326] )[326,327] ;[327,328] name[329,335] ([335,336] num[336,337] )[337,338] ;[338,339] function[341,349] name[350,358] ([358,359] name[359,364] )[364,365] {[366,367] if[369,371] ([372,373] !/~[373,374] name[374,379] )[379,380] name[381,386] =[387,388] num[389,390] ;[390,391] return[393,399] name[400,405] ;[405,406] }[407,408] name[409,416] .[416,417] name[417,420] ([420,421] name[421,429] ([429,430] num[430,431] )[431,432] ,[432,433] name[434,442] ([442,443] num[443,444] )[444,445] )[445,446] ;[446,447] end=448
```

## parses: tree

```
Program[0,448] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="value"
      init: Literal[12,13] value=2 raw="2"
  body[1]: FunctionDeclaration[15,127]
    id: Identifier[24,27] name="run"
    body: BlockStatement[30,127]
      body: IfStatement[33,125]
        test: AssignmentExpression[37,46] operator="="
          left: Identifier[37,42] name="value"
          right: Literal[45,46] value=0 raw="0"
        consequent: BlockStatement[48,79]
          body: IfStatement[52,76]
            test: LogicalExpression[56,65] operator="??"
              left: ObjectExpression[57,59]
              right: Literal[64,65] value=0 raw="0"
            consequent: ReturnStatement[67,76]
              argument: Literal[74,75] value=0 raw="0"
        alternate: BlockStatement[85,125]
          body: VariableDeclaration[89,122] kind="var"
            declarations: VariableDeclarator[93,121]
              id: Identifier[93,99] name="unused"
              init: CallExpression[102,121]
                callee: MemberExpression[102,113]
                  object: Identifier[102,109] name="console"
                  property: Identifier[110,113] name="log"
                arguments: Literal[114,120] value="else" raw="\"else\""
  body[2]: ExpressionStatement[128,134]
    expression: CallExpression[128,133]
      callee: Identifier[128,131] name="run"
  body[3]: ExpressionStatement[135,154]
    expression: CallExpression[135,153]
      callee: MemberExpression[135,146]
        object: Identifier[135,142] name="console"
        property: Identifier[143,146] name="log"
      arguments: Identifier[147,152] name="value"
  body[4]: FunctionDeclaration[156,317]
    id: Identifier[165,171] name="caught"
    params: Identifier[172,177] name="input"
    body: BlockStatement[179,317]
      body: TryStatement[182,315]
        block: BlockStatement[186,205]
          body: ThrowStatement[190,202]
            argument: Identifier[196,201] name="input"
        handler: CatchClause[206,315]
          param: Identifier[213,218] name="error"
          body: BlockStatement[220,315]
            body: IfStatement[224,312]
              test: Identifier[228,233] name="error"
              consequent: BlockStatement[235,273]
                body: ExpressionStatement[240,269]
                  expression: CallExpression[240,268]
                    callee: MemberExpression[240,251]
                      object: Identifier[240,247] name="console"
                      property: Identifier[248,251] name="log"
                    arguments[0]: Literal[252,260] value="caught" raw="\"caught\""
                    arguments[1]: Identifier[262,267] name="error"
              alternate: IfStatement[279,312]
                test: AssignmentExpression[283,292] operator="="
                  left: Identifier[283,288] name="value"
                  right: Literal[291,292] value=0 raw="0"
                consequent: BlockStatement[294,312]
                  body: ReturnStatement[299,308]
                    argument: Literal[306,307] value=0 raw="0"
  body[5]: ExpressionStatement[318,328]
    expression: CallExpression[318,327]
      callee: Identifier[318,324] name="caught"
      arguments: Literal[325,326] value=1 raw="1"
  body[6]: ExpressionStatement[329,339]
    expression: CallExpression[329,338]
      callee: Identifier[329,335] name="caught"
      arguments: Literal[336,337] value=0 raw="0"
  body[7]: FunctionDeclaration[341,408]
    id: Identifier[350,358] name="assigned"
    params: Identifier[359,364] name="input"
    body: BlockStatement[366,408]
      body[0]: IfStatement[369,391]
        test: UnaryExpression[373,379] prefix operator="!"
          argument: Identifier[374,379] name="input"
        consequent: ExpressionStatement[381,391]
          expression: AssignmentExpression[381,390] operator="="
            left: Identifier[381,386] name="input"
            right: Literal[389,390] value=3 raw="3"
      body[1]: ReturnStatement[393,406]
        argument: Identifier[400,405] name="input"
  body[8]: ExpressionStatement[409,447]
    expression: CallExpression[409,446]
      callee: MemberExpression[409,420]
        object: Identifier[409,416] name="console"
        property: Identifier[417,420] name="log"
      arguments[0]: CallExpression[421,432]
        callee: Identifier[421,429] name="assigned"
        arguments: Literal[430,431] value=0 raw="0"
      arguments[1]: CallExpression[434,445]
        callee: Identifier[434,442] name="assigned"
        arguments: Literal[443,444] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var value = 2;
function run() {
  if (value = 0) {
    if ({} ?? 0) return 0;
  } else {
    var unused = console.log("else");
  }
}
run();
console.log(value);

function caught(input) {
  try {
    throw input;
  } catch (error) {
    if (error) {
      console.log("caught", error);
    } else if (value = 0) {
      return 0;
    }
  }
}
caught(1);
caught(0);

function assigned(input) {
  if (!input) input = 3;
  return input;
}
console.log(assigned(0), assigned(2));
```

## prints {"mode":"minify"}: code

```
var value=2;function run(){if(value=0){if({}??0)return 0}else{var unused=console.log("else")}}run();console.log(value);function caught(input){try{throw input}catch(error){if(error){console.log("caught",error)}else if(value=0){return 0}}}caught(1);caught(0);function assigned(input){if(!input)input=3;return input}console.log(assigned(0),assigned(2));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"ecma":2021}: code

```
var value=2;function run(){if(value=0){if({})return 0}else console.log(`else`)}run(),console.log(value);function caught(input){try{throw input}catch(error){if(error)console.log(`caught`,error);else if(value=0)return 0}}caught(1),caught(0);function assigned(input){return input||=3,input}console.log(assigned(0),assigned(2));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":true,"toplevel":true,"ecma":2024}: code

```
var o=2;!function(){if(o=0){if({})return}else console.log(`else`)}(),console.log(o);function e(e){try{throw e}catch(e){if(e)console.log(`caught`,e);else if(o=0)return 0}}e(1),e(0);function n(o){return o||=3,o}console.log(n(0),n(2));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true,"ecma":2026,"format":{"semicolons":false}}: code

```
var value=2
function run(){if(value=0){if({})return 0}else console.log("else")}run(),console.log(value)
function caught(e){try{throw e}catch(e){if(e)console.log("caught",e)
else if(value=0)return 0}}caught(1),caught(0)
function assigned(e){return e||=3,e}console.log(assigned(0),assigned(2))

```

## prints {"mode":"copy"}: code

```
var value = 2;
function run() {
	if (value = 0) {
		if (({}) ?? 0) return 0;
	} else {
		var unused = console.log("else");
	}
}
run();
console.log(value);

function caught(input) {
	try {
		throw input;
	} catch (error) {
		if (error) {
			console.log("caught", error);
		} else if (value = 0) {
			return 0;
		}
	}
}
caught(1);
caught(0);

function assigned(input) {
	if (!input) input = 3;
	return input;
}
console.log(assigned(0), assigned(2));

```
