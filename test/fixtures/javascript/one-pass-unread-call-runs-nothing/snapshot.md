## tokenizes: tokens

```
comment[0,72|2,72|0,2]// var[73,76] name[77,78] =[79,80] num[81,82] ;[82,83] ([84,85] function[85,93] ([94,95] )[95,96] {[97,98] var[100,103] name[104,105] =[106,107] typeof[108,114] name[115,116] ==/!=/===/!==[117,120] string[121,132|122,131]="undefined" ;[132,133] var[135,138] name[139,140] =[141,142] num[143,144] ;[144,145] if[147,149] ([150,151] name[151,152] )[152,153] {[154,155] return[158,164] string[165,170|166,169]="yes" ;[170,171] }[173,174] else[175,179] {[180,181] return[184,190] string[191,195|192,194]="no" ;[195,196] }[198,199] }[200,201] )[201,202] ([202,203] )[203,204] ;[204,205] var[206,209] name[210,214] =[215,216] {[217,218] name[220,223] name[224,225] ([225,226] )[226,227] {[228,229] name[232,239] .[239,240] name[240,243] ([243,244] string[244,249|245,248]="get" )[249,250] ;[250,251] return[254,260] num[261,262] ;[262,263] }[265,266] }[267,268] ;[268,269] ([270,271] function[271,279] ([280,281] )[281,282] {[283,284] var[286,289] name[290,291] =[292,293] name[294,298] .[298,299] name[299,300] ;[300,301] if[303,305] ([306,307] name[307,308] )[308,309] return[310,316] num[317,318] ;[318,319] }[320,321] )[321,322] ([322,323] )[323,324] ;[324,325] ([326,327] function[327,335] ([336,337] )[337,338] {[339,340] if[342,344] ([345,346] name[346,350] .[350,351] name[351,352] )[352,353] return[354,360] num[361,362] ;[362,363] }[364,365] )[365,366] ([366,367] )[367,368] ;[368,369] try[370,373] {[374,375] ([377,378] function[378,386] ([387,388] )[388,389] {[390,391] var[394,397] name[398,399] =[400,401] name[402,409] ;[409,410] return[413,419] num[420,421] ;[421,422] }[424,425] )[425,426] ([426,427] )[427,428] ;[428,429] }[430,431] catch[432,437] ([438,439] name[439,440] )[440,441] {[442,443] name[445,452] .[452,453] name[453,456] ([456,457] name[457,458] .[458,459] name[459,463] )[463,464] ;[464,465] }[466,467] try[468,471] {[472,473] ([475,476] function[476,484] ([485,486] )[486,487] {[488,489] var[492,495] {[496,497] name[498,499] }[500,501] =[502,503] null[504,508] ;[508,509] return[512,518] name[519,520] ;[520,521] }[523,524] )[524,525] ([525,526] )[526,527] ;[527,528] }[529,530] catch[531,536] ([537,538] name[538,539] )[539,540] {[541,542] name[544,551] .[551,552] name[552,555] ([555,556] name[556,557] .[557,558] name[558,562] )[562,563] ;[563,564] }[565,566] var[567,570] name[571,572] =[573,574] num[575,576] ;[576,577] ([578,579] function[579,587] ([588,589] )[589,590] {[591,592] var[594,597] name[598,599] =[600,601] name[602,603] ++/--[603,605] ;[605,606] return[608,614] name[615,616] ;[616,617] }[618,619] )[619,620] ([620,621] )[621,622] ;[622,623] name[624,631] .[631,632] name[632,635] ([635,636] name[636,637] ,[637,638] name[639,640] +/-[641,642] num[643,644] )[644,645] ;[645,646] end=647
```

## parses: tree

