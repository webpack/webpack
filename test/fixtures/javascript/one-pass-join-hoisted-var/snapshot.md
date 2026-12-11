## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ,[13,14] name[16,21] =[22,23] num[24,25] ;[25,26] if[27,29] ([30,31] num[31,32] )[32,33] {[34,35] var[37,40] name[41,42] =[43,44] num[45,46] ,[46,47] [[50,51] name[51,52] ,[52,53] name[54,59] ,[59,60] name[61,62] ][62,63] =[64,65] [[66,67] num[67,68] ,[68,69] num[70,71] ,[71,72] num[73,74] ][74,75] ,[75,76] name[79,84] =[85,86] num[87,88] ;[88,89] }[90,91] name[92,99] .[99,100] name[100,103] ([103,104] name[104,105] ,[105,106] name[107,108] ,[108,109] name[110,115] ,[115,116] name[117,118] ,[118,119] name[120,125] )[125,126] ;[126,127] function[128,136] name[137,142] ([142,143] )[143,144] {[145,146] var[148,151] name[152,157] =[158,159] name[160,166] ([166,167] num[167,168] )[168,169] ;[169,170] if[172,174] ([175,176] false[176,181] )[181,182] {[183,184] var[187,190] name[191,196] =[197,198] num[199,200] ;[200,201] function[204,212] name[213,219] ([219,220] )[220,221] {[222,223] }[223,224] }[226,227] return[229,235] [[236,237] name[237,242] ,[242,243] name[244,249] ,[249,250] typeof[251,257] name[258,264] ][264,265] ;[265,266] }[267,268] name[269,276] .[276,277] name[277,280] ([280,281] name[281,286] ([286,287] )[287,288] )[288,289] ;[289,290] end=291
```

## parses: tree

```
Program[0,291] sourceType="module"
  body[0]: VariableDeclaration[0,26] kind="var"
    declarations[0]: VariableDeclarator[4,13]
      id: Identifier[4,9] name="seven"
      init: Literal[12,13] value=7 raw="7"
    declarations[1]: VariableDeclarator[16,25]
      id: Identifier[16,21] name="eight"
      init: Literal[24,25] value=8 raw="8"
  body[1]: IfStatement[27,91]
    test: Literal[31,32] value=0 raw="0"
    consequent: BlockStatement[34,91]
      body: VariableDeclaration[37,89] kind="var"
        declarations[0]: VariableDeclarator[41,46]
          id: Identifier[41,42] name="a"
          init: Literal[45,46] value=1 raw="1"
        declarations[1]: VariableDeclarator[50,75]
          id: ArrayPattern[50,63]
            elements[0]: Identifier[51,52] name="x"
            elements[1]: Identifier[54,59] name="eight"
            elements[2]: Identifier[61,62] name="z"
          init: ArrayExpression[66,75]
            elements[0]: Literal[67,68] value=2 raw="2"
            elements[1]: Literal[70,71] value=3 raw="3"
            elements[2]: Literal[73,74] value=4 raw="4"
        declarations[2]: VariableDeclarator[79,88]
          id: Identifier[79,84] name="seven"
          init: Literal[87,88] value=5 raw="5"
  body[2]: ExpressionStatement[92,127]
    expression: CallExpression[92,126]
      callee: MemberExpression[92,103]
        object: Identifier[92,99] name="console"
        property: Identifier[100,103] name="log"
      arguments[0]: Identifier[104,105] name="a"
      arguments[1]: Identifier[107,108] name="x"
      arguments[2]: Identifier[110,115] name="eight"
      arguments[3]: Identifier[117,118] name="z"
      arguments[4]: Identifier[120,125] name="seven"
  body[3]: FunctionDeclaration[128,268]
    id: Identifier[137,142] name="inner"
    body: BlockStatement[145,268]
      body[0]: VariableDeclaration[148,170] kind="var"
        declarations: VariableDeclarator[152,169]
          id: Identifier[152,157] name="value"
          init: CallExpression[160,169]
            callee: Identifier[160,166] name="String"
            arguments: Literal[167,168] value=3 raw="3"
      body[1]: IfStatement[172,227]
        test: Literal[176,181] value=false raw="false"
        consequent: BlockStatement[183,227]
          body[0]: VariableDeclaration[187,201] kind="var"
            declarations: VariableDeclarator[191,200]
              id: Identifier[191,196] name="unset"
              init: Literal[199,200] value=1 raw="1"
          body[1]: FunctionDeclaration[204,224]
            id: Identifier[213,219] name="hidden"
            body: BlockStatement[222,224]
      body[2]: ReturnStatement[229,266]
        argument: ArrayExpression[236,265]
          elements[0]: Identifier[237,242] name="value"
          elements[1]: Identifier[244,249] name="unset"
          elements[2]: UnaryExpression[251,264] prefix operator="typeof"
            argument: Identifier[258,264] name="hidden"
  body[4]: ExpressionStatement[269,290]
    expression: CallExpression[269,289]
      callee: MemberExpression[269,280]
        object: Identifier[269,276] name="console"
        property: Identifier[277,280] name="log"
      arguments: CallExpression[281,288]
        callee: Identifier[281,286] name="inner"
```

## prints {"mode":"beautify"}: code

```
var seven = 7, eight = 8;
if (0) {
  var a = 1, [x, eight, z] = [2, 3, 4], seven = 5;
}
console.log(a, x, eight, z, seven);
function inner() {
  var value = String(3);
  if (false) {
    var unset = 1;
    function hidden() {}
  }
  return [value, unset, typeof hidden];
}
console.log(inner());
```

## prints {"mode":"minify"}: code

```
var seven=7,eight=8;if(0){var a=1,[x,eight,z]=[2,3,4],seven=5}console.log(a,x,eight,z,seven);function inner(){var value=String(3);if(false){var unset=1;function hidden(){}}return[value,unset,typeof hidden]}console.log(inner());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(void 0,void 0,8,void 0,7),console.log(function(){var hidden;return["3",void 0,typeof hidden]}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seven=7,eight=8,a,x,z;console.log(a,x,eight,z,seven);function inner(){var hidden;return["3",void 0,typeof hidden]}console.log(inner());
```

## prints {"mode":"copy"}: code

```
var seven = 7,
	eight = 8;
if (0) {
	var a = 1,
		[x, eight, z] = [2, 3, 4],
		seven = 5;
}
console.log(a, x, eight, z, seven);
function inner() {
	var value = String(3);
	if (false) {
		var unset = 1;
		function hidden() {}
	}
	return [value, unset, typeof hidden];
}
console.log(inner());

```
