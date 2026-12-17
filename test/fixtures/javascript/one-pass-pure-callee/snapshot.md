## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,147|79,147|77,79]// function[148,156] name[157,161] ([161,162] )[162,163] {[164,165] return[167,173] name[174,180] ;[180,181] }[182,183] function[184,192] name[193,196] ([196,197] name[197,198] )[198,199] {[200,201] name[203,210] .[210,211] name[211,214] ([214,215] string[215,220|216,219]="arg" ,[220,221] name[222,223] )[223,224] ;[224,225] return[227,233] name[234,235] ;[235,236] }[237,238] comment[239,252|241,250|239,241]/* ([253,254] name[254,260] ||[261,263] name[264,269] )[269,270] ([270,271] name[271,274] ([274,275] num[275,276] )[276,277] ,[277,278] name[279,282] ([282,283] num[283,284] )[284,285] )[285,286] ;[286,287] comment[288,301|290,299|288,290]/* new[302,305] ([306,307] name[307,313] ||[314,316] name[317,322] )[322,323] ([323,324] name[324,327] ([327,328] num[328,329] )[329,330] )[330,331] ;[331,332] comment[333,406|335,406|333,335]// comment[407,420|409,418|407,409]/* ([421,422] name[422,426] ([426,427] )[427,428] ||[429,431] name[432,437] )[437,438] ([438,439] name[439,442] ([442,443] num[443,444] )[444,445] )[445,446] ;[446,447] function[448,456] name[457,461] ([461,462] )[462,463] {[464,465] name[467,474] .[474,475] name[475,478] ([478,479] string[479,485|480,484]="made" )[485,486] ;[486,487] return[489,495] function[496,504] ([505,506] )[506,507] {[508,509] name[512,519] .[519,520] name[520,523] ([523,524] string[524,532|525,531]="called" )[532,533] ;[533,534] }[536,537] ;[537,538] }[539,540] function[541,549] name[550,555] ([555,556] )[556,557] {[558,559] var[561,564] name[565,567] =[568,569] name[570,574] ([574,575] )[575,576] ;[576,577] comment[579,592|581,590|579,581]/* name[593,595] ([595,596] num[596,597] )[597,598] ;[598,599] }[600,601] name[602,607] ([607,608] )[608,609] ;[609,610] function[611,619] name[620,627] ([627,628] )[628,629] {[630,631] var[633,636] name[637,639] =[640,641] name[642,646] ([646,647] )[647,648] ;[648,649] comment[651,664|653,662|651,653]/* ([665,666] name[666,668] ||[669,671] name[672,676] .[676,677] name[677,680] )[680,681] ([681,682] )[682,683] ;[683,684] }[685,686] name[687,694] ([694,695] )[695,696] ;[696,697] end=698
```

## parses: tree

```
Program[0,698] sourceType="module"
  body[0]: FunctionDeclaration[148,183]
    id: Identifier[157,161] name="pick"
    body: BlockStatement[164,183]
      body: ReturnStatement[167,181]
        argument: Identifier[174,180] name="Object"
  body[1]: FunctionDeclaration[184,238]
    id: Identifier[193,196] name="arg"
    params: Identifier[197,198] name="n"
    body: BlockStatement[200,238]
      body[0]: ExpressionStatement[203,225]
        expression: CallExpression[203,224]
          callee: MemberExpression[203,214]
            object: Identifier[203,210] name="console"
            property: Identifier[211,214] name="log"
          arguments[0]: Literal[215,220] value="arg" raw="\"arg\""
          arguments[1]: Identifier[222,223] name="n"
      body[1]: ReturnStatement[227,236]
        argument: Identifier[234,235] name="n"
  body[2]: ExpressionStatement[253,287]
    expression: CallExpression[253,286]
      callee: LogicalExpression[254,269] operator="||"
        left: Identifier[254,260] name="String"
        right: Identifier[264,269] name="Array"
      arguments[0]: CallExpression[271,277]
        callee: Identifier[271,274] name="arg"
        arguments: Literal[275,276] value=1 raw="1"
      arguments[1]: CallExpression[279,285]
        callee: Identifier[279,282] name="arg"
        arguments: Literal[283,284] value=2 raw="2"
  body[3]: ExpressionStatement[302,332]
    expression: NewExpression[302,331]
      callee: LogicalExpression[307,322] operator="||"
        left: Identifier[307,313] name="String"
        right: Identifier[317,322] name="Array"
      arguments: CallExpression[324,330]
        callee: Identifier[324,327] name="arg"
        arguments: Literal[328,329] value=3 raw="3"
  body[4]: ExpressionStatement[421,447]
    expression: CallExpression[421,446]
      callee: LogicalExpression[422,437] operator="||"
        left: CallExpression[422,428]
          callee: Identifier[422,426] name="pick"
        right: Identifier[432,437] name="Array"
      arguments: CallExpression[439,445]
        callee: Identifier[439,442] name="arg"
        arguments: Literal[443,444] value=4 raw="4"
  body[5]: FunctionDeclaration[448,540]
    id: Identifier[457,461] name="made"
    body: BlockStatement[464,540]
      body[0]: ExpressionStatement[467,487]
        expression: CallExpression[467,486]
          callee: MemberExpression[467,478]
            object: Identifier[467,474] name="console"
            property: Identifier[475,478] name="log"
          arguments: Literal[479,485] value="made" raw="\"made\""
      body[1]: ReturnStatement[489,538]
        argument: FunctionExpression[496,537]
          body: BlockStatement[508,537]
            body: ExpressionStatement[512,534]
              expression: CallExpression[512,533]
                callee: MemberExpression[512,523]
                  object: Identifier[512,519] name="console"
                  property: Identifier[520,523] name="log"
                arguments: Literal[524,532] value="called" raw="\"called\""
  body[6]: FunctionDeclaration[541,601]
    id: Identifier[550,555] name="moved"
    body: BlockStatement[558,601]
      body[0]: VariableDeclaration[561,577] kind="var"
        declarations: VariableDeclarator[565,576]
          id: Identifier[565,567] name="fn"
          init: CallExpression[570,576]
            callee: Identifier[570,574] name="made"
      body[1]: ExpressionStatement[593,599]
        expression: CallExpression[593,598]
          callee: Identifier[593,595] name="fn"
          arguments: Literal[596,597] value=1 raw="1"
  body[7]: ExpressionStatement[602,610]
    expression: CallExpression[602,609]
      callee: Identifier[602,607] name="moved"
  body[8]: FunctionDeclaration[611,686]
    id: Identifier[620,627] name="movedOr"
    body: BlockStatement[630,686]
      body[0]: VariableDeclaration[633,649] kind="var"
        declarations: VariableDeclarator[637,648]
          id: Identifier[637,639] name="fn"
          init: CallExpression[642,648]
            callee: Identifier[642,646] name="made"
      body[1]: ExpressionStatement[665,684]
        expression: CallExpression[665,683]
          callee: LogicalExpression[666,680] operator="||"
            left: Identifier[666,668] name="fn"
            right: MemberExpression[672,680]
              object: Identifier[672,676] name="Math"
              property: Identifier[677,680] name="min"
  body[9]: ExpressionStatement[687,697]
    expression: CallExpression[687,696]
      callee: Identifier[687,694] name="movedOr"
