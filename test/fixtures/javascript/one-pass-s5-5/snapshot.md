## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] name[18,25] .[25,26] name[26,29] ([29,30] string[30,35|31,34]="one" )[35,36] ;[36,37] }[38,39] function[40,48] name[49,54] ([54,55] )[55,56] {[57,58] name[60,67] .[67,68] name[68,71] ([71,72] string[72,79|73,78]="other" )[79,80] ;[80,81] }[82,83] var[84,87] name[88,94] ;[94,95] function[96,104] name[105,109] ([109,110] name[110,114] )[114,115] {[116,117] switch[119,125] ([126,127] name[127,131] )[131,132] {[133,134] case[137,141] num[142,143] :[143,144] name[148,151] ([151,152] )[152,153] ;[153,154] break[158,163] ;[163,164] default[167,174] :[174,175] name[179,184] ([184,185] )[185,186] ;[186,187] }[189,190] name[192,199] .[199,200] name[200,203] ([203,204] string[204,211|205,210]="after" )[211,212] ;[212,213] }[214,215] function[216,224] name[225,229] ([229,230] name[230,234] )[234,235] {[236,237] switch[239,245] ([246,247] name[247,251] )[251,252] {[253,254] case[257,261] num[262,263] :[263,264] name[268,274] =[275,276] string[277,282|278,281]="one" ;[282,283] break[287,292] ;[292,293] default[296,303] :[303,304] name[308,314] =[315,316] string[317,324|318,323]="other" ;[324,325] }[327,328] }[329,330] name[331,335] ([335,336] num[336,337] )[337,338] ;[338,339] name[340,344] ([344,345] num[345,346] )[346,347] ;[347,348] name[349,353] ([353,354] num[354,355] )[355,356] ;[356,357] name[358,365] .[365,366] name[366,369] ([369,370] name[370,376] )[376,377] ;[377,378] name[379,383] ([383,384] num[384,385] )[385,386] ;[386,387] name[388,395] .[395,396] name[396,399] ([399,400] name[400,406] )[406,407] ;[407,408] end=409
```

## parses: tree

```
Program[0,409] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,12] name="one"
    body: BlockStatement[15,39]
      body: ExpressionStatement[18,37]
        expression: CallExpression[18,36]
          callee: MemberExpression[18,29]
            object: Identifier[18,25] name="console"
            property: Identifier[26,29] name="log"
          arguments: Literal[30,35] value="one" raw="\"one\""
  body[1]: FunctionDeclaration[40,83]
    id: Identifier[49,54] name="other"
    body: BlockStatement[57,83]
      body: ExpressionStatement[60,81]
        expression: CallExpression[60,80]
          callee: MemberExpression[60,71]
            object: Identifier[60,67] name="console"
            property: Identifier[68,71] name="log"
          arguments: Literal[72,79] value="other" raw="\"other\""
  body[2]: VariableDeclaration[84,95] kind="var"
    declarations: VariableDeclarator[88,94]
      id: Identifier[88,94] name="result"
  body[3]: FunctionDeclaration[96,215]
    id: Identifier[105,109] name="runs"
    params: Identifier[110,114] name="kind"
    body: BlockStatement[116,215]
      body[0]: SwitchStatement[119,190]
        discriminant: Identifier[127,131] name="kind"
        cases[0]: SwitchCase[137,164]
          test: Literal[142,143] value=1 raw="1"
          consequent[0]: ExpressionStatement[148,154]
            expression: CallExpression[148,153]
              callee: Identifier[148,151] name="one"
          consequent[1]: BreakStatement[158,164]
        cases[1]: SwitchCase[167,187]
          consequent: ExpressionStatement[179,187]
            expression: CallExpression[179,186]
              callee: Identifier[179,184] name="other"
      body[1]: ExpressionStatement[192,213]
        expression: CallExpression[192,212]
          callee: MemberExpression[192,203]
            object: Identifier[192,199] name="console"
            property: Identifier[200,203] name="log"
          arguments: Literal[204,211] value="after" raw="\"after\""
  body[4]: FunctionDeclaration[216,330]
    id: Identifier[225,229] name="sets"
    params: Identifier[230,234] name="kind"
    body: BlockStatement[236,330]
      body: SwitchStatement[239,328]
        discriminant: Identifier[247,251] name="kind"
        cases[0]: SwitchCase[257,293]
          test: Literal[262,263] value=1 raw="1"
          consequent[0]: ExpressionStatement[268,283]
            expression: AssignmentExpression[268,282] operator="="
              left: Identifier[268,274] name="result"
              right: Literal[277,282] value="one" raw="\"one\""
          consequent[1]: BreakStatement[287,293]
        cases[1]: SwitchCase[296,325]
          consequent: ExpressionStatement[308,325]
            expression: AssignmentExpression[308,324] operator="="
              left: Identifier[308,314] name="result"
              right: Literal[317,324] value="other" raw="\"other\""
  body[5]: ExpressionStatement[331,339]
    expression: CallExpression[331,338]
      callee: Identifier[331,335] name="runs"
      arguments: Literal[336,337] value=1 raw="1"
  body[6]: ExpressionStatement[340,348]
    expression: CallExpression[340,347]
      callee: Identifier[340,344] name="runs"
      arguments: Literal[345,346] value=2 raw="2"
  body[7]: ExpressionStatement[349,357]
    expression: CallExpression[349,356]
      callee: Identifier[349,353] name="sets"
      arguments: Literal[354,355] value=1 raw="1"
  body[8]: ExpressionStatement[358,378]
    expression: CallExpression[358,377]
      callee: MemberExpression[358,369]
        object: Identifier[358,365] name="console"
        property: Identifier[366,369] name="log"
      arguments: Identifier[370,376] name="result"
  body[9]: ExpressionStatement[379,387]
    expression: CallExpression[379,386]
      callee: Identifier[379,383] name="sets"
      arguments: Literal[384,385] value=2 raw="2"
  body[10]: ExpressionStatement[388,408]
    expression: CallExpression[388,407]
      callee: MemberExpression[388,399]
        object: Identifier[388,395] name="console"
        property: Identifier[396,399] name="log"
      arguments: Identifier[400,406] name="result"
