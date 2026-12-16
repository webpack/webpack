## tokenizes: tokens

```
var[0,3] name[4,5] ,[5,6] name[7,8] ;[8,9] name[10,17] .[17,18] name[18,21] ([21,22] ([24,25] function[25,33] ([34,35] )[35,36] {[37,38] return[41,47] function[48,56] ([57,58] )[58,59] {[60,61] if[65,67] ([68,69] name[69,70] )[70,71] return[72,78] name[79,80] ;[80,81] if[85,87] ([88,89] name[89,90] )[90,91] return[92,98] name[99,100] ;[100,101] }[104,105] ;[105,106] }[108,109] )[109,110] ([110,111] )[111,112] ([112,113] )[113,114] )[115,116] ;[116,117] name[118,125] .[125,126] name[126,129] ([129,130] ([132,133] function[133,141] ([142,143] )[143,144] {[145,146] return[149,155] ([156,157] )[157,158] =>[159,161] {[162,163] }[163,164] ;[164,165] }[167,168] )[168,169] ([169,170] )[170,171] ([171,172] )[172,173] ,[173,174] ([176,177] function[177,185] ([186,187] )[187,188] {[189,190] return[193,199] name[200,205] ([206,207] )[207,208] =>[209,211] {[212,213] }[213,214] ;[214,215] }[217,218] )[218,219] ([219,220] )[220,221] ([221,222] )[222,223] instanceof[224,234] name[235,242] )[243,244] ;[244,245] var[246,249] name[250,255] ;[255,256] name[257,264] .[264,265] name[265,268] ([268,269] ([269,270] name[270,275] =[276,277] function[278,286] ([287,288] )[288,289] {[290,291] }[291,292] )[292,293] ([293,294] )[294,295] ,[295,296] typeof[297,303] name[304,309] )[309,310] ;[310,311] function[312,320] name[321,325] ([325,326] )[326,327] {[328,329] var[331,334] name[335,336] ;[336,337] return[339,345] [[346,347] ([347,348] name[348,349] =[350,351] function[352,360] ([361,362] )[362,363] {[364,365] }[365,366] )[366,367] ([367,368] )[368,369] ,[369,370] typeof[371,377] name[378,379] ][379,380] ;[380,381] }[382,383] name[384,391] .[391,392] name[392,395] ([395,396] name[396,400] ([400,401] )[401,402] )[402,403] ;[403,404] end=405
```

## parses: tree

