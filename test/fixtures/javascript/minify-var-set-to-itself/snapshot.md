## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] {[7,8] function[10,18] name[19,24] ([24,25] )[25,26] {[27,28] var[31,34] name[35,40] =[41,42] name[43,48] ;[48,49] return[52,58] name[59,64] ;[64,65] }[67,68] function[70,78] name[79,85] ([85,86] name[86,91] )[91,92] {[93,94] var[97,100] name[101,106] =[107,108] name[109,114] ;[114,115] return[118,124] name[125,130] ;[130,131] }[133,134] function[136,144] name[145,157] ([157,158] )[158,159] {[160,161] name[164,169] =[170,171] num[172,173] ;[173,174] var[177,180] name[181,186] =[187,188] name[189,194] ;[194,195] return[198,204] name[205,210] ;[210,211] }[213,214] function[216,224] name[225,231] ([231,232] name[232,237] )[237,238] {[239,240] const[243,248] name[249,253] =[254,255] [[256,257] ][257,258] ;[258,259] for[262,265] ([266,267] var[267,270] name[271,272] =[273,274] num[275,276] ;[276,277] name[278,279] </>/<=/>=[280,281] name[282,287] ;[287,288] name[289,290] ++/--[290,292] )[292,293] {[294,295] var[299,302] name[303,307] =[308,309] name[310,314] ;[314,315] name[319,323] .[323,324] name[324,328] ([328,329] name[329,333] )[333,334] ;[334,335] name[339,343] =[344,345] name[346,347] ;[347,348] }[351,352] return[355,361] name[362,366] ;[366,367] }[369,370] name[372,379] .[379,380] name[380,383] ([383,384] name[384,389] ([389,390] )[390,391] ,[391,392] name[393,399] ([399,400] num[400,401] )[401,402] ,[402,403] name[404,416] ([416,417] )[417,418] ,[418,419] name[420,426] ([426,427] num[427,428] )[428,429] )[429,430] ;[430,431] }[432,433] )[433,434] ([434,435] )[435,436] ;[436,437] end=438
```

## parses: tree

```
Program[0,438] sourceType="module"
  body: ExpressionStatement[0,437]
    expression: CallExpression[0,436]
      callee: ArrowFunctionExpression[1,433]
        body: BlockStatement[7,433]
          body[0]: FunctionDeclaration[10,68]
            id: Identifier[19,24] name="unset"
            body: BlockStatement[27,68]
              body[0]: VariableDeclaration[31,49] kind="var"
                declarations: VariableDeclarator[35,48]
                  id: Identifier[35,40] name="value"
                  init: Identifier[43,48] name="value"
              body[1]: ReturnStatement[52,65]
                argument: Identifier[59,64] name="value"
          body[1]: FunctionDeclaration[70,134]
            id: Identifier[79,85] name="passed"
            params: Identifier[86,91] name="value"
            body: BlockStatement[93,134]
              body[0]: VariableDeclaration[97,115] kind="var"
                declarations: VariableDeclarator[101,114]
                  id: Identifier[101,106] name="value"
                  init: Identifier[109,114] name="value"
              body[1]: ReturnStatement[118,131]
                argument: Identifier[125,130] name="value"
          body[2]: FunctionDeclaration[136,214]
            id: Identifier[145,157] name="writtenFirst"
            body: BlockStatement[160,214]
              body[0]: ExpressionStatement[164,174]
                expression: AssignmentExpression[164,173] operator="="
                  left: Identifier[164,169] name="value"
                  right: Literal[172,173] value=2 raw="2"
              body[1]: VariableDeclaration[177,195] kind="var"
                declarations: VariableDeclarator[181,194]
                  id: Identifier[181,186] name="value"
                  init: Identifier[189,194] name="value"
              body[2]: ReturnStatement[198,211]
                argument: Identifier[205,210] name="value"
          body[3]: FunctionDeclaration[216,370]
            id: Identifier[225,231] name="inLoop"
            params: Identifier[232,237] name="count"
            body: BlockStatement[239,370]
              body[0]: VariableDeclaration[243,259] kind="const"
                declarations: VariableDeclarator[249,258]
                  id: Identifier[249,253] name="seen"
                  init: ArrayExpression[256,258]
              body[1]: ForStatement[262,352]
                init: VariableDeclaration[267,276] kind="var"
                  declarations: VariableDeclarator[271,276]
                    id: Identifier[271,272] name="i"
                    init: Literal[275,276] value=0 raw="0"
                test: BinaryExpression[278,287] operator="<"
                  left: Identifier[278,279] name="i"
                  right: Identifier[282,287] name="count"
                update: UpdateExpression[289,292] operator="++"
                  argument: Identifier[289,290] name="i"
                body: BlockStatement[294,352]
                  body[0]: VariableDeclaration[299,315] kind="var"
                    declarations: VariableDeclarator[303,314]
                      id: Identifier[303,307] name="last"
                      init: Identifier[310,314] name="last"
                  body[1]: ExpressionStatement[319,335]
                    expression: CallExpression[319,334]
                      callee: MemberExpression[319,328]
                        object: Identifier[319,323] name="seen"
                        property: Identifier[324,328] name="push"
                      arguments: Identifier[329,333] name="last"
                  body[2]: ExpressionStatement[339,348]
                    expression: AssignmentExpression[339,347] operator="="
                      left: Identifier[339,343] name="last"
                      right: Identifier[346,347] name="i"
              body[2]: ReturnStatement[355,367]
                argument: Identifier[362,366] name="seen"
          body[4]: ExpressionStatement[372,431]
            expression: CallExpression[372,430]
              callee: MemberExpression[372,383]
                object: Identifier[372,379] name="console"
                property: Identifier[380,383] name="log"
              arguments[0]: CallExpression[384,391]
                callee: Identifier[384,389] name="unset"
              arguments[1]: CallExpression[393,402]
                callee: Identifier[393,399] name="passed"
                arguments: Literal[400,401] value=3 raw="3"
              arguments[2]: CallExpression[404,418]
                callee: Identifier[404,416] name="writtenFirst"
              arguments[3]: CallExpression[420,429]
                callee: Identifier[420,426] name="inLoop"
                arguments: Literal[427,428] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    function unset() {
      var value = value;
      return value;
    }
    function passed(value) {
      var value = value;
      return value;
    }
    function writtenFirst() {
      value = 2;
      var value = value;
      return value;
    }
    function inLoop(count) {
      const seen = [];
      for (var i = 0; i < count; i++) {
        var last = last;
        seen.push(last);
        last = i;
      }
      return seen;
    }
    console.log(unset(), passed(3), writtenFirst(), inLoop(3));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{function unset(){var value=value;return value}function passed(value){var value=value;return value}function writtenFirst(){value=2;var value=value;return value}function inLoop(count){const seen=[];for(var i=0;i<count;i++){var last=last;seen.push(last);last=i}return seen}console.log(unset(),passed(3),writtenFirst(),inLoop(3))})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(void 0,3,function(){var value=value=2;return value}(),function(){let seen=[];for(var i=0;i<3;i++){var last=last;seen.push(last),last=i}return seen}());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
console.log(void 0,3,function(){var value=value=2;return value}(),function(){let seen=[];for(var i=0;i<3;i++){var last=last;seen.push(last),last=i}return seen}());
```

## prints {"mode":"copy"}: code

```
(() => {
	function unset() {
		var value = value;
		return value;
	}
	function passed(value) {
		var value = value;
		return value;
	}
	function writtenFirst() {
		value = 2;
		var value = value;
		return value;
	}
	function inLoop(count) {
		const seen = [];
		for (var i = 0; i < count; i++) {
			var last = last;
			seen.push(last);
			last = i;
		}
		return seen;
	}
	console.log(unset(), passed(3), writtenFirst(), inLoop(3));
})();

```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"selfInitializerData"}}: code

```
console.log(void 0,3,2,function(){let n=[];for(var u=0;u<3;u++){var t=t;n.push(t),t=u}return n}());
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"selfInitializerData"}}: check

```
{"profiles":90,"actualScript":45,"actualModule":43,"actualCommonJS":1,"actualEventHandler":1,"maps":450,"sharedIR":2,"engineProfiles":4,"alphaNameCases":1,"recovered":true}
```
