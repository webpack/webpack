## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] const[16,21] name[22,26] =[27,28] ([29,30] name[30,35] )[35,36] =>[37,39] ([40,41] name[41,44] .[44,45] name[45,49] ([49,50] typeof[50,56] name[57,62] )[62,63] ,[63,64] name[65,70] )[70,71] ;[71,72] function[73,81] name[82,86] ([86,87] name[87,91] )[91,92] {[93,94] for[96,99] ([100,101] ;[101,102] ;[102,103] )[103,104] {[105,106] for[109,112] ([113,114] ;[114,115] null[116,120] ==/!=/===/!==[121,124] name[125,129] .[129,130] name[130,137] ;[137,138] )[138,139] {[140,141] if[145,147] ([148,149] null[149,153] ==/!=/===/!==[154,157] name[158,162] .[162,163] name[163,169] ||[170,172] num[173,174] ==/!=/===/!==[175,178] name[179,183] .[183,184] name[184,187] )[187,188] return[189,195] name[196,200] .[200,201] name[201,204] ;[204,205] name[209,213] =[214,215] name[216,220] .[220,221] name[221,227] ;[227,228] }[231,232] name[235,239] =[240,241] name[242,246] .[246,247] name[247,254] ;[254,255] if[258,260] ([261,262] num[262,263] ==/!=/===/!==[264,267] name[268,272] .[272,273] name[273,276] &&[277,279] num[280,281] ==/!=/===/!==[282,285] name[286,290] .[290,291] name[291,294] &&[295,297] num[298,300] ==/!=/===/!==[301,304] name[305,309] .[309,310] name[310,313] )[313,314] return[315,321] +/-[322,323] num[323,324] ;[324,325] }[327,328] }[329,330] function[331,339] name[340,345] ([345,346] name[346,347] ,[347,348] name[349,350] )[350,351] {[352,353] name[355,358] name[359,364] =[365,366] num[367,368] ;[368,369] while[371,376] ([377,378] num[378,379] </>/<=/>=[380,381] name[382,387] ++/--[387,389] )[389,390] name[391,395] ([395,396] name[396,397] )[397,398] ;[398,399] while[401,406] ([407,408] num[408,409] </>/<=/>=[410,411] ++/--[412,414] name[414,419] +/-[420,421] num[422,423] )[423,424] name[425,429] ([429,430] name[430,431] )[431,432] ;[432,433] return[435,441] [[442,443] num[443,444] </>/<=/>=[445,446] name[447,448] .[448,449] name[449,450] ,[450,451] num[452,453] </>/<=/>=[454,456] name[457,458] .[458,459] name[459,460] ,[460,461] num[462,463] </>/<=/>=[464,465] name[466,470] ([470,471] name[471,472] )[472,473] .[473,474] name[474,475] ,[475,476] string[477,480|478,479]="x" ==/!=/===/!==[481,484] name[485,486] .[486,487] name[487,488] ,[488,489] void[490,494] num[495,496] ==/!=/===/!==[497,500] name[501,502] .[502,503] name[503,504] ,[504,505] typeof[506,512] name[513,514] .[514,515] name[515,516] </>/<=/>=[517,518] string[519,522|520,521]="u" ,[522,523] typeof[524,530] name[531,532] .[532,533] name[533,534] ==/!=/===/!==[535,538] string[539,550|540,549]="undefined" ][550,551] ;[551,552] }[553,554] name[555,562] .[562,563] name[563,566] ([566,567] name[567,571] ([571,572] {[572,573] name[574,577] :[577,578] num[579,580] ,[580,581] name[582,589] :[589,590] null[591,595] ,[595,596] name[597,603] :[603,604] {[605,606] name[607,610] :[610,611] num[612,613] ,[613,614] name[615,622] :[622,623] {[624,625] name[626,629] :[629,630] num[631,632] ,[632,633] name[634,641] :[641,642] null[643,647] ,[647,648] name[649,655] :[655,656] null[657,661] }[662,663] }[664,665] }[666,667] )[667,668] )[668,669] ;[669,670] name[671,678] .[678,679] name[679,682] ([682,683] name[683,688] ([688,689] {[689,690] name[691,692] :[692,693] num[694,695] ,[695,696] name[697,698] :[698,699] string[700,703|701,702]="x" }[704,705] ,[705,706] {[707,708] name[709,710] :[710,711] num[712,713] }[714,715] )[715,716] .[716,717] name[717,721] ([721,722] )[722,723] ,[723,724] name[725,728] .[728,729] name[729,735] )[735,736] ;[736,737] name[738,745] .[745,746] name[746,749] ([749,750] typeof[750,756] name[757,768] ==/!=/===/!==[769,772] string[773,784|774,783]="undefined" ,[784,785] typeof[786,792] name[793,800] ==/!=/===/!==[801,804] string[805,816|806,815]="undefined" )[816,817] ;[817,818] end=819
```

## parses: tree

```
Program[0,819] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,72] kind="const"
    declarations: VariableDeclarator[22,71]
      id: Identifier[22,26] name="read"
      init: ArrowFunctionExpression[29,71] expression
        params: Identifier[30,35] name="value"
        body: SequenceExpression[41,70]
          expressions[0]: CallExpression[41,63]
            callee: MemberExpression[41,49]
              object: Identifier[41,44] name="log"
              property: Identifier[45,49] name="push"
            arguments: UnaryExpression[50,62] prefix operator="typeof"
              argument: Identifier[57,62] name="value"
          expressions[1]: Identifier[65,70] name="value"
  body[2]: FunctionDeclaration[73,330]
    id: Identifier[82,86] name="walk"
    params: Identifier[87,91] name="node"
    body: BlockStatement[93,330]
      body: ForStatement[96,328]
        body: BlockStatement[105,328]
          body[0]: ForStatement[109,232]
            test: BinaryExpression[116,137] operator="==="
              left: Literal[116,120] raw="null"
              right: MemberExpression[125,137]
                object: Identifier[125,129] name="node"
                property: Identifier[130,137] name="sibling"
            body: BlockStatement[140,232]
              body[0]: IfStatement[145,205]
                test: LogicalExpression[149,187] operator="||"
                  left: BinaryExpression[149,169] operator="==="
                    left: Literal[149,153] raw="null"
                    right: MemberExpression[158,169]
                      object: Identifier[158,162] name="node"
                      property: Identifier[163,169] name="parent"
                  right: BinaryExpression[173,187] operator="==="
                    left: Literal[173,174] value=5 raw="5"
                    right: MemberExpression[179,187]
                      object: Identifier[179,183] name="node"
                      property: Identifier[184,187] name="tag"
                consequent: ReturnStatement[189,205]
                  argument: MemberExpression[196,204]
                    object: Identifier[196,200] name="node"
                    property: Identifier[201,204] name="tag"
              body[1]: ExpressionStatement[209,228]
                expression: AssignmentExpression[209,227] operator="="
                  left: Identifier[209,213] name="node"
                  right: MemberExpression[216,227]
                    object: Identifier[216,220] name="node"
                    property: Identifier[221,227] name="parent"
          body[1]: ExpressionStatement[235,255]
            expression: AssignmentExpression[235,254] operator="="
              left: Identifier[235,239] name="node"
              right: MemberExpression[242,254]
                object: Identifier[242,246] name="node"
                property: Identifier[247,254] name="sibling"
          body[2]: IfStatement[258,325]
            test: LogicalExpression[262,313] operator="&&"
              left: LogicalExpression[262,294] operator="&&"
                left: BinaryExpression[262,276] operator="!=="
                  left: Literal[262,263] value=5 raw="5"
                  right: MemberExpression[268,276]
                    object: Identifier[268,272] name="node"
                    property: Identifier[273,276] name="tag"
                right: BinaryExpression[280,294] operator="!=="
                  left: Literal[280,281] value=6 raw="6"
                  right: MemberExpression[286,294]
                    object: Identifier[286,290] name="node"
                    property: Identifier[291,294] name="tag"
              right: BinaryExpression[298,313] operator="!=="
                left: Literal[298,300] value=18 raw="18"
                right: MemberExpression[305,313]
                  object: Identifier[305,309] name="node"
                  property: Identifier[310,313] name="tag"
            consequent: ReturnStatement[315,325]
              argument: UnaryExpression[322,324] prefix operator="-"
                argument: Literal[323,324] value=1 raw="1"
  body[3]: FunctionDeclaration[331,554]
    id: Identifier[340,345] name="order"
    params[0]: Identifier[346,347] name="a"
    params[1]: Identifier[349,350] name="b"
    body: BlockStatement[352,554]
      body[0]: VariableDeclaration[355,369] kind="let"
        declarations: VariableDeclarator[359,368]
          id: Identifier[359,364] name="count"
          init: Literal[367,368] value=3 raw="3"
      body[1]: WhileStatement[371,399]
        test: BinaryExpression[378,389] operator="<"
          left: Literal[378,379] value=0 raw="0"
          right: UpdateExpression[382,389] operator="--"
            argument: Identifier[382,387] name="count"
        body: ExpressionStatement[391,399]
          expression: CallExpression[391,398]
            callee: Identifier[391,395] name="read"
            arguments: Identifier[396,397] name="a"
      body[2]: WhileStatement[401,433]
        test: BinaryExpression[408,423] operator=">"
          left: Literal[408,409] value=0 raw="0"
          right: BinaryExpression[412,423] operator="-"
            left: UpdateExpression[412,419] prefix operator="++"
              argument: Identifier[414,419] name="count"
            right: Literal[422,423] value=2 raw="2"
        body: ExpressionStatement[425,433]
          expression: CallExpression[425,432]
            callee: Identifier[425,429] name="read"
            arguments: Identifier[430,431] name="b"
      body[3]: ReturnStatement[435,552]
        argument: ArrayExpression[442,551]
          elements[0]: BinaryExpression[443,450] operator="<"
            left: Literal[443,444] value=0 raw="0"
            right: MemberExpression[447,450]
              object: Identifier[447,448] name="a"
              property: Identifier[449,450] name="x"
          elements[1]: BinaryExpression[452,460] operator=">="
            left: Literal[452,453] value=1 raw="1"
            right: MemberExpression[457,460]
              object: Identifier[457,458] name="b"
              property: Identifier[459,460] name="x"
          elements[2]: BinaryExpression[462,475] operator="<"
            left: Literal[462,463] value=0 raw="0"
            right: MemberExpression[466,475]
              object: CallExpression[466,473]
                callee: Identifier[466,470] name="read"
                arguments: Identifier[471,472] name="a"
              property: Identifier[474,475] name="x"
          elements[3]: BinaryExpression[477,488] operator="==="
            left: Literal[477,480] value="x" raw="\"x\""
            right: MemberExpression[485,488]
              object: Identifier[485,486] name="a"
              property: Identifier[487,488] name="y"
          elements[4]: BinaryExpression[490,504] operator="==="
            left: UnaryExpression[490,496] prefix operator="void"
              argument: Literal[495,496] value=0 raw="0"
            right: MemberExpression[501,504]
              object: Identifier[501,502] name="b"
              property: Identifier[503,504] name="y"
          elements[5]: BinaryExpression[506,522] operator="<"
            left: UnaryExpression[506,516] prefix operator="typeof"
              argument: MemberExpression[513,516]
                object: Identifier[513,514] name="a"
                property: Identifier[515,516] name="x"
            right: Literal[519,522] value="u" raw="\"u\""
          elements[6]: BinaryExpression[524,550] operator="==="
            left: UnaryExpression[524,534] prefix operator="typeof"
              argument: MemberExpression[531,534]
                object: Identifier[531,532] name="b"
                property: Identifier[533,534] name="z"
            right: Literal[539,550] value="undefined" raw="\"undefined\""
  body[4]: ExpressionStatement[555,670]
    expression: CallExpression[555,669]
      callee: MemberExpression[555,566]
        object: Identifier[555,562] name="console"
        property: Identifier[563,566] name="log"
      arguments: CallExpression[567,668]
        callee: Identifier[567,571] name="walk"
        arguments: ObjectExpression[572,667]
          properties[0]: Property[574,580] kind="init"
            key: Identifier[574,577] name="tag"
            value: Literal[579,580] value=1 raw="1"
          properties[1]: Property[582,595] kind="init"
            key: Identifier[582,589] name="sibling"
            value: Literal[591,595] raw="null"
          properties[2]: Property[597,665] kind="init"
            key: Identifier[597,603] name="parent"
            value: ObjectExpression[605,665]
              properties[0]: Property[607,613] kind="init"
                key: Identifier[607,610] name="tag"
                value: Literal[612,613] value=2 raw="2"
              properties[1]: Property[615,663] kind="init"
                key: Identifier[615,622] name="sibling"
                value: ObjectExpression[624,663]
                  properties[0]: Property[626,632] kind="init"
                    key: Identifier[626,629] name="tag"
                    value: Literal[631,632] value=5 raw="5"
                  properties[1]: Property[634,647] kind="init"
                    key: Identifier[634,641] name="sibling"
                    value: Literal[643,647] raw="null"
                  properties[2]: Property[649,661] kind="init"
                    key: Identifier[649,655] name="parent"
                    value: Literal[657,661] raw="null"
  body[5]: ExpressionStatement[671,737]
    expression: CallExpression[671,736]
      callee: MemberExpression[671,682]
        object: Identifier[671,678] name="console"
        property: Identifier[679,682] name="log"
      arguments[0]: CallExpression[683,723]
        callee: MemberExpression[683,721]
          object: CallExpression[683,716]
            callee: Identifier[683,688] name="order"
            arguments[0]: ObjectExpression[689,705]
              properties[0]: Property[691,695] kind="init"
                key: Identifier[691,692] name="x"
                value: Literal[694,695] value=1 raw="1"
              properties[1]: Property[697,703] kind="init"
                key: Identifier[697,698] name="y"
                value: Literal[700,703] value="x" raw="\"x\""
            arguments[1]: ObjectExpression[707,715]
              properties: Property[709,713] kind="init"
                key: Identifier[709,710] name="x"
                value: Literal[712,713] value=0 raw="0"
          property: Identifier[717,721] name="join"
      arguments[1]: MemberExpression[725,735]
        object: Identifier[725,728] name="log"
        property: Identifier[729,735] name="length"
  body[6]: ExpressionStatement[738,818]
    expression: CallExpression[738,817]
      callee: MemberExpression[738,749]
        object: Identifier[738,745] name="console"
        property: Identifier[746,749] name="log"
      arguments[0]: BinaryExpression[750,784] operator="==="
        left: UnaryExpression[750,768] prefix operator="typeof"
          argument: Identifier[757,768] name="notDeclared"
        right: Literal[773,784] value="undefined" raw="\"undefined\""
      arguments[1]: BinaryExpression[786,816] operator="!=="
        left: UnaryExpression[786,800] prefix operator="typeof"
          argument: Identifier[793,800] name="console"
        right: Literal[805,816] value="undefined" raw="\"undefined\""