```
Program[0,647] sourceType="module"
  body[0]: VariableDeclaration[73,83] kind="var"
    declarations: VariableDeclarator[77,82]
      id: Identifier[77,78] name="A"
      init: Literal[81,82] value=1 raw="1"
  body[1]: ExpressionStatement[84,205]
    expression: CallExpression[84,204]
      callee: FunctionExpression[85,201]
        body: BlockStatement[97,201]
          body[0]: VariableDeclaration[100,133] kind="var"
            declarations: VariableDeclarator[104,132]
              id: Identifier[104,105] name="b"
              init: BinaryExpression[108,132] operator="!=="
                left: UnaryExpression[108,116] prefix operator="typeof"
                  argument: Identifier[115,116] name="C"
                right: Literal[121,132] value="undefined" raw="\"undefined\""
          body[1]: VariableDeclaration[135,145] kind="var"
            declarations: VariableDeclarator[139,144]
              id: Identifier[139,140] name="c"
              init: Literal[143,144] value=4 raw="4"
          body[2]: IfStatement[147,199]
            test: Identifier[151,152] name="b"
            consequent: BlockStatement[154,174]
              body: ReturnStatement[158,171]
                argument: Literal[165,170] value="yes" raw="\"yes\""
            alternate: BlockStatement[180,199]
              body: ReturnStatement[184,196]
                argument: Literal[191,195] value="no" raw="\"no\""
  body[2]: VariableDeclaration[206,269] kind="var"
    declarations: VariableDeclarator[210,268]
      id: Identifier[210,214] name="held"
      init: ObjectExpression[217,268]
        properties: Property[220,266] kind="get"
          key: Identifier[224,225] name="x"
          value: FunctionExpression[225,266]
            body: BlockStatement[228,266]
              body[0]: ExpressionStatement[232,251]
                expression: CallExpression[232,250]
                  callee: MemberExpression[232,243]
                    object: Identifier[232,239] name="console"
                    property: Identifier[240,243] name="log"
                  arguments: Literal[244,249] value="get" raw="\"get\""
              body[1]: ReturnStatement[254,263]
                argument: Literal[261,262] value=1 raw="1"
  body[3]: ExpressionStatement[270,325]
    expression: CallExpression[270,324]
      callee: FunctionExpression[271,321]
        body: BlockStatement[283,321]
          body[0]: VariableDeclaration[286,301] kind="var"
            declarations: VariableDeclarator[290,300]
              id: Identifier[290,291] name="b"
              init: MemberExpression[294,300]
                object: Identifier[294,298] name="held"
                property: Identifier[299,300] name="x"
          body[1]: IfStatement[303,319]
            test: Identifier[307,308] name="b"
            consequent: ReturnStatement[310,319]
              argument: Literal[317,318] value=2 raw="2"
  body[4]: ExpressionStatement[326,369]
    expression: CallExpression[326,368]
      callee: FunctionExpression[327,365]
        body: BlockStatement[339,365]
          body: IfStatement[342,363]
            test: MemberExpression[346,352]
              object: Identifier[346,350] name="held"
              property: Identifier[351,352] name="x"
            consequent: ReturnStatement[354,363]
              argument: Literal[361,362] value=2 raw="2"
  body[5]: TryStatement[370,467]
    block: BlockStatement[374,431]
      body: ExpressionStatement[377,429]
        expression: CallExpression[377,428]
          callee: FunctionExpression[378,425]
            body: BlockStatement[390,425]
              body[0]: VariableDeclaration[394,410] kind="var"
                declarations: VariableDeclarator[398,409]
                  id: Identifier[398,399] name="b"
                  init: Identifier[402,409] name="missing"
              body[1]: ReturnStatement[413,422]
                argument: Literal[420,421] value=1 raw="1"
    handler: CatchClause[432,467]
      param: Identifier[439,440] name="e"
      body: BlockStatement[442,467]
        body: ExpressionStatement[445,465]
          expression: CallExpression[445,464]
            callee: MemberExpression[445,456]
              object: Identifier[445,452] name="console"
              property: Identifier[453,456] name="log"
            arguments: MemberExpression[457,463]
              object: Identifier[457,458] name="e"
              property: Identifier[459,463] name="name"
  body[6]: TryStatement[468,566]
    block: BlockStatement[472,530]
      body: ExpressionStatement[475,528]
        expression: CallExpression[475,527]
          callee: FunctionExpression[476,524]
            body: BlockStatement[488,524]
              body[0]: VariableDeclaration[492,509] kind="var"
                declarations: VariableDeclarator[496,508]
                  id: ObjectPattern[496,501]
                    properties: Property[498,499] shorthand kind="init"
                      key: Identifier[498,499] name="a"
                      value: Identifier[498,499] name="a"
                  init: Literal[504,508] raw="null"
              body[1]: ReturnStatement[512,521]
                argument: Identifier[519,520] name="a"
    handler: CatchClause[531,566]
      param: Identifier[538,539] name="e"
      body: BlockStatement[541,566]
        body: ExpressionStatement[544,564]
          expression: CallExpression[544,563]
            callee: MemberExpression[544,555]
              object: Identifier[544,551] name="console"
              property: Identifier[552,555] name="log"
            arguments: MemberExpression[556,562]
              object: Identifier[556,557] name="e"
              property: Identifier[558,562] name="name"
  body[7]: VariableDeclaration[567,577] kind="var"
    declarations: VariableDeclarator[571,576]
      id: Identifier[571,572] name="n"
      init: Literal[575,576] value=0 raw="0"
  body[8]: ExpressionStatement[578,623]
    expression: CallExpression[578,622]
      callee: FunctionExpression[579,619]
        body: BlockStatement[591,619]
          body[0]: VariableDeclaration[594,606] kind="var"
            declarations: VariableDeclarator[598,605]
              id: Identifier[598,599] name="b"
              init: UpdateExpression[602,605] operator="++"
                argument: Identifier[602,603] name="n"
          body[1]: ReturnStatement[608,617]
            argument: Identifier[615,616] name="b"
  body[9]: ExpressionStatement[624,646]
    expression: CallExpression[624,645]
      callee: MemberExpression[624,635]
        object: Identifier[624,631] name="console"
        property: Identifier[632,635] name="log"
      arguments[0]: Identifier[636,637] name="n"
      arguments[1]: BinaryExpression[639,644] operator="+"
        left: Identifier[639,640] name="A"
        right: Literal[643,644] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var A = 1;
(
  function() {
    var b = typeof C !== "undefined";
    var c = 4;
    if (b) {
      return "yes";
    } else {
      return "no";
    }
  }
)();
var held =
  {
    get x() {
      console.log("get");
      return 1;
    }
  };
(
  function() {
    var b = held.x;
    if (b) return 2;
  }
)();
(
  function() {
    if (held.x) return 2;
  }
)();
try {
  (
    function() {
      var b = missing;
      return 1;
    }
  )();
} catch (e) {
  console.log(e.name);
}
try {
  (
    function() {
      var { a } = null;
      return a;
    }
  )();
} catch (e) {
  console.log(e.name);
}
var n = 0;
(
  function() {
    var b = n++;
    return b;
  }
)();
console.log(n, A + 1);
```

