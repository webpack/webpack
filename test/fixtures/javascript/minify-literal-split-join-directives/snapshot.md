## tokenizes: tokens

```
var[0,3] name[4,13] =[14,15] string[16,28|17,27]="use strict" .[28,29] name[29,34] ([34,35] string[35,37|36,36]="" )[37,38] .[38,39] name[39,43] ([43,44] string[44,46|45,45]="" )[46,47] ;[47,48] name[49,58] ;[58,59] name[60,67] .[67,68] name[68,71] ([71,72] string[74,79|75,78]="top" ,[79,80] ([82,83] function[83,91] ([92,93] )[93,94] {[95,96] return[99,105] this[106,110] ==/!=/===/!==[111,114] name[115,124] ;[124,125] }[127,128] )[128,129] ([129,130] )[130,131] )[132,133] ;[133,134] function[135,143] name[144,154] ([154,155] )[155,156] {[157,158] var[160,163] name[164,173] =[174,175] string[176,188|177,187]="use strict" .[188,189] name[189,194] ([194,195] string[195,197|196,196]="" )[197,198] .[198,199] name[199,203] ([203,204] string[204,206|205,205]="" )[206,207] ;[207,208] name[210,219] ;[219,220] return[222,228] this[229,233] ==/!=/===/!==[234,237] name[238,247] ;[247,248] }[249,250] name[251,258] .[258,259] name[259,262] ([262,263] string[263,273|264,272]="function" ,[273,274] name[275,285] ([285,286] )[286,287] )[287,288] ;[288,289] end=290
```

## parses: tree

```
Program[0,290] sourceType="module"
  body[0]: VariableDeclaration[0,48] kind="var"
    declarations: VariableDeclarator[4,47]
      id: Identifier[4,13] name="directive"
      init: CallExpression[16,47]
        callee: MemberExpression[16,43]
          object: CallExpression[16,38]
            callee: MemberExpression[16,34]
              object: Literal[16,28] value="use strict" raw="\"use strict\""
              property: Identifier[29,34] name="split"
            arguments: Literal[35,37] raw="\"\""
          property: Identifier[39,43] name="join"
        arguments: Literal[44,46] raw="\"\""
  body[1]: ExpressionStatement[49,59]
    expression: Identifier[49,58] name="directive"
  body[2]: ExpressionStatement[60,134]
    expression: CallExpression[60,133]
      callee: MemberExpression[60,71]
        object: Identifier[60,67] name="console"
        property: Identifier[68,71] name="log"
      arguments[0]: Literal[74,79] value="top" raw="\"top\""
      arguments[1]: CallExpression[82,131]
        callee: FunctionExpression[83,128]
          body: BlockStatement[95,128]
            body: ReturnStatement[99,125]
              argument: BinaryExpression[106,124] operator="==="
                left: ThisExpression[106,110]
                right: Identifier[115,124] name="undefined"
  body[3]: FunctionDeclaration[135,250]
    id: Identifier[144,154] name="strictness"
    body: BlockStatement[157,250]
      body[0]: VariableDeclaration[160,208] kind="var"
        declarations: VariableDeclarator[164,207]
          id: Identifier[164,173] name="directive"
          init: CallExpression[176,207]
            callee: MemberExpression[176,203]
              object: CallExpression[176,198]
                callee: MemberExpression[176,194]
                  object: Literal[176,188] value="use strict" raw="\"use strict\""
                  property: Identifier[189,194] name="split"
                arguments: Literal[195,197] raw="\"\""
              property: Identifier[199,203] name="join"
            arguments: Literal[204,206] raw="\"\""
      body[1]: ExpressionStatement[210,220]
        expression: Identifier[210,219] name="directive"
      body[2]: ReturnStatement[222,248]
        argument: BinaryExpression[229,247] operator="==="
          left: ThisExpression[229,233]
          right: Identifier[238,247] name="undefined"
  body[4]: ExpressionStatement[251,289]
    expression: CallExpression[251,288]
      callee: MemberExpression[251,262]
        object: Identifier[251,258] name="console"
        property: Identifier[259,262] name="log"
      arguments[0]: Literal[263,273] value="function" raw="\"function\""
      arguments[1]: CallExpression[275,287]
        callee: Identifier[275,285] name="strictness"
```

## prints {"mode":"beautify"}: code

```
var directive = "use strict".split("").join("");
directive;
console.log(
  "top",
  function () {
    return this === undefined;
  }()
);
function strictness() {
  var directive = "use strict".split("").join("");
  directive;
  return this === undefined;
}
console.log("function", strictness());
```

## prints {"mode":"minify"}: code

```
var directive="use strict".split("").join("");directive;console.log("top",function(){return this===undefined}());function strictness(){var directive="use strict".split("").join("");directive;return this===undefined}console.log("function",strictness());
```

## prints {"mode":"minify","module":false,"compress":{"toplevel":true,"side_effects":false,"directives":false},"mangle":true}: code

```
"use strict".split("").join(""),console.log("top",function(){return this===void 0}()),console.log("function",function(){return"use strict".split("").join(""),this===void 0}());
```

## prints {"mode":"minify","module":true,"compress":{"toplevel":true,"side_effects":false,"directives":false},"mangle":true}: code

```
"use strict".split("").join(""),console.log("top",function(){return this===void 0}()),console.log("function",function(){return"use strict".split("").join(""),this===void 0}());
```

## prints {"mode":"copy"}: code

```
var directive = "use strict".split("").join("");
directive;
console.log(
	"top",
	(function () {
		return this === undefined;
	})()
);
function strictness() {
	var directive = "use strict".split("").join("");
	directive;
	return this === undefined;
}
console.log("function", strictness());

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.log("top",function(){return this===void 0}()),console.log("function",function(){return this===void 0}());
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":false,"pure_conversions":false,"pristineGlobals":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
"use strict".split("").join(""),console.log("top",function(){return this===void 0}()),console.log("function",function(){return"use strict".split("").join(""),this===void 0}());
```
