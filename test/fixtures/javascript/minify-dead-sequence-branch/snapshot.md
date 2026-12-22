## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] var[20,23] name[24,29] =[30,31] num[32,33] ;[33,34] if[36,38] ([39,40] ([40,41] ++/--[41,43] name[43,48] ,[48,49] false[50,55] )[55,56] )[56,57] {[58,59] if[62,64] ([65,66] name[66,71] )[71,72] var[73,76] name[77,83] =[84,85] name[86,93] .[93,94] name[94,97] ([97,98] string[98,111|99,110]="unreachable" )[111,112] ;[112,113] }[115,116] return[118,124] [[125,126] name[126,131] ,[131,132] name[133,139] ][139,140] ;[140,141] }[142,143] function[144,152] name[153,157] ([157,158] )[158,159] {[160,161] var[163,166] name[167,172] =[173,174] num[175,176] ;[176,177] if[179,181] ([182,183] ([183,184] ++/--[184,186] name[186,191] ,[191,192] true[193,197] )[197,198] )[198,199] {[200,201] if[204,206] ([207,208] name[208,213] )[213,214] var[215,218] name[219,223] =[224,225] string[226,232|227,231]="live" ;[232,233] }[235,236] return[238,244] name[245,249] ;[249,250] }[251,252] name[253,260] .[260,261] name[261,264] ([264,265] name[265,270] ([270,271] )[271,272] ,[272,273] name[274,278] ([278,279] )[279,280] )[280,281] ;[281,282] end=283
```

## parses: tree

```
Program[0,283] sourceType="module"
  body[0]: FunctionDeclaration[0,143]
    id: Identifier[9,14] name="check"
    body: BlockStatement[17,143]
      body[0]: VariableDeclaration[20,34] kind="var"
        declarations: VariableDeclarator[24,33]
          id: Identifier[24,29] name="calls"
          init: Literal[32,33] value=0 raw="0"
      body[1]: IfStatement[36,116]
        test: SequenceExpression[41,55]
          expressions[0]: UpdateExpression[41,48] prefix operator="++"
            argument: Identifier[43,48] name="calls"
          expressions[1]: Literal[50,55] value=false raw="false"
        consequent: BlockStatement[58,116]
          body: IfStatement[62,113]
            test: Identifier[66,71] name="calls"
            consequent: VariableDeclaration[73,113] kind="var"
              declarations: VariableDeclarator[77,112]
                id: Identifier[77,83] name="unused"
                init: CallExpression[86,112]
                  callee: MemberExpression[86,97]
                    object: Identifier[86,93] name="console"
                    property: Identifier[94,97] name="log"
                  arguments: Literal[98,111] value="unreachable" raw="\"unreachable\""
      body[2]: ReturnStatement[118,141]
        argument: ArrayExpression[125,140]
          elements[0]: Identifier[126,131] name="calls"
          elements[1]: Identifier[133,139] name="unused"
  body[1]: FunctionDeclaration[144,252]
    id: Identifier[153,157] name="live"
    body: BlockStatement[160,252]
      body[0]: VariableDeclaration[163,177] kind="var"
        declarations: VariableDeclarator[167,176]
          id: Identifier[167,172] name="calls"
          init: Literal[175,176] value=0 raw="0"
      body[1]: IfStatement[179,236]
        test: SequenceExpression[184,197]
          expressions[0]: UpdateExpression[184,191] prefix operator="++"
            argument: Identifier[186,191] name="calls"
          expressions[1]: Literal[193,197] value=true raw="true"
        consequent: BlockStatement[200,236]
          body: IfStatement[204,233]
            test: Identifier[208,213] name="calls"
            consequent: VariableDeclaration[215,233] kind="var"
              declarations: VariableDeclarator[219,232]
                id: Identifier[219,223] name="used"
                init: Literal[226,232] value="live" raw="\"live\""
      body[2]: ReturnStatement[238,250]
        argument: Identifier[245,249] name="used"
  body[2]: ExpressionStatement[253,282]
    expression: CallExpression[253,281]
      callee: MemberExpression[253,264]
        object: Identifier[253,260] name="console"
        property: Identifier[261,264] name="log"
      arguments[0]: CallExpression[265,272]
        callee: Identifier[265,270] name="check"
      arguments[1]: CallExpression[274,280]
        callee: Identifier[274,278] name="live"
```

## prints {"mode":"beautify"}: code

```
function check() {
  var calls = 0;
  if (++calls, false) {
    if (calls) var unused = console.log("unreachable");
  }
  return [calls, unused];
}
function live() {
  var calls = 0;
  if (++calls, true) {
    if (calls) var used = "live";
  }
  return used;
}
console.log(check(), live());
```

## prints {"mode":"minify"}: code

```
function check(){var calls=0;if(++calls,false){if(calls)var unused=console.log("unreachable")}return[calls,unused]}function live(){var calls=0;if(++calls,true){if(calls)var used="live"}return used}console.log(check(),live());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function check(){var calls=0;if(++calls,0)var unused;return[calls,unused]}function live(){var calls=0;if(++calls,1)if(calls)var used="live";return used}console.log(check(),live());
```

## prints {"mode":"copy"}: code

```
function check() {
	var calls = 0;
	if ((++calls, false)) {
		if (calls) var unused = console.log("unreachable");
	}
	return [calls, unused];
}
function live() {
	var calls = 0;
	if ((++calls, true)) {
		if (calls) var used = "live";
	}
	return used;
}
console.log(check(), live());

```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
function check(){var calls=0;if(++calls,0)var unused;return[calls,unused]}function live(){var calls=0;if(++calls,1)if(calls)var used="live";return used}console.log(check(),live());
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false,"sourceType":"script"}: code

```
function check(){var l=0;if(++l,0)var e;return[l,e]}function live(){var l=0;if(++l,1)if(l)var e="live";return e}console.log(check(),live());
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"sourceType":"module"}: code

```
console.log(function(){var calls=0;if(++calls,0)var unused;return[calls,unused]}(),function(){var calls=0;if(++calls,1)if(calls)var used="live";return used}());
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module"}: code

```
console.log(function(){var l=0;if(++l,0)var e;return[l,e]}(),function(){var l=0;if(++l,1)if(l)var e="live";return e}());
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"dead_code":false},"mangle":false}: code

```
function check(){var calls=0;if(++calls,0)if(calls)var unused=console.log("unreachable");return[calls,unused]}function live(){var calls=0;if(++calls,1)if(calls)var used="live";return used}console.log(check(),live());
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{"dead_code":false},"mangle":false}: code

```
console.log(function(){var calls=0;if(++calls,0)if(calls)var unused=console.log("unreachable");return[calls,unused]}(),function(){var calls=0;if(++calls,1)if(calls)var used="live";return used}());
```
