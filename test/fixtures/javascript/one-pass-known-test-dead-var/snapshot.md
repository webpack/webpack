## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] }[9,10] ;[10,11] function[12,20] name[21,22] ([22,23] name[23,24] )[24,25] {[26,27] if[29,31] ([32,33] ([33,34] name[34,35] .[35,36] name[36,37] =[38,39] num[40,41] ,[41,42] num[43,44] )[44,45] )[45,46] {[47,48] name[51,58] .[58,59] name[59,62] ([62,63] string[63,66|64,65]="A" )[66,67] ;[67,68] }[70,71] else[72,76] {[77,78] var[81,84] name[85,91] ;[91,92] name[95,102] .[102,103] name[103,106] ([106,107] string[107,110|108,109]="B" )[110,111] ;[111,112] }[114,115] return[117,123] name[124,125] .[125,126] name[126,127] ;[127,128] }[129,130] name[131,138] .[138,139] name[139,142] ([142,143] name[143,144] ([144,145] name[145,146] )[146,147] )[147,148] ;[148,149] function[150,158] name[159,160] ([160,161] name[161,162] )[162,163] {[164,165] if[167,169] ([170,171] ([171,172] name[172,173] .[173,174] name[174,175] =[176,177] num[178,179] ,[179,180] num[181,182] )[182,183] )[183,184] {[185,186] var[189,192] name[193,197] ;[197,198] name[201,208] .[208,209] name[209,212] ([212,213] string[213,216|214,215]="B" )[216,217] ;[217,218] }[220,221] else[222,226] {[227,228] name[231,238] .[238,239] name[239,242] ([242,243] string[243,246|244,245]="A" ,[246,247] typeof[248,254] name[255,259] )[259,260] ;[260,261] }[263,264] }[265,266] name[267,268] ([268,269] name[269,270] )[270,271] ;[271,272] function[273,281] name[282,283] ([283,284] name[284,285] )[285,286] {[287,288] if[290,292] ([293,294] ([294,295] name[295,296] .[296,297] name[297,298] =[299,300] num[301,302] ,[302,303] num[304,305] )[305,306] )[306,307] {[308,309] name[312,319] .[319,320] name[320,323] ([323,324] string[324,327|325,326]="A" )[327,328] ;[328,329] }[331,332] else[333,337] {[338,339] var[342,345] name[346,353] ;[353,354] function[357,365] name[366,371] ([371,372] )[372,373] {[374,375] }[375,376] }[378,379] return[381,387] typeof[388,394] name[395,400] ;[400,401] }[402,403] name[404,411] .[411,412] name[412,415] ([415,416] name[416,417] ([417,418] name[418,419] )[419,420] )[420,421] ;[421,422] end=423
```

## parses: tree

```
Program[0,423] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,10]
  body[1]: FunctionDeclaration[12,130]
    id: Identifier[21,22] name="f"
    params: Identifier[23,24] name="a"
    body: BlockStatement[26,130]
      body[0]: IfStatement[29,115]
        test: SequenceExpression[34,44]
          expressions[0]: AssignmentExpression[34,41] operator="="
            left: MemberExpression[34,37]
              object: Identifier[34,35] name="a"
              property: Identifier[36,37] name="x"
            right: Literal[40,41] value=1 raw="1"
          expressions[1]: Literal[43,44] value=1 raw="1"
        consequent: BlockStatement[47,71]
          body: ExpressionStatement[51,68]
            expression: CallExpression[51,67]
              callee: MemberExpression[51,62]
                object: Identifier[51,58] name="console"
                property: Identifier[59,62] name="log"
              arguments: Literal[63,66] value="A" raw="\"A\""
        alternate: BlockStatement[77,115]
          body[0]: VariableDeclaration[81,92] kind="var"
            declarations: VariableDeclarator[85,91]
              id: Identifier[85,91] name="unused"
          body[1]: ExpressionStatement[95,112]
            expression: CallExpression[95,111]
              callee: MemberExpression[95,106]
                object: Identifier[95,102] name="console"
                property: Identifier[103,106] name="log"
              arguments: Literal[107,110] value="B" raw="\"B\""
      body[1]: ReturnStatement[117,128]
        argument: MemberExpression[124,127]
          object: Identifier[124,125] name="a"
          property: Identifier[126,127] name="x"
  body[2]: ExpressionStatement[131,149]
    expression: CallExpression[131,148]
      callee: MemberExpression[131,142]
        object: Identifier[131,138] name="console"
        property: Identifier[139,142] name="log"
      arguments: CallExpression[143,147]
        callee: Identifier[143,144] name="f"
        arguments: Identifier[145,146] name="o"
  body[3]: FunctionDeclaration[150,266]
    id: Identifier[159,160] name="g"
    params: Identifier[161,162] name="a"
    body: BlockStatement[164,266]
      body: IfStatement[167,264]
        test: SequenceExpression[172,182]
          expressions[0]: AssignmentExpression[172,179] operator="="
            left: MemberExpression[172,175]
              object: Identifier[172,173] name="a"
              property: Identifier[174,175] name="y"
            right: Literal[178,179] value=2 raw="2"
          expressions[1]: Literal[181,182] value=0 raw="0"
        consequent: BlockStatement[185,221]
          body[0]: VariableDeclaration[189,198] kind="var"
            declarations: VariableDeclarator[193,197]
              id: Identifier[193,197] name="read"
          body[1]: ExpressionStatement[201,218]
            expression: CallExpression[201,217]
              callee: MemberExpression[201,212]
                object: Identifier[201,208] name="console"
                property: Identifier[209,212] name="log"
              arguments: Literal[213,216] value="B" raw="\"B\""
        alternate: BlockStatement[227,264]
          body: ExpressionStatement[231,261]
            expression: CallExpression[231,260]
              callee: MemberExpression[231,242]
                object: Identifier[231,238] name="console"
                property: Identifier[239,242] name="log"
              arguments[0]: Literal[243,246] value="A" raw="\"A\""
              arguments[1]: UnaryExpression[248,259] prefix operator="typeof"
                argument: Identifier[255,259] name="read"
  body[4]: ExpressionStatement[267,272]
    expression: CallExpression[267,271]
      callee: Identifier[267,268] name="g"
      arguments: Identifier[269,270] name="o"
  body[5]: FunctionDeclaration[273,403]
    id: Identifier[282,283] name="h"
    params: Identifier[284,285] name="a"
    body: BlockStatement[287,403]
      body[0]: IfStatement[290,379]
        test: SequenceExpression[295,305]
          expressions[0]: AssignmentExpression[295,302] operator="="
            left: MemberExpression[295,298]
              object: Identifier[295,296] name="a"
              property: Identifier[297,298] name="z"
            right: Literal[301,302] value=3 raw="3"
          expressions[1]: Literal[304,305] value=1 raw="1"
        consequent: BlockStatement[308,332]
          body: ExpressionStatement[312,329]
            expression: CallExpression[312,328]
              callee: MemberExpression[312,323]
                object: Identifier[312,319] name="console"
                property: Identifier[320,323] name="log"
              arguments: Literal[324,327] value="A" raw="\"A\""
        alternate: BlockStatement[338,379]
          body[0]: VariableDeclaration[342,354] kind="var"
            declarations: VariableDeclarator[346,353]
              id: Identifier[346,353] name="hoisted"
          body[1]: FunctionDeclaration[357,376]
            id: Identifier[366,371] name="inner"
            body: BlockStatement[374,376]
      body[1]: ReturnStatement[381,401]
        argument: UnaryExpression[388,400] prefix operator="typeof"
          argument: Identifier[395,400] name="inner"
  body[6]: ExpressionStatement[404,422]
    expression: CallExpression[404,421]
      callee: MemberExpression[404,415]
        object: Identifier[404,411] name="console"
        property: Identifier[412,415] name="log"
      arguments: CallExpression[416,420]
        callee: Identifier[416,417] name="h"
        arguments: Identifier[418,419] name="o"