```

## prints {"mode":"beautify"}: code

```
function one() {
  console.log("one");
}
function other() {
  console.log("other");
}
var result;
function runs(kind) {
  switch (kind) {
    case 1:
      one();
      break;
    default:
      other();
  }
  console.log("after");
}
function sets(kind) {
  switch (kind) {
    case 1:
      result = "one";
      break;
    default:
      result = "other";
  }
}
runs(1);
runs(2);
sets(1);
console.log(result);
sets(2);
console.log(result);
```

## prints {"mode":"minify"}: code

```
function one(){console.log("one")}function other(){console.log("other")}var result;function runs(kind){switch(kind){case 1:one();break;default:other()}console.log("after")}function sets(kind){switch(kind){case 1:result="one";break;default:result="other"}}runs(1);runs(2);sets(1);console.log(result);sets(2);console.log(result);
```

## prints {"mode":"copy"}: code

```
function one() {
	console.log("one");
}
function other() {
	console.log("other");
}
var result;
function runs(kind) {
	switch (kind) {
		case 1:
			one();
			break;
		default:
			other();
	}
	console.log("after");
}
function sets(kind) {
	switch (kind) {
		case 1:
			result = "one";
			break;
		default:
			result = "other";
	}
}
runs(1);
runs(2);
sets(1);
console.log(result);
sets(2);
console.log(result);

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function one(){console.log("one")}function other(){console.log("other")}var result;function runs(kind){kind===1?one():other(),console.log("after")}function sets(kind){result=kind===1?"one":"other"}runs(1),runs(2),sets(1),console.log(result),sets(2),console.log(result);
```