```

## prints {"mode":"beautify"}: code

```
const log = [];
const read = (value) => (log.push(typeof value), value);
function walk(node) {
  for (;;) {
    for (;null === node.sibling;) {
      if (null === node.parent || 5 === node.tag) return node.tag;
      node = node.parent;
    }
    node = node.sibling;
    if (5 !== node.tag && 6 !== node.tag && 18 !== node.tag) return -1;
  }
}
function order(a, b) {
  let count = 3;
  while (0 < count--) read(a);
  while (0 > ++count - 2) read(b);
  return [
    0 < a.x,
    1 >= b.x,
    0 < read(a).x,
    "x" === a.y,
    void 0 === b.y,
    typeof a.x < "u",
    typeof b.z === "undefined"
  ];
}
console.log(
  walk({
    tag: 1,
    sibling: null,
    parent: { tag: 2, sibling: { tag: 5, sibling: null, parent: null } },
  })
);
console.log(order({ x: 1, y: "x" }, { x: 0 }).join(), log.length);
console.log(typeof notDeclared === "undefined", typeof console !== "undefined");
```

## prints {"mode":"minify"}: code

```
const log=[];const read=value=>(log.push(typeof value),value);function walk(node){for(;;){for(;null===node.sibling;){if(null===node.parent||5===node.tag)return node.tag;node=node.parent}node=node.sibling;if(5!==node.tag&&6!==node.tag&&18!==node.tag)return-1}}function order(a,b){let count=3;while(0<count--)read(a);while(0>++count-2)read(b);return[0<a.x,1>=b.x,0<read(a).x,"x"===a.y,void 0===b.y,typeof a.x<"u",typeof b.z==="undefined"]}console.log(walk({tag:1,sibling:null,parent:{tag:2,sibling:{tag:5,sibling:null,parent:null}}}));console.log(order({x:1,y:"x"},{x:0}).join(),log.length);console.log(typeof notDeclared==="undefined",typeof console!=="undefined");
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
const log=[],read=n=>(log.push(typeof n),n);function walk(n){for(;;){for(;n.sibling===null;){if(n.parent===null||n.tag===5)return n.tag;n=n.parent}if((n=n.sibling).tag!==5&&n.tag!==6&&n.tag!==18)return-1}}function order(n,e){let o=3;for(;0<o--;)read(n);for(;++o-2<0;)read(e);return[n.x>0,e.x<=1,read(n).x>0,n.y==="x",e.y===void 0,"u">typeof n.x,"u"<typeof e.z]}console.log(walk({tag:1,sibling:null,parent:{tag:2,sibling:{tag:5,sibling:null,parent:null}}})),console.log(order({x:1,y:"x"},{x:0}).join(),log.length),console.log("u"<typeof notDeclared,"u">typeof console);
```

## prints {"mode":"copy"}: code

```
const log = [];
const read = (value) => (log.push(typeof value), value);
function walk(node) {
	for (;;) {
		for (; null === node.sibling;) {
			if (null === node.parent || 5 === node.tag) return node.tag;
			node = node.parent;
		}
		node = node.sibling;
		if (5 !== node.tag && 6 !== node.tag && 18 !== node.tag) return -1;
	}
}
function order(a, b) {
	let count = 3;
	while (0 < count--) read(a);
	while (0 > ++count - 2) read(b);
	return [0 < a.x, 1 >= b.x, 0 < read(a).x, "x" === a.y, void 0 === b.y, typeof a.x < "u", typeof b.z === "undefined"];
}
console.log(walk({ tag: 1, sibling: null, parent: { tag: 2, sibling: { tag: 5, sibling: null, parent: null } } }));
console.log(order({ x: 1, y: "x" }, { x: 0 }).join(), log.length);
console.log(typeof notDeclared === "undefined", typeof console !== "undefined");

```
