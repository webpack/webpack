## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] string[11,18|12,17]="outer" ;[18,19] ([20,21] function[21,29] ([30,31] name[31,35] ,[35,36] name[37,42] )[42,43] {[44,45] switch[47,53] ([54,55] name[55,59] )[59,60] {[61,62] case[65,69] num[70,71] :[71,72] name[76,80] =[81,82] name[83,88] ;[88,89] break[93,98] ;[98,99] case[102,106] num[107,108] :[108,109] var[113,116] name[117,121] =[122,123] name[124,128] ;[128,129] }[131,132] }[133,134] )[134,135] ([135,136] num[136,137] ,[137,138] string[139,146|140,145]="inner" )[146,147] ;[147,148] ([149,150] function[150,158] ([159,160] name[160,164] ,[164,165] name[166,171] )[171,172] {[173,174] switch[176,182] ([183,184] name[184,188] )[188,189] {[190,191] case[194,198] num[199,200] :[200,201] name[205,209] =[210,211] name[212,217] ;[217,218] break[222,227] ;[227,228] default[231,238] :[238,239] var[243,246] name[247,251] =[252,253] name[254,258] ;[258,259] }[261,262] }[263,264] )[264,265] ([265,266] num[266,267] ,[267,268] string[269,278|270,277]="default" )[278,279] ;[279,280] ([281,282] function[282,290] ([291,292] name[292,296] ,[296,297] name[298,303] )[303,304] {[305,306] if[308,310] ([311,312] name[312,316] )[316,317] {[318,319] name[322,326] =[327,328] name[329,334] ;[334,335] }[337,338] else[339,343] {[344,345] var[348,351] name[352,356] =[357,358] name[359,363] ;[363,364] }[366,367] }[368,369] )[369,370] ([370,371] num[371,372] ,[372,373] string[374,382|375,381]="branch" )[382,383] ;[383,384] name[385,392] .[392,393] name[393,396] ([396,397] name[397,401] )[401,402] ;[402,403] end=404
```

## parses: tree

```
Program[0,404] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="var"
    declarations: VariableDeclarator[4,18]
      id: Identifier[4,8] name="held"
      init: Literal[11,18] value="outer" raw="\"outer\""
  body[1]: ExpressionStatement[20,148]
    expression: CallExpression[20,147]
      callee: FunctionExpression[21,134]
        params[0]: Identifier[31,35] name="kind"
        params[1]: Identifier[37,42] name="value"
        body: BlockStatement[44,134]
          body: SwitchStatement[47,132]
            discriminant: Identifier[55,59] name="kind"
            cases[0]: SwitchCase[65,99]
              test: Literal[70,71] value=1 raw="1"
              consequent[0]: ExpressionStatement[76,89]
                expression: AssignmentExpression[76,88] operator="="
                  left: Identifier[76,80] name="held"
                  right: Identifier[83,88] name="value"
              consequent[1]: BreakStatement[93,99]
            cases[1]: SwitchCase[102,129]
              test: Literal[107,108] value=2 raw="2"
              consequent: VariableDeclaration[113,129] kind="var"
                declarations: VariableDeclarator[117,128]
                  id: Identifier[117,121] name="held"
                  init: Identifier[124,128] name="kind"
      arguments[0]: Literal[136,137] value=1 raw="1"
      arguments[1]: Literal[139,146] value="inner" raw="\"inner\""
  body[2]: ExpressionStatement[149,280]
    expression: CallExpression[149,279]
      callee: FunctionExpression[150,264]
        params[0]: Identifier[160,164] name="kind"
        params[1]: Identifier[166,171] name="value"
        body: BlockStatement[173,264]
          body: SwitchStatement[176,262]
            discriminant: Identifier[184,188] name="kind"
            cases[0]: SwitchCase[194,228]
              test: Literal[199,200] value=1 raw="1"
              consequent[0]: ExpressionStatement[205,218]
                expression: AssignmentExpression[205,217] operator="="
                  left: Identifier[205,209] name="held"
                  right: Identifier[212,217] name="value"
              consequent[1]: BreakStatement[222,228]
            cases[1]: SwitchCase[231,259]
              consequent: VariableDeclaration[243,259] kind="var"
                declarations: VariableDeclarator[247,258]
                  id: Identifier[247,251] name="held"
                  init: Identifier[254,258] name="kind"
      arguments[0]: Literal[266,267] value=1 raw="1"
      arguments[1]: Literal[269,278] value="default" raw="\"default\""
  body[3]: ExpressionStatement[281,384]
    expression: CallExpression[281,383]
      callee: FunctionExpression[282,369]
        params[0]: Identifier[292,296] name="kind"
        params[1]: Identifier[298,303] name="value"
        body: BlockStatement[305,369]
          body: IfStatement[308,367]
            test: Identifier[312,316] name="kind"
            consequent: BlockStatement[318,338]
              body: ExpressionStatement[322,335]
                expression: AssignmentExpression[322,334] operator="="
                  left: Identifier[322,326] name="held"
                  right: Identifier[329,334] name="value"
            alternate: BlockStatement[344,367]
              body: VariableDeclaration[348,364] kind="var"
                declarations: VariableDeclarator[352,363]
                  id: Identifier[352,356] name="held"
                  init: Identifier[359,363] name="kind"
      arguments[0]: Literal[371,372] value=1 raw="1"
      arguments[1]: Literal[374,382] value="branch" raw="\"branch\""
  body[4]: ExpressionStatement[385,403]
    expression: CallExpression[385,402]
      callee: MemberExpression[385,396]
        object: Identifier[385,392] name="console"
        property: Identifier[393,396] name="log"
      arguments: Identifier[397,401] name="held"
```

## prints {"mode":"beautify"}: code

```
var held = "outer";
(
  function (kind, value) {
    switch (kind) {
      case 1:
        held = value;
        break;
      case 2:
        var held = kind;
    }
  }
)(1, "inner");
(
  function (kind, value) {
    switch (kind) {
      case 1:
        held = value;
        break;
      default:
        var held = kind;
    }
  }
)(1, "default");
(
  function (kind, value) {
    if (kind) {
      held = value;
    } else {
      var held = kind;
    }
  }
)(1, "branch");
console.log(held);
```

## prints {"mode":"minify"}: code

```
var held="outer";(function(kind,value){switch(kind){case 1:held=value;break;case 2:var held=kind}})(1,"inner");(function(kind,value){switch(kind){case 1:held=value;break;default:var held=kind}})(1,"default");(function(kind,value){if(kind){held=value}else{var held=kind}})(1,"branch");console.log(held);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var held="outer";console.log(held);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("outer");
```

## prints {"mode":"copy"}: code

```
var held = "outer";
(function (kind, value) {
	switch (kind) {
		case 1:
			held = value;
			break;
		case 2:
			var held = kind;
	}
})(1, "inner");
(function (kind, value) {
	switch (kind) {
		case 1:
			held = value;
			break;
		default:
			var held = kind;
	}
})(1, "default");
(function (kind, value) {
	if (kind) {
		held = value;
	} else {
		var held = kind;
	}
})(1, "branch");
console.log(held);

```
