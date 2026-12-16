## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] var[16,19] name[20,28] =[29,30] name[31,38] .[38,39] name[39,42] ;[42,43] function[44,52] name[53,56] ([56,57] )[57,58] {[59,60] name[62,72] .[72,73] name[73,80] .[80,81] name[81,84] =[85,86] function[87,95] ([96,97] name[97,102] )[102,103] {[104,105] name[108,113] .[113,114] name[114,118] ([118,119] string[119,125|120,124]="dot:" +/-[126,127] name[128,133] )[133,134] ;[134,135] }[137,138] ;[138,139] return[141,147] {[148,149] name[150,155] :[155,156] num[157,158] }[159,160] ;[160,161] }[162,163] var[164,167] name[168,173] =[174,175] name[176,179] ([179,180] )[180,181] ;[181,182] name[183,190] .[190,191] name[191,194] ([194,195] name[195,200] .[200,201] name[201,206] )[206,207] ;[207,208] name[209,219] .[219,220] name[220,227] .[227,228] name[228,231] =[232,233] name[234,242] ;[242,243] function[244,252] name[253,261] ([261,262] )[262,263] {[264,265] name[267,277] [[277,278] string[278,287|279,286]="console" ][287,288] .[288,289] name[289,292] =[293,294] function[295,303] ([304,305] name[305,310] )[310,311] {[312,313] name[316,321] .[321,322] name[322,326] ([326,327] string[327,338|328,337]="computed:" +/-[339,340] name[341,346] )[346,347] ;[347,348] }[350,351] ;[351,352] return[354,360] {[361,362] name[363,368] :[368,369] num[370,371] }[372,373] ;[373,374] }[375,376] var[377,380] name[381,387] =[388,389] name[390,398] ([398,399] )[399,400] ;[400,401] name[402,409] .[409,410] name[410,413] ([413,414] name[414,420] .[420,421] name[421,426] )[426,427] ;[427,428] name[429,439] [[439,440] string[440,449|441,448]="console" ][449,450] .[450,451] name[451,454] =[455,456] name[457,465] ;[465,466] name[467,474] .[474,475] name[475,478] ([478,479] name[479,484] .[484,485] name[485,489] ([489,490] )[490,491] )[491,492] ;[492,493] end=494
```

## parses: tree

```
Program[0,494] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="calls"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,43] kind="var"
    declarations: VariableDeclarator[20,42]
      id: Identifier[20,28] name="original"
      init: MemberExpression[31,42]
        object: Identifier[31,38] name="console"
        property: Identifier[39,42] name="log"
  body[2]: FunctionDeclaration[44,163]
    id: Identifier[53,56] name="dot"
    body: BlockStatement[59,163]
      body[0]: ExpressionStatement[62,139]
        expression: AssignmentExpression[62,138] operator="="
          left: MemberExpression[62,84]
            object: MemberExpression[62,80]
              object: Identifier[62,72] name="globalThis"
              property: Identifier[73,80] name="console"
            property: Identifier[81,84] name="log"
          right: FunctionExpression[87,138]
            params: Identifier[97,102] name="value"
            body: BlockStatement[104,138]
              body: ExpressionStatement[108,135]
                expression: CallExpression[108,134]
                  callee: MemberExpression[108,118]
                    object: Identifier[108,113] name="calls"
                    property: Identifier[114,118] name="push"
                  arguments: BinaryExpression[119,133] operator="+"
                    left: Literal[119,125] value="dot:" raw="\"dot:\""
                    right: Identifier[128,133] name="value"
      body[1]: ReturnStatement[141,161]
        argument: ObjectExpression[148,160]
          properties: Property[150,158] kind="init"
            key: Identifier[150,155] name="value"
            value: Literal[157,158] value=1 raw="1"
  body[3]: VariableDeclaration[164,182] kind="var"
    declarations: VariableDeclarator[168,181]
      id: Identifier[168,173] name="first"
      init: CallExpression[176,181]
        callee: Identifier[176,179] name="dot"
  body[4]: ExpressionStatement[183,208]
    expression: CallExpression[183,207]
      callee: MemberExpression[183,194]
        object: Identifier[183,190] name="console"
        property: Identifier[191,194] name="log"
      arguments: MemberExpression[195,206]
        object: Identifier[195,200] name="first"
        property: Identifier[201,206] name="value"
  body[5]: ExpressionStatement[209,243]
    expression: AssignmentExpression[209,242] operator="="
      left: MemberExpression[209,231]
        object: MemberExpression[209,227]
          object: Identifier[209,219] name="globalThis"
          property: Identifier[220,227] name="console"
        property: Identifier[228,231] name="log"
      right: Identifier[234,242] name="original"
  body[6]: FunctionDeclaration[244,376]
    id: Identifier[253,261] name="computed"
    body: BlockStatement[264,376]
      body[0]: ExpressionStatement[267,352]
        expression: AssignmentExpression[267,351] operator="="
          left: MemberExpression[267,292]
            object: MemberExpression[267,288] computed
              object: Identifier[267,277] name="globalThis"
              property: Literal[278,287] value="console" raw="\"console\""
            property: Identifier[289,292] name="log"
          right: FunctionExpression[295,351]
            params: Identifier[305,310] name="value"
            body: BlockStatement[312,351]
              body: ExpressionStatement[316,348]
                expression: CallExpression[316,347]
                  callee: MemberExpression[316,326]
                    object: Identifier[316,321] name="calls"
                    property: Identifier[322,326] name="push"
                  arguments: BinaryExpression[327,346] operator="+"
                    left: Literal[327,338] value="computed:" raw="\"computed:\""
                    right: Identifier[341,346] name="value"
      body[1]: ReturnStatement[354,374]
        argument: ObjectExpression[361,373]
          properties: Property[363,371] kind="init"
            key: Identifier[363,368] name="value"
            value: Literal[370,371] value=2 raw="2"
  body[7]: VariableDeclaration[377,401] kind="var"
    declarations: VariableDeclarator[381,400]
      id: Identifier[381,387] name="second"
      init: CallExpression[390,400]
        callee: Identifier[390,398] name="computed"
  body[8]: ExpressionStatement[402,428]
    expression: CallExpression[402,427]
      callee: MemberExpression[402,413]
        object: Identifier[402,409] name="console"
        property: Identifier[410,413] name="log"
      arguments: MemberExpression[414,426]
        object: Identifier[414,420] name="second"
        property: Identifier[421,426] name="value"
  body[9]: ExpressionStatement[429,466]
    expression: AssignmentExpression[429,465] operator="="
      left: MemberExpression[429,454]
        object: MemberExpression[429,450] computed
          object: Identifier[429,439] name="globalThis"
          property: Literal[440,449] value="console" raw="\"console\""
        property: Identifier[451,454] name="log"
      right: Identifier[457,465] name="original"
  body[10]: ExpressionStatement[467,493]
    expression: CallExpression[467,492]
      callee: MemberExpression[467,478]
        object: Identifier[467,474] name="console"
        property: Identifier[475,478] name="log"
      arguments: CallExpression[479,491]
        callee: MemberExpression[479,489]
          object: Identifier[479,484] name="calls"
          property: Identifier[485,489] name="join"
