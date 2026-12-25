## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,116|76,116|74,76]// class[117,122] name[123,131] {[132,133] name[135,140] ([140,141] )[141,142] {[143,144] return[147,153] name[154,157] ([157,158] num[158,159] )[159,160] ;[160,161] }[163,164] }[165,166] const[167,172] name[173,177] =[178,179] name[180,185] ;[185,186] name[187,190] comment[191,202|193,200|191,193]/* ([202,203] new[203,206] name[207,215] ([215,216] )[216,217] .[217,218] name[218,223] ([223,224] )[224,225] ,[225,226] num[227,228] )[228,229] ;[229,230] name[231,234] ([234,235] new[235,238] comment[239,246|241,246|239,241]// ([247,248] new[248,251] comment[252,263|254,263|252,254]// name[264,270] ([270,271] name[271,274] ([274,275] num[275,276] )[276,277] )[277,278] .[278,279] name[279,290] )[291,292] ([292,293] num[293,294] )[294,295] )[295,296] ;[296,297] function[298,306] name[307,312] ([312,313] name[313,318] )[318,319] {[320,321] switch[323,329] ([330,331] name[331,334] )[334,335] {[336,337] case[340,344] name[345,348] :[348,349] {[350,351] if[355,357] ([358,359] name[359,364] )[364,365] break[366,371] ;[371,372] name[376,379] ([379,380] num[380,381] )[381,382] ;[382,383] comment[384,391|386,391|384,386]// break[395,400] ;[400,401] }[404,405] }[407,408] }[409,410] function[411,419] name[420,432] ([432,433] name[433,438] )[438,439] {[440,441] switch[443,449] ([450,451] name[451,456] )[456,457] {[458,459] case[462,466] name[467,472] :[472,473] {[474,475] if[479,481] ([482,483] name[483,486] ([486,487] name[487,492] )[492,493] )[493,494] break[495,500] ;[500,501] name[505,510] ;[510,511] comment[512,519|514,519|512,514]// ;[523,524] break[528,533] ;[533,534] }[537,538] }[540,541] }[542,543] function[544,552] name[553,561] ([561,562] name[562,568] )[568,569] {[570,571] if[573,575] ([576,577] name[577,583] )[583,584] comment[585,595|587,593|585,587]/* name[596,599] ([599,600] num[600,601] )[601,602] ;[602,603] else[605,609] {[610,611] name[614,621] =[622,623] name[624,627] ([627,628] num[628,629] )[629,630] ;[630,631] if[634,636] ([637,638] !/~[638,639] name[639,642] ([642,643] num[643,644] )[644,645] )[645,646] name[647,650] ([650,651] num[651,652] )[652,653] ;[653,654] {[657,658] name[662,665] name[666,671] =[672,673] name[674,677] ([677,678] num[678,679] )[679,680] ;[680,681] }[684,685] }[687,688] }[689,690] var[691,694] name[695,702] ;[702,703] function[704,712] *[712,713] name[714,723] ([723,724] )[724,725] {[726,727] {[729,730] switch[733,739] ([740,741] num[741,742] )[742,743] {[744,745] case[749,753] num[754,755] :[755,756] default[760,767] :[767,768] ;[773,774] }[777,778] comment[781,792|783,790|781,783]/* }[794,795] ;[795,796] }[797,798] name[799,804] ([804,805] num[805,806] )[806,807] ;[807,808] name[809,814] ([814,815] num[815,816] )[816,817] ;[817,818] name[819,831] ([831,832] num[832,833] )[833,834] ;[834,835] name[836,844] ([844,845] num[845,846] )[846,847] ;[847,848] name[849,857] ([857,858] num[858,859] )[859,860] ;[860,861] name[862,871] ([871,872] )[872,873] .[873,874] name[874,878] ([878,879] )[879,880] ;[880,881] end=882
```

## parses: tree

```
Program[0,882] sourceType="module"
  body[0]: ClassDeclaration[117,166]
    id: Identifier[123,131] name="Retained"
    body: ClassBody[132,166]
      body: MethodDefinition[135,164] kind="method"
        key: Identifier[135,140] name="value"
        value: FunctionExpression[140,164]
          body: BlockStatement[143,164]
            body: ReturnStatement[147,161]
              argument: CallExpression[154,160]
                callee: Identifier[154,157] name="say"
                arguments: Literal[158,159] value=1 raw="1"
  body[1]: VariableDeclaration[167,186] kind="const"
    declarations: VariableDeclarator[173,185]
      id: Identifier[173,177] name="word"
      init: Identifier[180,185] name="given"
  body[2]: ExpressionStatement[187,230]
    expression: CallExpression[187,229]
      callee: Identifier[187,190] name="say"
      arguments[0]: CallExpression[203,225]
        callee: MemberExpression[203,223]
          object: NewExpression[203,217]
            callee: Identifier[207,215] name="Retained"
          property: Identifier[218,223] name="value"
      arguments[1]: Literal[227,228] value=2 raw="2"
  body[3]: ExpressionStatement[231,297]
    expression: CallExpression[231,296]
      callee: Identifier[231,234] name="say"
      arguments: NewExpression[235,295]
        callee: MemberExpression[248,290]
          object: NewExpression[248,278]
            callee: Identifier[264,270] name="Object"
            arguments: CallExpression[271,277]
              callee: Identifier[271,274] name="say"
              arguments: Literal[275,276] value=1 raw="1"
          property: Identifier[279,290] name="constructor"
        arguments: Literal[293,294] value=1 raw="1"
  body[4]: FunctionDeclaration[298,410]
    id: Identifier[307,312] name="early"
    params: Identifier[313,318] name="value"
    body: BlockStatement[320,410]
      body: SwitchStatement[323,408]
        discriminant: Identifier[331,334] name="say"
        cases: SwitchCase[340,405]
          test: Identifier[345,348] name="say"
          consequent: BlockStatement[350,405]
            body[0]: IfStatement[355,372]
              test: Identifier[359,364] name="value"
              consequent: BreakStatement[366,372]
            body[1]: ExpressionStatement[376,383]
              expression: CallExpression[376,382]
                callee: Identifier[376,379] name="say"
                arguments: Literal[380,381] value=1 raw="1"
            body[2]: BreakStatement[395,401]
  body[5]: FunctionDeclaration[411,543]
    id: Identifier[420,432] name="earlyOfGiven"
    params: Identifier[433,438] name="value"
    body: BlockStatement[440,543]
      body: SwitchStatement[443,541]
        discriminant: Identifier[451,456] name="value"
        cases: SwitchCase[462,538]
          test: Identifier[467,472] name="value"
          consequent: BlockStatement[474,538]
            body[0]: IfStatement[479,501]
              test: CallExpression[483,493]
                callee: Identifier[483,486] name="say"
                arguments: Identifier[487,492] name="value"
              consequent: BreakStatement[495,501]
            body[1]: ExpressionStatement[505,511]
              expression: Identifier[505,510] name="value"
            body[2]: EmptyStatement[523,524]
            body[3]: BreakStatement[528,534]
  body[6]: FunctionDeclaration[544,690]
    id: Identifier[553,561] name="branches"
    params: Identifier[562,568] name="direct"
    body: BlockStatement[570,690]
      body: IfStatement[573,688]
        test: Identifier[577,583] name="direct"
        consequent: ExpressionStatement[596,603]
          expression: CallExpression[596,602]
            callee: Identifier[596,599] name="say"
            arguments: Literal[600,601] value=1 raw="1"
        alternate: BlockStatement[610,688]
          body[0]: ExpressionStatement[614,631]
            expression: AssignmentExpression[614,630] operator="="
              left: Identifier[614,621] name="current"
              right: CallExpression[624,630]
                callee: Identifier[624,627] name="say"
                arguments: Literal[628,629] value=2 raw="2"
          body[1]: IfStatement[634,654]
            test: UnaryExpression[638,645] prefix operator="!"
              argument: CallExpression[639,645]
                callee: Identifier[639,642] name="say"
                arguments: Literal[643,644] value=0 raw="0"
            consequent: ExpressionStatement[647,654]
              expression: CallExpression[647,653]
                callee: Identifier[647,650] name="say"
                arguments: Literal[651,652] value=3 raw="3"
          body[2]: BlockStatement[657,685]
            body: VariableDeclaration[662,681] kind="let"
              declarations: VariableDeclarator[666,680]
                id: Identifier[666,671] name="inner"
                init: CallExpression[674,680]
                  callee: Identifier[674,677] name="say"
                  arguments: Literal[678,679] value=4 raw="4"
  body[7]: VariableDeclaration[691,703] kind="var"
    declarations: VariableDeclarator[695,702]
      id: Identifier[695,702] name="current"
  body[8]: FunctionDeclaration[704,798] generator
    id: Identifier[714,723] name="takesCase"
    body: BlockStatement[726,798]
      body[0]: BlockStatement[729,795]
        body: SwitchStatement[733,778]
          discriminant: Literal[741,742] value=1 raw="1"
          cases[0]: SwitchCase[749,756]
            test: Literal[754,755] value=1 raw="1"
          cases[1]: SwitchCase[760,774]
            consequent: EmptyStatement[773,774]
      body[1]: EmptyStatement[795,796]
  body[9]: ExpressionStatement[799,808]
    expression: CallExpression[799,807]
      callee: Identifier[799,804] name="early"
      arguments: Literal[805,806] value=0 raw="0"
  body[10]: ExpressionStatement[809,818]
    expression: CallExpression[809,817]
      callee: Identifier[809,814] name="early"
      arguments: Literal[815,816] value=1 raw="1"
  body[11]: ExpressionStatement[819,835]
    expression: CallExpression[819,834]
      callee: Identifier[819,831] name="earlyOfGiven"
      arguments: Literal[832,833] value=0 raw="0"
  body[12]: ExpressionStatement[836,848]
    expression: CallExpression[836,847]
      callee: Identifier[836,844] name="branches"
      arguments: Literal[845,846] value=0 raw="0"
  body[13]: ExpressionStatement[849,861]
    expression: CallExpression[849,860]
      callee: Identifier[849,857] name="branches"
      arguments: Literal[858,859] value=1 raw="1"
  body[14]: ExpressionStatement[862,881]
    expression: CallExpression[862,880]
      callee: MemberExpression[862,878]
        object: CallExpression[862,873]
          callee: Identifier[862,871] name="takesCase"
        property: Identifier[874,878] name="next"
