## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,20] )[20,21] {[22,23] var[25,28] name[29,33] ;[33,34] comment[36,71|38,71|36,38]// if[73,75] ([76,77] name[77,81] )[81,82] {[83,84] name[87,91] =[92,93] string[94,98|95,97]="on" ;[98,99] comment[100,118|102,116|100,102]/* }[120,121] else[122,126] {[127,128] name[131,135] =[136,137] string[138,143|139,142]="off" ;[143,144] }[146,147] return[149,155] name[156,160] ;[160,161] }[162,163] function[164,172] name[173,181] ([181,182] name[182,186] )[186,187] {[188,189] var[191,194] name[195,199] ;[199,200] comment[202,241|204,239|202,204]/* if[243,245] ([246,247] name[247,251] )[251,252] {[253,254] name[257,261] =[262,263] string[264,268|265,267]="on" ;[268,269] }[271,272] else[273,277] {[278,279] name[282,286] =[287,288] string[289,294|290,293]="off" ;[294,295] }[297,298] return[300,306] name[307,311] ;[311,312] }[313,314] name[315,322] .[322,323] name[323,326] ([326,327] name[327,333] ([333,334] num[334,335] )[335,336] ,[336,337] name[338,344] ([344,345] num[345,346] )[346,347] ,[347,348] name[349,357] ([357,358] num[358,359] )[359,360] )[360,361] ;[361,362] end=363
```

## parses: tree

```
Program[0,363] sourceType="module"
  body[0]: FunctionDeclaration[0,163]
    id: Identifier[9,15] name="chosen"
    params: Identifier[16,20] name="flag"
    body: BlockStatement[22,163]
      body[0]: VariableDeclaration[25,34] kind="var"
        declarations: VariableDeclarator[29,33]
          id: Identifier[29,33] name="kind"
      body[1]: IfStatement[73,147]
        test: Identifier[77,81] name="flag"
        consequent: BlockStatement[83,121]
          body: ExpressionStatement[87,99]
            expression: AssignmentExpression[87,98] operator="="
              left: Identifier[87,91] name="kind"
              right: Literal[94,98] value="on" raw="\"on\""
        alternate: BlockStatement[127,147]
          body: ExpressionStatement[131,144]
            expression: AssignmentExpression[131,143] operator="="
              left: Identifier[131,135] name="kind"
              right: Literal[138,143] value="off" raw="\"off\""
      body[2]: ReturnStatement[149,161]
        argument: Identifier[156,160] name="kind"
  body[1]: FunctionDeclaration[164,314]
    id: Identifier[173,181] name="licensed"
    params: Identifier[182,186] name="flag"
    body: BlockStatement[188,314]
      body[0]: VariableDeclaration[191,200] kind="var"
        declarations: VariableDeclarator[195,199]
          id: Identifier[195,199] name="kind"
      body[1]: IfStatement[243,298]
        test: Identifier[247,251] name="flag"
        consequent: BlockStatement[253,272]
          body: ExpressionStatement[257,269]
            expression: AssignmentExpression[257,268] operator="="
              left: Identifier[257,261] name="kind"
              right: Literal[264,268] value="on" raw="\"on\""
        alternate: BlockStatement[278,298]
          body: ExpressionStatement[282,295]
            expression: AssignmentExpression[282,294] operator="="
              left: Identifier[282,286] name="kind"
              right: Literal[289,294] value="off" raw="\"off\""
      body[2]: ReturnStatement[300,312]
        argument: Identifier[307,311] name="kind"
  body[2]: ExpressionStatement[315,362]
    expression: CallExpression[315,361]
      callee: MemberExpression[315,326]
        object: Identifier[315,322] name="console"
        property: Identifier[323,326] name="log"
      arguments[0]: CallExpression[327,336]
        callee: Identifier[327,333] name="chosen"
        arguments: Literal[334,335] value=1 raw="1"
      arguments[1]: CallExpression[338,347]
        callee: Identifier[338,344] name="chosen"
        arguments: Literal[345,346] value=0 raw="0"
      arguments[2]: CallExpression[349,360]
        callee: Identifier[349,357] name="licensed"
        arguments: Literal[358,359] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function chosen(flag) {
  var kind;
  if (flag) {
    kind = "on";
  } else {
    kind = "off";
  }
  return kind;
}
function licensed(flag) {
  var kind;
  if (flag) {
    kind = "on";
  } else {
    kind = "off";
  }
  return kind;
}
console.log(chosen(1), chosen(0), licensed(1));
```

## prints {"mode":"minify"}: code

```
function chosen(flag){var kind;if(flag){kind="on"}else{kind="off"}return kind}function licensed(flag){var kind;if(flag){kind="on"}else{kind="off"}return kind}console.log(chosen(1),chosen(0),licensed(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function chosen(flag){return flag?"on":"off"}function licensed(flag){var kind;
/*! a kept comment stays where it is */
kind=flag?"on":"off";return kind}console.log(chosen(1),chosen(0),licensed(1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function chosen(flag){return flag?`on`:`off`}function licensed(flag){var kind;
/*! a kept comment stays where it is */
kind=flag?`on`:`off`;return kind}console.log(chosen(1),chosen(0),licensed(1));
```

## prints {"mode":"copy"}: code

```
function chosen(flag) {
	var kind;
	// The comment here prints nowhere.
	if (flag) {
		kind = "on"; /* nor this one */
	} else {
		kind = "off";
	}
	return kind;
}
function licensed(flag) {
	var kind;
	/*! a kept comment stays where it is */
	if (flag) {
		kind = "on";
	} else {
		kind = "off";
	}
	return kind;
}
console.log(chosen(1), chosen(0), licensed(1));

```