```

## prints {"mode":"beautify"}: code

```
var o = {};
function f(a) {
  if (a.x = 1, 1) {
    console.log("A");
  } else {
    var unused;
    console.log("B");
  }
  return a.x;
}
console.log(f(o));
function g(a) {
  if (a.y = 2, 0) {
    var read;
    console.log("B");
  } else {
    console.log("A", typeof read);
  }
}
g(o);
function h(a) {
  if (a.z = 3, 1) {
    console.log("A");
  } else {
    var hoisted;
    function inner() {}
  }
  return typeof inner;
}
console.log(h(o));
```

## prints {"mode":"minify"}: code

```
var o={};function f(a){if(a.x=1,1){console.log("A")}else{var unused;console.log("B")}return a.x}console.log(f(o));function g(a){if(a.y=2,0){var read;console.log("B")}else{console.log("A",typeof read)}}g(o);function h(a){if(a.z=3,1){console.log("A")}else{var hoisted;function inner(){}}return typeof inner}console.log(h(o));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var o={};console.log(function(a){return a.x=1,console.log("A"),a.x}(o)),o.y=2,console.log("A","undefined"),console.log(function(a){if(a.z=3,1)console.log("A");else{function inner(){}}return typeof inner}(o));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var o={};function f(a){return a.x=1,console.log("A"),a.x}console.log(f(o));function g(a){a.y=2,console.log("A","undefined")}g(o);function h(a){if(a.z=3,1)console.log("A");else{function inner(){}}return typeof inner}console.log(h(o));
```

## prints {"mode":"copy"}: code

```
var o = {};
function f(a) {
	if ((a.x = 1, 1)) {
		console.log("A");
	} else {
		var unused;
		console.log("B");
	}
	return a.x;
}
console.log(f(o));
function g(a) {
	if ((a.y = 2, 0)) {
		var read;
		console.log("B");
	} else {
		console.log("A", typeof read);
	}
}
g(o);
function h(a) {
	if ((a.z = 3, 1)) {
		console.log("A");
	} else {
		var hoisted;
		function inner() {}
	}
	return typeof inner;
}
console.log(h(o));

```
