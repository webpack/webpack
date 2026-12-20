## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] name[7,14] .[14,15] name[15,18] ([18,19] ([21,22] function[22,30] ([31,32] name[32,38] )[38,39] {[40,41] return[44,50] function[51,59] ([60,61] )[61,62] {[63,64] if[68,70] ([71,72] name[72,73] )[73,74] return[75,81] num[82,83] ;[83,84] }[87,88] ;[88,89] }[91,92] )[92,93] ([93,94] )[94,95] ([95,96] )[96,97] )[98,99] ;[99,100] name[101,108] .[108,109] name[109,112] ([112,113] ([115,116] function[116,124] ([125,126] name[126,127] )[127,128] {[129,130] return[133,139] function[140,148] ([149,150] )[150,151] {[152,153] return[157,163] name[164,168] ([168,169] string[169,172|170,171]="u" )[172,173] ;[173,174] }[177,178] ;[178,179] }[181,182] )[182,183] ([183,184] num[184,185] )[185,186] ([186,187] )[187,188] )[189,190] ;[190,191] name[192,199] .[199,200] name[200,203] ([203,204] ([206,207] function[207,215] ([216,217] name[217,218] )[218,219] {[220,221] return[224,230] function[231,239] ([240,241] )[241,242] {[243,244] return[248,254] name[255,264] .[264,265] name[265,271] ;[271,272] }[275,276] ;[276,277] }[279,280] )[280,281] ([281,282] num[282,283] )[283,284] ([284,285] num[285,286] ,[286,287] num[288,289] )[289,290] )[291,292] ;[292,293] var[294,297] name[298,303] =[304,305] string[306,313|307,312]="outer" ;[313,314] name[315,322] .[322,323] name[323,326] ([326,327] ([329,330] function[330,338] ([339,340] name[340,345] )[345,346] {[347,348] return[351,357] function[358,366] ([367,368] )[368,369] {[370,371] return[375,381] typeof[382,388] name[389,394] ;[394,395] }[398,399] ;[399,400] }[402,403] )[403,404] ([404,405] )[405,406] ([406,407] )[407,408] )[409,410] ;[410,411] var[412,415] name[416,417] =[418,419] num[420,421] ;[421,422] function[423,431] name[432,433] ([433,434] )[434,435] {[436,437] name[439,440] ++/--[440,442] ;[442,443] return[445,451] num[452,453] ;[453,454] }[455,456] name[457,464] .[464,465] name[465,468] ([468,469] ([471,472] function[472,480] ([481,482] name[482,483] )[483,484] {[485,486] return[489,495] function[496,504] ([505,506] )[506,507] {[508,509] return[513,519] name[520,521] ;[521,522] }[525,526] ;[526,527] }[529,530] )[530,531] ([531,532] name[532,533] ([533,534] )[534,535] )[535,536] ([536,537] )[537,538] ,[538,539] name[541,542] )[543,544] ;[544,545] end=546
```

## parses: tree

```
Program[0,546] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[7,100]
    expression: CallExpression[7,99]
      callee: MemberExpression[7,18]
        object: Identifier[7,14] name="console"
        property: Identifier[15,18] name="log"
      arguments: CallExpression[21,97]
        callee: CallExpression[21,95]
          callee: FunctionExpression[22,92]
            params: Identifier[32,38] name="unused"
            body: BlockStatement[40,92]
              body: ReturnStatement[44,89]
                argument: FunctionExpression[51,88]
                  body: BlockStatement[63,88]
                    body: IfStatement[68,84]
                      test: Identifier[72,73] name="a"
                      consequent: ReturnStatement[75,84]
                        argument: Literal[82,83] value=1 raw="1"
  body[2]: ExpressionStatement[101,191]
    expression: CallExpression[101,190]
      callee: MemberExpression[101,112]
        object: Identifier[101,108] name="console"
        property: Identifier[109,112] name="log"
      arguments: CallExpression[115,188]
        callee: CallExpression[115,186]
          callee: FunctionExpression[116,182]
            params: Identifier[126,127] name="u"
            body: BlockStatement[129,182]
              body: ReturnStatement[133,179]
                argument: FunctionExpression[140,178]
                  body: BlockStatement[152,178]
                    body: ReturnStatement[157,174]
                      argument: CallExpression[164,173]
                        callee: Identifier[164,168] name="eval"
                        arguments: Literal[169,172] value="u" raw="\"u\""
          arguments: Literal[184,185] value=5 raw="5"
  body[3]: ExpressionStatement[192,293]
    expression: CallExpression[192,292]
      callee: MemberExpression[192,203]
        object: Identifier[192,199] name="console"
        property: Identifier[200,203] name="log"
      arguments: CallExpression[206,290]
        callee: CallExpression[206,284]
          callee: FunctionExpression[207,280]
            params: Identifier[217,218] name="u"
            body: BlockStatement[220,280]
              body: ReturnStatement[224,277]
                argument: FunctionExpression[231,276]
                  body: BlockStatement[243,276]
                    body: ReturnStatement[248,272]
                      argument: MemberExpression[255,271]
                        object: Identifier[255,264] name="arguments"
                        property: Identifier[265,271] name="length"
          arguments: Literal[282,283] value=1 raw="1"
        arguments[0]: Literal[285,286] value=2 raw="2"
        arguments[1]: Literal[288,289] value=3 raw="3"
  body[4]: VariableDeclaration[294,314] kind="var"
    declarations: VariableDeclarator[298,313]
      id: Identifier[298,303] name="outer"
      init: Literal[306,313] value="outer" raw="\"outer\""
  body[5]: ExpressionStatement[315,411]
    expression: CallExpression[315,410]
      callee: MemberExpression[315,326]
        object: Identifier[315,322] name="console"
        property: Identifier[323,326] name="log"
      arguments: CallExpression[329,408]
        callee: CallExpression[329,406]
          callee: FunctionExpression[330,403]
            params: Identifier[340,345] name="outer"
            body: BlockStatement[347,403]
              body: ReturnStatement[351,400]
                argument: FunctionExpression[358,399]
                  body: BlockStatement[370,399]
                    body: ReturnStatement[375,395]
                      argument: UnaryExpression[382,394] prefix operator="typeof"
                        argument: Identifier[389,394] name="outer"
  body[6]: VariableDeclaration[412,422] kind="var"
    declarations: VariableDeclarator[416,421]
      id: Identifier[416,417] name="n"
      init: Literal[420,421] value=0 raw="0"
  body[7]: FunctionDeclaration[423,456]
    id: Identifier[432,433] name="f"
    body: BlockStatement[436,456]
      body[0]: ExpressionStatement[439,443]
        expression: UpdateExpression[439,442] operator="++"
          argument: Identifier[439,440] name="n"
      body[1]: ReturnStatement[445,454]
        argument: Literal[452,453] value=1 raw="1"
  body[8]: ExpressionStatement[457,545]
    expression: CallExpression[457,544]
      callee: MemberExpression[457,468]
        object: Identifier[457,464] name="console"
        property: Identifier[465,468] name="log"
      arguments[0]: CallExpression[471,538]
        callee: CallExpression[471,536]
          callee: FunctionExpression[472,530]
            params: Identifier[482,483] name="u"
            body: BlockStatement[485,530]
              body: ReturnStatement[489,527]
                argument: FunctionExpression[496,526]
                  body: BlockStatement[508,526]
                    body: ReturnStatement[513,522]
                      argument: Identifier[520,521] name="n"
          arguments: CallExpression[532,535]
            callee: Identifier[532,533] name="f"
      arguments[1]: Identifier[541,542] name="n"
