## tokenizes: tokens

```
this[0,4] .[4,5] name[5,11] =[12,13] {[14,15] name[16,19] :[19,20] num[21,22] ,[22,23] name[24,27] :[27,28] string[29,36|30,35]="first" ,[36,37] name[38,44] :[44,45] num[46,47] }[48,49] ;[49,50] this[51,55] .[55,56] name[56,57] =[58,59] function[60,68] ([69,70] name[70,75] ,[75,76] name[77,83] )[83,84] {[85,86] return[88,94] name[95,100] +/-[101,102] name[103,109] ;[109,110] }[111,112] ;[112,113] ([115,116] function[116,124] ([125,126] name[126,134] )[134,135] {[136,137] name[139,147] ([147,148] )[148,149] ;[149,150] }[151,152] )[152,153] ([153,154] function[154,162] ([163,164] )[164,165] {[166,167] name[169,175] .[175,176] name[176,180] =[181,182] function[183,191] ([192,193] )[193,194] {[195,196] var[199,202] name[203,204] =[205,206] name[207,213] .[213,214] name[214,217] ,[217,218] name[222,223] =[224,225] name[226,232] .[232,233] name[233,236] ,[236,237] name[241,242] =[243,244] name[245,251] .[251,252] name[252,258] ;[258,259] return[262,268] ([269,270] function[270,278] ([279,280] name[280,281] ,[281,282] name[283,284] )[284,285] {[286,287] if[291,293] ([294,295] +/-[295,296] num[296,297] ==/!=/===/!==[298,301] name[302,303] )[303,304] return[305,311] name[312,313] ;[313,314] return[318,324] name[325,326] ([326,327] name[327,328] ,[328,329] name[330,331] )[331,332] ;[332,333] }[336,337] )[337,338] ([338,339] name[339,340] ,[340,341] name[342,343] )[343,344] ;[344,345] }[347,348] .[348,349] name[349,353] ([353,354] this[354,358] )[358,359] ;[359,360] }[361,362] )[362,363] ;[363,364] name[366,373] .[373,374] name[374,377] ([377,378] name[378,384] .[384,385] name[385,389] )[389,390] ;[390,391] end=392
```

## parses: tree

