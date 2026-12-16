## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] function[17,25] name[26,31] ([31,32] name[32,37] )[37,38] {[39,40] var[42,45] name[46,51] =[52,53] num[54,55] ;[55,56] name[58,64] .[64,65] name[65,69] ([69,70] string[70,76|71,75]="head" )[76,77] ;[77,78] name[80,86] :[86,87] for[88,91] ([92,93] ;[93,94] name[95,100] ++/--[100,102] </>/<=/>=[103,104] name[105,110] ;[110,111] )[111,112] {[113,114] name[117,123] .[123,124] name[124,128] ([128,129] name[129,134] )[134,135] ;[135,136] if[139,141] ([142,143] name[143,148] ==/!=/===/!==[149,152] name[153,158] )[158,159] break[160,165] ;[165,166] }[168,169] return[171,177] name[178,183] ;[183,184] }[185,186] name[187,194] .[194,195] name[195,198] ([198,199] name[199,204] ([204,205] num[205,206] )[206,207] )[207,208] ;[208,209] name[211,217] .[217,218] name[218,222] ([222,223] string[223,233|224,232]="retained" )[233,234] ;[234,235] name[236,240] :[240,241] for[242,245] ([246,247] var[247,250] name[251,252] =[253,254] num[255,256] ;[256,257] name[258,259] </>/<=/>=[260,261] num[262,263] ;[263,264] name[265,266] ++/--[266,268] )[268,269] {[270,271] if[273,275] ([276,277] name[277,278] ==/!=/===/!==[279,282] num[283,284] )[284,285] continue[286,294] name[295,299] ;[299,300] name[302,308] .[308,309] name[309,313] ([313,314] name[314,315] )[315,316] ;[316,317] }[318,319] name[321,327] .[327,328] name[328,332] ([332,333] string[333,341|334,340]="nested" )[341,342] ;[342,343] name[344,349] :[349,350] name[351,356] :[356,357] for[358,361] ([362,363] var[363,366] name[367,368] =[369,370] num[371,372] ;[372,373] name[374,375] </>/<=/>=[376,377] num[378,379] ;[379,380] name[381,382] ++/--[382,384] )[384,385] name[386,392] .[392,393] name[393,397] ([397,398] name[398,399] )[399,400] ;[400,401] name[403,409] .[409,410] name[410,414] ([414,415] string[415,424|416,423]="comment" )[424,425] ;[425,426] comment[427,438|429,436|427,429]/* name[439,446] :[446,447] for[448,451] ([452,453] var[453,456] name[457,458] =[459,460] num[461,462] ;[462,463] name[464,465] </>/<=/>=[466,467] num[468,469] ;[469,470] name[471,472] ++/--[472,474] )[474,475] name[476,482] .[482,483] name[483,487] ([487,488] name[488,489] )[489,490] ;[490,491] name[493,499] .[499,500] name[500,504] ([504,505] string[505,518|506,517]="declaration" )[518,519] ;[519,520] name[521,532] :[532,533] for[534,537] ([538,539] var[539,542] name[543,548] =[549,550] num[551,552] ;[552,553] name[554,559] </>/<=/>=[560,561] num[562,563] ;[563,564] name[565,570] ++/--[570,572] )[572,573] name[574,580] .[580,581] name[581,585] ([585,586] name[586,591] )[591,592] ;[592,593] name[595,601] .[601,602] name[602,606] ([606,607] string[607,620|608,619]="enumeration" )[620,621] ;[621,622] name[623,634] :[634,635] for[636,639] ([640,641] var[641,644] name[645,648] in[649,651] {[652,653] name[654,659] :[659,660] num[661,662] }[663,664] )[664,665] name[666,672] .[672,673] name[673,677] ([677,678] name[678,681] )[681,682] ;[682,683] name[684,691] .[691,692] name[692,695] ([695,696] name[696,702] .[702,703] name[703,707] ([707,708] string[708,711|709,710]="|" )[711,712] )[712,713] ;[713,714] end=715
```

## parses: tree

```
Program[0,715] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: FunctionDeclaration[17,186]
    id: Identifier[26,31] name="moved"
    params: Identifier[32,37] name="limit"
    body: BlockStatement[39,186]
      body[0]: VariableDeclaration[42,56] kind="var"
        declarations: VariableDeclarator[46,55]
          id: Identifier[46,51] name="count"
          init: Literal[54,55] value=0 raw="0"
      body[1]: ExpressionStatement[58,78]
        expression: CallExpression[58,77]
          callee: MemberExpression[58,69]
            object: Identifier[58,64] name="events"
            property: Identifier[65,69] name="push"
          arguments: Literal[70,76] value="head" raw="\"head\""
      body[2]: LabeledStatement[80,169]
        label: Identifier[80,86] name="unused"
        body: ForStatement[88,169]
          test: BinaryExpression[95,110] operator="<"
            left: UpdateExpression[95,102] operator="++"
              argument: Identifier[95,100] name="count"
            right: Identifier[105,110] name="limit"
          body: BlockStatement[113,169]
            body[0]: ExpressionStatement[117,136]
              expression: CallExpression[117,135]
                callee: MemberExpression[117,128]
                  object: Identifier[117,123] name="events"
                  property: Identifier[124,128] name="push"
                arguments: Identifier[129,134] name="count"
            body[1]: IfStatement[139,166]
              test: BinaryExpression[143,158] operator="==="
                left: Identifier[143,148] name="count"
                right: Identifier[153,158] name="limit"
              consequent: BreakStatement[160,166]
      body[3]: ReturnStatement[171,184]
        argument: Identifier[178,183] name="count"
  body[2]: ExpressionStatement[187,209]
    expression: CallExpression[187,208]
      callee: MemberExpression[187,198]
        object: Identifier[187,194] name="console"
        property: Identifier[195,198] name="log"
      arguments: CallExpression[199,207]
        callee: Identifier[199,204] name="moved"
        arguments: Literal[205,206] value=3 raw="3"
  body[3]: ExpressionStatement[211,235]
    expression: CallExpression[211,234]
      callee: MemberExpression[211,222]
        object: Identifier[211,217] name="events"
        property: Identifier[218,222] name="push"
      arguments: Literal[223,233] value="retained" raw="\"retained\""
  body[4]: LabeledStatement[236,319]
    label: Identifier[236,240] name="kept"
    body: ForStatement[242,319]
      init: VariableDeclaration[247,256] kind="var"
        declarations: VariableDeclarator[251,256]
          id: Identifier[251,252] name="i"
          init: Literal[255,256] value=0 raw="0"
      test: BinaryExpression[258,263] operator="<"
        left: Identifier[258,259] name="i"
        right: Literal[262,263] value=3 raw="3"
      update: UpdateExpression[265,268] operator="++"
        argument: Identifier[265,266] name="i"
      body: BlockStatement[270,319]
        body[0]: IfStatement[273,300]
          test: BinaryExpression[277,284] operator="==="
            left: Identifier[277,278] name="i"
            right: Literal[283,284] value=1 raw="1"
          consequent: ContinueStatement[286,300]
            label: Identifier[295,299] name="kept"
        body[1]: ExpressionStatement[302,317]
          expression: CallExpression[302,316]
            callee: MemberExpression[302,313]
              object: Identifier[302,308] name="events"
              property: Identifier[309,313] name="push"
            arguments: Identifier[314,315] name="i"
  body[5]: ExpressionStatement[321,343]
    expression: CallExpression[321,342]
      callee: MemberExpression[321,332]
        object: Identifier[321,327] name="events"
        property: Identifier[328,332] name="push"
      arguments: Literal[333,341] value="nested" raw="\"nested\""
  body[6]: LabeledStatement[344,401]
    label: Identifier[344,349] name="outer"
    body: LabeledStatement[351,401]
      label: Identifier[351,356] name="inner"
      body: ForStatement[358,401]
        init: VariableDeclaration[363,372] kind="var"
          declarations: VariableDeclarator[367,372]
            id: Identifier[367,368] name="j"
            init: Literal[371,372] value=0 raw="0"
        test: BinaryExpression[374,379] operator="<"
          left: Identifier[374,375] name="j"
          right: Literal[378,379] value=2 raw="2"
        update: UpdateExpression[381,384] operator="++"
          argument: Identifier[381,382] name="j"
        body: ExpressionStatement[386,401]
          expression: CallExpression[386,400]
            callee: MemberExpression[386,397]
              object: Identifier[386,392] name="events"
              property: Identifier[393,397] name="push"
            arguments: Identifier[398,399] name="j"
  body[7]: ExpressionStatement[403,426]
    expression: CallExpression[403,425]
      callee: MemberExpression[403,414]
        object: Identifier[403,409] name="events"
        property: Identifier[410,414] name="push"
      arguments: Literal[415,424] value="comment" raw="\"comment\""
  body[8]: LabeledStatement[439,491]
    label: Identifier[439,446] name="comment"
    body: ForStatement[448,491]
      init: VariableDeclaration[453,462] kind="var"
        declarations: VariableDeclarator[457,462]
          id: Identifier[457,458] name="k"
          init: Literal[461,462] value=0 raw="0"
      test: BinaryExpression[464,469] operator="<"
        left: Identifier[464,465] name="k"
        right: Literal[468,469] value=1 raw="1"
      update: UpdateExpression[471,474] operator="++"
        argument: Identifier[471,472] name="k"
      body: ExpressionStatement[476,491]
        expression: CallExpression[476,490]
          callee: MemberExpression[476,487]
            object: Identifier[476,482] name="events"
            property: Identifier[483,487] name="push"
          arguments: Identifier[488,489] name="k"
  body[9]: ExpressionStatement[493,520]
    expression: CallExpression[493,519]
      callee: MemberExpression[493,504]
        object: Identifier[493,499] name="events"
        property: Identifier[500,504] name="push"
      arguments: Literal[505,518] value="declaration" raw="\"declaration\""
  body[10]: LabeledStatement[521,593]
    label: Identifier[521,532] name="declaration"
    body: ForStatement[534,593]
      init: VariableDeclaration[539,552] kind="var"
        declarations: VariableDeclarator[543,552]
          id: Identifier[543,548] name="value"
          init: Literal[551,552] value=0 raw="0"
      test: BinaryExpression[554,563] operator="<"
        left: Identifier[554,559] name="value"
        right: Literal[562,563] value=2 raw="2"
      update: UpdateExpression[565,572] operator="++"
        argument: Identifier[565,570] name="value"
      body: ExpressionStatement[574,593]
        expression: CallExpression[574,592]
          callee: MemberExpression[574,585]
            object: Identifier[574,580] name="events"
            property: Identifier[581,585] name="push"
          arguments: Identifier[586,591] name="value"
  body[11]: ExpressionStatement[595,622]
    expression: CallExpression[595,621]
      callee: MemberExpression[595,606]
        object: Identifier[595,601] name="events"
        property: Identifier[602,606] name="push"
      arguments: Literal[607,620] value="enumeration" raw="\"enumeration\""
  body[12]: LabeledStatement[623,683]
    label: Identifier[623,634] name="enumeration"
    body: ForInStatement[636,683]
      left: VariableDeclaration[641,648] kind="var"
        declarations: VariableDeclarator[645,648]
          id: Identifier[645,648] name="key"
      right: ObjectExpression[652,664]
        properties: Property[654,662] kind="init"
          key: Identifier[654,659] name="first"
          value: Literal[661,662] value=1 raw="1"
      body: ExpressionStatement[666,683]
        expression: CallExpression[666,682]
          callee: MemberExpression[666,677]
            object: Identifier[666,672] name="events"
            property: Identifier[673,677] name="push"
          arguments: Identifier[678,681] name="key"
  body[13]: ExpressionStatement[684,714]
    expression: CallExpression[684,713]
      callee: MemberExpression[684,695]
        object: Identifier[684,691] name="console"
        property: Identifier[692,695] name="log"
      arguments: CallExpression[696,712]
        callee: MemberExpression[696,707]
          object: Identifier[696,702] name="events"
          property: Identifier[703,707] name="join"
        arguments: Literal[708,711] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
