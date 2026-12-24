## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,30] ([30,31] name[31,36] )[36,37] {[38,39] if[41,43] ([44,45] name[45,50] )[50,51] {[52,53] name[56,59] name[60,65] =[66,67] function[68,76] ([77,78] )[78,79] {[80,81] return[85,91] name[92,97] ;[97,98] }[101,102] ;[102,103] var[106,109] name[110,114] =[115,116] name[117,122] ;[122,123] name[126,129] .[129,130] name[130,134] ([134,135] name[135,140] ([140,141] )[141,142] )[142,143] ;[143,144] }[146,147] function[149,157] name[158,162] ([162,163] )[163,164] {[165,166] return[169,175] string[176,183|177,182]="outer" ;[183,184] }[186,187] return[189,195] name[196,200] ([200,201] )[201,202] ;[202,203] }[204,205] function[206,214] name[215,225] ([225,226] name[226,231] )[231,232] {[233,234] var[236,239] name[240,244] =[245,246] function[247,255] ([256,257] )[257,258] {[259,260] return[263,269] name[270,275] ;[275,276] }[278,279] ;[279,280] var[282,285] name[286,290] =[291,292] name[293,297] ;[297,298] name[300,303] .[303,304] name[304,308] ([308,309] name[309,313] ([313,314] )[314,315] )[315,316] ;[316,317] var[319,322] name[323,327] ;[327,328] return[330,336] name[337,341] ;[341,342] }[343,344] function[345,353] name[354,360] ([360,361] name[361,366] )[366,367] {[368,369] var[371,374] name[375,379] =[380,381] function[382,390] ([391,392] )[392,393] {[394,395] return[398,404] name[405,410] ;[410,411] }[413,414] ;[414,415] var[417,420] name[421,425] =[426,427] name[428,432] ;[432,433] name[435,438] .[438,439] name[439,443] ([443,444] name[444,448] ([448,449] )[449,450] )[450,451] ;[451,452] var[454,457] name[458,462] ;[462,463] }[464,465] name[466,472] ([472,473] string[473,481|474,480]="unread" )[481,482] ;[482,483] name[484,491] .[491,492] name[492,495] ([495,496] name[496,503] ([503,504] num[504,505] )[505,506] ,[506,507] name[508,515] ([515,516] string[516,523|517,522]="inner" )[523,524] ,[524,525] name[526,536] ([536,537] num[537,538] )[538,539] ([539,540] )[540,541] ,[541,542] name[543,546] .[546,547] name[547,551] ([551,552] )[552,553] )[553,554] ;[554,555] end=556
```

## parses: tree

```
Program[0,556] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,205]
    id: Identifier[23,30] name="lowered"
    params: Identifier[31,36] name="value"
    body: BlockStatement[38,205]
      body[0]: IfStatement[41,147]
        test: Identifier[45,50] name="value"
        consequent: BlockStatement[52,147]
          body[0]: VariableDeclaration[56,103] kind="let"
            declarations: VariableDeclarator[60,102]
              id: Identifier[60,65] name="make2"
              init: FunctionExpression[68,102]
                body: BlockStatement[80,102]
                  body: ReturnStatement[85,98]
                    argument: Identifier[92,97] name="value"
          body[1]: VariableDeclaration[106,123] kind="var"
            declarations: VariableDeclarator[110,122]
              id: Identifier[110,114] name="make"
              init: Identifier[117,122] name="make2"
          body[2]: ExpressionStatement[126,144]
            expression: CallExpression[126,143]
              callee: MemberExpression[126,134]
                object: Identifier[126,129] name="log"
                property: Identifier[130,134] name="push"
              arguments: CallExpression[135,142]
                callee: Identifier[135,140] name="make2"
      body[1]: FunctionDeclaration[149,187]
        id: Identifier[158,162] name="make"
        body: BlockStatement[165,187]
          body: ReturnStatement[169,184]
            argument: Literal[176,183] value="outer" raw="\"outer\""
      body[2]: ReturnStatement[189,203]
        argument: CallExpression[196,202]
          callee: Identifier[196,200] name="make"
  body[2]: FunctionDeclaration[206,344]
    id: Identifier[215,225] name="redeclared"
    params: Identifier[226,231] name="value"
    body: BlockStatement[233,344]
      body[0]: VariableDeclaration[236,280] kind="var"
        declarations: VariableDeclarator[240,279]
          id: Identifier[240,244] name="make"
          init: FunctionExpression[247,279]
            body: BlockStatement[259,279]
              body: ReturnStatement[263,276]
                argument: Identifier[270,275] name="value"
      body[1]: VariableDeclaration[282,298] kind="var"
        declarations: VariableDeclarator[286,297]
          id: Identifier[286,290] name="held"
          init: Identifier[293,297] name="make"
      body[2]: ExpressionStatement[300,317]
        expression: CallExpression[300,316]
          callee: MemberExpression[300,308]
            object: Identifier[300,303] name="log"
            property: Identifier[304,308] name="push"
          arguments: CallExpression[309,315]
            callee: Identifier[309,313] name="make"
      body[3]: VariableDeclaration[319,328] kind="var"
        declarations: VariableDeclarator[323,327]
          id: Identifier[323,327] name="held"
      body[4]: ReturnStatement[330,342]
        argument: Identifier[337,341] name="held"
  body[3]: FunctionDeclaration[345,465]
    id: Identifier[354,360] name="unread"
    params: Identifier[361,366] name="value"
    body: BlockStatement[368,465]
      body[0]: VariableDeclaration[371,415] kind="var"
        declarations: VariableDeclarator[375,414]
          id: Identifier[375,379] name="make"
          init: FunctionExpression[382,414]
            body: BlockStatement[394,414]
              body: ReturnStatement[398,411]
                argument: Identifier[405,410] name="value"
      body[1]: VariableDeclaration[417,433] kind="var"
        declarations: VariableDeclarator[421,432]
          id: Identifier[421,425] name="held"
          init: Identifier[428,432] name="make"
      body[2]: ExpressionStatement[435,452]
        expression: CallExpression[435,451]
          callee: MemberExpression[435,443]
            object: Identifier[435,438] name="log"
            property: Identifier[439,443] name="push"
          arguments: CallExpression[444,450]
            callee: Identifier[444,448] name="make"
      body[3]: VariableDeclaration[454,463] kind="var"
        declarations: VariableDeclarator[458,462]
          id: Identifier[458,462] name="held"
  body[4]: ExpressionStatement[466,483]
    expression: CallExpression[466,482]
      callee: Identifier[466,472] name="unread"
      arguments: Literal[473,481] value="unread" raw="\"unread\""
  body[5]: ExpressionStatement[484,555]
    expression: CallExpression[484,554]
      callee: MemberExpression[484,495]
        object: Identifier[484,491] name="console"
        property: Identifier[492,495] name="log"
      arguments[0]: CallExpression[496,506]
        callee: Identifier[496,503] name="lowered"
        arguments: Literal[504,505] value=0 raw="0"
      arguments[1]: CallExpression[508,524]
        callee: Identifier[508,515] name="lowered"
        arguments: Literal[516,523] value="inner" raw="\"inner\""
      arguments[2]: CallExpression[526,541]
        callee: CallExpression[526,539]
          callee: Identifier[526,536] name="redeclared"
          arguments: Literal[537,538] value=2 raw="2"
      arguments[3]: CallExpression[543,553]
        callee: MemberExpression[543,551]
          object: Identifier[543,546] name="log"
          property: Identifier[547,551] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function lowered(value) {
  if (value) {
    let make2 = function () {
      return value;
    };
    var make = make2;
    log.push(make2());
  }
  function make() {
    return "outer";
  }
  return make();
}
function redeclared(value) {
  var make = function () {
    return value;
  };
  var held = make;
  log.push(make());
  var held;
  return held;
}
function unread(value) {
  var make = function () {
    return value;
  };
  var held = make;
  log.push(make());
  var held;
}
unread("unread");
console.log(lowered(0), lowered("inner"), redeclared(2)(), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function lowered(value){if(value){let make2=function(){return value};var make=make2;log.push(make2())}function make(){return"outer"}return make()}function redeclared(value){var make=function(){return value};var held=make;log.push(make());var held;return held}function unread(value){var make=function(){return value};var held=make;log.push(make());var held}unread("unread");console.log(lowered(0),lowered("inner"),redeclared(2)(),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function lowered(e){if(e){let r=function(){return e};var a=r;log.push(r())}function a(){return"outer"}return a()}function redeclared(e){var a=function(){return e},r=a;return log.push(a()),r}function unread(e){log.push(e)}unread("unread"),console.log(lowered(0),lowered("inner"),redeclared(2)(),log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function lowered(value){if(value){let make2=function(){return value};var make=make2;log.push(make2())}function make(){return"outer"}return make()}log.push("unread"),console.log(lowered(0),lowered("inner"),function(){var make=function(){return 2},held=make;return log.push(make()),held}()(),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function lowered(value) {
	if (value) {
		let make2 = function () {
			return value;
		};
		var make = make2;
		log.push(make2());
	}
	function make() {
		return "outer";
	}
	return make();
}
function redeclared(value) {
	var make = function () {
		return value;
	};
	var held = make;
	log.push(make());
	var held;
	return held;
}
function unread(value) {
	var make = function () {
		return value;
	};
	var held = make;
	log.push(make());
	var held;
}
unread("unread");
console.log(lowered(0), lowered("inner"), redeclared(2)(), log.join());

```
