## tokenizes: tokens

```
{[0,1] var[3,6] name[7,11] =[12,13] string[14,21|15,20]="name1" ;[21,22] const[24,29] name[30,36] =[37,38] {[39,40] name[41,44] :[44,45] num[46,47] }[48,49] ;[49,50] name[52,56] =[57,58] string[59,66|60,65]="name2" ;[66,67] for[69,72] ([73,74] var[74,77] name[78,82] in[83,85] name[86,92] )[92,93] name[94,101] .[101,102] name[102,105] ([105,106] name[106,110] )[110,111] ;[111,112] name[114,121] .[121,122] name[122,125] ([125,126] name[126,130] )[130,131] ;[131,132] }[133,134] {[135,136] const[138,143] name[144,150] =[151,152] {[153,154] name[155,158] :[158,159] num[160,161] }[162,163] ;[163,164] name[166,170] =[171,172] string[173,180|174,179]="name3" ;[180,181] for[183,186] ([187,188] name[188,192] in[193,195] name[196,202] )[202,203] name[204,211] .[211,212] name[212,215] ([215,216] name[216,220] )[220,221] ;[221,222] name[224,231] .[231,232] name[232,235] ([235,236] name[236,240] )[240,241] ;[241,242] }[243,244] {[245,246] name[248,251] name[252,255] =[256,257] string[258,265|259,264]="outer" ;[265,266] const[268,273] name[274,280] =[281,282] {[283,284] [[285,286] name[286,289] ][289,290] :[290,291] num[292,293] }[294,295] ;[295,296] for[298,301] ([302,303] name[303,306] name[307,310] in[311,313] name[314,320] )[320,321] name[322,329] .[329,330] name[330,333] ([333,334] name[334,337] )[337,338] ;[338,339] }[340,341] {[342,343] const[345,350] name[351,357] =[358,359] {[360,361] name[362,367] :[367,368] num[369,370] }[371,372] ;[372,373] name[375,378] name[379,383] =[384,385] string[386,388|387,387]="" ;[388,389] name[391,395] =[396,397] string[398,406|399,405]="before" ;[406,407] for[409,412] ([413,414] name[414,417] name[418,422] in[423,425] name[426,432] )[432,433] name[434,441] .[441,442] name[442,445] ([445,446] name[446,450] )[450,451] ;[451,452] name[454,461] .[461,462] name[462,465] ([465,466] name[466,470] )[470,471] ;[471,472] }[473,474] const[475,480] name[481,489] =[490,491] {[492,493] name[495,498] name[499,504] ([504,505] name[505,510] )[510,511] {[512,513] name[516,523] .[523,524] name[524,527] ([527,528] string[528,533|529,532]="set" ,[533,534] name[535,541] .[541,542] name[542,546] ([546,547] name[547,552] )[552,553] .[553,554] name[554,560] )[560,561] ;[561,562] }[564,565] ,[565,566] name[568,572] ([572,573] )[573,574] {[575,576] this[579,583] .[583,584] name[584,589] =[590,591] {[592,593] }[593,594] ;[594,595] for[598,601] ([602,603] const[603,608] name[609,612] in[613,615] {[616,617] name[618,625] :[625,626] num[627,628] }[629,630] )[630,631] name[632,639] .[639,640] name[640,643] ([643,644] name[644,647] )[647,648] ;[648,649] this[652,656] .[656,657] name[657,662] =[663,664] {[665,666] }[666,667] ;[667,668] for[671,674] ([675,676] var[676,679] name[680,683] in[684,686] {[687,688] name[689,696] :[696,697] num[698,699] }[700,701] )[701,702] name[703,710] .[710,711] name[711,714] ([714,715] name[715,718] )[718,719] ;[719,720] }[722,723] }[724,725] ;[725,726] name[727,735] .[735,736] name[736,740] ([740,741] )[741,742] ;[742,743] end=744
```

## parses: tree

