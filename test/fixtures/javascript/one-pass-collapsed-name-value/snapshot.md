## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,12] )[12,13] {[14,15] var[17,20] name[21,22] =[23,24] string[25,31|26,30]="GOOD" +/-[32,33] name[34,35] ,[35,36] name[39,40] =[41,42] string[43,48|44,47]="BAD" ,[48,49] name[52,53] =[54,55] string[56,59|57,58]="!" ,[59,60] name[63,64] =[65,66] name[67,68] ;[68,69] name[71,78] .[78,79] name[79,82] ([82,83] name[83,84] +/-[85,86] name[87,88] )[88,89] ;[89,90] }[91,92] )[92,93] ([93,94] string[94,97|95,96]="!" )[97,98] ;[98,99] ([100,101] function[101,109] ([110,111] name[111,112] )[112,113] {[114,115] var[117,120] name[121,122] =[123,124] name[125,126] *[127,128] num[129,130] ,[130,131] name[134,135] =[136,137] num[138,139] ,[139,140] name[143,144] =[145,146] name[147,148] ;[148,149] name[151,158] .[158,159] name[159,162] ([162,163] name[163,164] +/-[165,166] num[167,168] )[168,169] ;[169,170] }[171,172] )[172,173] ([173,174] num[174,175] )[175,176] ;[176,177] ([178,179] function[179,187] ([188,189] name[189,190] )[190,191] {[192,193] var[195,198] name[199,200] =[201,202] name[203,204] .[204,205] name[205,206] ,[206,207] name[210,211] =[212,213] string[214,216|215,215]="" ,[216,217] name[220,221] =[222,223] name[224,225] ;[225,226] name[228,235] .[235,236] name[236,239] ([239,240] name[240,241] +/-[242,243] string[244,247|245,246]="!" )[247,248] ;[248,249] }[250,251] )[251,252] ([252,253] {[253,254] name[255,256] :[256,257] string[258,261|259,260]="Y" }[262,263] )[263,264] ;[264,265] function[266,274] name[275,278] ([278,279] name[279,280] )[280,281] {[282,283] var[285,288] name[289,290] =[291,292] name[293,294] ,[294,295] name[298,299] =[300,301] num[302,303] ,[303,304] name[307,308] =[309,310] name[311,312] ;[312,313] return[315,321] name[322,323] +/-[324,325] num[326,327] ;[327,328] }[329,330] name[331,338] .[338,339] name[339,342] ([342,343] name[343,346] ([346,347] num[347,348] )[348,349] ,[349,350] name[351,354] ([354,355] string[355,358|356,357]="4" )[358,359] )[359,360] ;[360,361] end=362
```

## parses: tree

```
Program[0,362] sourceType="module"
  body[0]: ExpressionStatement[0,99]
    expression: CallExpression[0,98]
      callee: FunctionExpression[1,92]
        params: Identifier[11,12] name="x"
        body: BlockStatement[14,92]
          body[0]: VariableDeclaration[17,69] kind="var"
            declarations[0]: VariableDeclarator[21,35]
              id: Identifier[21,22] name="a"
              init: BinaryExpression[25,35] operator="+"
                left: Literal[25,31] value="GOOD" raw="\"GOOD\""
                right: Identifier[34,35] name="x"
            declarations[1]: VariableDeclarator[39,48]
              id: Identifier[39,40] name="e"
              init: Literal[43,48] value="BAD" raw="\"BAD\""
            declarations[2]: VariableDeclarator[52,59]
              id: Identifier[52,53] name="k"
              init: Literal[56,59] value="!" raw="\"!\""
            declarations[3]: VariableDeclarator[63,68]
              id: Identifier[63,64] name="e"
              init: Identifier[67,68] name="a"
          body[1]: ExpressionStatement[71,90]
            expression: CallExpression[71,89]
              callee: MemberExpression[71,82]
                object: Identifier[71,78] name="console"
                property: Identifier[79,82] name="log"
              arguments: BinaryExpression[83,88] operator="+"
                left: Identifier[83,84] name="e"
                right: Identifier[87,88] name="k"
      arguments: Literal[94,97] value="!" raw="\"!\""
  body[1]: ExpressionStatement[100,177]
    expression: CallExpression[100,176]
      callee: FunctionExpression[101,172]
        params: Identifier[111,112] name="x"
        body: BlockStatement[114,172]
          body[0]: VariableDeclaration[117,149] kind="var"
            declarations[0]: VariableDeclarator[121,130]
              id: Identifier[121,122] name="a"
              init: BinaryExpression[125,130] operator="*"
                left: Identifier[125,126] name="x"
                right: Literal[129,130] value=2 raw="2"
            declarations[1]: VariableDeclarator[134,139]
              id: Identifier[134,135] name="e"
              init: Literal[138,139] value=0 raw="0"
            declarations[2]: VariableDeclarator[143,148]
              id: Identifier[143,144] name="e"
              init: Identifier[147,148] name="a"
          body[1]: ExpressionStatement[151,170]
            expression: CallExpression[151,169]
              callee: MemberExpression[151,162]
                object: Identifier[151,158] name="console"
                property: Identifier[159,162] name="log"
              arguments: BinaryExpression[163,168] operator="-"
                left: Identifier[163,164] name="e"
                right: Literal[167,168] value=1 raw="1"
      arguments: Literal[174,175] value=3 raw="3"
  body[2]: ExpressionStatement[178,265]
    expression: CallExpression[178,264]
      callee: FunctionExpression[179,251]
        params: Identifier[189,190] name="x"
        body: BlockStatement[192,251]
          body[0]: VariableDeclaration[195,226] kind="var"
            declarations[0]: VariableDeclarator[199,206]
              id: Identifier[199,200] name="a"
              init: MemberExpression[203,206]
                object: Identifier[203,204] name="x"
                property: Identifier[205,206] name="y"
            declarations[1]: VariableDeclarator[210,216]
              id: Identifier[210,211] name="e"
              init: Literal[214,216] raw="\"\""
            declarations[2]: VariableDeclarator[220,225]
              id: Identifier[220,221] name="e"
              init: Identifier[224,225] name="a"
          body[1]: ExpressionStatement[228,249]
            expression: CallExpression[228,248]
              callee: MemberExpression[228,239]
                object: Identifier[228,235] name="console"
                property: Identifier[236,239] name="log"
              arguments: BinaryExpression[240,247] operator="+"
                left: Identifier[240,241] name="e"
                right: Literal[244,247] value="!" raw="\"!\""
      arguments: ObjectExpression[253,263]
        properties: Property[255,261] kind="init"
          key: Identifier[255,256] name="y"
          value: Literal[258,261] value="Y" raw="\"Y\""
  body[3]: FunctionDeclaration[266,330]
    id: Identifier[275,278] name="two"
    params: Identifier[279,280] name="n"
    body: BlockStatement[282,330]
      body[0]: VariableDeclaration[285,313] kind="var"
        declarations[0]: VariableDeclarator[289,294]
          id: Identifier[289,290] name="a"
          init: Identifier[293,294] name="n"
        declarations[1]: VariableDeclarator[298,303]
          id: Identifier[298,299] name="b"
          init: Literal[302,303] value=1 raw="1"
        declarations[2]: VariableDeclarator[307,312]
          id: Identifier[307,308] name="b"
          init: Identifier[311,312] name="a"
      body[1]: ReturnStatement[315,328]
        argument: BinaryExpression[322,327] operator="+"
          left: Identifier[322,323] name="b"
          right: Literal[326,327] value=1 raw="1"
  body[4]: ExpressionStatement[331,361]
    expression: CallExpression[331,360]
      callee: MemberExpression[331,342]
        object: Identifier[331,338] name="console"
        property: Identifier[339,342] name="log"
      arguments[0]: CallExpression[343,349]
        callee: Identifier[343,346] name="two"
        arguments: Literal[347,348] value=4 raw="4"
      arguments[1]: CallExpression[351,359]
        callee: Identifier[351,354] name="two"
        arguments: Literal[355,358] value="4" raw="\"4\""
