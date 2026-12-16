## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] {[11,12] name[14,18] :[18,19] [[20,21] num[21,22] ,[22,23] num[24,25] ][25,26] ,[26,27] name[29,33] :[33,34] function[35,43] ([44,45] name[45,50] )[50,51] {[52,53] name[56,63] .[63,64] name[64,67] ([67,68] string[68,74|69,73]="once" ,[74,75] name[76,81] .[81,82] name[82,88] )[88,89] ;[89,90] }[92,93] }[94,95] ;[95,96] name[97,101] .[101,102] name[102,106] ([106,107] name[107,111] .[111,112] name[112,116] )[116,117] ;[117,118] var[119,122] name[123,128] =[129,130] {[131,132] name[133,137] :[137,138] {[139,140] name[141,142] :[142,143] num[144,145] }[146,147] }[148,149] ;[149,150] name[151,158] .[158,159] name[159,162] ([162,163] name[163,168] .[168,169] name[169,173] ==/!=/===/!==[174,177] name[178,183] .[183,184] name[184,188] )[188,189] ;[189,190] var[191,194] name[195,201] =[202,203] {[204,205] name[206,209] :[209,210] [[211,212] num[212,213] ][213,214] }[215,216] ;[216,217] var[218,221] name[222,227] =[228,229] [[230,231] ][231,232] ;[232,233] for[234,237] ([238,239] var[239,242] name[243,244] =[245,246] num[247,248] ;[248,249] name[250,251] </>/<=/>=[252,253] num[254,255] ;[255,256] name[257,258] ++/--[258,260] )[260,261] name[262,267] .[267,268] name[268,272] ([272,273] name[273,279] .[279,280] name[280,283] )[283,284] ;[284,285] name[286,293] .[293,294] name[294,297] ([297,298] name[298,303] [[303,304] num[304,305] ][305,306] ==/!=/===/!==[307,310] name[311,316] [[316,317] num[317,318] ][318,319] )[319,320] ;[320,321] var[322,325] name[326,333] =[334,335] {[336,337] name[338,341] :[341,342] {[343,344] name[345,350] :[350,351] num[352,353] }[354,355] }[356,357] ;[357,358] function[359,367] name[368,372] ([372,373] name[373,376] )[376,377] {[378,379] name[381,384] .[384,385] name[385,390] ++/--[390,392] ;[392,393] return[395,401] name[402,405] .[405,406] name[406,411] ;[411,412] }[413,414] name[415,422] .[422,423] name[423,426] ([426,427] name[427,431] ([431,432] name[432,439] .[439,440] name[440,443] )[443,444] )[444,445] ;[445,446] var[447,450] name[451,457] =[458,459] {[460,461] name[462,466] :[466,467] [[468,469] num[469,470] ][470,471] }[472,473] ;[473,474] function[475,483] name[484,489] ([489,490] )[490,491] {[492,493] return[495,501] name[502,508] .[508,509] name[509,513] ;[513,514] }[515,516] name[517,524] .[524,525] name[525,528] ([528,529] name[529,534] ([534,535] )[535,536] ==/!=/===/!==[537,540] name[541,546] ([546,547] )[547,548] )[548,549] ;[549,550] var[551,554] name[555,559] =[560,561] {[562,563] name[564,567] :[567,568] [[569,570] num[570,571] ][571,572] }[573,574] ;[574,575] function[576,584] name[585,589] ([589,590] name[590,591] ,[591,592] name[593,594] )[594,595] {[596,597] return[599,605] name[606,607] ==/!=/===/!==[608,611] name[612,613] ;[613,614] }[615,616] name[617,624] .[624,625] name[625,628] ([628,629] name[629,633] ([633,634] name[634,638] .[638,639] name[639,642] ,[642,643] name[644,648] .[648,649] name[649,652] )[652,653] )[653,654] ;[654,655] end=656
```

## parses: tree

```
Program[0,656] sourceType="module"
  body[0]: VariableDeclaration[0,96] kind="var"
    declarations: VariableDeclarator[4,95]
      id: Identifier[4,8] name="once"
      init: ObjectExpression[11,95]
        properties[0]: Property[14,26] kind="init"
          key: Identifier[14,18] name="list"
          value: ArrayExpression[20,26]
            elements[0]: Literal[21,22] value=1 raw="1"
            elements[1]: Literal[24,25] value=2 raw="2"
        properties[1]: Property[29,93] kind="init"
          key: Identifier[29,33] name="show"
          value: FunctionExpression[35,93]
            params: Identifier[45,50] name="value"
            body: BlockStatement[52,93]
              body: ExpressionStatement[56,90]
                expression: CallExpression[56,89]
                  callee: MemberExpression[56,67]
                    object: Identifier[56,63] name="console"
                    property: Identifier[64,67] name="log"
                  arguments[0]: Literal[68,74] value="once" raw="\"once\""
                  arguments[1]: MemberExpression[76,88]
                    object: Identifier[76,81] name="value"
                    property: Identifier[82,88] name="length"
  body[1]: ExpressionStatement[97,118]
    expression: CallExpression[97,117]
      callee: MemberExpression[97,106]
        object: Identifier[97,101] name="once"
        property: Identifier[102,106] name="show"
      arguments: MemberExpression[107,116]
        object: Identifier[107,111] name="once"
        property: Identifier[112,116] name="list"
  body[2]: VariableDeclaration[119,150] kind="var"
    declarations: VariableDeclarator[123,149]
      id: Identifier[123,128] name="twice"
      init: ObjectExpression[131,149]
        properties: Property[133,147] kind="init"
          key: Identifier[133,137] name="item"
          value: ObjectExpression[139,147]
            properties: Property[141,145] kind="init"
              key: Identifier[141,142] name="n"
              value: Literal[144,145] value=1 raw="1"
  body[3]: ExpressionStatement[151,190]
    expression: CallExpression[151,189]
      callee: MemberExpression[151,162]
        object: Identifier[151,158] name="console"
        property: Identifier[159,162] name="log"
      arguments: BinaryExpression[163,188] operator="==="
        left: MemberExpression[163,173]
          object: Identifier[163,168] name="twice"
          property: Identifier[169,173] name="item"
        right: MemberExpression[178,188]
          object: Identifier[178,183] name="twice"
          property: Identifier[184,188] name="item"
  body[4]: VariableDeclaration[191,217] kind="var"
    declarations: VariableDeclarator[195,216]
      id: Identifier[195,201] name="looped"
      init: ObjectExpression[204,216]
        properties: Property[206,214] kind="init"
          key: Identifier[206,209] name="box"
          value: ArrayExpression[211,214]
            elements: Literal[212,213] value=0 raw="0"
  body[5]: VariableDeclaration[218,233] kind="var"
    declarations: VariableDeclarator[222,232]
      id: Identifier[222,227] name="boxes"
      init: ArrayExpression[230,232]
  body[6]: ForStatement[234,285]
    init: VariableDeclaration[239,248] kind="var"
      declarations: VariableDeclarator[243,248]
        id: Identifier[243,244] name="i"
        init: Literal[247,248] value=0 raw="0"
    test: BinaryExpression[250,255] operator="<"
      left: Identifier[250,251] name="i"
      right: Literal[254,255] value=2 raw="2"
    update: UpdateExpression[257,260] operator="++"
      argument: Identifier[257,258] name="i"
    body: ExpressionStatement[262,285]
      expression: CallExpression[262,284]
        callee: MemberExpression[262,272]
          object: Identifier[262,267] name="boxes"
          property: Identifier[268,272] name="push"
        arguments: MemberExpression[273,283]
          object: Identifier[273,279] name="looped"
          property: Identifier[280,283] name="box"
  body[7]: ExpressionStatement[286,321]
    expression: CallExpression[286,320]
      callee: MemberExpression[286,297]
        object: Identifier[286,293] name="console"
        property: Identifier[294,297] name="log"
      arguments: BinaryExpression[298,319] operator="==="
        left: MemberExpression[298,306] computed
          object: Identifier[298,303] name="boxes"
          property: Literal[304,305] value=0 raw="0"
        right: MemberExpression[311,319] computed
          object: Identifier[311,316] name="boxes"
          property: Literal[317,318] value=1 raw="1"
  body[8]: VariableDeclaration[322,358] kind="var"
    declarations: VariableDeclarator[326,357]
      id: Identifier[326,333] name="mutated"
      init: ObjectExpression[336,357]
        properties: Property[338,355] kind="init"
          key: Identifier[338,341] name="bag"
          value: ObjectExpression[343,355]
            properties: Property[345,353] kind="init"
              key: Identifier[345,350] name="count"
              value: Literal[352,353] value=0 raw="0"
  body[9]: FunctionDeclaration[359,414]
    id: Identifier[368,372] name="bump"
    params: Identifier[373,376] name="bag"
    body: BlockStatement[378,414]
      body[0]: ExpressionStatement[381,393]
        expression: UpdateExpression[381,392] operator="++"
          argument: MemberExpression[381,390]
            object: Identifier[381,384] name="bag"
            property: Identifier[385,390] name="count"
      body[1]: ReturnStatement[395,412]
        argument: MemberExpression[402,411]
          object: Identifier[402,405] name="bag"
          property: Identifier[406,411] name="count"
  body[10]: ExpressionStatement[415,446]
    expression: CallExpression[415,445]
      callee: MemberExpression[415,426]
        object: Identifier[415,422] name="console"
        property: Identifier[423,426] name="log"
      arguments: CallExpression[427,444]
        callee: Identifier[427,431] name="bump"
        arguments: MemberExpression[432,443]
          object: Identifier[432,439] name="mutated"
          property: Identifier[440,443] name="bag"
  body[11]: VariableDeclaration[447,474] kind="var"
    declarations: VariableDeclarator[451,473]
      id: Identifier[451,457] name="nested"
      init: ObjectExpression[460,473]
        properties: Property[462,471] kind="init"
          key: Identifier[462,466] name="data"
          value: ArrayExpression[468,471]
            elements: Literal[469,470] value=3 raw="3"
  body[12]: FunctionDeclaration[475,516]
    id: Identifier[484,489] name="later"
    body: BlockStatement[492,516]
      body: ReturnStatement[495,514]
        argument: MemberExpression[502,513]
          object: Identifier[502,508] name="nested"
          property: Identifier[509,513] name="data"
  body[13]: ExpressionStatement[517,550]
    expression: CallExpression[517,549]
      callee: MemberExpression[517,528]
        object: Identifier[517,524] name="console"
        property: Identifier[525,528] name="log"
      arguments: BinaryExpression[529,548] operator="==="
        left: CallExpression[529,536]
          callee: Identifier[529,534] name="later"
        right: CallExpression[541,548]
          callee: Identifier[541,546] name="later"
  body[14]: VariableDeclaration[551,575] kind="var"
    declarations: VariableDeclarator[555,574]
      id: Identifier[555,559] name="pair"
      init: ObjectExpression[562,574]
        properties: Property[564,572] kind="init"
          key: Identifier[564,567] name="arr"
          value: ArrayExpression[569,572]
            elements: Literal[570,571] value=1 raw="1"
  body[15]: FunctionDeclaration[576,616]
    id: Identifier[585,589] name="same"
    params[0]: Identifier[590,591] name="a"
    params[1]: Identifier[593,594] name="b"
    body: BlockStatement[596,616]
      body: ReturnStatement[599,614]
        argument: BinaryExpression[606,613] operator="==="
          left: Identifier[606,607] name="a"
          right: Identifier[612,613] name="b"
  body[16]: ExpressionStatement[617,655]
    expression: CallExpression[617,654]
      callee: MemberExpression[617,628]
        object: Identifier[617,624] name="console"
        property: Identifier[625,628] name="log"
      arguments: CallExpression[629,653]
        callee: Identifier[629,633] name="same"
        arguments[0]: MemberExpression[634,642]
          object: Identifier[634,638] name="pair"
          property: Identifier[639,642] name="arr"
        arguments[1]: MemberExpression[644,652]
          object: Identifier[644,648] name="pair"
          property: Identifier[649,652] name="arr"