```
Program[0,744] sourceType="module"
  body[0]: BlockStatement[0,134]
    body[0]: VariableDeclaration[3,22] kind="var"
      declarations: VariableDeclarator[7,21]
        id: Identifier[7,11] name="name"
        init: Literal[14,21] value="name1" raw="\"name1\""
    body[1]: VariableDeclaration[24,50] kind="const"
      declarations: VariableDeclarator[30,49]
        id: Identifier[30,36] name="source"
        init: ObjectExpression[39,49]
          properties: Property[41,47] kind="init"
            key: Identifier[41,44] name="foo"
            value: Literal[46,47] value=1 raw="1"
    body[2]: ExpressionStatement[52,67]
      expression: AssignmentExpression[52,66] operator="="
        left: Identifier[52,56] name="name"
        right: Literal[59,66] value="name2" raw="\"name2\""
    body[3]: ForInStatement[69,112]
      left: VariableDeclaration[74,82] kind="var"
        declarations: VariableDeclarator[78,82]
          id: Identifier[78,82] name="name"
      right: Identifier[86,92] name="source"
      body: ExpressionStatement[94,112]
        expression: CallExpression[94,111]
          callee: MemberExpression[94,105]
            object: Identifier[94,101] name="console"
            property: Identifier[102,105] name="log"
          arguments: Identifier[106,110] name="name"
    body[4]: ExpressionStatement[114,132]
      expression: CallExpression[114,131]
        callee: MemberExpression[114,125]
          object: Identifier[114,121] name="console"
          property: Identifier[122,125] name="log"
        arguments: Identifier[126,130] name="name"
  body[1]: BlockStatement[135,244]
    body[0]: VariableDeclaration[138,164] kind="const"
      declarations: VariableDeclarator[144,163]
        id: Identifier[144,150] name="source"
        init: ObjectExpression[153,163]
          properties: Property[155,161] kind="init"
            key: Identifier[155,158] name="bar"
            value: Literal[160,161] value=1 raw="1"
    body[1]: ExpressionStatement[166,181]
      expression: AssignmentExpression[166,180] operator="="
        left: Identifier[166,170] name="name"
        right: Literal[173,180] value="name3" raw="\"name3\""
    body[2]: ForInStatement[183,222]
      left: Identifier[188,192] name="name"
      right: Identifier[196,202] name="source"
      body: ExpressionStatement[204,222]
        expression: CallExpression[204,221]
          callee: MemberExpression[204,215]
            object: Identifier[204,211] name="console"
            property: Identifier[212,215] name="log"
          arguments: Identifier[216,220] name="name"
    body[3]: ExpressionStatement[224,242]
      expression: CallExpression[224,241]
        callee: MemberExpression[224,235]
          object: Identifier[224,231] name="console"
          property: Identifier[232,235] name="log"
        arguments: Identifier[236,240] name="name"
  body[2]: BlockStatement[245,341]
    body[0]: VariableDeclaration[248,266] kind="let"
      declarations: VariableDeclarator[252,265]
        id: Identifier[252,255] name="key"
        init: Literal[258,265] value="outer" raw="\"outer\""
    body[1]: VariableDeclaration[268,296] kind="const"
      declarations: VariableDeclarator[274,295]
        id: Identifier[274,280] name="source"
        init: ObjectExpression[283,295]
          properties: Property[285,293] computed kind="init"
            key: Identifier[286,289] name="key"
            value: Literal[292,293] value=1 raw="1"
    body[2]: ForInStatement[298,339]
      left: VariableDeclaration[303,310] kind="let"
        declarations: VariableDeclarator[307,310]
          id: Identifier[307,310] name="key"
      right: Identifier[314,320] name="source"
      body: ExpressionStatement[322,339]
        expression: CallExpression[322,338]
          callee: MemberExpression[322,333]
            object: Identifier[322,329] name="console"
            property: Identifier[330,333] name="log"
          arguments: Identifier[334,337] name="key"
  body[3]: BlockStatement[342,474]
    body[0]: VariableDeclaration[345,373] kind="const"
      declarations: VariableDeclarator[351,372]
        id: Identifier[351,357] name="source"
        init: ObjectExpression[360,372]
          properties: Property[362,370] kind="init"
            key: Identifier[362,367] name="first"
            value: Literal[369,370] value=1 raw="1"
    body[1]: VariableDeclaration[375,389] kind="let"
      declarations: VariableDeclarator[379,388]
        id: Identifier[379,383] name="seen"
        init: Literal[386,388] raw="\"\""
    body[2]: ExpressionStatement[391,407]
      expression: AssignmentExpression[391,406] operator="="
        left: Identifier[391,395] name="seen"
        right: Literal[398,406] value="before" raw="\"before\""
    body[3]: ForInStatement[409,452]
      left: VariableDeclaration[414,422] kind="let"
        declarations: VariableDeclarator[418,422]
          id: Identifier[418,422] name="seen"
      right: Identifier[426,432] name="source"
      body: ExpressionStatement[434,452]
        expression: CallExpression[434,451]
          callee: MemberExpression[434,445]
            object: Identifier[434,441] name="console"
            property: Identifier[442,445] name="log"
          arguments: Identifier[446,450] name="seen"
    body[4]: ExpressionStatement[454,472]
      expression: CallExpression[454,471]
        callee: MemberExpression[454,465]
          object: Identifier[454,461] name="console"
          property: Identifier[462,465] name="log"
        arguments: Identifier[466,470] name="seen"
  body[4]: VariableDeclaration[475,726] kind="const"
    declarations: VariableDeclarator[481,725]
      id: Identifier[481,489] name="receiver"
      init: ObjectExpression[492,725]
        properties[0]: Property[495,565] kind="set"
          key: Identifier[499,504] name="items"
          value: FunctionExpression[504,565]
            params: Identifier[505,510] name="value"
            body: BlockStatement[512,565]
              body: ExpressionStatement[516,562]
                expression: CallExpression[516,561]
                  callee: MemberExpression[516,527]
                    object: Identifier[516,523] name="console"
                    property: Identifier[524,527] name="log"
                  arguments[0]: Literal[528,533] value="set" raw="\"set\""
                  arguments[1]: MemberExpression[535,560]
                    object: CallExpression[535,553]
                      callee: MemberExpression[535,546]
                        object: Identifier[535,541] name="Object"
                        property: Identifier[542,546] name="keys"
                      arguments: Identifier[547,552] name="value"
                    property: Identifier[554,560] name="length"
        properties[1]: Property[568,723] method kind="init"
          key: Identifier[568,572] name="list"
          value: FunctionExpression[572,723]
            body: BlockStatement[575,723]
              body[0]: ExpressionStatement[579,595]
                expression: AssignmentExpression[579,594] operator="="
                  left: MemberExpression[579,589]
                    object: ThisExpression[579,583]
                    property: Identifier[584,589] name="items"
                  right: ObjectExpression[592,594]
              body[1]: ForInStatement[598,649]
                left: VariableDeclaration[603,612] kind="const"
                  declarations: VariableDeclarator[609,612]
                    id: Identifier[609,612] name="key"
                right: ObjectExpression[616,630]
                  properties: Property[618,628] kind="init"
                    key: Identifier[618,625] name="blocked"
                    value: Literal[627,628] value=1 raw="1"
                body: ExpressionStatement[632,649]
                  expression: CallExpression[632,648]
                    callee: MemberExpression[632,643]
                      object: Identifier[632,639] name="console"
                      property: Identifier[640,643] name="log"
                    arguments: Identifier[644,647] name="key"
              body[2]: ExpressionStatement[652,668]
                expression: AssignmentExpression[652,667] operator="="
                  left: MemberExpression[652,662]
                    object: ThisExpression[652,656]
                    property: Identifier[657,662] name="items"
                  right: ObjectExpression[665,667]
              body[3]: ForInStatement[671,720]
                left: VariableDeclaration[676,683] kind="var"
                  declarations: VariableDeclarator[680,683]
                    id: Identifier[680,683] name="key"
                right: ObjectExpression[687,701]
                  properties: Property[689,699] kind="init"
                    key: Identifier[689,696] name="allowed"
                    value: Literal[698,699] value=1 raw="1"
                body: ExpressionStatement[703,720]
                  expression: CallExpression[703,719]
                    callee: MemberExpression[703,714]
                      object: Identifier[703,710] name="console"
                      property: Identifier[711,714] name="log"
                    arguments: Identifier[715,718] name="key"
  body[5]: ExpressionStatement[727,743]
    expression: CallExpression[727,742]
      callee: MemberExpression[727,740]
        object: Identifier[727,735] name="receiver"
        property: Identifier[736,740] name="list"
```

