## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[31,34] .[34,35] name[35,39] ([39,40] name[40,41] )[41,42] ;[42,43] return[45,51] name[52,53] ;[53,54] }[55,56] var[57,60] name[61,62] =[63,64] num[65,66] ,[66,67] name[69,70] =[71,72] num[73,74] ;[74,75] switch[76,82] ([83,84] num[84,85] )[85,86] {[87,88] default[90,97] :[97,98] name[101,102] =[103,104] num[105,106] ;[106,107] case[109,113] name[114,115] :[115,116] name[119,120] =[121,122] num[123,124] ;[124,125] case[127,131] num[132,133] :[133,134] }[135,136] name[137,144] .[144,145] name[145,148] ([148,149] name[149,150] ,[150,151] name[152,153] )[153,154] ;[154,155] switch[156,162] ([163,164] name[164,165] ([165,166] num[166,167] )[167,168] )[168,169] {[170,171] default[173,180] :[180,181] case[183,187] name[188,189] ([189,190] num[190,191] )[191,192] :[192,193] }[194,195] switch[196,202] ([203,204] num[204,205] )[205,206] {[207,208] case[210,214] name[215,216] ([216,217] num[217,218] )[218,219] ||[220,222] num[223,224] :[224,225] name[228,231] .[231,232] name[232,236] ([236,237] string[237,241|238,240]="or" )[241,242] ;[242,243] }[244,245] switch[246,252] ([253,254] num[254,255] )[255,256] {[257,258] case[260,264] ([265,266] name[266,267] ([267,268] num[268,269] )[269,270] ,[270,271] num[272,273] )[273,274] :[274,275] name[278,281] .[281,282] name[282,286] ([286,287] string[287,297|288,296]="sequence" )[297,298] ;[298,299] }[300,301] name[302,309] .[309,310] name[310,313] ([313,314] name[314,317] .[317,318] name[318,322] ([322,323] )[323,324] )[324,325] ;[325,326] end=327
```

## parses: tree

```
Program[0,327] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,56]
    id: Identifier[23,24] name="t"
    params: Identifier[25,26] name="v"
    body: BlockStatement[28,56]
      body[0]: ExpressionStatement[31,43]
        expression: CallExpression[31,42]
          callee: MemberExpression[31,39]
            object: Identifier[31,34] name="log"
            property: Identifier[35,39] name="push"
          arguments: Identifier[40,41] name="v"
      body[1]: ReturnStatement[45,54]
        argument: Identifier[52,53] name="v"
  body[2]: VariableDeclaration[57,75] kind="var"
    declarations[0]: VariableDeclarator[61,66]
      id: Identifier[61,62] name="a"
      init: Literal[65,66] value=0 raw="0"
    declarations[1]: VariableDeclarator[69,74]
      id: Identifier[69,70] name="b"
      init: Literal[73,74] value=1 raw="1"
  body[3]: SwitchStatement[76,136]
    discriminant: Literal[84,85] value=0 raw="0"
    cases[0]: SwitchCase[90,107]
      consequent: ExpressionStatement[101,107]
        expression: AssignmentExpression[101,106] operator="="
          left: Identifier[101,102] name="b"
          right: Literal[105,106] value=2 raw="2"
    cases[1]: SwitchCase[109,125]
      test: Identifier[114,115] name="a"
      consequent: ExpressionStatement[119,125]
        expression: AssignmentExpression[119,124] operator="="
          left: Identifier[119,120] name="a"
          right: Literal[123,124] value=3 raw="3"
    cases[2]: SwitchCase[127,134]
      test: Literal[132,133] value=0 raw="0"
  body[4]: ExpressionStatement[137,155]
    expression: CallExpression[137,154]
      callee: MemberExpression[137,148]
        object: Identifier[137,144] name="console"
        property: Identifier[145,148] name="log"
      arguments[0]: Identifier[149,150] name="a"
      arguments[1]: Identifier[152,153] name="b"
  body[5]: SwitchStatement[156,195]
    discriminant: CallExpression[164,168]
      callee: Identifier[164,165] name="t"
      arguments: Literal[166,167] value=1 raw="1"
    cases[0]: SwitchCase[173,181]
    cases[1]: SwitchCase[183,193]
      test: CallExpression[188,192]
        callee: Identifier[188,189] name="t"
        arguments: Literal[190,191] value=2 raw="2"
  body[6]: SwitchStatement[196,245]
    discriminant: Literal[204,205] value=2 raw="2"
    cases: SwitchCase[210,243]
      test: LogicalExpression[215,224] operator="||"
        left: CallExpression[215,219]
          callee: Identifier[215,216] name="t"
          arguments: Literal[217,218] value=6 raw="6"
        right: Literal[223,224] value=2 raw="2"
      consequent: ExpressionStatement[228,243]
        expression: CallExpression[228,242]
          callee: MemberExpression[228,236]
            object: Identifier[228,231] name="log"
            property: Identifier[232,236] name="push"
          arguments: Literal[237,241] value="or" raw="\"or\""
  body[7]: SwitchStatement[246,301]
    discriminant: Literal[254,255] value=3 raw="3"
    cases: SwitchCase[260,299]
      test: SequenceExpression[266,273]
        expressions[0]: CallExpression[266,270]
          callee: Identifier[266,267] name="t"
          arguments: Literal[268,269] value=7 raw="7"
        expressions[1]: Literal[272,273] value=3 raw="3"
      consequent: ExpressionStatement[278,299]
        expression: CallExpression[278,298]
          callee: MemberExpression[278,286]
            object: Identifier[278,281] name="log"
            property: Identifier[282,286] name="push"
          arguments: Literal[287,297] value="sequence" raw="\"sequence\""
  body[8]: ExpressionStatement[302,326]
    expression: CallExpression[302,325]
      callee: MemberExpression[302,313]
        object: Identifier[302,309] name="console"
        property: Identifier[310,313] name="log"
      arguments: CallExpression[314,324]
        callee: MemberExpression[314,322]
          object: Identifier[314,317] name="log"
          property: Identifier[318,322] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function t(v) {
  log.push(v);
  return v;
}
var a = 0, b = 1;
switch (0) {
  default:
    b = 2;
  case a:
    a = 3;
  case 0:
}
console.log(a, b);
switch (t(1)) {
  default:
  case t(2):
}
switch (2) {
  case t(6) || 2:
    log.push("or");
}
switch (3) {
  case t(7), 3:
    log.push("sequence");
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function t(v){log.push(v);return v}var a=0,b=1;switch(0){default:b=2;case a:a=3;case 0:}console.log(a,b);switch(t(1)){default:case t(2):}switch(2){case t(6)||2:log.push("or")}switch(3){case t(7),3:log.push("sequence")}console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function t(v){return log.push(v),v}var a=0,b=1;if(a===0)a=3;console.log(a,b);t(1);t(2);(t(6)||2)===2&&log.push("or");t(7);log.push("sequence");console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function t(v){return log.push(v),v}var a=0,b=1;if(a===0)a=3;console.log(a,b);t(1);t(2);(t(6)||2)===2&&log.push("or");t(7);log.push("sequence");console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function t(v) {
	log.push(v);
	return v;
}
var a = 0,
	b = 1;
switch (0) {
	default:
		b = 2;
	case a:
		a = 3;
	case 0:
}
console.log(a, b);
switch (t(1)) {
	default:
	case t(2):
}
switch (2) {
	case t(6) || 2:
		log.push("or");
}
switch (3) {
	case (t(7), 3):
		log.push("sequence");
}
console.log(log.join());

```