```
Program[0,405] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="var"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclarator[7,8]
      id: Identifier[7,8] name="c"
  body[1]: ExpressionStatement[10,117]
    expression: CallExpression[10,116]
      callee: MemberExpression[10,21]
        object: Identifier[10,17] name="console"
        property: Identifier[18,21] name="log"
      arguments: CallExpression[24,114]
        callee: CallExpression[24,112]
          callee: FunctionExpression[25,109]
            body: BlockStatement[37,109]
              body: ReturnStatement[41,106]
                argument: FunctionExpression[48,105]
                  body: BlockStatement[60,105]
                    body[0]: IfStatement[65,81]
                      test: Identifier[69,70] name="a"
                      consequent: ReturnStatement[72,81]
                        argument: Identifier[79,80] name="b"
                    body[1]: IfStatement[85,101]
                      test: Identifier[89,90] name="c"
                      consequent: ReturnStatement[92,101]
                        argument: Identifier[99,100] name="d"
  body[2]: ExpressionStatement[118,245]
    expression: CallExpression[118,244]
      callee: MemberExpression[118,129]
        object: Identifier[118,125] name="console"
        property: Identifier[126,129] name="log"
      arguments[0]: CallExpression[132,173]
        callee: CallExpression[132,171]
          callee: FunctionExpression[133,168]
            body: BlockStatement[145,168]
              body: ReturnStatement[149,165]
                argument: ArrowFunctionExpression[156,164]
                  body: BlockStatement[162,164]
      arguments[1]: BinaryExpression[176,242] operator="instanceof"
        left: CallExpression[176,223]
          callee: CallExpression[176,221]
            callee: FunctionExpression[177,218]
              body: BlockStatement[189,218]
                body: ReturnStatement[193,215]
                  argument: ArrowFunctionExpression[200,214] async
                    body: BlockStatement[212,214]
        right: Identifier[235,242] name="Promise"
  body[3]: VariableDeclaration[246,256] kind="var"
    declarations: VariableDeclarator[250,255]
      id: Identifier[250,255] name="later"
  body[4]: ExpressionStatement[257,311]
    expression: CallExpression[257,310]
      callee: MemberExpression[257,268]
        object: Identifier[257,264] name="console"
        property: Identifier[265,268] name="log"
      arguments[0]: CallExpression[269,295]
        callee: AssignmentExpression[270,292] operator="="
          left: Identifier[270,275] name="later"
          right: FunctionExpression[278,292]
            body: BlockStatement[290,292]
      arguments[1]: UnaryExpression[297,309] prefix operator="typeof"
        argument: Identifier[304,309] name="later"
  body[5]: FunctionDeclaration[312,383]
    id: Identifier[321,325] name="keep"
    body: BlockStatement[328,383]
      body[0]: VariableDeclaration[331,337] kind="var"
        declarations: VariableDeclarator[335,336]
          id: Identifier[335,336] name="f"
      body[1]: ReturnStatement[339,381]
        argument: ArrayExpression[346,380]
          elements[0]: CallExpression[347,369]
            callee: AssignmentExpression[348,366] operator="="
              left: Identifier[348,349] name="f"
              right: FunctionExpression[352,366]
                body: BlockStatement[364,366]
          elements[1]: UnaryExpression[371,379] prefix operator="typeof"
            argument: Identifier[378,379] name="f"
  body[6]: ExpressionStatement[384,404]
    expression: CallExpression[384,403]
      callee: MemberExpression[384,395]
        object: Identifier[384,391] name="console"
        property: Identifier[392,395] name="log"
      arguments: CallExpression[396,402]
        callee: Identifier[396,400] name="keep"
```

## prints {"mode":"beautify"}: code

```
var a, c;
console.log(
  function () {
    return function () {
      if (a) return b;
      if (c) return d;
    };
  }()()
);
console.log(
  function () {
    return () => {};
  }()(),
  function () {
      return async () => {};
    }()() instanceof
    Promise
);
var later;
console.log((later = function () {})(), typeof later);
function keep() {
  var f;
  return [(f = function () {})(), typeof f];
}
console.log(keep());
```

## prints {"mode":"minify"}: code

```
var a,c;console.log(function(){return function(){if(a)return b;if(c)return d}}()());console.log(function(){return()=>{}}()(),function(){return async()=>{}}()()instanceof Promise);var later;console.log((later=function(){})(),typeof later);function keep(){var f;return[(f=function(){})(),typeof f]}console.log(keep());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(void 0),console.log(void 0,(async()=>{})()instanceof Promise);var later;console.log((later=function(){})(),typeof later),console.log(function(){var f;return[(f=function(){})(),typeof f]}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a,c,later;console.log(function(){if(a)return b;if(c)return d}()),console.log(void 0,(async()=>{})()instanceof Promise),console.log((later=function(){})(),typeof later);function keep(){var f;return[(f=function(){})(),typeof f]}console.log(keep());
```

## prints {"mode":"copy"}: code

```
var a, c;
console.log(
	(function () {
		return function () {
			if (a) return b;
			if (c) return d;
		};
	})()()
);
console.log(
	(function () {
		return () => {};
	})()(),
	(function () {
		return async () => {};
	})()() instanceof Promise
);
var later;
console.log((later = function () {})(), typeof later);
function keep() {
	var f;
	return [(f = function () {})(), typeof f];
}
console.log(keep());

```
