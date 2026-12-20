## tokenizes: tokens

```
comment[0,76|2,76|0,2]// function[77,85] name[86,91] ([91,92] name[92,93] ,[93,94] name[95,96] )[96,97] {[98,99] var[101,104] name[105,106] ,[106,107] name[108,109] =[110,111] name[112,113] +/-[114,115] name[116,117] ;[117,118] name[120,121] =[122,123] name[124,125] ;[125,126] return[128,134] name[135,136] +/-[137,138] num[139,140] ;[140,141] }[142,143] name[144,151] .[151,152] name[152,155] ([155,156] [[156,157] num[157,158] ,[158,159] num[160,161] ][161,162] .[162,163] name[163,166] ([166,167] name[167,172] )[172,173] )[173,174] ;[174,175] function[176,184] name[185,191] ([191,192] name[192,193] )[193,194] {[195,196] var[198,201] name[202,203] ;[203,204] name[206,207] =[208,209] name[210,211] .[211,212] name[212,213] ;[213,214] return[216,222] name[223,224] +/-[225,226] num[227,228] ;[228,229] }[230,231] name[232,239] .[239,240] name[240,243] ([243,244] [[244,245] {[245,246] name[247,248] :[248,249] num[250,251] }[252,253] ,[253,254] {[255,256] name[257,258] :[258,259] num[260,261] }[262,263] ][263,264] .[264,265] name[265,268] ([268,269] name[269,275] )[275,276] )[276,277] ;[277,278] comment[279,356|281,356|279,281]// comment[357,377|359,377|357,359]// var[378,381] name[382,385] =[386,387] {[388,389] name[391,392] :[392,393] num[394,395] ,[395,396] name[398,401] :[401,402] function[403,411] ([412,413] )[413,414] {[415,416] return[419,425] this[426,430] ==/!=/===/!==[431,434] name[435,438] ?[439,440] string[441,447|442,446]="this" :[448,449] string[450,457|451,456]="value" ;[457,458] }[460,461] }[462,463] ;[463,464] function[465,473] name[474,480] ([480,481] name[481,482] )[482,483] {[484,485] var[487,490] name[491,492] ;[492,493] name[495,496] =[497,498] name[499,500] .[500,501] name[501,504] ;[504,505] return[507,513] name[514,515] ([515,516] )[516,517] ;[517,518] }[519,520] name[521,528] .[528,529] name[529,532] ([532,533] [[533,534] name[534,537] ,[537,538] name[539,542] ][542,543] .[543,544] name[544,547] ([547,548] name[548,554] )[554,555] )[555,556] ;[556,557] function[558,566] name[567,572] ([572,573] name[573,577] )[577,578] {[579,580] var[582,585] name[586,587] ;[587,588] try[590,593] {[594,595] name[598,599] =[600,601] name[602,606] ?[607,608] name[609,612] :[613,614] name[615,622] ;[622,623] return[626,632] typeof[633,639] name[640,641] ;[641,642] }[644,645] catch[646,651] ([652,653] name[653,654] )[654,655] {[656,657] return[660,666] name[667,668] .[668,669] name[669,673] ;[673,674] }[676,677] }[678,679] name[680,687] .[687,688] name[688,691] ([691,692] [[692,693] num[693,694] ,[694,695] num[696,697] ][697,698] .[698,699] name[699,702] ([702,703] name[703,708] )[708,709] )[709,710] ;[710,711] function[712,720] name[721,730] ([730,731] name[731,732] )[732,733] {[734,735] var[737,740] name[741,743] =[744,745] string[746,753|747,752]="inner" ,[753,754] name[755,756] ;[756,757] name[759,760] =[761,762] name[763,767] ;[767,768] return[770,776] name[777,778] ([778,779] name[779,780] )[780,781] +/-[782,783] name[784,786] ;[786,787] }[788,789] name[790,797] .[797,798] name[798,801] ([801,802] [[802,803] string[803,814|804,813]="typeof s2" ,[814,815] string[816,827|817,826]="typeof s2" ][827,828] .[828,829] name[829,832] ([832,833] name[833,842] )[842,843] )[843,844] ;[844,845] end=846
```

