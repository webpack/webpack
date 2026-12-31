## tokenizes: tokens

```
comment[0,72|2,72|0,2]// if[73,75] ([76,77] name[77,78] ([78,79] )[79,80] )[80,81] {[82,83] ([85,86] function[86,94] ([95,96] )[96,97] {[98,99] }[99,100] )[100,101] ([101,102] )[102,103] ;[103,104] comment[106,119|108,117|106,108]/* num[120,121] ;[121,122] }[123,124] for[125,128] ([129,130] ;[130,131] name[132,135] ([135,136] num[136,137] )[137,138] ;[138,139] )[140,141] name[142,145] ([145,146] num[146,147] )[147,148] ;[148,149] if[150,152] ([153,154] name[154,155] ([155,156] )[156,157] )[157,158] name[159,162] ([162,163] num[163,164] )[164,165] ;[165,166] else[167,171] {[172,173] ([175,176] ([176,177] )[177,178] =>[179,181] num[182,183] )[183,184] ([184,185] )[185,186] ;[186,187] comment[189,200|191,198|189,191]/* num[201,202] ;[202,203] }[204,205] for[206,209] ([210,211] ;[211,212] name[213,216] ([216,217] num[217,218] )[218,219] ;[219,220] )[221,222] name[223,226] ([226,227] num[227,228] )[228,229] ;[229,230] switch[231,237] ([238,239] name[239,240] ([240,241] )[241,242] )[242,243] {[244,245] case[247,251] num[252,253] :[253,254] ([257,258] ([258,259] )[259,260] =>[261,263] num[264,265] )[265,266] ([266,267] )[267,268] ;[268,269] comment[272,283|274,281|272,274]/* num[284,285] ;[285,286] break[289,294] ;[294,295] default[297,304] :[304,305] name[308,311] ([311,312] num[312,313] )[313,314] ;[314,315] }[316,317] switch[318,324] ([325,326] name[326,327] ([327,328] )[328,329] )[329,330] {[331,332] case[334,338] name[339,340] :[340,341] name[344,347] ([347,348] num[348,349] )[349,350] ;[350,351] comment[354,367|356,365|354,356]/* break[368,373] ;[373,374] default[376,383] :[383,384] name[387,390] ([390,391] num[391,392] )[392,393] ;[393,394] }[395,396] comment[397,409|399,407|397,399]/* try[410,413] {[414,415] }[416,417] finally[418,425] {[426,427] }[428,429] name[430,433] ([433,434] num[434,436] )[436,437] ;[437,438] var[439,442] name[443,446] ;[446,447] comment[448,460|450,458|448,450]/* var[461,464] name[465,468] ;[468,469] if[470,472] ([473,474] name[474,475] ([475,476] )[476,477] )[477,478] {[479,480] if[482,484] ([485,486] num[486,487] )[487,488] ;[488,489] else[491,495] {[496,497] comment[500,512|502,510|500,502]/* ;[513,514] }[516,517] }[518,519] name[520,523] ([523,524] num[524,526] )[526,527] ;[527,528] end=529
```

## parses: tree