```

## prints {"mode":"beautify"}: code

```
(
  function (x) {
    var a = "GOOD" + x, e = "BAD", k = "!", e = a;
    console.log(e + k);
  }
)("!");
(
  function (x) {
    var a = x * 2, e = 0, e = a;
    console.log(e - 1);
  }
)(3);
(
  function (x) {
    var a = x.y, e = "", e = a;
    console.log(e + "!");
  }
)({ y: "Y" });
function two(n) {
  var a = n, b = 1, b = a;
  return b + 1;
}
console.log(two(4), two("4"));
```

## prints {"mode":"minify"}: code

```
(function(x){var a="GOOD"+x,e="BAD",k="!",e=a;console.log(e+k)})("!");(function(x){var a=x*2,e=0,e=a;console.log(e-1)})(3);(function(x){var a=x.y,e="",e=a;console.log(e+"!")})({y:"Y"});function two(n){var a=n,b=1,b=a;return b+1}console.log(two(4),two("4"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("GOOD!!"),console.log(5);var a="Y";console.log(a+"!");function two(n){return n+1}console.log(two(4),two("4"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function two(n){return n+1}console.log("GOOD!!"),console.log(5),function(){var a="Y";console.log(a+"!")}(),console.log(two(4),two("4"));
```

## prints {"mode":"copy"}: code

```
(function (x) {
	var a = "GOOD" + x,
		e = "BAD",
		k = "!",
		e = a;
	console.log(e + k);
})("!");
(function (x) {
	var a = x * 2,
		e = 0,
		e = a;
	console.log(e - 1);
})(3);
(function (x) {
	var a = x.y,
		e = "",
		e = a;
	console.log(e + "!");
})({ y: "Y" });
function two(n) {
	var a = n,
		b = 1,
		b = a;
	return b + 1;
}
console.log(two(4), two("4"));

```
