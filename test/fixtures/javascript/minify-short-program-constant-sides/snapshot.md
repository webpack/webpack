## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,157|81,157|79,81]// const[158,163] name[164,167] =[168,169] [[170,171] ][171,172] ;[172,173] const[174,179] name[180,184] =[185,186] ([187,188] name[188,192] )[192,193] =>[194,196] {[197,198] for[200,203] ([204,205] ;[205,206] name[207,211] .[211,212] name[212,219] ==/!=/===/!==[220,223] null[224,228] ;[228,229] )[230,231] {[232,233] if[236,238] ([239,240] name[240,244] .[244,245] return[245,251] ==/!=/===/!==[252,255] null[256,260] )[260,261] return[262,268] string[269,274|270,273]="top" ;[274,275] name[278,282] =[283,284] name[285,289] .[289,290] return[290,296] ;[296,297] }[299,300] if[302,304] ([305,306] name[306,310] .[310,311] name[311,316] ==/!=/===/!==[317,320] null[321,325] ||[326,328] name[329,333] .[333,334] name[334,341] .[341,342] name[342,347] ==/!=/===/!==[348,351] null[352,356] )[356,357] return[358,364] string[365,371|366,370]="leaf" ;[371,372] return[374,380] name[381,385] .[385,386] name[386,389] ==/!=/===/!==[390,393] num[394,395] &&[396,398] name[399,403] .[403,404] name[404,407] ==/!=/===/!==[408,411] num[412,413] ?[414,415] name[416,420] .[420,421] name[421,424] ==/!=/===/!==[425,428] num[429,431] :[432,433] name[434,438] .[438,439] name[439,442] </>/<=/>=[443,444] num[445,446] ;[446,447] }[448,449] ;[449,450] name[451,454] .[454,455] name[455,459] ([459,460] name[460,464] ([464,465] {[465,466] name[467,474] :[474,475] null[476,480] ,[480,481] return[482,488] :[488,489] null[490,494] }[495,496] )[496,497] )[497,498] ;[498,499] name[500,503] .[503,504] name[504,508] ([508,509] name[509,513] ([513,514] {[514,515] name[516,523] :[523,524] {[525,526] name[527,532] :[532,533] null[534,538] }[539,540] ,[540,541] name[542,547] :[547,548] {[549,550] }[550,551] }[552,553] )[553,554] )[554,555] ;[555,556] name[557,560] .[560,561] name[561,565] ([565,566] name[566,570] ([570,571] {[571,572] name[573,580] :[580,581] {[582,583] name[584,589] :[589,590] {[591,592] }[592,593] }[594,595] ,[595,596] name[597,602] :[602,603] {[604,605] }[605,606] ,[606,607] name[608,611] :[611,612] num[613,615] }[616,617] )[617,618] )[618,619] ;[619,620] name[621,624] .[624,625] name[625,629] ([629,630] name[630,634] ([634,635] {[635,636] name[637,644] :[644,645] {[646,647] name[648,653] :[653,654] {[655,656] }[656,657] }[658,659] ,[659,660] name[661,666] :[666,667] {[668,669] }[669,670] ,[670,671] name[672,675] :[675,676] num[677,678] }[679,680] )[680,681] )[681,682] ;[682,683] const[684,689] name[690,695] =[696,697] ([698,699] name[699,704] ,[704,705] name[706,710] )[710,711] =>[712,714] [[715,716] typeof[718,724] name[725,730] ==/!=/===/!==[731,734] string[735,743|736,742]="string" ,[743,744] typeof[746,752] name[753,758] .[758,759] name[759,761] ==/!=/===/!==[762,765] string[766,776|767,775]="function" ,[776,777] typeof[779,785] name[786,790] ([790,791] string[791,795|792,794]="a)" )[795,796] ==/!=/===/!==[797,800] string[801,812|802,811]="undefined" ,[812,813] name[815,819] ([819,820] string[820,827|821,826]="a\"b'" )[827,828] ==/!=/===/!==[829,832] null[833,837] ,[837,838] regexp[840,846|841,845]=/[)"]/ .[846,847] name[847,851] ([851,852] name[852,857] )[857,858] ==/!=/===/!==[859,862] null[863,867] ,[867,868] new[870,873] name[874,878] ([878,879] num[879,880] )[880,881] .[881,882] name[882,889] ([889,890] )[890,891] ==/!=/===/!==[892,895] num[896,897] ,[897,898] `[900,901] template[901,901] ${[901,903] name[903,908] }[908,909] template[909,909] `[909,910] ==/!=/===/!==[911,914] string[915,921|916,920]="text" ,[921,922] name[924,929] ?.[929,931] name[931,937] ==/!=/===/!==[938,941] num[942,943] ][944,945] ;[945,946] name[947,950] .[950,951] name[951,955] ([955,956] name[956,961] ([961,962] string[962,968|963,967]="text" ,[968,969] ([970,971] name[971,974] )[974,975] =>[976,978] ([979,980] name[980,983] ==/!=/===/!==[984,987] string[988,992|989,991]="a)" ?[993,994] name[995,1004] :[1005,1006] null[1007,1011] )[1011,1012] )[1012,1013] .[1013,1014] name[1014,1018] ([1018,1019] )[1019,1020] )[1020,1021] ;[1021,1022] name[1023,1029] .[1029,1030] name[1030,1037] =[1038,1039] name[1040,1043] ;[1043,1044] end=1045
```

## parses: tree

```
Program[0,1045] sourceType="module"
  body[0]: VariableDeclaration[158,173] kind="const"
    declarations: VariableDeclarator[164,172]
      id: Identifier[164,167] name="log"
      init: ArrayExpression[170,172]
  body[1]: VariableDeclaration[174,450] kind="const"
    declarations: VariableDeclarator[180,449]
      id: Identifier[180,184] name="walk"
      init: ArrowFunctionExpression[187,449]
        params: Identifier[188,192] name="node"
        body: BlockStatement[197,449]
          body[0]: ForStatement[200,300]
            test: BinaryExpression[207,228] operator="==="
              left: MemberExpression[207,219]
                object: Identifier[207,211] name="node"
                property: Identifier[212,219] name="sibling"
              right: Literal[224,228] raw="null"
            body: BlockStatement[232,300]
              body[0]: IfStatement[236,275]
                test: BinaryExpression[240,260] operator="==="
                  left: MemberExpression[240,251]
                    object: Identifier[240,244] name="node"
                    property: Identifier[245,251] name="return"
                  right: Literal[256,260] raw="null"
                consequent: ReturnStatement[262,275]
                  argument: Literal[269,274] value="top" raw="\"top\""
              body[1]: ExpressionStatement[278,297]
                expression: AssignmentExpression[278,296] operator="="
                  left: Identifier[278,282] name="node"
                  right: MemberExpression[285,296]
                    object: Identifier[285,289] name="node"
                    property: Identifier[290,296] name="return"
          body[1]: IfStatement[302,372]
            test: LogicalExpression[306,356] operator="||"
              left: BinaryExpression[306,325] operator="==="
                left: MemberExpression[306,316]
                  object: Identifier[306,310] name="node"
                  property: Identifier[311,316] name="child"
                right: Literal[321,325] raw="null"
              right: BinaryExpression[329,356] operator="==="
                left: MemberExpression[329,347]
                  object: MemberExpression[329,341]
                    object: Identifier[329,333] name="node"
                    property: Identifier[334,341] name="sibling"
                  property: Identifier[342,347] name="child"
                right: Literal[352,356] raw="null"
            consequent: ReturnStatement[358,372]
              argument: Literal[365,371] value="leaf" raw="\"leaf\""
          body[2]: ReturnStatement[374,447]
            argument: ConditionalExpression[381,446]
              test: LogicalExpression[381,413] operator="&&"
                left: BinaryExpression[381,395] operator="!=="
                  left: MemberExpression[381,389]
                    object: Identifier[381,385] name="node"
                    property: Identifier[386,389] name="tag"
                  right: Literal[394,395] value=5 raw="5"
                right: BinaryExpression[399,413] operator="!=="
                  left: MemberExpression[399,407]
                    object: Identifier[399,403] name="node"
                    property: Identifier[404,407] name="tag"
                  right: Literal[412,413] value=6 raw="6"
              consequent: BinaryExpression[416,431] operator="==="
                left: MemberExpression[416,424]
                  object: Identifier[416,420] name="node"
                  property: Identifier[421,424] name="tag"
                right: Literal[429,431] value=18 raw="18"
              alternate: BinaryExpression[434,446] operator="<"
                left: MemberExpression[434,442]
                  object: Identifier[434,438] name="node"
                  property: Identifier[439,442] name="tag"
                right: Literal[445,446] value=6 raw="6"
  body[2]: ExpressionStatement[451,499]
    expression: CallExpression[451,498]
      callee: MemberExpression[451,459]
        object: Identifier[451,454] name="log"
        property: Identifier[455,459] name="push"
      arguments: CallExpression[460,497]
        callee: Identifier[460,464] name="walk"
        arguments: ObjectExpression[465,496]
          properties[0]: Property[467,480] kind="init"
            key: Identifier[467,474] name="sibling"
            value: Literal[476,480] raw="null"
          properties[1]: Property[482,494] kind="init"
            key: Identifier[482,488] name="return"
            value: Literal[490,494] raw="null"
  body[3]: ExpressionStatement[500,556]
    expression: CallExpression[500,555]
      callee: MemberExpression[500,508]
        object: Identifier[500,503] name="log"
        property: Identifier[504,508] name="push"
      arguments: CallExpression[509,554]
        callee: Identifier[509,513] name="walk"
        arguments: ObjectExpression[514,553]
          properties[0]: Property[516,540] kind="init"
            key: Identifier[516,523] name="sibling"
            value: ObjectExpression[525,540]
              properties: Property[527,538] kind="init"
                key: Identifier[527,532] name="child"
                value: Literal[534,538] raw="null"
          properties[1]: Property[542,551] kind="init"
            key: Identifier[542,547] name="child"
            value: ObjectExpression[549,551]
  body[4]: ExpressionStatement[557,620]
    expression: CallExpression[557,619]
      callee: MemberExpression[557,565]
        object: Identifier[557,560] name="log"
        property: Identifier[561,565] name="push"
      arguments: CallExpression[566,618]
        callee: Identifier[566,570] name="walk"
        arguments: ObjectExpression[571,617]
          properties[0]: Property[573,595] kind="init"
            key: Identifier[573,580] name="sibling"
            value: ObjectExpression[582,595]
              properties: Property[584,593] kind="init"
                key: Identifier[584,589] name="child"
                value: ObjectExpression[591,593]
          properties[1]: Property[597,606] kind="init"
            key: Identifier[597,602] name="child"
            value: ObjectExpression[604,606]
          properties[2]: Property[608,615] kind="init"
            key: Identifier[608,611] name="tag"
            value: Literal[613,615] value=18 raw="18"
  body[5]: ExpressionStatement[621,683]
    expression: CallExpression[621,682]
      callee: MemberExpression[621,629]
        object: Identifier[621,624] name="log"
        property: Identifier[625,629] name="push"
      arguments: CallExpression[630,681]
        callee: Identifier[630,634] name="walk"
        arguments: ObjectExpression[635,680]
          properties[0]: Property[637,659] kind="init"
            key: Identifier[637,644] name="sibling"
            value: ObjectExpression[646,659]
              properties: Property[648,657] kind="init"
                key: Identifier[648,653] name="child"
                value: ObjectExpression[655,657]
          properties[1]: Property[661,670] kind="init"
            key: Identifier[661,666] name="child"
            value: ObjectExpression[668,670]
          properties[2]: Property[672,678] kind="init"
            key: Identifier[672,675] name="tag"
            value: Literal[677,678] value=5 raw="5"
  body[6]: VariableDeclaration[684,946] kind="const"
    declarations: VariableDeclarator[690,945]
      id: Identifier[690,695] name="kinds"
      init: ArrowFunctionExpression[698,945] expression
        params[0]: Identifier[699,704] name="value"
        params[1]: Identifier[706,710] name="find"
        body: ArrayExpression[715,945]
          elements[0]: BinaryExpression[718,743] operator="==="
            left: UnaryExpression[718,730] prefix operator="typeof"
              argument: Identifier[725,730] name="value"
            right: Literal[735,743] value="string" raw="\"string\""
          elements[1]: BinaryExpression[746,776] operator="==="
            left: UnaryExpression[746,761] prefix operator="typeof"
              argument: MemberExpression[753,761]
                object: Identifier[753,758] name="value"
                property: Identifier[759,761] name="at"
            right: Literal[766,776] value="function" raw="\"function\""
          elements[2]: BinaryExpression[779,812] operator="==="
            left: UnaryExpression[779,796] prefix operator="typeof"
              argument: CallExpression[786,796]
                callee: Identifier[786,790] name="find"
                arguments: Literal[791,795] value="a)" raw="\"a)\""
            right: Literal[801,812] value="undefined" raw="\"undefined\""
          elements[3]: BinaryExpression[815,837] operator="==="
            left: CallExpression[815,828]
              callee: Identifier[815,819] name="find"
              arguments: Literal[820,827] value="a\"b'" raw="\"a\\\"b'\""
            right: Literal[833,837] raw="null"
          elements[4]: BinaryExpression[840,867] operator="==="
            left: CallExpression[840,858]
              callee: MemberExpression[840,851]
                object: Literal[840,846] raw="/[)\"]/"
                property: Identifier[847,851] name="exec"
              arguments: Identifier[852,857] name="value"
            right: Literal[863,867] raw="null"
          elements[5]: BinaryExpression[870,897] operator="==="
            left: CallExpression[870,891]
              callee: MemberExpression[870,889]
                object: NewExpression[870,881]
                  callee: Identifier[874,878] name="Date"
                  arguments: Literal[879,880] value=0 raw="0"
                property: Identifier[882,889] name="getTime"
            right: Literal[896,897] value=0 raw="0"
          elements[6]: BinaryExpression[900,921] operator="==="
            left: TemplateLiteral[900,910]
              quasis[0]: TemplateElement[901,901] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[909,909] value={"raw":"","cooked":""} tail
              expressions: Identifier[903,908] name="value"
            right: Literal[915,921] value="text" raw="\"text\""
          elements[7]: BinaryExpression[924,943] operator="==="
            left: ChainExpression[924,937]
              expression: MemberExpression[924,937] optional
                object: Identifier[924,929] name="value"
                property: Identifier[931,937] name="length"
            right: Literal[942,943] value=4 raw="4"
  body[7]: ExpressionStatement[947,1022]
    expression: CallExpression[947,1021]
      callee: MemberExpression[947,955]
        object: Identifier[947,950] name="log"
        property: Identifier[951,955] name="push"
      arguments: CallExpression[956,1020]
        callee: MemberExpression[956,1018]
          object: CallExpression[956,1013]
            callee: Identifier[956,961] name="kinds"
            arguments[0]: Literal[962,968] value="text" raw="\"text\""
            arguments[1]: ArrowFunctionExpression[970,1012] expression
              params: Identifier[971,974] name="key"
              body: ConditionalExpression[980,1011]
                test: BinaryExpression[980,992] operator="==="
                  left: Identifier[980,983] name="key"
                  right: Literal[988,992] value="a)" raw="\"a)\""
                consequent: Identifier[995,1004] name="undefined"
                alternate: Literal[1007,1011] raw="null"
          property: Identifier[1014,1018] name="join"
  body[8]: ExpressionStatement[1023,1044]
    expression: AssignmentExpression[1023,1043] operator="="
      left: MemberExpression[1023,1037]
        object: Identifier[1023,1029] name="module"
        property: Identifier[1030,1037] name="exports"
      right: Identifier[1040,1043] name="log"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const walk = (node) => {
  for (;node.sibling === null;) {
    if (node.return === null) return "top";
    node = node.return;
  }
  if (node.child === null || node.sibling.child === null) return "leaf";
  return node.tag !== 5 && node.tag !== 6 ? node.tag === 18 : node.tag < 6;
};
log.push(walk({ sibling: null, return: null }));
log.push(walk({ sibling: { child: null }, child: {} }));
log.push(walk({ sibling: { child: {} }, child: {}, tag: 18 }));
log.push(walk({ sibling: { child: {} }, child: {}, tag: 5 }));
const kinds = (value, find) => [
  typeof value === "string",
  typeof value.at === "function",
  typeof find("a)") === "undefined",
  find("a\"b'") === null,
  /[)"]/.exec(value) === null,
  new Date(0).getTime() === 0,
  `${value}` === "text",
  value?.length === 4
];
log.push(kinds("text", (key) => key === "a)" ? undefined : null).join());
module.exports = log;
```

## prints {"mode":"minify"}: code

```
const log=[];const walk=node=>{for(;node.sibling===null;){if(node.return===null)return"top";node=node.return}if(node.child===null||node.sibling.child===null)return"leaf";return node.tag!==5&&node.tag!==6?node.tag===18:node.tag<6};log.push(walk({sibling:null,return:null}));log.push(walk({sibling:{child:null},child:{}}));log.push(walk({sibling:{child:{}},child:{},tag:18}));log.push(walk({sibling:{child:{}},child:{},tag:5}));const kinds=(value,find)=>[typeof value==="string",typeof value.at==="function",typeof find("a)")==="undefined",find("a\"b'")===null,/[)"]/.exec(value)===null,new Date(0).getTime()===0,`${value}`==="text",value?.length===4];log.push(kinds("text",key=>key==="a)"?undefined:null).join());module.exports=log;
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
const log=[],walk=l=>{for(;null===l.sibling;){if(null===l.return)return"top";l=l.return}return null===l.child||null===l.sibling.child?"leaf":5!==l.tag&&6!==l.tag?18===l.tag:6>l.tag};log.push(walk({sibling:null,return:null}));log.push(walk({sibling:{child:null},child:{}}));log.push(walk({sibling:{child:{}},child:{},tag:18}));log.push(walk({sibling:{child:{}},child:{},tag:5}));const kinds=(l,n)=>[typeof l=="string",typeof l.at=="function",typeof n("a)")>"u",null===n("a\"b'"),null===/[)"]/.exec(l),0===new Date(0).getTime(),`${l}`=="text",l?.length===4];log.push(kinds("text",l=>"a)"===l?void 0:null).join());module.exports=log;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],walk=node=>{for(;null===node.sibling;){if(null===node.return)return"top";node=node.return}return null===node.child||null===node.sibling.child?"leaf":5!==node.tag&&6!==node.tag?18===node.tag:6>node.tag};log.push(walk({sibling:null,return:null})),log.push(walk({sibling:{child:null},child:{}})),log.push(walk({sibling:{child:{}},child:{},tag:18})),log.push(walk({sibling:{child:{}},child:{},tag:5}));const kinds=(value,find)=>["string"==typeof value,"function"==typeof value.at,"u"<typeof find("a)"),null===find("a\"b'"),null===/[)"]/.exec(value),0===new Date(0).getTime(),`${value}`=="text",value?.length===4];log.push(kinds("text",key=>key==="a)"?void 0:null).join()),module.exports=log;
```

## prints {"mode":"minify","compress":{"comparisons":false,"conditionals":false,"sequences":false},"mangle":false}: code

```
const log=[],walk=node=>{for(;node.sibling===null;){if(node.return===null)return"top";node=node.return}if(node.child===null||node.sibling.child===null)return"leaf";return node.tag!==5&&node.tag!==6?node.tag===18:node.tag<6};log.push(walk({sibling:null,return:null}));log.push(walk({sibling:{child:null},child:{}}));log.push(walk({sibling:{child:{}},child:{},tag:18}));log.push(walk({sibling:{child:{}},child:{},tag:5}));const kinds=(value,find)=>["string"==typeof value,"function"==typeof value.at,"u"<typeof find("a)"),find("a\"b'")===null,/[)"]/.exec(value)===null,new Date(0).getTime()===0,`${value}`=="text",value?.length===4];log.push(kinds("text",key=>key==="a)"?void 0:null).join());module.exports=log;
```

## prints {"mode":"copy"}: code

```
// Which side a constant stands on is the one gzip codes smallest: first where
// `null===` repeats, and never a name moved out of a call, a regexp or `new`.
const log = [];
const walk = (node) => {
	for (; node.sibling === null; ) {
		if (node.return === null) return "top";
		node = node.return;
	}
	if (node.child === null || node.sibling.child === null) return "leaf";
	return node.tag !== 5 && node.tag !== 6 ? node.tag === 18 : node.tag < 6;
};
log.push(walk({ sibling: null, return: null }));
log.push(walk({ sibling: { child: null }, child: {} }));
log.push(walk({ sibling: { child: {} }, child: {}, tag: 18 }));
log.push(walk({ sibling: { child: {} }, child: {}, tag: 5 }));
const kinds = (value, find) => [
	typeof value === "string",
	typeof value.at === "function",
	typeof find("a)") === "undefined",
	find("a\"b'") === null,
	/[)"]/.exec(value) === null,
	new Date(0).getTime() === 0,
	`${value}` === "text",
	value?.length === 4
];
log.push(kinds("text", (key) => (key === "a)" ? undefined : null)).join());
module.exports = log;

```