```
Program[0,392] sourceType="module"
  body[0]: ExpressionStatement[0,50]
    expression: AssignmentExpression[0,49] operator="="
      left: MemberExpression[0,11]
        object: ThisExpression[0,4]
        property: Identifier[5,11] name="window"
      right: ObjectExpression[14,49]
        properties[0]: Property[16,22] kind="init"
          key: Identifier[16,19] name="foo"
          value: Literal[21,22] value=1 raw="1"
        properties[1]: Property[24,36] kind="init"
          key: Identifier[24,27] name="bar"
          value: Literal[29,36] value="first" raw="\"first\""
        properties[2]: Property[38,47] kind="init"
          key: Identifier[38,44] name="foobar"
          value: Literal[46,47] value=2 raw="2"
  body[1]: ExpressionStatement[51,113]
    expression: AssignmentExpression[51,112] operator="="
      left: MemberExpression[51,57]
        object: ThisExpression[51,55]
        property: Identifier[56,57] name="$"
      right: FunctionExpression[60,112]
        params[0]: Identifier[70,75] name="first"
        params[1]: Identifier[77,83] name="second"
        body: BlockStatement[85,112]
          body: ReturnStatement[88,110]
            argument: BinaryExpression[95,109] operator="+"
              left: Identifier[95,100] name="first"
              right: Identifier[103,109] name="second"
  body[2]: ExpressionStatement[115,364]
    expression: CallExpression[115,363]
      callee: FunctionExpression[116,152]
        params: Identifier[126,134] name="callback"
        body: BlockStatement[136,152]
          body: ExpressionStatement[139,150]
            expression: CallExpression[139,149]
              callee: Identifier[139,147] name="callback"
      arguments: FunctionExpression[154,362]
        body: BlockStatement[166,362]
          body: ExpressionStatement[169,360]
            expression: AssignmentExpression[169,359] operator="="
              left: MemberExpression[169,180]
                object: Identifier[169,175] name="window"
                property: Identifier[176,180] name="used"
              right: CallExpression[183,359]
                callee: MemberExpression[183,353]
                  object: FunctionExpression[183,348]
                    body: BlockStatement[195,348]
                      body[0]: VariableDeclaration[199,259] kind="var"
                        declarations[0]: VariableDeclarator[203,217]
                          id: Identifier[203,204] name="A"
                          init: MemberExpression[207,217]
                            object: Identifier[207,213] name="window"
                            property: Identifier[214,217] name="foo"
                        declarations[1]: VariableDeclarator[222,236]
                          id: Identifier[222,223] name="B"
                          init: MemberExpression[226,236]
                            object: Identifier[226,232] name="window"
                            property: Identifier[233,236] name="bar"
                        declarations[2]: VariableDeclarator[241,258]
                          id: Identifier[241,242] name="C"
                          init: MemberExpression[245,258]
                            object: Identifier[245,251] name="window"
                            property: Identifier[252,258] name="foobar"
                      body[1]: ReturnStatement[262,345]
                        argument: CallExpression[269,344]
                          callee: FunctionExpression[270,337]
                            params[0]: Identifier[280,281] name="A"
                            params[1]: Identifier[283,284] name="c"
                            body: BlockStatement[286,337]
                              body[0]: IfStatement[291,314]
                                test: BinaryExpression[295,303] operator="==="
                                  left: UnaryExpression[295,297] prefix operator="-"
                                    argument: Literal[296,297] value=1 raw="1"
                                  right: Identifier[302,303] name="c"
                                consequent: ReturnStatement[305,314]
                                  argument: Identifier[312,313] name="A"
                              body[1]: ReturnStatement[318,333]
                                argument: CallExpression[325,332]
                                  callee: Identifier[325,326] name="$"
                                  arguments[0]: Identifier[327,328] name="A"
                                  arguments[1]: Identifier[330,331] name="c"
                          arguments[0]: Identifier[339,340] name="B"
                          arguments[1]: Identifier[342,343] name="C"
                  property: Identifier[349,353] name="call"
                arguments: ThisExpression[354,358]
  body[3]: ExpressionStatement[366,391]
    expression: CallExpression[366,390]
      callee: MemberExpression[366,377]
        object: Identifier[366,373] name="console"
        property: Identifier[374,377] name="log"
      arguments: MemberExpression[378,389]
        object: Identifier[378,384] name="window"
        property: Identifier[385,389] name="used"
```

## prints {"mode":"beautify"}: code

```
this.window = { foo: 1, bar: "first", foobar: 2 };
this.$ =
  function(first, second) {
    return first + second;
  };
(
  function(callback) {
    callback();
  }
)(
  function() {
    window.used =
      function() {
        var A = window.foo, B = window.bar, C = window.foobar;
        return function(A, c) {
          if (-1 === c) return A;
          return $(A, c);
        }(B, C);
      }.call(this);
  }
);
console.log(window.used);
```

## prints {"mode":"minify"}: code

```
this.window={foo:1,bar:"first",foobar:2};this.$=function(first,second){return first+second};(function(callback){callback()})(function(){window.used=function(){var A=window.foo,B=window.bar,C=window.foobar;return function(A,c){if(-1===c)return A;return $(A,c)}(B,C)}.call(this)});console.log(window.used);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
this.window={foo:1,bar:"first",foobar:2},this.$=function(first,second){return first+second};(function(){window.used=function(){var B=window.bar,C=window.foobar;return C===-1?B:$(B,C)}.call(this)})();console.log(window.used);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
this.window={foo:1,bar:"first",foobar:2},this.$=function(o,n){return o+n};(function(){window.used=function(){var o=window.bar,n=window.foobar;return n===-1?o:$(o,n)}.call(this)})();console.log(window.used);
```

## prints {"mode":"copy"}: code

```
this.window = { foo: 1, bar: "first", foobar: 2 };
this.$ = function (first, second) {
	return first + second;
};

(function (callback) {
	callback();
})(function () {
	window.used = function () {
		var A = window.foo,
			B = window.bar,
			C = window.foobar;
		return (function (A, c) {
			if (-1 === c) return A;
			return $(A, c);
		})(B, C);
	}.call(this);
});

console.log(window.used);

```
