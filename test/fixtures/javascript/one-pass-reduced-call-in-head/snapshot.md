## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] )[29,30] {[31,32] name[34,37] .[37,38] name[38,42] ([42,43] string[43,50|44,49]="first" )[50,51] ;[51,52] return[54,60] name[61,64] .[64,65] name[65,71] ;[71,72] }[73,74] function[75,83] name[84,90] ([90,91] )[91,92] {[93,94] name[96,99] .[99,100] name[100,104] ([104,105] string[105,113|106,112]="second" )[113,114] ;[114,115] return[117,123] name[124,127] .[127,128] name[128,134] </>/<=/>=[135,136] num[137,138] ;[138,139] }[140,141] function[142,150] name[151,157] ([157,158] )[158,159] {[160,161] switch[163,169] ([170,171] name[171,176] ([176,177] )[177,178] )[178,179] {[180,181] case[184,188] num[189,190] :[190,191] name[195,198] .[198,199] name[199,203] ([203,204] string[204,209|205,208]="two" )[209,210] ;[210,211] break[215,220] ;[220,221] case[224,228] num[229,230] :[230,231] name[235,238] .[238,239] name[239,243] ([243,244] string[244,251|245,250]="three" )[251,252] ;[252,253] }[255,256] name[258,261] .[261,262] name[262,266] ([266,267] string[267,275|268,274]="switch" )[275,276] ;[276,277] }[278,279] function[280,288] name[289,295] ([295,296] name[296,297] )[297,298] {[299,300] if[302,304] ([305,306] name[306,312] ([312,313] )[313,314] )[314,315] name[316,319] .[319,320] name[320,324] ([324,325] string[325,329|326,328]="if" ,[329,330] name[331,332] )[332,333] ;[333,334] }[335,336] name[337,343] ([343,344] )[344,345] ;[345,346] name[347,353] ([353,354] num[354,355] )[355,356] ;[356,357] name[358,365] .[365,366] name[366,369] ([369,370] name[370,373] .[373,374] name[374,378] ([378,379] )[379,380] )[380,381] ;[381,382] end=383
```

## parses: tree

```
Program[0,383] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,74]
    id: Identifier[23,28] name="first"
    body: BlockStatement[31,74]
      body[0]: ExpressionStatement[34,52]
        expression: CallExpression[34,51]
          callee: MemberExpression[34,42]
            object: Identifier[34,37] name="log"
            property: Identifier[38,42] name="push"
          arguments: Literal[43,50] value="first" raw="\"first\""
      body[1]: ReturnStatement[54,72]
        argument: MemberExpression[61,71]
          object: Identifier[61,64] name="log"
          property: Identifier[65,71] name="length"
  body[2]: FunctionDeclaration[75,141]
    id: Identifier[84,90] name="second"
    body: BlockStatement[93,141]
      body[0]: ExpressionStatement[96,115]
        expression: CallExpression[96,114]
          callee: MemberExpression[96,104]
            object: Identifier[96,99] name="log"
            property: Identifier[100,104] name="push"
          arguments: Literal[105,113] value="second" raw="\"second\""
      body[1]: ReturnStatement[117,139]
        argument: BinaryExpression[124,138] operator=">"
          left: MemberExpression[124,134]
            object: Identifier[124,127] name="log"
            property: Identifier[128,134] name="length"
          right: Literal[137,138] value=1 raw="1"
  body[3]: FunctionDeclaration[142,279]
    id: Identifier[151,157] name="tested"
    body: BlockStatement[160,279]
      body[0]: SwitchStatement[163,256]
        discriminant: CallExpression[171,178]
          callee: Identifier[171,176] name="first"
        cases[0]: SwitchCase[184,221]
          test: Literal[189,190] value=2 raw="2"
          consequent[0]: ExpressionStatement[195,211]
            expression: CallExpression[195,210]
              callee: MemberExpression[195,203]
                object: Identifier[195,198] name="log"
                property: Identifier[199,203] name="push"
              arguments: Literal[204,209] value="two" raw="\"two\""
          consequent[1]: BreakStatement[215,221]
        cases[1]: SwitchCase[224,253]
          test: Literal[229,230] value=3 raw="3"
          consequent: ExpressionStatement[235,253]
            expression: CallExpression[235,252]
              callee: MemberExpression[235,243]
                object: Identifier[235,238] name="log"
                property: Identifier[239,243] name="push"
              arguments: Literal[244,251] value="three" raw="\"three\""
      body[1]: ExpressionStatement[258,277]
        expression: CallExpression[258,276]
          callee: MemberExpression[258,266]
            object: Identifier[258,261] name="log"
            property: Identifier[262,266] name="push"
          arguments: Literal[267,275] value="switch" raw="\"switch\""
  body[4]: FunctionDeclaration[280,336]
    id: Identifier[289,295] name="chosen"
    params: Identifier[296,297] name="x"
    body: BlockStatement[299,336]
      body: IfStatement[302,334]
        test: CallExpression[306,314]
          callee: Identifier[306,312] name="second"
        consequent: ExpressionStatement[316,334]
          expression: CallExpression[316,333]
            callee: MemberExpression[316,324]
              object: Identifier[316,319] name="log"
              property: Identifier[320,324] name="push"
            arguments[0]: Literal[325,329] value="if" raw="\"if\""
            arguments[1]: Identifier[331,332] name="x"
  body[5]: ExpressionStatement[337,346]
    expression: CallExpression[337,345]
      callee: Identifier[337,343] name="tested"
  body[6]: ExpressionStatement[347,357]
    expression: CallExpression[347,356]
      callee: Identifier[347,353] name="chosen"
      arguments: Literal[354,355] value=1 raw="1"
  body[7]: ExpressionStatement[358,382]
    expression: CallExpression[358,381]
      callee: MemberExpression[358,369]
        object: Identifier[358,365] name="console"
        property: Identifier[366,369] name="log"
      arguments: CallExpression[370,380]
        callee: MemberExpression[370,378]
          object: Identifier[370,373] name="log"
          property: Identifier[374,378] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function first() {
  log.push("first");
  return log.length;
}
function second() {
  log.push("second");
  return log.length > 1;
}
function tested() {
  switch (first()) {
    case 2:
      log.push("two");
      break;
    case 3:
      log.push("three");
  }
  log.push("switch");
}
function chosen(x) {
  if (second()) log.push("if", x);
}
tested();
chosen(1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function first(){log.push("first");return log.length}function second(){log.push("second");return log.length>1}function tested(){switch(first()){case 2:log.push("two");break;case 3:log.push("three")}log.push("switch")}function chosen(x){if(second())log.push("if",x)}tested();chosen(1);console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var o=[];switch(o.push("first"),o.length){case 2:o.push("two");break;case 3:o.push("three")}o.push("switch"),o.push("second"),o.length>1&&o.push("if",1),console.log(o.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function first(){return log.push("first"),log.length}function second(){return log.push("second"),log.length>1}function tested(){switch(first()){case 2:log.push("two");break;case 3:log.push("three")}log.push("switch")}function chosen(x){second()&&log.push("if",x)}tested(),chosen(1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function first() {
	log.push("first");
	return log.length;
}
function second() {
	log.push("second");
	return log.length > 1;
}
function tested() {
	switch (first()) {
		case 2:
			log.push("two");
			break;
		case 3:
			log.push("three");
	}
	log.push("switch");
}
function chosen(x) {
	if (second()) log.push("if", x);
}
tested();
chosen(1);
console.log(log.join());

```