```

## prints {"mode":"beautify"}: code

```
class Retained {
  value() {
    return say(1);
  }
}
const word = given;
say((new Retained()).value(), 2);
say(new (new Object(say(1)).constructor)(1));
function early(value) {
  switch (say) {
    case say:
    {
      if (value) break;
      say(1);
      break;
    }
  }
}
function earlyOfGiven(value) {
  switch (value) {
    case value:
    {
      if (say(value)) break;
      value;
      break;
    }
  }
}
function branches(direct) {
  if (direct) say(1); else {
    current = say(2);
    if (!say(0)) say(3);
    {
      let inner = say(4);
    }
  }
}
var current;
function* takesCase() {
  {
    switch (1) {
      case 1:
      default:
      ;
    }
  }
}
early(0);
early(1);
earlyOfGiven(0);
branches(0);
branches(1);
takesCase().next();
```

## prints {"mode":"minify"}: code

```
class Retained{value(){return say(1)}}const word=given;say((new Retained).value(),2);say(new(new Object(say(1)).constructor)(1));function early(value){switch(say){case say:{if(value)break;say(1);break}}}function earlyOfGiven(value){switch(value){case value:{if(say(value))break;value;break}}}function branches(direct){if(direct)say(1);else{current=say(2);if(!say(0))say(3);{let inner=say(4)}}}var current;function*takesCase(){{switch(1){case 1:default:;}}}early(0);early(1);earlyOfGiven(0);branches(0);branches(1);takesCase().next();
```

## prints {"mode":"minify","sourceType":"script","compress":{},"ecma":2021,"mangle":false,"format":{"comments":"all"}}: code

```
// A comment that prints stays with the statement, case or call it stands
// beside, which then joins or drops less.
class Retained{value(){return say(1)}}const word=given;say/*! kept */((new Retained).value(),2);say(new(// kept
// kept too
Object(say(1)).constructor)(1));function early(value){switch(say){case say:if(value)break;say(1);// kept
break}}function earlyOfGiven(value){switch(value){case value:if(say(value))break;;// kept;
}}function branches(direct){if(direct)/* kept */say(1);else current=say(2),say(0)||say(3),say(4)}var current;function*takesCase(){
/*! kept */
}early(0),early(1),earlyOfGiven(0),branches(0),branches(1),takesCase().next();
```

## prints {"mode":"minify","sourceType":"script","compress":{"evaluate":false,"dead_code":false,"if_return":false},"mangle":true}: code

```
class Retained{value(){return say(1)}}const word=given;say/*! kept */((new Retained).value(),2);say(new(Object(say(1)).constructor)(1));function early(e){switch(say){case say:if(e)break;say(1)}}function earlyOfGiven(e){switch(e){case e:if(say(e))break}}function branches(e){if(e)say(1);else current=say(2),say(0)||say(3),say(4)}var current;function*takesCase(){switch(1){case 1:}
/*! kept */
}early(0),early(1),earlyOfGiven(0),branches(0),branches(1),takesCase().next();
```

## prints {"mode":"minify","sourceType":"script","compress":{"passes":2},"mangle":{"toplevel":true},"toplevel":true,"format":{"comments":"all"}}: code

```
// A comment that prints stays with the statement, case or call it stands
// beside, which then joins or drops less.
class e{value(){return say(1)}}given;say/*! kept */((new e).value(),2);say(new(// kept
// kept too
Object(say(1)).constructor)(1));function a(e){switch(say){case say:if(e)break;say(1);// kept
break}}function s(e){if(e)/* kept */say(1);else say(2),say(0)||say(3),say(4)}a(0),a(1),function(e){switch(e){case e:if(say(e))break;;// kept;
}}(0),s(0),s(1),function*(){
/*! kept */
}().next();
```

## prints {"mode":"copy"}: code

```
// A comment that prints stays with the statement, case or call it stands
// beside, which then joins or drops less.
class Retained {
	value() {
		return say(1);
	}
}
const word = given;
say /*! kept */(new Retained().value(), 2);
say(new // kept
(new // kept too
Object(say(1)).constructor
)(1));
function early(value) {
	switch (say) {
		case say: {
			if (value) break;
			say(1); // kept
			break;
		}
	}
}
function earlyOfGiven(value) {
	switch (value) {
		case value: {
			if (say(value)) break;
			value; // kept
			;
			break;
		}
	}
}
function branches(direct) {
	if (direct) /* kept */ say(1);
	else {
		current = say(2);
		if (!say(0)) say(3);
		{
			let inner = say(4);
		}
	}
}
var current;
function* takesCase() {
	{
		switch (1) {
			case 1:
			default:
				;
		}
		/*! kept */
	};
}
early(0);
early(1);
earlyOfGiven(0);
branches(0);
branches(1);
takesCase().next();

```
