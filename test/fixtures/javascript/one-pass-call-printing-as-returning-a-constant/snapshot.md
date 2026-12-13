## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] name[31,35] .[35,36] name[36,40] ([40,41] string[41,44|42,43]="a" )[44,45] ;[45,46] }[47,48] function[49,57] name[58,59] ([59,60] )[60,61] {[62,63] name[65,69] .[69,70] name[70,74] ([74,75] string[75,78|76,77]="b" )[78,79] ;[79,80] }[81,82] function[83,91] name[92,96] ([96,97] name[97,100] )[100,101] {[102,103] switch[105,111] ([112,113] name[113,116] )[116,117] {[118,119] case[122,126] string[127,132|128,131]="bar" :[132,133] return[137,143] string[144,150|145,149]="PASS" ;[150,151] default[154,161] :[161,162] return[166,172] string[173,179|174,178]="FAIL" ;[179,180] }[182,183] }[184,185] name[186,193] .[193,194] name[194,197] ([197,198] name[198,202] ([202,203] string[203,208|204,207]="bar" )[208,209] )[209,210] ;[210,211] name[212,219] .[219,220] name[220,223] ([223,224] ([226,227] function[227,235] ([236,237] name[237,238] ,[238,239] name[240,241] ,[241,242] name[243,244] )[244,245] {[246,247] if[250,252] ([253,254] name[254,255] )[255,256] return[257,263] name[264,265] ;[265,266] return[269,275] name[276,277] ;[277,278] }[280,281] )[281,282] ([282,283] num[283,284] ,[284,285] num[286,287] ,[287,288] num[289,290] )[290,291] )[292,293] ;[293,294] name[295,302] .[302,303] name[303,306] ([306,307] ([309,310] function[310,318] ([319,320] name[320,321] ,[321,322] name[323,324] )[324,325] {[326,327] return[330,336] name[337,338] *[339,340] name[341,342] ;[342,343] }[345,346] )[346,347] ([347,348] num[348,349] ,[349,350] num[351,352] ,[352,353] name[354,355] ([355,356] )[356,357] ,[357,358] name[359,360] ([360,361] )[361,362] )[362,363] )[364,365] ;[365,366] var[367,370] name[371,375] =[376,377] [[378,379] ([381,382] function[382,390] ([391,392] )[392,393] {[394,395] if[398,400] ([401,402] num[402,403] )[403,404] return[405,411] string[412,420|413,419]="listed" ;[420,421] return[424,430] string[431,436|432,435]="not" ;[436,437] }[439,440] )[440,441] ([441,442] )[442,443] ][444,445] ;[445,446] var[447,450] name[451,457] =[458,459] {[460,461] name[463,466] :[466,467] ([468,469] function[469,477] ([478,479] name[479,483] )[483,484] {[485,486] return[489,495] name[496,500] ?[501,502] null[503,507] :[508,509] num[510,511] ;[511,512] }[514,515] )[515,516] ([516,517] true[517,521] )[521,522] }[523,524] ;[524,525] name[526,533] .[533,534] name[534,537] ([537,538] name[538,542] ,[542,543] name[544,550] ,[550,551] name[552,556] .[556,557] name[557,561] ([561,562] )[562,563] )[563,564] ;[564,565] name[566,573] .[573,574] name[574,577] ([577,578] ([580,581] function[581,589] ([590,591] )[591,592] {[593,594] return[597,603] num[604,605] ;[605,606] }[608,609] )[609,610] ([610,611] )[611,612] .[612,613] name[613,620] ([620,621] num[621,622] )[622,623] )[624,625] ;[625,626] end=627
```

## parses: tree

```
Program[0,627] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[15,48]
    id: Identifier[24,25] name="a"
    body: BlockStatement[28,48]
      body: ExpressionStatement[31,46]
        expression: CallExpression[31,45]
          callee: MemberExpression[31,40]
            object: Identifier[31,35] name="seen"
            property: Identifier[36,40] name="push"
          arguments: Literal[41,44] value="a" raw="\"a\""
  body[2]: FunctionDeclaration[49,82]
    id: Identifier[58,59] name="b"
    body: BlockStatement[62,82]
      body: ExpressionStatement[65,80]
        expression: CallExpression[65,79]
          callee: MemberExpression[65,74]
            object: Identifier[65,69] name="seen"
            property: Identifier[70,74] name="push"
          arguments: Literal[75,78] value="b" raw="\"b\""
  body[3]: FunctionDeclaration[83,185]
    id: Identifier[92,96] name="pick"
    params: Identifier[97,100] name="foo"
    body: BlockStatement[102,185]
      body: SwitchStatement[105,183]
        discriminant: Identifier[113,116] name="foo"
        cases[0]: SwitchCase[122,151]
          test: Literal[127,132] value="bar" raw="\"bar\""
          consequent: ReturnStatement[137,151]
            argument: Literal[144,150] value="PASS" raw="\"PASS\""
        cases[1]: SwitchCase[154,180]
          consequent: ReturnStatement[166,180]
            argument: Literal[173,179] value="FAIL" raw="\"FAIL\""
  body[4]: ExpressionStatement[186,211]
    expression: CallExpression[186,210]
      callee: MemberExpression[186,197]
        object: Identifier[186,193] name="console"
        property: Identifier[194,197] name="log"
      arguments: CallExpression[198,209]
        callee: Identifier[198,202] name="pick"
        arguments: Literal[203,208] value="bar" raw="\"bar\""
  body[5]: ExpressionStatement[212,294]
    expression: CallExpression[212,293]
      callee: MemberExpression[212,223]
        object: Identifier[212,219] name="console"
        property: Identifier[220,223] name="log"
      arguments: CallExpression[226,291]
        callee: FunctionExpression[227,281]
          params[0]: Identifier[237,238] name="x"
          params[1]: Identifier[240,241] name="y"
          params[2]: Identifier[243,244] name="z"
          body: BlockStatement[246,281]
            body[0]: IfStatement[250,266]
              test: Identifier[254,255] name="x"
              consequent: ReturnStatement[257,266]
                argument: Identifier[264,265] name="y"
            body[1]: ReturnStatement[269,278]
              argument: Identifier[276,277] name="z"
        arguments[0]: Literal[283,284] value=1 raw="1"
        arguments[1]: Literal[286,287] value=2 raw="2"
        arguments[2]: Literal[289,290] value=3 raw="3"
  body[6]: ExpressionStatement[295,366]
    expression: CallExpression[295,365]
      callee: MemberExpression[295,306]
        object: Identifier[295,302] name="console"
        property: Identifier[303,306] name="log"
      arguments: CallExpression[309,363]
        callee: FunctionExpression[310,346]
          params[0]: Identifier[320,321] name="x"
          params[1]: Identifier[323,324] name="y"
          body: BlockStatement[326,346]
            body: ReturnStatement[330,343]
              argument: BinaryExpression[337,342] operator="*"
                left: Identifier[337,338] name="x"
                right: Identifier[341,342] name="y"
        arguments[0]: Literal[348,349] value=2 raw="2"
        arguments[1]: Literal[351,352] value=3 raw="3"
        arguments[2]: CallExpression[354,357]
          callee: Identifier[354,355] name="a"
        arguments[3]: CallExpression[359,362]
          callee: Identifier[359,360] name="b"
  body[7]: VariableDeclaration[367,446] kind="var"
    declarations: VariableDeclarator[371,445]
      id: Identifier[371,375] name="list"
      init: ArrayExpression[378,445]
        elements: CallExpression[381,443]
          callee: FunctionExpression[382,440]
            body: BlockStatement[394,440]
              body[0]: IfStatement[398,421]
                test: Literal[402,403] value=1 raw="1"
                consequent: ReturnStatement[405,421]
                  argument: Literal[412,420] value="listed" raw="\"listed\""
              body[1]: ReturnStatement[424,437]
                argument: Literal[431,436] value="not" raw="\"not\""
  body[8]: VariableDeclaration[447,525] kind="var"
    declarations: VariableDeclarator[451,524]
      id: Identifier[451,457] name="object"
      init: ObjectExpression[460,524]
        properties: Property[463,522] kind="init"
          key: Identifier[463,466] name="key"
          value: CallExpression[468,522]
            callee: FunctionExpression[469,515]
              params: Identifier[479,483] name="flag"
              body: BlockStatement[485,515]
                body: ReturnStatement[489,512]
                  argument: ConditionalExpression[496,511]
                    test: Identifier[496,500] name="flag"
                    consequent: Literal[503,507] raw="null"
                    alternate: Literal[510,511] value=1 raw="1"
            arguments: Literal[517,521] value=true raw="true"
  body[9]: ExpressionStatement[526,565]
    expression: CallExpression[526,564]
      callee: MemberExpression[526,537]
        object: Identifier[526,533] name="console"
        property: Identifier[534,537] name="log"
      arguments[0]: Identifier[538,542] name="list"
      arguments[1]: Identifier[544,550] name="object"
      arguments[2]: CallExpression[552,563]
        callee: MemberExpression[552,561]
          object: Identifier[552,556] name="seen"
          property: Identifier[557,561] name="join"
  body[10]: ExpressionStatement[566,626]
    expression: CallExpression[566,625]
      callee: MemberExpression[566,577]
        object: Identifier[566,573] name="console"
        property: Identifier[574,577] name="log"
      arguments: CallExpression[580,623]
        callee: MemberExpression[580,620]
          object: CallExpression[580,612]
            callee: FunctionExpression[581,609]
              body: BlockStatement[593,609]
                body: ReturnStatement[597,606]
                  argument: Literal[604,605] value=1 raw="1"
          property: Identifier[613,620] name="toFixed"
        arguments: Literal[621,622] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function a() {
  seen.push("a");
}
function b() {
  seen.push("b");
}
function pick(foo) {
  switch (foo) {
    case "bar":
    return "PASS";
    default:
    return "FAIL";
  }
}
console.log(pick("bar"));
console.log(
  function(x, y, z) {
    if (x) return y;
    return z;
  }(1, 2, 3)
);
console.log(
  function(x, y) {
    return x * y;
  }(2, 3, a(), b())
);
var list =
  [
    function() {
      if (1) return "listed";
      return "not";
    }()
  ];
