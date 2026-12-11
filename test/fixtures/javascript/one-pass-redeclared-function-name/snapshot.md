## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([14,15] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] var[32,35] name[36,37] =[38,39] num[40,41] ;[41,42] return[45,51] name[52,53] ;[53,54] }[56,57] )[57,58] ([58,59] )[59,60] ,[60,61] ([63,64] function[64,72] name[73,74] ([74,75] )[75,76] {[77,78] const[81,86] name[87,88] =[89,90] num[91,92] ;[92,93] return[96,102] name[103,104] ;[104,105] }[107,108] )[108,109] ([109,110] )[110,111] ,[111,112] typeof[114,120] ([121,122] function[122,130] name[131,132] ([132,133] )[133,134] {[135,136] function[139,147] name[148,149] ([149,150] )[150,151] {[152,153] }[153,154] return[157,163] name[164,165] ;[165,166] }[168,169] )[169,170] ([170,171] )[171,172] ,[172,173] ([175,176] function[176,184] name[185,186] ([186,187] name[187,188] )[188,189] {[190,191] return[194,200] name[201,202] ;[202,203] }[205,206] )[206,207] ([207,208] num[208,209] )[209,210] )[211,212] ;[212,213] var[214,217] name[218,219] =[220,221] num[222,223] ;[223,224] name[225,232] .[232,233] name[233,236] ([236,237] typeof[239,245] ([246,247] function[247,255] name[256,257] ([257,258] name[258,259] =[260,261] name[262,263] )[263,264] {[265,266] var[269,272] name[273,274] ;[274,275] return[278,284] name[285,286] ;[286,287] }[289,290] )[290,291] ([291,292] )[292,293] ,[293,294] ([296,297] function[297,305] name[306,307] ([307,308] )[308,309] {[310,311] string[314,326|315,325]="use strict" ;[326,327] var[330,333] name[334,335] ;[335,336] name[339,340] =[341,342] num[343,344] ;[344,345] return[348,354] name[355,356] ;[356,357] }[359,360] )[360,361] ([361,362] )[362,363] )[364,365] ;[365,366] end=367
```

## parses: tree

```
Program[0,367] sourceType="module"
  body[0]: ExpressionStatement[0,213]
    expression: CallExpression[0,212]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[14,60]
        callee: FunctionExpression[15,57]
          id: Identifier[24,25] name="x"
          body: BlockStatement[28,57]
            body[0]: VariableDeclaration[32,42] kind="var"
              declarations: VariableDeclarator[36,41]
                id: Identifier[36,37] name="x"
                init: Literal[40,41] value=1 raw="1"
            body[1]: ReturnStatement[45,54]
              argument: Identifier[52,53] name="x"
      arguments[1]: CallExpression[63,111]
        callee: FunctionExpression[64,108]
          id: Identifier[73,74] name="y"
          body: BlockStatement[77,108]
            body[0]: VariableDeclaration[81,93] kind="const"
              declarations: VariableDeclarator[87,92]
                id: Identifier[87,88] name="y"
                init: Literal[91,92] value=2 raw="2"
            body[1]: ReturnStatement[96,105]
              argument: Identifier[103,104] name="y"
      arguments[2]: UnaryExpression[114,172] prefix operator="typeof"
        argument: CallExpression[121,172]
          callee: FunctionExpression[122,169]
            id: Identifier[131,132] name="z"
            body: BlockStatement[135,169]
              body[0]: FunctionDeclaration[139,154]
                id: Identifier[148,149] name="z"
                body: BlockStatement[152,154]
              body[1]: ReturnStatement[157,166]
                argument: Identifier[164,165] name="z"
      arguments[3]: CallExpression[175,210]
        callee: FunctionExpression[176,206]
          id: Identifier[185,186] name="w"
          params: Identifier[187,188] name="w"
          body: BlockStatement[190,206]
            body: ReturnStatement[194,203]
              argument: Identifier[201,202] name="w"
        arguments: Literal[208,209] value=3 raw="3"
  body[1]: VariableDeclaration[214,224] kind="var"
    declarations: VariableDeclarator[218,223]
      id: Identifier[218,219] name="x"
      init: Literal[222,223] value=9 raw="9"
  body[2]: ExpressionStatement[225,366]
    expression: CallExpression[225,365]
      callee: MemberExpression[225,236]
        object: Identifier[225,232] name="console"
        property: Identifier[233,236] name="log"
      arguments[0]: UnaryExpression[239,293] prefix operator="typeof"
        argument: CallExpression[246,293]
          callee: FunctionExpression[247,290]
            id: Identifier[256,257] name="x"
            params: AssignmentPattern[258,263]
              left: Identifier[258,259] name="a"
              right: Identifier[262,263] name="x"
            body: BlockStatement[265,290]
              body[0]: VariableDeclaration[269,275] kind="var"
                declarations: VariableDeclarator[273,274]
                  id: Identifier[273,274] name="x"
              body[1]: ReturnStatement[278,287]
                argument: Identifier[285,286] name="a"
      arguments[1]: CallExpression[296,363]
        callee: FunctionExpression[297,360]
          id: Identifier[306,307] name="x"
          body: BlockStatement[310,360]
            body[0]: ExpressionStatement[314,327] directive="use strict"
              expression: Literal[314,326] value="use strict" raw="\"use strict\""
            body[1]: VariableDeclaration[330,336] kind="var"
              declarations: VariableDeclarator[334,335]
                id: Identifier[334,335] name="x"
            body[2]: ExpressionStatement[339,345]
              expression: AssignmentExpression[339,344] operator="="
                left: Identifier[339,340] name="x"
                right: Literal[343,344] value=4 raw="4"
            body[3]: ReturnStatement[348,357]
              argument: Identifier[355,356] name="x"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function x() {
    var x = 1;
    return x;
  }(),
  function y() {
    const y = 2;
    return y;
  }(),
  typeof function z() {
    function z() {}
    return z;
  }(),
  function w(w) {
    return w;
  }(3)
);
var x = 9;
console.log(
  typeof function x(a = x) {
    var x;
    return a;
  }(),
  function x() {
    "use strict";
    var x;
    x = 4;
    return x;
  }()
);
```

## prints {"mode":"minify"}: code

```
console.log(function x(){var x=1;return x}(),function y(){const y=2;return y}(),typeof function z(){function z(){}return z}(),function w(w){return w}(3));var x=9;console.log(typeof function x(a=x){var x;return a}(),function x(){"use strict";var x;x=4;return x}());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(1,2,typeof(0,function(){}),3),console.log(typeof function x(a=x){var x;return a}(),function(){"use strict";return 4}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(1,2,typeof(0,function(){}),3);var x=9;console.log(typeof function x(a=x){var x;return a}(),function(){"use strict";return 4}());
```

## prints {"mode":"minify","compress":{"keep_fnames":true},"mangle":{"keep_fnames":true}}: code

```
console.log(1,2,typeof(0,function z(){}),3);var x=9;console.log(typeof function x(n=x){var x;return n}(),function x(){"use strict";return 4}());
```

## prints {"mode":"copy"}: code

```
console.log(
	(function x() {
		var x = 1;
		return x;
	})(),
	(function y() {
		const y = 2;
		return y;
	})(),
	typeof (function z() {
		function z() {}
		return z;
	})(),
	(function w(w) {
		return w;
	})(3)
);
var x = 9;
console.log(
	typeof (function x(a = x) {
		var x;
		return a;
	})(),
	(function x() {
		"use strict";
		var x;
		x = 4;
		return x;
	})()
);

```