## parses: tree

```
Program[0,846] sourceType="module"
  body[0]: FunctionDeclaration[77,143]
    id: Identifier[86,91] name="named"
    params[0]: Identifier[92,93] name="x"
    params[1]: Identifier[95,96] name="y"
    body: BlockStatement[98,143]
      body[0]: VariableDeclaration[101,118] kind="var"
        declarations[0]: VariableDeclarator[105,106]
          id: Identifier[105,106] name="a"
        declarations[1]: VariableDeclarator[108,117]
          id: Identifier[108,109] name="r"
          init: BinaryExpression[112,117] operator="+"
            left: Identifier[112,113] name="x"
            right: Identifier[116,117] name="y"
      body[1]: ExpressionStatement[120,126]
        expression: AssignmentExpression[120,125] operator="="
          left: Identifier[120,121] name="a"
          right: Identifier[124,125] name="r"
      body[2]: ReturnStatement[128,141]
        argument: BinaryExpression[135,140] operator="+"
          left: Identifier[135,136] name="a"
          right: Literal[139,140] value=7 raw="7"
  body[1]: ExpressionStatement[144,175]
    expression: CallExpression[144,174]
      callee: MemberExpression[144,155]
        object: Identifier[144,151] name="console"
        property: Identifier[152,155] name="log"
      arguments: CallExpression[156,173]
        callee: MemberExpression[156,166]
          object: ArrayExpression[156,162]
            elements[0]: Literal[157,158] value=1 raw="1"
            elements[1]: Literal[160,161] value=2 raw="2"
          property: Identifier[163,166] name="map"
        arguments: Identifier[167,172] name="named"
  body[2]: FunctionDeclaration[176,231]
    id: Identifier[185,191] name="member"
    params: Identifier[192,193] name="o"
    body: BlockStatement[195,231]
      body[0]: VariableDeclaration[198,204] kind="var"
        declarations: VariableDeclarator[202,203]
          id: Identifier[202,203] name="a"
      body[1]: ExpressionStatement[206,214]
        expression: AssignmentExpression[206,213] operator="="
          left: Identifier[206,207] name="a"
          right: MemberExpression[210,213]
            object: Identifier[210,211] name="o"
            property: Identifier[212,213] name="v"
      body[2]: ReturnStatement[216,229]
        argument: BinaryExpression[223,228] operator="+"
          left: Identifier[223,224] name="a"
          right: Literal[227,228] value=1 raw="1"
  body[3]: ExpressionStatement[232,278]
    expression: CallExpression[232,277]
      callee: MemberExpression[232,243]
        object: Identifier[232,239] name="console"
        property: Identifier[240,243] name="log"
      arguments: CallExpression[244,276]
        callee: MemberExpression[244,268]
          object: ArrayExpression[244,264]
            elements[0]: ObjectExpression[245,253]
              properties: Property[247,251] kind="init"
                key: Identifier[247,248] name="v"
                value: Literal[250,251] value=1 raw="1"
            elements[1]: ObjectExpression[255,263]
              properties: Property[257,261] kind="init"
                key: Identifier[257,258] name="v"
                value: Literal[260,261] value=2 raw="2"
          property: Identifier[265,268] name="map"
        arguments: Identifier[269,275] name="member"
  body[4]: VariableDeclaration[378,464] kind="var"
    declarations: VariableDeclarator[382,463]
      id: Identifier[382,385] name="box"
      init: ObjectExpression[388,463]
        properties[0]: Property[391,395] kind="init"
          key: Identifier[391,392] name="v"
          value: Literal[394,395] value=3 raw="3"
        properties[1]: Property[398,461] kind="init"
          key: Identifier[398,401] name="get"
          value: FunctionExpression[403,461]
            body: BlockStatement[415,461]
              body: ReturnStatement[419,458]
                argument: ConditionalExpression[426,457]
                  test: BinaryExpression[426,438] operator="==="
                    left: ThisExpression[426,430]
                    right: Identifier[435,438] name="box"
                  consequent: Literal[441,447] value="this" raw="\"this\""
                  alternate: Literal[450,457] value="value" raw="\"value\""
  body[5]: FunctionDeclaration[465,520]
    id: Identifier[474,480] name="called"
    params: Identifier[481,482] name="o"
    body: BlockStatement[484,520]
      body[0]: VariableDeclaration[487,493] kind="var"
        declarations: VariableDeclarator[491,492]
          id: Identifier[491,492] name="a"
      body[1]: ExpressionStatement[495,505]
        expression: AssignmentExpression[495,504] operator="="
          left: Identifier[495,496] name="a"
          right: MemberExpression[499,504]
            object: Identifier[499,500] name="o"
            property: Identifier[501,504] name="get"
      body[2]: ReturnStatement[507,518]
        argument: CallExpression[514,517]
          callee: Identifier[514,515] name="a"
  body[6]: ExpressionStatement[521,557]
    expression: CallExpression[521,556]
      callee: MemberExpression[521,532]
        object: Identifier[521,528] name="console"
        property: Identifier[529,532] name="log"
      arguments: CallExpression[533,555]
        callee: MemberExpression[533,547]
          object: ArrayExpression[533,543]
            elements[0]: Identifier[534,537] name="box"
            elements[1]: Identifier[539,542] name="box"
          property: Identifier[544,547] name="map"
        arguments: Identifier[548,554] name="called"
  body[7]: FunctionDeclaration[558,679]
    id: Identifier[567,572] name="typed"
    params: Identifier[573,577] name="flag"
    body: BlockStatement[579,679]
      body[0]: VariableDeclaration[582,588] kind="var"
        declarations: VariableDeclarator[586,587]
          id: Identifier[586,587] name="a"
      body[1]: TryStatement[590,677]
        block: BlockStatement[594,645]
          body[0]: ExpressionStatement[598,623]
            expression: AssignmentExpression[598,622] operator="="
              left: Identifier[598,599] name="a"
              right: ConditionalExpression[602,622]
                test: Identifier[602,606] name="flag"
                consequent: Identifier[609,612] name="box"
                alternate: Identifier[615,622] name="missing"
          body[1]: ReturnStatement[626,642]
            argument: UnaryExpression[633,641] prefix operator="typeof"
              argument: Identifier[640,641] name="a"
        handler: CatchClause[646,677]
          param: Identifier[653,654] name="e"
          body: BlockStatement[656,677]
            body: ReturnStatement[660,674]
              argument: MemberExpression[667,673]
                object: Identifier[667,668] name="e"
                property: Identifier[669,673] name="name"
  body[8]: ExpressionStatement[680,711]
    expression: CallExpression[680,710]
      callee: MemberExpression[680,691]
        object: Identifier[680,687] name="console"
        property: Identifier[688,691] name="log"
      arguments: CallExpression[692,709]
        callee: MemberExpression[692,702]
          object: ArrayExpression[692,698]
            elements[0]: Literal[693,694] value=0 raw="0"
            elements[1]: Literal[696,697] value=1 raw="1"
          property: Identifier[699,702] name="map"
        arguments: Identifier[703,708] name="typed"
  body[9]: FunctionDeclaration[712,789]
    id: Identifier[721,730] name="evaluated"
    params: Identifier[731,732] name="s"
    body: BlockStatement[734,789]
      body[0]: VariableDeclaration[737,757] kind="var"
        declarations[0]: VariableDeclarator[741,753]
          id: Identifier[741,743] name="s2"
          init: Literal[746,753] value="inner" raw="\"inner\""
        declarations[1]: VariableDeclarator[755,756]
          id: Identifier[755,756] name="a"
      body[1]: ExpressionStatement[759,768]
        expression: AssignmentExpression[759,767] operator="="
          left: Identifier[759,760] name="a"
          right: Identifier[763,767] name="eval"
      body[2]: ReturnStatement[770,787]
        argument: BinaryExpression[777,786] operator="+"
          left: CallExpression[777,781]
            callee: Identifier[777,778] name="a"
            arguments: Identifier[779,780] name="s"
          right: Identifier[784,786] name="s2"
  body[10]: ExpressionStatement[790,845]
    expression: CallExpression[790,844]
      callee: MemberExpression[790,801]
        object: Identifier[790,797] name="console"
        property: Identifier[798,801] name="log"
      arguments: CallExpression[802,843]
        callee: MemberExpression[802,832]
          object: ArrayExpression[802,828]
            elements[0]: Literal[803,814] value="typeof s2" raw="\"typeof s2\""
            elements[1]: Literal[816,827] value="typeof s2" raw="\"typeof s2\""
          property: Identifier[829,832] name="map"
        arguments: Identifier[833,842] name="evaluated"
```