```

## prints {"mode":"beautify"}: code

```
var calls = [];
var original = console.log;
function dot() {
  globalThis.console.log =
    function(value) {
      calls.push("dot:" + value);
    };
  return { value: 1 };
}
var first = dot();
console.log(first.value);
globalThis.console.log = original;
function computed() {
  globalThis["console"].log =
    function(value) {
      calls.push("computed:" + value);
    };
  return { value: 2 };
}
var second = computed();
console.log(second.value);
globalThis["console"].log = original;
console.log(calls.join());
```

## prints {"mode":"minify"}: code

```
var calls=[];var original=console.log;function dot(){globalThis.console.log=function(value){calls.push("dot:"+value)};return{value:1}}var first=dot();console.log(first.value);globalThis.console.log=original;function computed(){globalThis["console"].log=function(value){calls.push("computed:"+value)};return{value:2}}var second=computed();console.log(second.value);globalThis["console"].log=original;console.log(calls.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var calls=[],original=console.log,first=(globalThis.console.log=function(value){calls.push("dot:"+value)},{value:1});console.log(first.value),globalThis.console.log=original;var second=(globalThis.console.log=function(value){calls.push("computed:"+value)},{value:2});console.log(second.value),globalThis.console.log=original,console.log(calls.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true}: code

```
var calls=[],original=console.log,first=(globalThis.console.log=function(o){calls.push("dot:"+o)},{value:1});console.log(first.value),globalThis.console.log=original;var second=(globalThis.console.log=function(o){calls.push("computed:"+o)},{value:2});console.log(second.value),globalThis.console.log=original,console.log(calls.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
var calls=[],original=console.log;function dot(){globalThis.console.log=function(value){calls.push("dot:"+value)};return{value:1}}var first=dot();console.log(first.value),globalThis.console.log=original;function computed(){globalThis.console.log=function(value){calls.push("computed:"+value)};return{value:2}}var second=computed();console.log(second.value),globalThis.console.log=original,console.log(calls.join());
```

## prints {"mode":"copy"}: code

```
var calls = [];
var original = console.log;
function dot() {
	globalThis.console.log = function (value) {
		calls.push("dot:" + value);
	};
	return { value: 1 };
}
var first = dot();
console.log(first.value);
globalThis.console.log = original;
function computed() {
	globalThis["console"].log = function (value) {
		calls.push("computed:" + value);
	};
	return { value: 2 };
}
var second = computed();
console.log(second.value);
globalThis["console"].log = original;
console.log(calls.join());

```