var object =
  {
    key: function(flag) {
      return flag ? null : 1;
    }(true)
  };
console.log(list, object, seen.join());
console.log(
  function() {
    return 1;
  }()
    .toFixed(1)
);
```

## prints {"mode":"minify"}: code

```
var seen=[];function a(){seen.push("a")}function b(){seen.push("b")}function pick(foo){switch(foo){case"bar":return"PASS";default:return"FAIL"}}console.log(pick("bar"));console.log(function(x,y,z){if(x)return y;return z}(1,2,3));console.log(function(x,y){return x*y}(2,3,a(),b()));var list=[function(){if(1)return"listed";return"not"}()];var object={key:function(flag){return flag?null:1}(true)};console.log(list,object,seen.join());console.log(function(){return 1}().toFixed(1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var seen=[];console.log("PASS"),console.log(2),console.log((function(){seen.push("a")}(),function(){seen.push("b")}(),6)),console.log(["listed"],{key:null},seen.join()),console.log("1.0");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function a(){seen.push("a")}function b(){seen.push("b")}function pick(foo){return foo==="bar"?"PASS":"FAIL"}console.log(pick("bar")),console.log(2),console.log((a(),b(),6));var list=["listed"],object={key:null};console.log(list,object,seen.join()),console.log("1.0");
```

## prints {"mode":"copy"}: code

```
var seen = [];
function a() {
	seen.push("a");
}
function b() {
	seen.push("b");
}
function pick(foo) {
	switch (foo) {
		case "bar":
			return "PASS";
		default:
			return "FAIL";
	}
}
console.log(pick("bar"));
console.log(
	(function (x, y, z) {
		if (x) return y;
		return z;
	})(1, 2, 3)
);
console.log(
	(function (x, y) {
		return x * y;
	})(2, 3, a(), b())
);
var list = [
	(function () {
		if (1) return "listed";
		return "not";
	})()
];
var object = {
	key: (function (flag) {
		return flag ? null : 1;
	})(true)
};
console.log(list, object, seen.join());
console.log(
	(function () {
		return 1;
	})().toFixed(1)
);

```