```

## prints {"mode":"beautify"}: code

```
var a;
console.log(
  function (unused) {
    return function () {
      if (a) return 1;
    };
  }()()
);
console.log(
  function (u) {
    return function () {
      return eval("u");
    };
  }(5)()
);
console.log(
  function (u) {
    return function () {
      return arguments.length;
    };
  }(1)(2, 3)
);
var outer = "outer";
console.log(
  function (outer) {
    return function () {
      return typeof outer;
    };
  }()()
);
var n = 0;
function f() {
  n++;
  return 1;
}
console.log(
  function (u) {
    return function () {
      return n;
    };
  }(f())(),
  n
);
```

## prints {"mode":"minify"}: code

```
var a;console.log(function(unused){return function(){if(a)return 1}}()());console.log(function(u){return function(){return eval("u")}}(5)());console.log(function(u){return function(){return arguments.length}}(1)(2,3));var outer="outer";console.log(function(outer){return function(){return typeof outer}}()());var n=0;function f(){n++;return 1}console.log(function(u){return function(){return n}}(f())(),n);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var a;console.log(function(){if(a)return 1}()),console.log(function(u){return function(){return eval("u")}}(5)()),console.log(function(){return arguments.length}(2,3));var outer="outer";console.log("undefined");var n=0;function f(){return n++,1}console.log(function(){return function(){return n}}(f())(),n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a;console.log(function(){if(a)return 1}()),console.log(function(u){return function(){return eval("u")}}(5)()),console.log(function(){return arguments.length}(2,3));var outer="outer";console.log("undefined");var n=0;function f(){return n++,1}console.log(function(){return function(){return n}}(f())(),n);
```

## prints {"mode":"copy"}: code

```
var a;
console.log(
	(function (unused) {
		return function () {
			if (a) return 1;
		};
	})()()
);
console.log(
	(function (u) {
		return function () {
			return eval("u");
		};
	})(5)()
);
console.log(
	(function (u) {
		return function () {
			return arguments.length;
		};
	})(1)(2, 3)
);
var outer = "outer";
console.log(
	(function (outer) {
		return function () {
			return typeof outer;
		};
	})()()
);
var n = 0;
function f() {
	n++;
	return 1;
}
console.log(
	(function (u) {
		return function () {
			return n;
		};
	})(f())(),
	n
);

```
