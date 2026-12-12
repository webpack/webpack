## tokenizes: tokens

```
var[0,3] name[4,9] ,[9,10] name[11,16] ;[16,17] name[18,25] .[25,26] name[26,29] ([29,30] typeof[30,36] name[37,42] )[42,43] ;[43,44] var[46,49] name[50,53] =[54,55] num[56,57] ,[57,58] name[60,63] ;[63,64] name[65,72] .[72,73] name[73,76] ([76,77] name[77,80] )[80,81] ;[81,82] function[84,92] name[93,98] ([98,99] )[99,100] {[101,102] var[104,107] name[108,109] ,[109,110] name[113,114] =[115,116] num[117,118] ,[118,119] name[122,123] ;[123,124] return[126,132] [[133,134] name[134,135] ,[135,136] name[137,138] ][138,139] .[139,140] name[140,144] ([144,145] )[145,146] ;[146,147] }[148,149] name[150,157] .[157,158] name[158,161] ([161,162] name[162,167] ([167,168] )[168,169] )[169,170] ;[170,171] function[173,181] name[182,188] ([188,189] )[189,190] {[191,192] try[194,197] {[198,199] throw[202,207] num[208,209] ;[209,210] }[212,213] catch[214,219] ([220,221] name[221,226] )[226,227] {[228,229] var[232,235] name[236,241] ,[241,242] name[243,248] ;[248,249] return[252,258] name[259,264] ;[264,265] }[267,268] }[269,270] name[271,278] .[278,279] name[279,282] ([282,283] name[283,289] ([289,290] )[290,291] )[291,292] ;[292,293] function[295,303] name[304,313] ([313,314] name[314,319] )[319,320] {[321,322] var[324,327] name[328,333] ,[333,334] name[335,340] ;[340,341] return[343,349] name[350,355] ;[355,356] }[357,358] name[359,366] .[366,367] name[367,370] ([370,371] name[371,380] ([380,381] num[381,382] )[382,383] )[383,384] ;[384,385] end=386
```

## parses: tree

```
Program[0,386] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,9] name="first"
    declarations[1]: VariableDeclarator[11,16]
      id: Identifier[11,16] name="first"
  body[1]: ExpressionStatement[18,44]
    expression: CallExpression[18,43]
      callee: MemberExpression[18,29]
        object: Identifier[18,25] name="console"
        property: Identifier[26,29] name="log"
      arguments: UnaryExpression[30,42] prefix operator="typeof"
        argument: Identifier[37,42] name="first"
  body[2]: VariableDeclaration[46,64] kind="var"
    declarations[0]: VariableDeclarator[50,57]
      id: Identifier[50,53] name="set"
      init: Literal[56,57] value=1 raw="1"
    declarations[1]: VariableDeclarator[60,63]
      id: Identifier[60,63] name="set"
  body[3]: ExpressionStatement[65,82]
    expression: CallExpression[65,81]
      callee: MemberExpression[65,76]
        object: Identifier[65,72] name="console"
        property: Identifier[73,76] name="log"
      arguments: Identifier[77,80] name="set"
  body[4]: FunctionDeclaration[84,149]
    id: Identifier[93,98] name="local"
    body: BlockStatement[101,149]
      body[0]: VariableDeclaration[104,124] kind="var"
        declarations[0]: VariableDeclarator[108,109]
          id: Identifier[108,109] name="a"
        declarations[1]: VariableDeclarator[113,118]
          id: Identifier[113,114] name="b"
          init: Literal[117,118] value=2 raw="2"
        declarations[2]: VariableDeclarator[122,123]
          id: Identifier[122,123] name="a"
      body[1]: ReturnStatement[126,147]
        argument: CallExpression[133,146]
          callee: MemberExpression[133,144]
            object: ArrayExpression[133,139]
              elements[0]: Identifier[134,135] name="a"
              elements[1]: Identifier[137,138] name="b"
            property: Identifier[140,144] name="join"
  body[5]: ExpressionStatement[150,171]
    expression: CallExpression[150,170]
      callee: MemberExpression[150,161]
        object: Identifier[150,157] name="console"
        property: Identifier[158,161] name="log"
      arguments: CallExpression[162,169]
        callee: Identifier[162,167] name="local"
  body[6]: FunctionDeclaration[173,270]
    id: Identifier[182,188] name="caught"
    body: BlockStatement[191,270]
      body: TryStatement[194,268]
        block: BlockStatement[198,213]
          body: ThrowStatement[202,210]
            argument: Literal[208,209] value=1 raw="1"
        handler: CatchClause[214,268]
          param: Identifier[221,226] name="error"
          body: BlockStatement[228,268]
            body[0]: VariableDeclaration[232,249] kind="var"
              declarations[0]: VariableDeclarator[236,241]
                id: Identifier[236,241] name="error"
              declarations[1]: VariableDeclarator[243,248]
                id: Identifier[243,248] name="error"
            body[1]: ReturnStatement[252,265]
              argument: Identifier[259,264] name="error"
  body[7]: ExpressionStatement[271,293]
    expression: CallExpression[271,292]
      callee: MemberExpression[271,282]
        object: Identifier[271,278] name="console"
        property: Identifier[279,282] name="log"
      arguments: CallExpression[283,291]
        callee: Identifier[283,289] name="caught"
  body[8]: FunctionDeclaration[295,358]
    id: Identifier[304,313] name="parameter"
    params: Identifier[314,319] name="value"
    body: BlockStatement[321,358]
      body[0]: VariableDeclaration[324,341] kind="var"
        declarations[0]: VariableDeclarator[328,333]
          id: Identifier[328,333] name="value"
        declarations[1]: VariableDeclarator[335,340]
          id: Identifier[335,340] name="value"
      body[1]: ReturnStatement[343,356]
        argument: Identifier[350,355] name="value"
  body[9]: ExpressionStatement[359,385]
    expression: CallExpression[359,384]
      callee: MemberExpression[359,370]
        object: Identifier[359,366] name="console"
        property: Identifier[367,370] name="log"
      arguments: CallExpression[371,383]
        callee: Identifier[371,380] name="parameter"
        arguments: Literal[381,382] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var first, first;
console.log(typeof first);
var set = 1, set;
console.log(set);
function local() {
  var a, b = 2, a;
  return [a, b].join();
}
console.log(local());
function caught() {
  try {
    throw 1;
  } catch (error) {
    var error, error;
    return error;
  }
}
console.log(caught());
function parameter(value) {
  var value, value;
  return value;
}
console.log(parameter(3));
```

## prints {"mode":"minify"}: code

```
var first,first;console.log(typeof first);var set=1,set;console.log(set);function local(){var a,b=2,a;return[a,b].join()}console.log(local());function caught(){try{throw 1}catch(error){var error,error;return error}}console.log(caught());function parameter(value){var value,value;return value}console.log(parameter(3));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("undefined"),console.log(1),console.log(",2"),console.log(function(){try{throw 1}catch(error){var error;return error}}()),console.log(3);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var first;console.log(typeof first);var set=1;console.log(set);function local(){return",2"}console.log(local());function caught(){try{throw 1}catch(error){var error;return error}}console.log(caught());function parameter(value){return value}console.log(parameter(3));
```

## prints {"mode":"copy"}: code

```
var first, first;
console.log(typeof first);

var set = 1,
	set;
console.log(set);

function local() {
	var a,
		b = 2,
		a;
	return [a, b].join();
}
console.log(local());

function caught() {
	try {
		throw 1;
	} catch (error) {
		var error, error;
		return error;
	}
}
console.log(caught());

function parameter(value) {
	var value, value;
	return value;
}
console.log(parameter(3));

```