function moved(limit) {
  var count = 0;
  events.push("head");
  unused: for (;count++ < limit;) {
    events.push(count);
    if (count === limit) break;
  }
  return count;
}
console.log(moved(3));

events.push("retained");
kept: for (var i = 0; i < 3; i++) {
  if (i === 1) continue kept;
  events.push(i);
}

events.push("nested");
outer: inner: for (var j = 0; j < 2; j++) events.push(j);

events.push("comment");
comment: for (var k = 0; k < 1; k++) events.push(k);

events.push("declaration");
declaration: for (var value = 0; value < 2; value++) events.push(value);

events.push("enumeration");
enumeration: for (var key in { first: 1 }) events.push(key);
console.log(events.join("|"));
```

## prints {"mode":"minify"}: code

```
var events=[];function moved(limit){var count=0;events.push("head");unused:for(;count++<limit;){events.push(count);if(count===limit)break}return count}console.log(moved(3));events.push("retained");kept:for(var i=0;i<3;i++){if(i===1)continue kept;events.push(i)}events.push("nested");outer:inner:for(var j=0;j<2;j++)events.push(j);events.push("comment");comment:for(var k=0;k<1;k++)events.push(k);events.push("declaration");declaration:for(var value=0;value<2;value++)events.push(value);events.push("enumeration");enumeration:for(var key in{first:1})events.push(key);console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var events=[];function moved(limit){var count=0;for(events.push("head");count++<limit&&(events.push(count),count!==limit););return count}console.log(moved(3)),events.push("retained");for(var i=0;i<3;i++)i===1||events.push(i);events.push("nested");for(var j=0;j<2;j++)events.push(j);events.push("comment");
/*! keep */comment:for(var k=0;k<1;k++)events.push(k);events.push("declaration");for(var value=0;value<2;value++)events.push(value);events.push("enumeration");for(var key in{first:1})events.push(key);console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var events=[];function moved(e){var n=0;for(events.push("head");n++<e&&(events.push(n),n!==e););return n}console.log(moved(3)),events.push("retained");for(var i=0;i<3;i++)i===1||events.push(i);events.push("nested");for(var j=0;j<2;j++)events.push(j);events.push("comment");
/*! keep */e:for(var k=0;k<1;k++)events.push(k);events.push("declaration");for(var value=0;value<2;value++)events.push(value);events.push("enumeration");for(var key in{first:1})events.push(key);console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"sequences":false},"mangle":false}: code