## prints {"mode":"beautify"}: code

```
{
  var name = "name1";
  const source = { foo: 1 };
  name = "name2";
  for (var name in source) console.log(name);
  console.log(name);
}
{
  const source = { bar: 1 };
  name = "name3";
  for (name in source) console.log(name);
  console.log(name);
}
{
  let key = "outer";
  const source = { [key]: 1 };
  for (let key in source) console.log(key);
}
{
  const source = { first: 1 };
  let seen = "";
  seen = "before";
  for (let seen in source) console.log(seen);
  console.log(seen);
}
const receiver =
  {
    set items(value) {
      console.log("set", Object.keys(value).length);
    },
    list() {
      this.items = {};
      for (const key in { blocked: 1 }) console.log(key);
      this.items = {};
      for (var key in { allowed: 1 }) console.log(key);
    }
  };
receiver.list();
```

## prints {"mode":"minify"}: code

```
{var name="name1";const source={foo:1};name="name2";for(var name in source)console.log(name);console.log(name)}{const source={bar:1};name="name3";for(name in source)console.log(name);console.log(name)}{let key="outer";const source={[key]:1};for(let key in source)console.log(key)}{const source={first:1};let seen="";seen="before";for(let seen in source)console.log(seen);console.log(seen)}const receiver={set items(value){console.log("set",Object.keys(value).length)},list(){this.items={};for(const key in{blocked:1})console.log(key);this.items={};for(var key in{allowed:1})console.log(key)}};receiver.list();
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
var name=`name1`;for(var name in name=`name2`,{foo:1})console.log(name);console.log(name);for(name in name=`name3`,{bar:1})console.log(name);console.log(name);{let e={outer:1};for(let o in e)console.log(o)}{let e={first:1};for(let o in e)console.log(o);console.log(`before`)}const receiver={set items(e){console.log(`set`,Object.keys(e).length)},list(){this.items={};for(let e in{blocked:1})console.log(e);for(var e in this.items={},{allowed:1})console.log(e)}};receiver.list();
```

## prints {"mode":"copy"}: code

```
{
	var name = "name1";
	const source = { foo: 1 };
	name = "name2";
	for (var name in source) console.log(name);
	console.log(name);
}
{
	const source = { bar: 1 };
	name = "name3";
	for (name in source) console.log(name);
	console.log(name);
}
{
	let key = "outer";
	const source = { [key]: 1 };
	for (let key in source) console.log(key);
}
{
	const source = { first: 1 };
	let seen = "";
	seen = "before";
	for (let seen in source) console.log(seen);
	console.log(seen);
}
const receiver = {
	set items(value) {
		console.log("set", Object.keys(value).length);
	},
	list() {
		this.items = {};
		for (const key in { blocked: 1 }) console.log(key);
		this.items = {};
		for (var key in { allowed: 1 }) console.log(key);
	}
};
receiver.list();

```