## prints {"mode":"beautify"}: code

```
function named(x, y) {
  var a, r = x + y;
  a = r;
  return a + 7;
}
console.log([1, 2].map(named));
function member(o) {
  var a;
  a = o.v;
  return a + 1;
}
console.log([{ v: 1 }, { v: 2 }].map(member));
var box = {
  v: 3,
  get: function () {
    return this === box ? "this" : "value";
  },
};
function called(o) {
  var a;
  a = o.get;
  return a();
}
console.log([box, box].map(called));
function typed(flag) {
  var a;
  try {
    a = flag ? box : missing;
    return typeof a;
  } catch (e) {
    return e.name;
  }
}
console.log([0, 1].map(typed));
function evaluated(s) {
  var s2 = "inner", a;
  a = eval;
  return a(s) + s2;
}
console.log(["typeof s2", "typeof s2"].map(evaluated));
```

## prints {"mode":"minify"}: code

```
function named(x,y){var a,r=x+y;a=r;return a+7}console.log([1,2].map(named));function member(o){var a;a=o.v;return a+1}console.log([{v:1},{v:2}].map(member));var box={v:3,get:function(){return this===box?"this":"value"}};function called(o){var a;a=o.get;return a()}console.log([box,box].map(called));function typed(flag){var a;try{a=flag?box:missing;return typeof a}catch(e){return e.name}}console.log([0,1].map(typed));function evaluated(s){var s2="inner",a;a=eval;return a(s)+s2}console.log(["typeof s2","typeof s2"].map(evaluated));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function named(x,y){return x+y+7}console.log([1,2].map(named));function member(o){return o.v+1}console.log([{v:1},{v:2}].map(member));var box={v:3,get:function(){return this===box?"this":"value"}};function called(o){return(0,o.get)()}console.log([box,box].map(called));function typed(flag){try{return typeof(flag?box:missing)}catch(e){return e.name}}console.log([0,1].map(typed));function evaluated(s){return(0,eval)(s)+"inner"}console.log(["typeof s2","typeof s2"].map(evaluated));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function named(x,y){return x+y+7}console.log([1,2].map(named));function member(o){return o.v+1}console.log([{v:1},{v:2}].map(member));var box={v:3,get:function(){return this===box?"this":"value"}};function called(o){return(0,o.get)()}console.log([box,box].map(called));function typed(flag){try{return typeof(flag?box:missing)}catch(e){return e.name}}console.log([0,1].map(typed));function evaluated(s){return(0,eval)(s)+"inner"}console.log(["typeof s2","typeof s2"].map(evaluated));
```

## prints {"mode":"copy"}: code

```
// An assignment of a name or a member folds into its one read as the value.
function named(x, y) {
	var a, r = x + y;
	a = r;
	return a + 7;
}
console.log([1, 2].map(named));
function member(o) {
	var a;
	a = o.v;
	return a + 1;
}
console.log([{ v: 1 }, { v: 2 }].map(member));
// Called, a member keeps reading `this` as a value; `typeof` and `eval` keep
// how they read it.
var box = {
	v: 3,
	get: function () {
		return this === box ? "this" : "value";
	}
};
function called(o) {
	var a;
	a = o.get;
	return a();
}
console.log([box, box].map(called));
function typed(flag) {
	var a;
	try {
		a = flag ? box : missing;
		return typeof a;
	} catch (e) {
		return e.name;
	}
}
console.log([0, 1].map(typed));
function evaluated(s) {
	var s2 = "inner", a;
	a = eval;
	return a(s) + s2;
}
console.log(["typeof s2", "typeof s2"].map(evaluated));

```