## prints {"mode":"minify"}: code

```
var A=1;(function(){var b=typeof C!=="undefined";var c=4;if(b){return"yes"}else{return"no"}})();var held={get x(){console.log("get");return 1}};(function(){var b=held.x;if(b)return 2})();(function(){if(held.x)return 2})();try{(function(){var b=missing;return 1})()}catch(e){console.log(e.name)}try{(function(){var{a}=null;return a})()}catch(e){console.log(e.name)}var n=0;(function(){var b=n++;return b})();console.log(n,A+1);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var held={get x(){return console.log("get"),1}};!function(){if(held.x)return}(),held.x||0;try{missing}catch(e){console.log(e.name)}try{!function(){var{a}=null}()}catch(e){console.log(e.name)}var n=0;n++,console.log(n,2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var A=1,held={get x(){return console.log("get"),1}};!function(){if(held.x)return}(),held.x||0;try{missing}catch(e){console.log(e.name)}try{!function(){var{a}=null}()}catch(e){console.log(e.name)}var n=0;n++,console.log(n,A+1);
```

## prints {"mode":"copy"}: code

```
// An unread call of a function whose `var`s and `if`s run nothing goes.
var A = 1;
(function () {
	var b = typeof C !== "undefined";
	var c = 4;
	if (b) {
		return "yes";
	} else {
		return "no";
	}
})();
var held = {
	get x() {
		console.log("get");
		return 1;
	}
};
(function () {
	var b = held.x;
	if (b) return 2;
})();
(function () {
	if (held.x) return 2;
})();
try {
	(function () {
		var b = missing;
		return 1;
	})();
} catch (e) {
	console.log(e.name);
}
try {
	(function () {
		var { a } = null;
		return a;
	})();
} catch (e) {
	console.log(e.name);
}
var n = 0;
(function () {
	var b = n++;
	return b;
})();
console.log(n, A + 1);

```
