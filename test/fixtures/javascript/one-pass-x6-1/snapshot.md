## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,19] )[19,20] {[21,22] function[24,32] name[33,40] ([40,41] name[41,45] )[45,46] {[47,48] return[51,57] !/~[58,59] !/~[59,60] ([60,61] name[61,65] .[65,66] name[66,71] &[72,73] num[74,75] )[75,76] ;[76,77] }[79,80] function[82,90] name[91,97] ([97,98] name[98,102] )[102,103] {[104,105] return[108,114] !/~[115,116] !/~[116,117] ([117,118] name[118,122] .[122,123] name[123,124] ||[125,127] name[128,132] .[132,133] name[133,134] )[134,135] ;[135,136] }[138,139] function[141,149] name[150,155] ([155,156] name[156,160] )[160,161] {[162,163] return[166,172] !/~[173,174] !/~[174,175] name[175,179] .[179,180] name[180,184] ;[184,185] }[187,188] function[190,198] name[199,205] ([205,206] name[206,210] )[210,211] {[212,213] return[216,222] !/~[223,224] !/~[224,225] ([225,226] name[226,230] .[230,231] name[231,236] &[237,238] num[239,240] )[240,241] ;[241,242] }[244,245] function[247,255] name[256,262] ([262,263] name[263,267] )[267,268] {[269,270] return[273,279] !/~[280,281] !/~[281,282] ([282,283] name[283,287] .[287,288] name[288,289] &&[290,292] name[293,297] .[297,298] name[298,299] )[299,300] ;[300,301] }[303,304] if[306,308] ([309,310] name[310,317] ([317,318] name[318,322] )[322,323] )[323,324] name[325,332] .[332,333] name[333,336] ([336,337] string[337,346|338,345]="flagged" )[346,347] ;[347,348] if[350,352] ([353,354] name[354,358] .[358,359] name[359,360] &&[361,363] name[364,370] ([370,371] name[371,375] )[375,376] )[376,377] name[378,385] .[385,386] name[386,389] ([389,390] string[390,398|391,397]="either" )[398,399] ;[399,400] if[402,404] ([405,406] name[406,410] .[410,411] name[411,412] ||[413,415] name[416,422] ([422,423] name[423,427] )[427,428] )[428,429] name[430,437] .[437,438] name[438,441] ([441,442] string[442,450|443,449]="listed" )[450,451] ;[451,452] if[454,456] ([457,458] !/~[458,459] name[459,464] ([464,465] name[465,469] )[469,470] )[470,471] name[472,479] .[479,480] name[480,483] ([483,484] string[484,493|485,492]="unnamed" )[493,494] ;[494,495] if[497,499] ([500,501] !/~[501,502] name[502,508] ([508,509] name[509,513] )[513,514] )[514,515] name[516,523] .[523,524] name[524,527] ([527,528] string[528,538|529,537]="unmarked" )[538,539] ;[539,540] }[541,542] function[543,551] name[552,557] ([557,558] name[558,562] )[562,563] {[564,565] function[567,575] name[576,583] ([583,584] name[584,588] )[588,589] {[590,591] return[594,600] !/~[601,602] !/~[602,603] ([603,604] name[604,608] .[608,609] name[609,614] &[615,616] num[617,618] )[618,619] ;[619,620] }[622,623] return[625,631] name[632,639] ([639,640] name[640,644] )[644,645] ;[645,646] }[647,648] name[649,654] ([654,655] {[655,656] name[657,662] :[662,663] num[664,665] ,[665,666] name[667,668] :[668,669] num[670,671] ,[671,672] name[673,674] :[674,675] num[676,677] ,[677,678] name[679,680] :[680,681] num[682,683] }[684,685] )[685,686] ;[686,687] name[688,693] ([693,694] {[694,695] name[696,701] :[701,702] num[703,704] ,[704,705] name[706,710] :[710,711] string[712,715|713,714]="n" }[716,717] )[717,718] ;[718,719] name[720,727] .[727,728] name[728,731] ([731,732] name[732,737] ([737,738] {[738,739] name[740,745] :[745,746] num[747,748] }[749,750] )[750,751] )[751,752] ;[752,753] end=754
```

## parses: tree

```
Program[0,754] sourceType="module"
  body[0]: FunctionDeclaration[0,542]
    id: Identifier[9,14] name="check"
    params: Identifier[15,19] name="node"
    body: BlockStatement[21,542]
      body[0]: FunctionDeclaration[24,80]
        id: Identifier[33,40] name="flagged"
        params: Identifier[41,45] name="node"
        body: BlockStatement[47,80]
          body: ReturnStatement[51,77]
            argument: UnaryExpression[58,76] prefix operator="!"
              argument: UnaryExpression[59,76] prefix operator="!"
                argument: BinaryExpression[61,75] operator="&"
                  left: MemberExpression[61,71]
                    object: Identifier[61,65] name="node"
                    property: Identifier[66,71] name="flags"
                  right: Literal[74,75] value=4 raw="4"
      body[1]: FunctionDeclaration[82,139]
        id: Identifier[91,97] name="either"
        params: Identifier[98,102] name="node"
        body: BlockStatement[104,139]
          body: ReturnStatement[108,136]
            argument: UnaryExpression[115,135] prefix operator="!"
              argument: UnaryExpression[116,135] prefix operator="!"
                argument: LogicalExpression[118,134] operator="||"
                  left: MemberExpression[118,124]
                    object: Identifier[118,122] name="node"
                    property: Identifier[123,124] name="a"
                  right: MemberExpression[128,134]
                    object: Identifier[128,132] name="node"
                    property: Identifier[133,134] name="b"
      body[2]: FunctionDeclaration[141,188]
        id: Identifier[150,155] name="named"
        params: Identifier[156,160] name="node"
        body: BlockStatement[162,188]
          body: ReturnStatement[166,185]
            argument: UnaryExpression[173,184] prefix operator="!"
              argument: UnaryExpression[174,184] prefix operator="!"
                argument: MemberExpression[175,184]
                  object: Identifier[175,179] name="node"
                  property: Identifier[180,184] name="name"
      body[3]: FunctionDeclaration[190,245]
        id: Identifier[199,205] name="marked"
        params: Identifier[206,210] name="node"
        body: BlockStatement[212,245]
          body: ReturnStatement[216,242]
            argument: UnaryExpression[223,241] prefix operator="!"
              argument: UnaryExpression[224,241] prefix operator="!"
                argument: BinaryExpression[226,240] operator="&"
                  left: MemberExpression[226,236]
                    object: Identifier[226,230] name="node"
                    property: Identifier[231,236] name="flags"
                  right: Literal[239,240] value=8 raw="8"
      body[4]: FunctionDeclaration[247,304]
        id: Identifier[256,262] name="listed"
        params: Identifier[263,267] name="node"
        body: BlockStatement[269,304]
          body: ReturnStatement[273,301]
            argument: UnaryExpression[280,300] prefix operator="!"
              argument: UnaryExpression[281,300] prefix operator="!"
                argument: LogicalExpression[283,299] operator="&&"
                  left: MemberExpression[283,289]
                    object: Identifier[283,287] name="node"
                    property: Identifier[288,289] name="a"
                  right: MemberExpression[293,299]
                    object: Identifier[293,297] name="node"
                    property: Identifier[298,299] name="b"
      body[5]: IfStatement[306,348]
        test: CallExpression[310,323]
          callee: Identifier[310,317] name="flagged"
          arguments: Identifier[318,322] name="node"
        consequent: ExpressionStatement[325,348]
          expression: CallExpression[325,347]
            callee: MemberExpression[325,336]
              object: Identifier[325,332] name="console"
              property: Identifier[333,336] name="log"
            arguments: Literal[337,346] value="flagged" raw="\"flagged\""
      body[6]: IfStatement[350,400]
        test: LogicalExpression[354,376] operator="&&"
          left: MemberExpression[354,360]
            object: Identifier[354,358] name="node"
            property: Identifier[359,360] name="c"
          right: CallExpression[364,376]
            callee: Identifier[364,370] name="either"
            arguments: Identifier[371,375] name="node"
        consequent: ExpressionStatement[378,400]
          expression: CallExpression[378,399]
            callee: MemberExpression[378,389]
              object: Identifier[378,385] name="console"
              property: Identifier[386,389] name="log"
            arguments: Literal[390,398] value="either" raw="\"either\""
      body[7]: IfStatement[402,452]
        test: LogicalExpression[406,428] operator="||"
          left: MemberExpression[406,412]
            object: Identifier[406,410] name="node"
            property: Identifier[411,412] name="c"
          right: CallExpression[416,428]
            callee: Identifier[416,422] name="listed"
            arguments: Identifier[423,427] name="node"
        consequent: ExpressionStatement[430,452]
          expression: CallExpression[430,451]
            callee: MemberExpression[430,441]
              object: Identifier[430,437] name="console"
              property: Identifier[438,441] name="log"
            arguments: Literal[442,450] value="listed" raw="\"listed\""
      body[8]: IfStatement[454,495]
        test: UnaryExpression[458,470] prefix operator="!"
          argument: CallExpression[459,470]
            callee: Identifier[459,464] name="named"
            arguments: Identifier[465,469] name="node"
        consequent: ExpressionStatement[472,495]
          expression: CallExpression[472,494]
            callee: MemberExpression[472,483]
              object: Identifier[472,479] name="console"
              property: Identifier[480,483] name="log"
            arguments: Literal[484,493] value="unnamed" raw="\"unnamed\""
      body[9]: IfStatement[497,540]
        test: UnaryExpression[501,514] prefix operator="!"
          argument: CallExpression[502,514]
            callee: Identifier[502,508] name="marked"
            arguments: Identifier[509,513] name="node"
        consequent: ExpressionStatement[516,540]
          expression: CallExpression[516,539]
            callee: MemberExpression[516,527]
              object: Identifier[516,523] name="console"
              property: Identifier[524,527] name="log"
            arguments: Literal[528,538] value="unmarked" raw="\"unmarked\""
  body[1]: FunctionDeclaration[543,648]
    id: Identifier[552,557] name="value"
    params: Identifier[558,562] name="node"
    body: BlockStatement[564,648]
      body[0]: FunctionDeclaration[567,623]
        id: Identifier[576,583] name="flagged"
        params: Identifier[584,588] name="node"
        body: BlockStatement[590,623]
          body: ReturnStatement[594,620]
            argument: UnaryExpression[601,619] prefix operator="!"
              argument: UnaryExpression[602,619] prefix operator="!"
                argument: BinaryExpression[604,618] operator="&"
                  left: MemberExpression[604,614]
                    object: Identifier[604,608] name="node"
                    property: Identifier[609,614] name="flags"
                  right: Literal[617,618] value=4 raw="4"
      body[1]: ReturnStatement[625,646]
        argument: CallExpression[632,645]
          callee: Identifier[632,639] name="flagged"
          arguments: Identifier[640,644] name="node"
  body[2]: ExpressionStatement[649,687]
    expression: CallExpression[649,686]
      callee: Identifier[649,654] name="check"
      arguments: ObjectExpression[655,685]
        properties[0]: Property[657,665] kind="init"
          key: Identifier[657,662] name="flags"
          value: Literal[664,665] value=4 raw="4"
        properties[1]: Property[667,671] kind="init"
          key: Identifier[667,668] name="a"
          value: Literal[670,671] value=1 raw="1"
        properties[2]: Property[673,677] kind="init"
          key: Identifier[673,674] name="b"
          value: Literal[676,677] value=1 raw="1"
        properties[3]: Property[679,683] kind="init"
          key: Identifier[679,680] name="c"
          value: Literal[682,683] value=1 raw="1"
  body[3]: ExpressionStatement[688,719]
    expression: CallExpression[688,718]
      callee: Identifier[688,693] name="check"
      arguments: ObjectExpression[694,717]
        properties[0]: Property[696,704] kind="init"
          key: Identifier[696,701] name="flags"
          value: Literal[703,704] value=8 raw="8"
        properties[1]: Property[706,715] kind="init"
          key: Identifier[706,710] name="name"
          value: Literal[712,715] value="n" raw="\"n\""
  body[4]: ExpressionStatement[720,753]
    expression: CallExpression[720,752]
      callee: MemberExpression[720,731]
        object: Identifier[720,727] name="console"
        property: Identifier[728,731] name="log"
      arguments: CallExpression[732,751]
        callee: Identifier[732,737] name="value"
        arguments: ObjectExpression[738,750]
          properties: Property[740,748] kind="init"
            key: Identifier[740,745] name="flags"
            value: Literal[747,748] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function check(node) {
  function flagged(node) {
    return !!(node.flags & 4);
  }
  function either(node) {
    return !!(node.a || node.b);
  }
  function named(node) {
    return !!node.name;
  }
  function marked(node) {
    return !!(node.flags & 8);
  }
  function listed(node) {
    return !!(node.a && node.b);
  }
  if (flagged(node)) console.log("flagged");
  if (node.c && either(node)) console.log("either");
  if (node.c || listed(node)) console.log("listed");
  if (!named(node)) console.log("unnamed");
  if (!marked(node)) console.log("unmarked");
}
function value(node) {
  function flagged(node) {
    return !!(node.flags & 4);
  }
  return flagged(node);
}
check({ flags: 4, a: 1, b: 1, c: 1 });
check({ flags: 8, name: "n" });
console.log(value({ flags: 4 }));
```

## prints {"mode":"minify"}: code

```
function check(node){function flagged(node){return!!(node.flags&4)}function either(node){return!!(node.a||node.b)}function named(node){return!!node.name}function marked(node){return!!(node.flags&8)}function listed(node){return!!(node.a&&node.b)}if(flagged(node))console.log("flagged");if(node.c&&either(node))console.log("either");if(node.c||listed(node))console.log("listed");if(!named(node))console.log("unnamed");if(!marked(node))console.log("unmarked")}function value(node){function flagged(node){return!!(node.flags&4)}return flagged(node)}check({flags:4,a:1,b:1,c:1});check({flags:8,name:"n"});console.log(value({flags:4}));
```

## prints {"mode":"copy"}: code

```
function check(node) {
	function flagged(node) {
		return !!(node.flags & 4);
	}
	function either(node) {
		return !!(node.a || node.b);
	}
	function named(node) {
		return !!node.name;
	}
	function marked(node) {
		return !!(node.flags & 8);
	}
	function listed(node) {
		return !!(node.a && node.b);
	}
	if (flagged(node)) console.log("flagged");
	if (node.c && either(node)) console.log("either");
	if (node.c || listed(node)) console.log("listed");
	if (!named(node)) console.log("unnamed");
	if (!marked(node)) console.log("unmarked");
}
function value(node) {
	function flagged(node) {
		return !!(node.flags & 4);
	}
	return flagged(node);
}
check({ flags: 4, a: 1, b: 1, c: 1 });
check({ flags: 8, name: "n" });
console.log(value({ flags: 4 }));

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function check(node){if(node.flags&4)console.log("flagged");if(node.c&&(node.a||node.b))console.log("either");if(node.c||node.a&&node.b)console.log("listed");if(!node.name)console.log("unnamed");if(!(node.flags&8))console.log("unmarked")}function value(node){return!!(node.flags&4)}check({flags:4,a:1,b:1,c:1}),check({flags:8,name:"n"}),console.log(value({flags:4}));
```
