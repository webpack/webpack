## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] )[17,18] {[19,20] name[22,29] .[29,30] name[30,33] ([33,34] name[34,38] )[38,39] ;[39,40] }[41,42] var[43,46] name[47,48] =[49,50] num[51,52] ;[52,53] switch[54,60] ([61,62] num[62,63] )[63,64] {[65,66] case[68,72] ([73,74] name[74,77] ([77,78] string[78,81|79,80]="a" )[81,82] ,[82,83] name[84,85] )[85,86] :[86,87] name[90,93] ([93,94] string[94,99|95,98]="one" )[99,100] ;[100,101] }[102,103] function[104,112] name[113,114] ([114,115] name[115,116] )[116,117] {[118,119] if[121,123] ([124,125] name[125,126] )[126,127] switch[130,136] ([137,138] num[138,139] )[139,140] {[141,142] case[146,150] ([151,152] name[152,155] ([155,156] string[156,159|157,158]="b" )[159,160] ,[160,161] num[162,163] )[163,164] :[164,165] break[170,175] ;[175,176] case[180,184] num[185,186] :[186,187] var[192,195] name[196,197] ;[197,198] }[201,202] return[204,210] name[211,212] ;[212,213] }[214,215] switch[216,222] ([223,224] num[224,225] )[225,226] {[227,228] case[230,234] ([235,236] name[236,239] ([239,240] string[240,243|241,242]="c" )[243,244] ,[244,245] num[246,247] )[247,248] :[248,249] break[252,257] ;[257,258] case[260,264] num[265,266] :[266,267] name[270,273] name[274,275] =[276,277] num[278,279] ;[279,280] }[281,282] switch[283,289] ([290,291] num[291,292] )[292,293] {[294,295] case[297,301] num[302,303] :[303,304] break[307,312] ;[312,313] case[315,319] num[320,321] :[321,322] name[325,328] name[329,330] =[331,332] num[333,334] ;[334,335] class[338,343] name[344,345] {[346,347] }[347,348] }[349,350] name[351,354] ([354,355] name[355,356] ([356,357] num[357,358] )[358,359] )[359,360] ;[360,361] end=362
```

## parses: tree

```
Program[0,362] sourceType="module"
  body[0]: FunctionDeclaration[0,42]
    id: Identifier[9,12] name="log"
    params: Identifier[13,17] name="name"
    body: BlockStatement[19,42]
      body: ExpressionStatement[22,40]
        expression: CallExpression[22,39]
          callee: MemberExpression[22,33]
            object: Identifier[22,29] name="console"
            property: Identifier[30,33] name="log"
          arguments: Identifier[34,38] name="name"
  body[1]: VariableDeclaration[43,53] kind="var"
    declarations: VariableDeclarator[47,52]
      id: Identifier[47,48] name="k"
      init: Literal[51,52] value=1 raw="1"
  body[2]: SwitchStatement[54,103]
    discriminant: Literal[62,63] value=1 raw="1"
    cases: SwitchCase[68,101]
      test: SequenceExpression[74,85]
        expressions[0]: CallExpression[74,82]
          callee: Identifier[74,77] name="log"
          arguments: Literal[78,81] value="a" raw="\"a\""
        expressions[1]: Identifier[84,85] name="k"
      consequent: ExpressionStatement[90,101]
        expression: CallExpression[90,100]
          callee: Identifier[90,93] name="log"
          arguments: Literal[94,99] value="one" raw="\"one\""
  body[3]: FunctionDeclaration[104,215]
    id: Identifier[113,114] name="f"
    params: Identifier[115,116] name="q"
    body: BlockStatement[118,215]
      body[0]: IfStatement[121,202]
        test: Identifier[125,126] name="q"
        consequent: SwitchStatement[130,202]
          discriminant: Literal[138,139] value=3 raw="3"
          cases[0]: SwitchCase[146,176]
            test: SequenceExpression[152,163]
              expressions[0]: CallExpression[152,160]
                callee: Identifier[152,155] name="log"
                arguments: Literal[156,159] value="b" raw="\"b\""
              expressions[1]: Literal[162,163] value=1 raw="1"
            consequent: BreakStatement[170,176]
          cases[1]: SwitchCase[180,198]
            test: Literal[185,186] value=2 raw="2"
            consequent: VariableDeclaration[192,198] kind="var"
              declarations: VariableDeclarator[196,197]
                id: Identifier[196,197] name="v"
      body[1]: ReturnStatement[204,213]
        argument: Identifier[211,212] name="v"
  body[4]: SwitchStatement[216,282]
    discriminant: Literal[224,225] value=3 raw="3"
    cases[0]: SwitchCase[230,258]
      test: SequenceExpression[236,247]
        expressions[0]: CallExpression[236,244]
          callee: Identifier[236,239] name="log"
          arguments: Literal[240,243] value="c" raw="\"c\""
        expressions[1]: Literal[246,247] value=1 raw="1"
      consequent: BreakStatement[252,258]
    cases[1]: SwitchCase[260,280]
      test: Literal[265,266] value=2 raw="2"
      consequent: VariableDeclaration[270,280] kind="let"
        declarations: VariableDeclarator[274,279]
          id: Identifier[274,275] name="w"
          init: Literal[278,279] value=1 raw="1"
  body[5]: SwitchStatement[283,350]
    discriminant: Literal[291,292] value=1 raw="1"
    cases[0]: SwitchCase[297,313]
      test: Literal[302,303] value=1 raw="1"
      consequent: BreakStatement[307,313]
    cases[1]: SwitchCase[315,348]
      test: Literal[320,321] value=2 raw="2"
      consequent[0]: VariableDeclaration[325,335] kind="let"
        declarations: VariableDeclarator[329,334]
          id: Identifier[329,330] name="x"
          init: Literal[333,334] value=1 raw="1"
      consequent[1]: ClassDeclaration[338,348]
        id: Identifier[344,345] name="C"
        body: ClassBody[346,348]
  body[6]: ExpressionStatement[351,361]
    expression: CallExpression[351,360]
      callee: Identifier[351,354] name="log"
      arguments: CallExpression[355,359]
        callee: Identifier[355,356] name="f"
        arguments: Literal[357,358] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function log(name) {
  console.log(name);
}
var k = 1;
switch (1) {
  case log("a"), k:
    log("one");
}
function f(q) {
  if (q) switch (3) {
    case log("b"), 1:
      break;
    case 2:
      var v;
  }
  return v;
}
switch (3) {
  case log("c"), 1:
    break;
  case 2:
    let w = 1;
}
switch (1) {
  case 1:
    break;
  case 2:
    let x = 1;
    class C {}
}
log(f(1));
```

## prints {"mode":"minify"}: code

```
function log(name){console.log(name)}var k=1;switch(1){case log("a"),k:log("one")}function f(q){if(q)switch(3){case log("b"),1:break;case 2:var v}return v}switch(3){case log("c"),1:break;case 2:let w=1}switch(1){case 1:break;case 2:let x=1;class C{}}log(f(1));
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function log(name){console.log(name)}var k=1;function f(q){q&&log(`b`)}log(`a`),k===1&&log(`one`),log(`c`),log(f(1));
```

## prints {"mode":"copy"}: code

```
function log(name) {
	console.log(name);
}
var k = 1;
switch (1) {
	case (log("a"), k):
		log("one");
}
function f(q) {
	if (q)
		switch (3) {
			case (log("b"), 1):
				break;
			case 2:
				var v;
		}
	return v;
}
switch (3) {
	case (log("c"), 1):
		break;
	case 2:
		let w = 1;
}
switch (1) {
	case 1:
		break;
	case 2:
		let x = 1;
		class C {}
}
log(f(1));

```