```
var events=[];function moved(limit){var count=0;for(events.push("head");count++<limit&&(events.push(count),count!==limit););return count}console.log(moved(3));events.push("retained");for(var i=0;i<3;i++)i===1||events.push(i);events.push("nested");for(var j=0;j<2;j++)events.push(j);events.push("comment");
/*! keep */comment:for(var k=0;k<1;k++)events.push(k);events.push("declaration");for(var value=0;value<2;value++)events.push(value);events.push("enumeration");for(var key in{first:1})events.push(key);console.log(events.join("|"));
```

## prints {"mode":"copy"}: code

```
var events = [];
function moved(limit) {
	var count = 0;
	events.push("head");
	unused: for (; count++ < limit;) {
		events.push(count);
		if (count === limit) break;
	}
	return count;
}
console.log(moved(3));

events.push("retained");
kept: for (var i = 0; i < 3; i++) {
	if (i === 1) continue kept;
	events.push(i);
}

events.push("nested");
outer: inner: for (var j = 0; j < 2; j++) events.push(j);

events.push("comment");
/*! keep */ comment: for (var k = 0; k < 1; k++) events.push(k);

events.push("declaration");
declaration: for (var value = 0; value < 2; value++) events.push(value);

events.push("enumeration");
enumeration: for (var key in { first: 1 }) events.push(key);
console.log(events.join("|"));

```