```

## prints {"mode":"beautify"}: code

```
var once =
  {
    list: [1, 2],
    show: function(value) {
      console.log("once", value.length);
    }
  };
once.show(once.list);
var twice = { item: { n: 1 } };
console.log(twice.item === twice.item);
var looped = { box: [0] };
var boxes = [];
for (var i = 0; i < 2; i++) boxes.push(looped.box);
console.log(boxes[0] === boxes[1]);
var mutated = { bag: { count: 0 } };
function bump(bag) {
  bag.count++;
  return bag.count;
}
console.log(bump(mutated.bag));
var nested = { data: [3] };
function later() {
  return nested.data;
}
console.log(later() === later());
var pair = { arr: [1] };
function same(a, b) {
  return a === b;
}
console.log(same(pair.arr, pair.arr));
```

## prints {"mode":"minify"}: code

```
var once={list:[1,2],show:function(value){console.log("once",value.length)}};once.show(once.list);var twice={item:{n:1}};console.log(twice.item===twice.item);var looped={box:[0]};var boxes=[];for(var i=0;i<2;i++)boxes.push(looped.box);console.log(boxes[0]===boxes[1]);var mutated={bag:{count:0}};function bump(bag){bag.count++;return bag.count}console.log(bump(mutated.bag));var nested={data:[3]};function later(){return nested.data}console.log(later()===later());var pair={arr:[1]};function same(a,b){return a===b}console.log(same(pair.arr,pair.arr));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("once",[1,2].length);var twice={n:1};console.log(twice==twice);for(var looped=[0],boxes=[],i=0;i<2;i++)boxes.push(looped);console.log(boxes[0]===boxes[1]),console.log(function(bag){return bag.count++,bag.count}({count:0}));var nested=[3];function later(){return nested}console.log(later()===later());var pair=[1];console.log(pair===pair);
```

## prints {"mode":"copy"}: code

```
var once = {
	list: [1, 2],
	show: function (value) {
		console.log("once", value.length);
	}
};
once.show(once.list);
var twice = { item: { n: 1 } };
console.log(twice.item === twice.item);
var looped = { box: [0] };
var boxes = [];
for (var i = 0; i < 2; i++) boxes.push(looped.box);
console.log(boxes[0] === boxes[1]);
var mutated = { bag: { count: 0 } };
function bump(bag) {
	bag.count++;
	return bag.count;
}
console.log(bump(mutated.bag));
var nested = { data: [3] };
function later() {
	return nested.data;
}
console.log(later() === later());
var pair = { arr: [1] };
function same(a, b) {
	return a === b;
}
console.log(same(pair.arr, pair.arr));

```
