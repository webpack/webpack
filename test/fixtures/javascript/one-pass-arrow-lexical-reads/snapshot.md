## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] var[18,21] name[22,26] =[27,28] ([29,30] name[30,36] )[36,37] =>[38,40] this[41,45] ;[45,46] return[48,54] name[55,59] ([59,60] num[60,61] )[61,62] ==/!=/===/!==[63,66] num[67,68] ;[68,69] }[70,71] name[72,79] .[79,80] name[80,83] ([83,84] name[84,87] .[87,88] name[88,92] ([92,93] num[93,94] )[94,95] )[95,96] ;[96,97] var[98,101] name[102,106] =[107,108] {[109,110] name[112,116] :[116,117] function[118,126] ([127,128] )[128,129] {[130,131] return[134,140] string[141,147|142,146]="base" ;[147,148] }[150,151] }[152,153] ;[153,154] var[155,158] name[159,166] =[167,168] {[169,170] name[172,181] :[181,182] name[183,187] ,[187,188] name[190,194] ([194,195] )[195,196] {[197,198] var[201,204] name[205,209] =[210,211] ([212,213] name[213,219] )[219,220] =>[221,223] super[224,229] .[229,230] name[230,234] ([234,235] )[235,236] ;[236,237] return[240,246] name[247,251] ([251,252] num[252,253] )[253,254] +/-[255,256] string[257,260|258,259]="!" ;[260,261] }[263,264] }[265,266] ;[266,267] name[268,275] .[275,276] name[276,279] ([279,280] name[280,287] .[287,288] name[288,292] ([292,293] )[293,294] )[294,295] ;[295,296] function[297,305] name[306,310] ([310,311] )[311,312] {[313,314] var[316,319] name[320,324] =[325,326] ([327,328] name[328,334] )[334,335] =>[336,338] new[339,342] .[342,343] name[343,349] ;[349,350] var[352,355] name[356,360] =[361,362] name[363,367] ([367,368] num[368,369] )[369,370] ==/!=/===/!==[371,374] name[375,379] ;[379,380] name[382,389] .[389,390] name[390,393] ([393,394] name[394,398] )[398,399] ;[399,400] return[402,408] name[409,413] ;[413,414] }[415,416] name[417,424] .[424,425] name[425,428] ([428,429] new[429,432] name[433,437] ([437,438] )[438,439] instanceof[440,450] name[451,455] ,[455,456] name[457,461] ([461,462] )[462,463] )[463,464] ;[464,465] function[466,474] name[475,481] ([481,482] )[482,483] {[484,485] var[487,490] name[491,495] =[496,497] ([498,499] name[499,505] )[505,506] =>[507,509] this[510,514] ;[514,515] function[517,525] name[526,531] ([531,532] )[532,533] {[534,535] return[538,544] name[545,549] ([549,550] num[550,551] )[551,552] ;[552,553] }[555,556] return[558,564] name[565,570] .[570,571] name[571,575] ([575,576] num[576,577] )[577,578] ;[578,579] }[580,581] name[582,589] .[589,590] name[590,593] ([593,594] name[594,600] .[600,601] name[601,605] ([605,606] num[606,607] )[607,608] )[608,609] ;[609,610] end=611
```

## parses: tree

```
Program[0,611] sourceType="module"
  body[0]: FunctionDeclaration[0,71]
    id: Identifier[9,12] name="own"
    body: BlockStatement[15,71]
      body[0]: VariableDeclaration[18,46] kind="var"
        declarations: VariableDeclarator[22,45]
          id: Identifier[22,26] name="read"
          init: ArrowFunctionExpression[29,45] expression
            params: Identifier[30,36] name="unused"
            body: ThisExpression[41,45]
      body[1]: ReturnStatement[48,69]
        argument: BinaryExpression[55,68] operator="==="
          left: CallExpression[55,62]
            callee: Identifier[55,59] name="read"
            arguments: Literal[60,61] value=1 raw="1"
          right: Literal[67,68] value=7 raw="7"
  body[1]: ExpressionStatement[72,97]
    expression: CallExpression[72,96]
      callee: MemberExpression[72,83]
        object: Identifier[72,79] name="console"
        property: Identifier[80,83] name="log"
      arguments: CallExpression[84,95]
        callee: MemberExpression[84,92]
          object: Identifier[84,87] name="own"
          property: Identifier[88,92] name="call"
        arguments: Literal[93,94] value=7 raw="7"
  body[2]: VariableDeclaration[98,154] kind="var"
    declarations: VariableDeclarator[102,153]
      id: Identifier[102,106] name="base"
      init: ObjectExpression[109,153]
        properties: Property[112,151] kind="init"
          key: Identifier[112,116] name="name"
          value: FunctionExpression[118,151]
            body: BlockStatement[130,151]
              body: ReturnStatement[134,148]
                argument: Literal[141,147] value="base" raw="\"base\""
  body[3]: VariableDeclaration[155,267] kind="var"
    declarations: VariableDeclarator[159,266]
      id: Identifier[159,166] name="derived"
      init: ObjectExpression[169,266]
        properties[0]: Property[172,187] kind="init"
          key: Identifier[172,181] name="__proto__"
          value: Identifier[183,187] name="base"
        properties[1]: Property[190,264] method kind="init"
          key: Identifier[190,194] name="name"
          value: FunctionExpression[194,264]
            body: BlockStatement[197,264]
              body[0]: VariableDeclaration[201,237] kind="var"
                declarations: VariableDeclarator[205,236]
                  id: Identifier[205,209] name="read"
                  init: ArrowFunctionExpression[212,236] expression
                    params: Identifier[213,219] name="unused"
                    body: CallExpression[224,236]
                      callee: MemberExpression[224,234]
                        object: Super[224,229]
                        property: Identifier[230,234] name="name"
              body[1]: ReturnStatement[240,261]
                argument: BinaryExpression[247,260] operator="+"
                  left: CallExpression[247,254]
                    callee: Identifier[247,251] name="read"
                    arguments: Literal[252,253] value=2 raw="2"
                  right: Literal[257,260] value="!" raw="\"!\""
  body[4]: ExpressionStatement[268,296]
    expression: CallExpression[268,295]
      callee: MemberExpression[268,279]
        object: Identifier[268,275] name="console"
        property: Identifier[276,279] name="log"
      arguments: CallExpression[280,294]
        callee: MemberExpression[280,292]
          object: Identifier[280,287] name="derived"
          property: Identifier[288,292] name="name"
  body[5]: FunctionDeclaration[297,416]
    id: Identifier[306,310] name="Made"
    body: BlockStatement[313,416]
      body[0]: VariableDeclaration[316,350] kind="var"
        declarations: VariableDeclarator[320,349]
          id: Identifier[320,324] name="read"
          init: ArrowFunctionExpression[327,349] expression
            params: Identifier[328,334] name="unused"
            body: MetaProperty[339,349]
              meta: Identifier[339,342] name="new"
              property: Identifier[343,349] name="target"
      body[1]: VariableDeclaration[352,380] kind="var"
        declarations: VariableDeclarator[356,379]
          id: Identifier[356,360] name="made"
          init: BinaryExpression[363,379] operator="==="
            left: CallExpression[363,370]
              callee: Identifier[363,367] name="read"
              arguments: Literal[368,369] value=3 raw="3"
            right: Identifier[375,379] name="Made"
      body[2]: ExpressionStatement[382,400]
        expression: CallExpression[382,399]
          callee: MemberExpression[382,393]
            object: Identifier[382,389] name="console"
            property: Identifier[390,393] name="log"
          arguments: Identifier[394,398] name="made"
      body[3]: ReturnStatement[402,414]
        argument: Identifier[409,413] name="made"
  body[6]: ExpressionStatement[417,465]
    expression: CallExpression[417,464]
      callee: MemberExpression[417,428]
        object: Identifier[417,424] name="console"
        property: Identifier[425,428] name="log"
      arguments[0]: BinaryExpression[429,455] operator="instanceof"
        left: NewExpression[429,439]
          callee: Identifier[433,437] name="Made"
        right: Identifier[451,455] name="Made"
      arguments[1]: CallExpression[457,463]
        callee: Identifier[457,461] name="Made"
  body[7]: FunctionDeclaration[466,581]
    id: Identifier[475,481] name="nested"
    body: BlockStatement[484,581]
      body[0]: VariableDeclaration[487,515] kind="var"
        declarations: VariableDeclarator[491,514]
          id: Identifier[491,495] name="read"
          init: ArrowFunctionExpression[498,514] expression
            params: Identifier[499,505] name="unused"
            body: ThisExpression[510,514]
      body[1]: FunctionDeclaration[517,556]
        id: Identifier[526,531] name="inner"
        body: BlockStatement[534,556]
          body: ReturnStatement[538,553]
            argument: CallExpression[545,552]
              callee: Identifier[545,549] name="read"
              arguments: Literal[550,551] value=4 raw="4"
      body[2]: ReturnStatement[558,579]
        argument: CallExpression[565,578]
          callee: MemberExpression[565,575]
            object: Identifier[565,570] name="inner"
            property: Identifier[571,575] name="call"
          arguments: Literal[576,577] value=5 raw="5"
  body[8]: ExpressionStatement[582,610]
    expression: CallExpression[582,609]
      callee: MemberExpression[582,593]
        object: Identifier[582,589] name="console"
        property: Identifier[590,593] name="log"
      arguments: CallExpression[594,608]
        callee: MemberExpression[594,605]
          object: Identifier[594,600] name="nested"
          property: Identifier[601,605] name="call"
        arguments: Literal[606,607] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