```

## prints {"mode":"beautify"}: code

```
function pick() {
  return Object;
}
function arg(n) {
  console.log("arg", n);
  return n;
}
(String || Array)(arg(1), arg(2));
new (String || Array)(arg(3));
(pick() || Array)(arg(4));
function made() {
  console.log("made");
  return function () {
    console.log("called");
  };
}
function moved() {
  var fn = made();
  fn(1);
}
moved();
function movedOr() {
  var fn = made();
  (fn || Math.min)();
}
movedOr();
```

## prints {"mode":"minify"}: code

```
function pick(){return Object}function arg(n){console.log("arg",n);return n}(String||Array)(arg(1),arg(2));new(String||Array)(arg(3));(pick()||Array)(arg(4));function made(){console.log("made");return function(){console.log("called")}}function moved(){var fn=made();fn(1)}moved();function movedOr(){var fn=made();(fn||Math.min)()}movedOr();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function arg(n){return console.log("arg",n),n}arg(1),arg(2),arg(3),(Object||Array)(arg(4));function made(){return console.log("made"),function(){console.log("called")}}made()(1);(made()||Math.min)();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function pick(){return Object}function arg(n){return console.log("arg",n),n}arg(1),arg(2),arg(3),(pick()||Array)(arg(4));function made(){return console.log("made"),function(){console.log("called")}}function moved(){made()(1)}moved();function movedOr(){(made()||Math.min)()}movedOr();
```

## prints {"mode":"copy"}: code

```
// A call a comment marks pure goes with its callee where its arguments run,
// but a value a statement before it moved into the callee still runs.
function pick() {
	return Object;
}
function arg(n) {
	console.log("arg", n);
	return n;
}
/*@__PURE__*/ (String || Array)(arg(1), arg(2));
/*@__PURE__*/ new (String || Array)(arg(3));
// Kept: the callee reads a name declared here, whose read it would drop.
/*@__PURE__*/ (pick() || Array)(arg(4));
function made() {
	console.log("made");
	return function () {
		console.log("called");
	};
}
function moved() {
	var fn = made();
	/*@__PURE__*/ fn(1);
}
moved();
function movedOr() {
	var fn = made();
	/*@__PURE__*/ (fn || Math.min)();
}
movedOr();

```
