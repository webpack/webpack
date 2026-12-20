## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,143|78,143|76,78]// function[144,152] name[153,160] ([160,161] )[161,162] {[163,164] const[166,171] name[172,179] =[180,181] ([182,183] name[183,191] )[191,192] =>[193,195] num[196,198] </>/<=/>=[199,201] name[202,210] ;[210,211] return[213,219] [[220,221] name[221,228] ([228,229] num[229,230] )[230,231] ,[231,232] name[233,240] ([240,241] num[241,244] )[244,245] ][245,246] ;[246,247] }[248,249] function[250,258] name[259,262] ([262,263] )[263,264] {[265,266] const[268,273] name[274,277] =[278,279] ([280,281] name[281,282] )[282,283] =>[284,286] name[287,288] +/-[289,290] num[291,292] ;[292,293] const[295,300] name[301,306] =[307,308] ([309,310] name[310,311] ,[311,312] name[313,314] =[315,316] num[317,318] )[318,319] =>[320,322] name[323,324] *[325,326] name[327,328] ;[328,329] const[331,336] name[337,342] =[343,344] ([345,346] name[346,350] )[350,351] =>[352,354] name[355,359] +/-[360,361] string[362,365|363,364]="!" ;[365,366] return[368,374] [[375,376] name[376,379] ([379,380] num[380,381] )[381,382] ,[382,383] name[384,387] ([387,388] num[388,389] )[389,390] ,[390,391] name[392,397] ([397,398] num[398,399] )[399,400] ,[400,401] name[402,407] ([407,408] num[408,409] ,[409,410] num[411,412] )[412,413] ,[413,414] name[415,420] ([420,421] string[421,425|422,424]="hi" )[425,426] ,[426,427] name[428,433] ([433,434] num[434,435] )[435,436] ][436,437] ;[437,438] }[439,440] function[441,449] name[450,458] ([458,459] )[459,460] {[461,462] function[464,472] name[473,477] ([477,478] name[478,483] )[483,484] {[485,486] return[489,495] name[496,501] /[502,503] num[504,505] ;[505,506] }[508,509] return[511,517] name[518,522] ([522,523] num[523,524] )[524,525] +/-[526,527] name[528,532] ([532,533] num[533,534] )[534,535] ;[535,536] }[537,538] comment[539,603|541,603|539,541]// function[604,612] name[613,617] ([617,618] name[618,625] )[625,626] {[627,628] const[630,635] name[636,639] =[640,641] ([642,643] name[643,644] )[644,645] =>[646,648] name[649,650] +/-[651,652] num[653,654] ;[654,655] const[657,662] name[663,667] =[668,669] ([670,671] name[671,675] )[675,676] =>[677,679] name[680,684] .[684,685] name[685,691] ;[691,692] const[694,699] name[700,703] =[704,705] ([706,707] name[707,708] )[708,709] =>[710,712] [[713,714] name[714,715] ][715,716] .[716,717] name[717,723] ([723,724] num[724,725] )[725,726] ;[726,727] return[729,735] [[736,737] name[737,740] ([740,741] name[741,748] )[748,749] ,[749,750] name[751,755] ([755,756] string[756,761|757,760]="abc" )[761,762] ,[762,763] name[764,767] ([767,768] num[768,769] )[769,770] ][770,771] ;[771,772] }[773,774] name[775,782] .[782,783] name[783,786] ([786,787] name[787,794] ([794,795] )[795,796] ,[796,797] name[798,801] ([801,802] )[802,803] ,[803,804] name[805,813] ([813,814] )[814,815] ,[815,816] name[817,821] ([821,822] num[822,823] )[823,824] )[824,825] ;[825,826] end=827
```

## parses: tree

```
Program[0,827] sourceType="module"
  body[0]: FunctionDeclaration[144,249]
    id: Identifier[153,160] name="compare"
    body: BlockStatement[163,249]
      body[0]: VariableDeclaration[166,211] kind="const"
        declarations: VariableDeclarator[172,210]
          id: Identifier[172,179] name="isUnder"
          init: ArrowFunctionExpression[182,210] expression
            params: Identifier[183,191] name="accuracy"
            body: BinaryExpression[196,210] operator="<="
              left: Literal[196,198] value=75 raw="75"
              right: Identifier[202,210] name="accuracy"
      body[1]: ReturnStatement[213,247]
        argument: ArrayExpression[220,246]
          elements[0]: CallExpression[221,231]
            callee: Identifier[221,228] name="isUnder"
            arguments: Literal[229,230] value=0 raw="0"
          elements[1]: CallExpression[233,245]
            callee: Identifier[233,240] name="isUnder"
            arguments: Literal[241,244] value=100 raw="100"
  body[1]: FunctionDeclaration[250,440]
    id: Identifier[259,262] name="add"
    body: BlockStatement[265,440]
      body[0]: VariableDeclaration[268,293] kind="const"
        declarations: VariableDeclarator[274,292]
          id: Identifier[274,277] name="inc"
          init: ArrowFunctionExpression[280,292] expression
            params: Identifier[281,282] name="x"
            body: BinaryExpression[287,292] operator="+"
              left: Identifier[287,288] name="x"
              right: Literal[291,292] value=1 raw="1"
      body[1]: VariableDeclaration[295,329] kind="const"
        declarations: VariableDeclarator[301,328]
          id: Identifier[301,306] name="scale"
          init: ArrowFunctionExpression[309,328] expression
            params[0]: Identifier[310,311] name="a"
            params[1]: AssignmentPattern[313,318]
              left: Identifier[313,314] name="b"
              right: Literal[317,318] value=2 raw="2"
            body: BinaryExpression[323,328] operator="*"
              left: Identifier[323,324] name="a"
              right: Identifier[327,328] name="b"
      body[2]: VariableDeclaration[331,366] kind="const"
        declarations: VariableDeclarator[337,365]
          id: Identifier[337,342] name="shout"
          init: ArrowFunctionExpression[345,365] expression
            params: Identifier[346,350] name="text"
            body: BinaryExpression[355,365] operator="+"
              left: Identifier[355,359] name="text"
              right: Literal[362,365] value="!" raw="\"!\""
      body[3]: ReturnStatement[368,438]
        argument: ArrayExpression[375,437]
          elements[0]: CallExpression[376,382]
            callee: Identifier[376,379] name="inc"
            arguments: Literal[380,381] value=1 raw="1"
          elements[1]: CallExpression[384,390]
            callee: Identifier[384,387] name="inc"
            arguments: Literal[388,389] value=2 raw="2"
          elements[2]: CallExpression[392,400]
            callee: Identifier[392,397] name="scale"
            arguments: Literal[398,399] value=3 raw="3"
          elements[3]: CallExpression[402,413]
            callee: Identifier[402,407] name="scale"
            arguments[0]: Literal[408,409] value=3 raw="3"
            arguments[1]: Literal[411,412] value=4 raw="4"
          elements[4]: CallExpression[415,426]
            callee: Identifier[415,420] name="shout"
            arguments: Literal[421,425] value="hi" raw="\"hi\""
          elements[5]: CallExpression[428,436]
            callee: Identifier[428,433] name="shout"
            arguments: Literal[434,435] value=1 raw="1"
  body[2]: FunctionDeclaration[441,538]
    id: Identifier[450,458] name="declared"
    body: BlockStatement[461,538]
      body[0]: FunctionDeclaration[464,509]
        id: Identifier[473,477] name="half"
        params: Identifier[478,483] name="value"
        body: BlockStatement[485,509]
          body: ReturnStatement[489,506]
            argument: BinaryExpression[496,505] operator="/"
              left: Identifier[496,501] name="value"
              right: Literal[504,505] value=2 raw="2"
      body[1]: ReturnStatement[511,536]
        argument: BinaryExpression[518,535] operator="+"
          left: CallExpression[518,525]
            callee: Identifier[518,522] name="half"
            arguments: Literal[523,524] value=9 raw="9"
          right: CallExpression[528,535]
            callee: Identifier[528,532] name="half"
            arguments: Literal[533,534] value=1 raw="1"
  body[3]: FunctionDeclaration[604,774]
    id: Identifier[613,617] name="kept"
    params: Identifier[618,625] name="unknown"
    body: BlockStatement[627,774]
      body[0]: VariableDeclaration[630,655] kind="const"
        declarations: VariableDeclarator[636,654]
          id: Identifier[636,639] name="inc"
          init: ArrowFunctionExpression[642,654] expression
            params: Identifier[643,644] name="x"
            body: BinaryExpression[649,654] operator="+"
              left: Identifier[649,650] name="x"
              right: Literal[653,654] value=1 raw="1"
      body[1]: VariableDeclaration[657,692] kind="const"
        declarations: VariableDeclarator[663,691]
          id: Identifier[663,667] name="read"
          init: ArrowFunctionExpression[670,691] expression
            params: Identifier[671,675] name="text"
            body: MemberExpression[680,691]
              object: Identifier[680,684] name="text"
              property: Identifier[685,691] name="length"
      body[2]: VariableDeclaration[694,727] kind="const"
        declarations: VariableDeclarator[700,726]
          id: Identifier[700,703] name="run"
          init: ArrowFunctionExpression[706,726] expression
            params: Identifier[707,708] name="x"
            body: CallExpression[713,726]
              callee: MemberExpression[713,723]
                object: ArrayExpression[713,716]
                  elements: Identifier[714,715] name="x"
                property: Identifier[717,723] name="concat"
              arguments: Literal[724,725] value=1 raw="1"
      body[3]: ReturnStatement[729,772]
        argument: ArrayExpression[736,771]
          elements[0]: CallExpression[737,749]
            callee: Identifier[737,740] name="inc"
            arguments: Identifier[741,748] name="unknown"
          elements[1]: CallExpression[751,762]
            callee: Identifier[751,755] name="read"
            arguments: Literal[756,761] value="abc" raw="\"abc\""
          elements[2]: CallExpression[764,770]
            callee: Identifier[764,767] name="run"
            arguments: Literal[768,769] value=2 raw="2"
  body[4]: ExpressionStatement[775,826]
    expression: CallExpression[775,825]
      callee: MemberExpression[775,786]
        object: Identifier[775,782] name="console"
        property: Identifier[783,786] name="log"
      arguments[0]: CallExpression[787,796]
        callee: Identifier[787,794] name="compare"
      arguments[1]: CallExpression[798,803]
        callee: Identifier[798,801] name="add"
      arguments[2]: CallExpression[805,815]
        callee: Identifier[805,813] name="declared"
      arguments[3]: CallExpression[817,824]
        callee: Identifier[817,821] name="kept"
        arguments: Literal[822,823] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function compare() {
  const isUnder = (accuracy) => 75 <= accuracy;
  return [isUnder(0), isUnder(100)];
}
function add() {
  const inc = (x) => x + 1;
  const scale = (a, b = 2) => a * b;
  const shout = (text) => text + "!";
  return [inc(1), inc(2), scale(3), scale(3, 4), shout("hi"), shout(1)];
}
function declared() {
  function half(value) {
    return value / 2;
  }
  return half(9) + half(1);
}
function kept(unknown) {
  const inc = (x) => x + 1;
  const read = (text) => text.length;
  const run = (x) => [x].concat(1);
  return [inc(unknown), read("abc"), run(2)];
}
console.log(compare(), add(), declared(), kept(5));
```

## prints {"mode":"minify"}: code

```
function compare(){const isUnder=accuracy=>75<=accuracy;return[isUnder(0),isUnder(100)]}function add(){const inc=x=>x+1;const scale=(a,b=2)=>a*b;const shout=text=>text+"!";return[inc(1),inc(2),scale(3),scale(3,4),shout("hi"),shout(1)]}function declared(){function half(value){return value/2}return half(9)+half(1)}function kept(unknown){const inc=x=>x+1;const read=text=>text.length;const run=x=>[x].concat(1);return[inc(unknown),read("abc"),run(2)]}console.log(compare(),add(),declared(),kept(5));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function compare(){return[!1,!0]}function add(){return[2,3,6,12,"hi!","1!"]}function declared(){return 5}function kept(unknown){return[unknown+1,"abc".length,[2,1]]}console.log(compare(),add(),declared(),kept(5));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
console.log(function(){return[!1,!0]}(),function(){return[2,3,6,12,"hi!","1!"]}(),5,[6,"abc".length,[2,1]]);
```

## prints {"mode":"copy"}: code

```
// A call passing literals to a function returning what its parameters fold
// to prints that value, each parameter read as the literal passed.
function compare() {
	const isUnder = (accuracy) => 75 <= accuracy;
	return [isUnder(0), isUnder(100)];
}
function add() {
	const inc = (x) => x + 1;
	const scale = (a, b = 2) => a * b;
	const shout = (text) => text + "!";
	return [inc(1), inc(2), scale(3), scale(3, 4), shout("hi"), shout(1)];
}
function declared() {
	function half(value) {
		return value / 2;
	}
	return half(9) + half(1);
}
// A name, a call or a member in what it returns keeps the call.
function kept(unknown) {
	const inc = (x) => x + 1;
	const read = (text) => text.length;
	const run = (x) => [x].concat(1);
	return [inc(unknown), read("abc"), run(2)];
}
console.log(compare(), add(), declared(), kept(5));

```