```
Program[0,529] sourceType="module"
  body[0]: IfStatement[73,124]
    test: CallExpression[77,80]
      callee: Identifier[77,78] name="a"
    consequent: BlockStatement[82,124]
      body[0]: ExpressionStatement[85,104]
        expression: CallExpression[85,103]
          callee: FunctionExpression[86,100]
            body: BlockStatement[98,100]
      body[1]: ExpressionStatement[120,122]
        expression: Literal[120,121] value=0 raw="0"
  body[1]: ForStatement[125,149]
    test: CallExpression[132,138]
      callee: Identifier[132,135] name="run"
      arguments: Literal[136,137] value=1 raw="1"
    body: ExpressionStatement[142,149]
      expression: CallExpression[142,148]
        callee: Identifier[142,145] name="run"
        arguments: Literal[146,147] value=2 raw="2"
  body[2]: IfStatement[150,205]
    test: CallExpression[154,157]
      callee: Identifier[154,155] name="a"
    consequent: ExpressionStatement[159,166]
      expression: CallExpression[159,165]
        callee: Identifier[159,162] name="run"
        arguments: Literal[163,164] value=3 raw="3"
    alternate: BlockStatement[172,205]
      body[0]: ExpressionStatement[175,187]
        expression: CallExpression[175,186]
          callee: ArrowFunctionExpression[176,183] expression
            body: Literal[182,183] value=0 raw="0"
      body[1]: ExpressionStatement[201,203]
        expression: Literal[201,202] value=0 raw="0"
  body[3]: ForStatement[206,230]
    test: CallExpression[213,219]
      callee: Identifier[213,216] name="run"
      arguments: Literal[217,218] value=4 raw="4"
    body: ExpressionStatement[223,230]
      expression: CallExpression[223,229]
        callee: Identifier[223,226] name="run"
        arguments: Literal[227,228] value=5 raw="5"
  body[4]: SwitchStatement[231,317]
    discriminant: CallExpression[239,242]
      callee: Identifier[239,240] name="a"
    cases[0]: SwitchCase[247,295]
      test: Literal[252,253] value=0 raw="0"
      consequent[0]: ExpressionStatement[257,269]
        expression: CallExpression[257,268]
          callee: ArrowFunctionExpression[258,265] expression
            body: Literal[264,265] value=0 raw="0"
      consequent[1]: ExpressionStatement[284,286]
        expression: Literal[284,285] value=0 raw="0"
      consequent[2]: BreakStatement[289,295]
    cases[1]: SwitchCase[297,315]
      consequent: ExpressionStatement[308,315]
        expression: CallExpression[308,314]
          callee: Identifier[308,311] name="run"
          arguments: Literal[312,313] value=6 raw="6"
  body[5]: SwitchStatement[318,396]
    discriminant: CallExpression[326,329]
      callee: Identifier[326,327] name="a"
    cases[0]: SwitchCase[334,374]
      test: Identifier[339,340] name="b"
      consequent[0]: ExpressionStatement[344,351]
        expression: CallExpression[344,350]
          callee: Identifier[344,347] name="run"
          arguments: Literal[348,349] value=7 raw="7"
      consequent[1]: BreakStatement[368,374]
    cases[1]: SwitchCase[376,394]
      consequent: ExpressionStatement[387,394]
        expression: CallExpression[387,393]
          callee: Identifier[387,390] name="run"
          arguments: Literal[391,392] value=8 raw="8"
  body[6]: TryStatement[410,429]
    block: BlockStatement[414,417]
    finalizer: BlockStatement[426,429]
  body[7]: ExpressionStatement[430,438]
    expression: CallExpression[430,437]
      callee: Identifier[430,433] name="run"
      arguments: Literal[434,436] value=11 raw="11"
  body[8]: VariableDeclaration[439,447] kind="var"
    declarations: VariableDeclarator[443,446]
      id: Identifier[443,446] name="one"
  body[9]: VariableDeclaration[461,469] kind="var"
    declarations: VariableDeclarator[465,468]
      id: Identifier[465,468] name="two"
  body[10]: IfStatement[470,519]
    test: CallExpression[474,477]
      callee: Identifier[474,475] name="a"
    consequent: BlockStatement[479,519]
      body: IfStatement[482,517]
        test: Literal[486,487] value=0 raw="0"
        consequent: EmptyStatement[488,489]
        alternate: BlockStatement[496,517]
          body: EmptyStatement[513,514]
  body[11]: ExpressionStatement[520,528]
    expression: CallExpression[520,527]
      callee: Identifier[520,523] name="run"
      arguments: Literal[524,526] value=12 raw="12"
```

## prints {"mode":"beautify"}: code

```
if (a()) {
  (function () {})();
  0;
}
for (;run(1);) run(2);
if (a()) run(3); else {
  (() => 0)();
  0;
}
for (;run(4);) run(5);
switch (a()) {
  case 0:
    (() => 0)();
    0;
    break;
  default:
    run(6);
}
switch (a()) {
  case b:
    run(7);
    break;
  default:
    run(8);
}
try {} finally {}
run(11);
var one;
var two;
if (a()) {
  if (0) ; else {}
}
run(12);
```

## prints {"mode":"minify"}: code

```
if(a()){(function(){})();0}for(;run(1);)run(2);if(a())run(3);else{(()=>0)();0}for(;run(4);)run(5);switch(a()){case 0:(()=>0)();0;break;default:run(6)}switch(a()){case b:run(7);break;default:run(8)}try{}finally{}run(11);var one;var two;if(a()){if(0);else{}}run(12);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
if(a()){
/*! branch */}for(;run(1);)run(2);if(a())run(3);else{
/*! else */}for(;run(4);)run(5);if(a()===0);
/*! case */else run(6);switch(a()){case b:run(7);
/*! ending */break;default:run(8)}
/*! block */try{}finally{}run(11);var one;
/*! names */var two;if(a()){
/*! empty */}run(12);
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
if(a()){0;
/*! branch */0}for(;run(1);)run(2);if(a())run(3);else{0;
/*! else */0}for(;run(4);)run(5);a()===0?(0,
/*! case */0):run(6);switch(a()){case b:run(7);
/*! ending */break;default:run(8)}
/*! block */try{}finally{}run(11);var one;
/*! names */var two;if(a()){
/*! empty */}run(12);
```

## prints {"mode":"copy"}: code

```
// A branch, a case or a body whose one statement printing is a comment.
if (a()) {
	(function () {})();
	/*! branch */ 0;
}
for (; run(1); ) run(2);
if (a()) run(3);
else {
	(() => 0)();
	/*! else */ 0;
}
for (; run(4); ) run(5);
switch (a()) {
	case 0:
		(() => 0)();
		/*! case */ 0;
		break;
	default:
		run(6);
}
switch (a()) {
	case b:
		run(7);
		/*! ending */ break;
	default:
		run(8);
}
/*! block */ try {
} finally {
}
run(11);
var one;
/*! names */ var two;
if (a()) {
	if (0);
	else {
		/*! empty */ ;
	}
}
run(12);

```