function own() {
  var read = unused => this;
  return read(1) === 7;
}
console.log(own.call(7));
var base =
  {
    name: function() {
      return "base";
    }
  };
var derived =
  {
    __proto__: base,
    name() {
      var read = unused => super.name();
      return read(2) + "!";
    }
  };
console.log(derived.name());
function Made() {
  var read = unused => new.target;
  var made = read(3) === Made;
  console.log(made);
  return made;
}
console.log(new Made instanceof Made, Made());
function nested() {
  var read = unused => this;
  function inner() {
    return read(4);
  }
  return inner.call(5);
}
console.log(nested.call(6));
```

## prints {"mode":"minify"}: code

```
function own(){var read=unused=>this;return read(1)===7}console.log(own.call(7));var base={name:function(){return"base"}};var derived={__proto__:base,name(){var read=unused=>super.name();return read(2)+"!"}};console.log(derived.name());function Made(){var read=unused=>new.target;var made=read(3)===Made;console.log(made);return made}console.log(new Made instanceof Made,Made());function nested(){var read=unused=>this;function inner(){return read(4)}return inner.call(5)}console.log(nested.call(6));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(){return this===7}.call(7)),console.log({__proto__:{name:function(){return"base"}},name(){return super.name()+"!"}}.name());function Made(){var made=new.target===Made;return console.log(made),made}console.log(new Made instanceof Made,Made()),console.log(function(){var read=unused=>this;return function(){return read(4)}.call(5)}.call(6));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function own(){return this===7}console.log(own.call(7));var base={name:function(){return"base"}},derived={__proto__:base,name(){return super.name()+"!"}};console.log(derived.name());function Made(){var made=new.target===Made;return console.log(made),made}console.log(new Made instanceof Made,Made());function nested(){var read=unused=>this;return function(){return read(4)}.call(5)}console.log(nested.call(6));
```

## prints {"mode":"copy"}: code

```
function own() {
	var read = (unused) => this;
	return read(1) === 7;
}
console.log(own.call(7));
var base = {
	name: function () {
		return "base";
	}
};
var derived = {
	__proto__: base,
	name() {
		var read = (unused) => super.name();
		return read(2) + "!";
	}
};
console.log(derived.name());
function Made() {
	var read = (unused) => new.target;
	var made = read(3) === Made;
	console.log(made);
	return made;
}
console.log(new Made() instanceof Made, Made());
function nested() {
	var read = (unused) => this;
	function inner() {
		return read(4);
	}
	return inner.call(5);
}
console.log(nested.call(6));

```
