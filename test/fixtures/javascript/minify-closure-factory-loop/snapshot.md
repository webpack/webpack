## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,23] )[23,24] {[25,26] var[28,31] name[32,37] =[38,39] name[40,46] .[46,47] name[47,52] ([52,53] )[53,54] ;[54,55] return[57,63] function[64,72] name[73,79] ([79,80] )[80,81] {[82,83] return[86,92] name[93,99] ([99,100] name[100,105] )[105,106] ;[106,107] }[109,110] ;[110,111] }[112,113] var[114,117] name[118,124] =[125,126] [[127,128] num[128,129] ,[129,130] num[131,132] ][132,133] ;[133,134] var[135,138] name[139,144] =[145,146] ([147,148] function[148,156] ([157,158] )[158,159] {[160,161] var[163,166] name[167,171] =[172,173] [[174,175] ][175,176] ;[176,177] name[179,186] .[186,187] name[187,190] ([190,191] name[191,197] .[197,198] name[198,204] )[204,205] ;[205,206] while[208,213] ([214,215] name[215,221] .[221,222] name[222,228] )[228,229] {[230,231] var[234,237] name[238,245] =[246,247] name[248,255] ([255,256] name[256,262] )[262,263] ;[263,264] name[267,271] .[271,272] name[272,276] ([276,277] name[277,284] )[284,285] ;[285,286] }[288,289] function[291,299] name[300,306] ([306,307] name[307,308] )[308,309] {[310,311] return[314,320] name[321,322] *[323,324] num[325,326] ;[326,327] }[329,330] return[332,338] name[339,343] ;[343,344] }[345,346] )[346,347] ([347,348] )[348,349] ;[349,350] name[351,358] .[358,359] name[359,362] ([362,363] name[363,368] [[368,369] num[369,370] ][370,371] ([371,372] )[372,373] ,[373,374] name[375,380] [[380,381] num[381,382] ][382,383] ([383,384] )[384,385] )[385,386] ;[386,387] end=388
```

## parses: tree

```
Program[0,388] sourceType="module"
  body[0]: FunctionDeclaration[0,113]
    id: Identifier[9,16] name="factory"
    params: Identifier[17,23] name="Target"
    body: BlockStatement[25,113]
      body[0]: VariableDeclaration[28,55] kind="var"
        declarations: VariableDeclarator[32,54]
          id: Identifier[32,37] name="saved"
          init: CallExpression[40,54]
            callee: MemberExpression[40,52]
              object: Identifier[40,46] name="values"
              property: Identifier[47,52] name="shift"
      body[1]: ReturnStatement[57,111]
        argument: FunctionExpression[64,110]
          id: Identifier[73,79] name="invoke"
          body: BlockStatement[82,110]
            body: ReturnStatement[86,107]
              argument: CallExpression[93,106]
                callee: Identifier[93,99] name="Target"
                arguments: Identifier[100,105] name="saved"
  body[1]: VariableDeclaration[114,134] kind="var"
    declarations: VariableDeclarator[118,133]
      id: Identifier[118,124] name="values"
      init: ArrayExpression[127,133]
        elements[0]: Literal[128,129] value=1 raw="1"
        elements[1]: Literal[131,132] value=2 raw="2"
  body[2]: VariableDeclaration[135,350] kind="var"
    declarations: VariableDeclarator[139,349]
      id: Identifier[139,144] name="calls"
      init: CallExpression[147,349]
        callee: FunctionExpression[148,346]
          body: BlockStatement[160,346]
            body[0]: VariableDeclaration[163,177] kind="var"
              declarations: VariableDeclarator[167,176]
                id: Identifier[167,171] name="list"
                init: ArrayExpression[174,176]
            body[1]: ExpressionStatement[179,206]
              expression: CallExpression[179,205]
                callee: MemberExpression[179,190]
                  object: Identifier[179,186] name="console"
                  property: Identifier[187,190] name="log"
                arguments: MemberExpression[191,204]
                  object: Identifier[191,197] name="double"
                  property: Identifier[198,204] name="length"
            body[2]: WhileStatement[208,289]
              test: MemberExpression[215,228]
                object: Identifier[215,221] name="values"
                property: Identifier[222,228] name="length"
              body: BlockStatement[230,289]
                body[0]: VariableDeclaration[234,264] kind="var"
                  declarations: VariableDeclarator[238,263]
                    id: Identifier[238,245] name="wrapped"
                    init: CallExpression[248,263]
                      callee: Identifier[248,255] name="factory"
                      arguments: Identifier[256,262] name="double"
                body[1]: ExpressionStatement[267,286]
                  expression: CallExpression[267,285]
                    callee: MemberExpression[267,276]
                      object: Identifier[267,271] name="list"
                      property: Identifier[272,276] name="push"
                    arguments: Identifier[277,284] name="wrapped"
            body[3]: FunctionDeclaration[291,330]
              id: Identifier[300,306] name="double"
              params: Identifier[307,308] name="n"
              body: BlockStatement[310,330]
                body: ReturnStatement[314,327]
                  argument: BinaryExpression[321,326] operator="*"
                    left: Identifier[321,322] name="n"
                    right: Literal[325,326] value=2 raw="2"
            body[4]: ReturnStatement[332,344]
              argument: Identifier[339,343] name="list"
  body[3]: ExpressionStatement[351,387]
    expression: CallExpression[351,386]
      callee: MemberExpression[351,362]
        object: Identifier[351,358] name="console"
        property: Identifier[359,362] name="log"
      arguments[0]: CallExpression[363,373]
        callee: MemberExpression[363,371] computed
          object: Identifier[363,368] name="calls"
          property: Literal[369,370] value=0 raw="0"
      arguments[1]: CallExpression[375,385]
        callee: MemberExpression[375,383] computed
          object: Identifier[375,380] name="calls"
          property: Literal[381,382] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function factory(Target) {
  var saved = values.shift();
  return function invoke() {
    return Target(saved);
  };
}
var values = [1, 2];
var calls =
  function () {
    var list = [];
    console.log(double.length);
    while (values.length) {
      var wrapped = factory(double);
      list.push(wrapped);
    }
    function double(n) {
      return n * 2;
    }
    return list;
  }();
console.log(calls[0](), calls[1]());
```

## prints {"mode":"minify"}: code

```
function factory(Target){var saved=values.shift();return function invoke(){return Target(saved)}}var values=[1,2];var calls=function(){var list=[];console.log(double.length);while(values.length){var wrapped=factory(double);list.push(wrapped)}function double(n){return n*2}return list}();console.log(calls[0](),calls[1]());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function factory(Target){var saved=values.shift();return function(){return Target(saved)}}var values=[1,2],calls=function(){var list=[];for(console.log(double.length);values.length;){var wrapped=factory(double);list.push(wrapped)}function double(n){return n*2}return list}();console.log(calls[0](),calls[1]());
```

## prints {"mode":"copy"}: code

```
function factory(Target) {
	var saved = values.shift();
	return function invoke() {
		return Target(saved);
	};
}
var values = [1, 2];
var calls = (function () {
	var list = [];
	console.log(double.length);
	while (values.length) {
		var wrapped = factory(double);
		list.push(wrapped);
	}
	function double(n) {
		return n * 2;
	}
	return list;
})();
console.log(calls[0](), calls[1]());

```
