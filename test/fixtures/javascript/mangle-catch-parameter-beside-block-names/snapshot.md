## tokenizes: tokens

```
comment[0,79|2,79|0,2]// comment[80,159|82,159|80,82]// comment[160,204|162,204|160,162]// const[205,210] name[211,214] =[215,216] [[217,218] ][218,219] ;[219,220] const[221,226] name[227,231] =[232,233] ([234,235] ...[235,238] name[238,244] )[244,245] =>[246,248] {[249,250] name[252,255] .[255,256] name[256,260] ([260,261] name[261,267] .[267,268] name[268,272] ([272,273] string[273,276|274,275]="+" )[276,277] )[277,278] ;[278,279] }[280,281] ;[281,282] function[283,291] name[292,298] ([298,299] )[299,300] {[301,302] try[304,307] {[308,309] throw[312,317] num[318,319] ;[319,320] }[322,323] catch[324,329] ([330,331] name[331,335] )[335,336] {[337,338] {[341,342] function[346,354] name[355,359] ([359,360] )[360,361] {[362,363] return[368,374] num[375,376] ;[376,377] }[381,382] name[386,390] ([390,391] typeof[391,397] name[398,402] ,[402,403] name[404,408] ([408,409] )[409,410] ,[410,411] name[412,416] ([416,417] )[417,418] )[418,419] ;[419,420] }[423,424] name[427,431] ([431,432] name[432,436] )[436,437] ;[437,438] }[440,441] }[442,443] function[444,452] name[453,460] ([460,461] )[461,462] {[463,464] try[466,469] {[470,471] throw[474,479] {[480,481] name[482,486] :[486,487] num[488,489] }[490,491] ;[491,492] }[494,495] catch[496,501] ([502,503] {[503,504] name[505,509] }[510,511] )[511,512] {[513,514] const[517,522] {[523,524] name[525,530] ,[530,531] ...[532,535] name[535,541] }[542,543] =[544,545] {[546,547] name[548,553] :[553,554] num[555,556] ,[556,557] name[558,564] :[564,565] num[566,567] }[568,569] ;[569,570] for[573,576] ([577,578] var[578,581] name[582,585] in[586,588] name[589,595] )[595,596] name[597,601] ([601,602] name[602,605] ,[605,606] name[607,611] )[611,612] ;[612,613] }[615,616] var[618,621] name[622,626] ;[626,627] }[628,629] function[630,638] name[639,646] ([646,647] )[647,648] {[649,650] try[652,655] {[656,657] throw[660,665] {[666,667] name[668,672] :[672,673] num[674,675] }[676,677] ;[677,678] }[680,681] catch[682,687] ([688,689] {[689,690] name[691,695] }[696,697] )[697,698] {[699,700] const[703,708] name[709,713] =[714,715] ([716,717] )[717,718] =>[719,721] name[722,726] ;[726,727] name[730,733] name[734,738] =[739,740] name[741,745] ([745,746] )[746,747] ;[747,748] name[751,755] ([755,756] name[756,760] ,[760,761] name[762,766] ([766,767] )[767,768] ,[768,769] name[770,774] )[774,775] ;[775,776] }[778,779] var[781,784] name[785,789] ;[789,790] }[791,792] name[793,799] ([799,800] )[800,801] ;[801,802] name[803,810] ([810,811] )[811,812] ;[812,813] name[814,821] ([821,822] )[822,823] ;[823,824] name[825,832] .[832,833] name[833,836] ([836,837] name[837,840] .[840,841] name[841,845] ([845,846] )[846,847] )[847,848] ;[848,849] end=850
```

## parses: tree

```
Program[0,850] sourceType="module"
  body[0]: VariableDeclaration[205,220] kind="const"
    declarations: VariableDeclarator[211,219]
      id: Identifier[211,214] name="log"
      init: ArrayExpression[217,219]
  body[1]: VariableDeclaration[221,282] kind="const"
    declarations: VariableDeclarator[227,281]
      id: Identifier[227,231] name="note"
      init: ArrowFunctionExpression[234,281]
        params: RestElement[235,244]
          argument: Identifier[238,244] name="values"
        body: BlockStatement[249,281]
          body: ExpressionStatement[252,279]
            expression: CallExpression[252,278]
              callee: MemberExpression[252,260]
                object: Identifier[252,255] name="log"
                property: Identifier[256,260] name="push"
              arguments: CallExpression[261,277]
                callee: MemberExpression[261,272]
                  object: Identifier[261,267] name="values"
                  property: Identifier[268,272] name="join"
                arguments: Literal[273,276] value="+" raw="\"+\""
  body[2]: FunctionDeclaration[283,443]
    id: Identifier[292,298] name="called"
    body: BlockStatement[301,443]
      body: TryStatement[304,441]
        block: BlockStatement[308,323]
          body: ThrowStatement[312,320]
            argument: Literal[318,319] value=1 raw="1"
        handler: CatchClause[324,441]
          param: Identifier[331,335] name="item"
          body: BlockStatement[337,441]
            body[0]: BlockStatement[341,424]
              body[0]: FunctionDeclaration[346,382]
                id: Identifier[355,359] name="item"
                body: BlockStatement[362,382]
                  body: ReturnStatement[368,377]
                    argument: Literal[375,376] value=2 raw="2"
              body[1]: ExpressionStatement[386,420]
                expression: CallExpression[386,419]
                  callee: Identifier[386,390] name="note"
                  arguments[0]: UnaryExpression[391,402] prefix operator="typeof"
                    argument: Identifier[398,402] name="item"
                  arguments[1]: CallExpression[404,410]
                    callee: Identifier[404,408] name="item"
                  arguments[2]: CallExpression[412,418]
                    callee: Identifier[412,416] name="item"
            body[1]: ExpressionStatement[427,438]
              expression: CallExpression[427,437]
                callee: Identifier[427,431] name="note"
                arguments: Identifier[432,436] name="item"
  body[3]: FunctionDeclaration[444,629]
    id: Identifier[453,460] name="pattern"
    body: BlockStatement[463,629]
      body[0]: TryStatement[466,616]
        block: BlockStatement[470,495]
          body: ThrowStatement[474,492]
            argument: ObjectExpression[480,491]
              properties: Property[482,489] kind="init"
                key: Identifier[482,486] name="item"
                value: Literal[488,489] value=3 raw="3"
        handler: CatchClause[496,616]
          param: ObjectPattern[503,511]
            properties: Property[505,509] shorthand kind="init"
              key: Identifier[505,509] name="item"
              value: Identifier[505,509] name="item"
          body: BlockStatement[513,616]
            body[0]: VariableDeclaration[517,570] kind="const"
              declarations: VariableDeclarator[523,569]
                id: ObjectPattern[523,543]
                  properties[0]: Property[525,530] shorthand kind="init"
                    key: Identifier[525,530] name="first"
                    value: Identifier[525,530] name="first"
                  properties[1]: RestElement[532,541]
                    argument: Identifier[535,541] name="others"
                init: ObjectExpression[546,569]
                  properties[0]: Property[548,556] kind="init"
                    key: Identifier[548,553] name="first"
                    value: Literal[555,556] value=4 raw="4"
                  properties[1]: Property[558,567] kind="init"
                    key: Identifier[558,564] name="second"
                    value: Literal[566,567] value=5 raw="5"
            body[1]: ForInStatement[573,613]
              left: VariableDeclaration[578,585] kind="var"
                declarations: VariableDeclarator[582,585]
                  id: Identifier[582,585] name="key"
              right: Identifier[589,595] name="others"
              body: ExpressionStatement[597,613]
                expression: CallExpression[597,612]
                  callee: Identifier[597,601] name="note"
                  arguments[0]: Identifier[602,605] name="key"
                  arguments[1]: Identifier[607,611] name="item"
      body[1]: VariableDeclaration[618,627] kind="var"
        declarations: VariableDeclarator[622,626]
          id: Identifier[622,626] name="item"
  body[4]: FunctionDeclaration[630,792]
    id: Identifier[639,646] name="closure"
    body: BlockStatement[649,792]
      body[0]: TryStatement[652,779]
        block: BlockStatement[656,681]
          body: ThrowStatement[660,678]
            argument: ObjectExpression[666,677]
              properties: Property[668,675] kind="init"
                key: Identifier[668,672] name="item"
                value: Literal[674,675] value=6 raw="6"
        handler: CatchClause[682,779]
          param: ObjectPattern[689,697]
            properties: Property[691,695] shorthand kind="init"
              key: Identifier[691,695] name="item"
              value: Identifier[691,695] name="item"
          body: BlockStatement[699,779]
            body[0]: VariableDeclaration[703,727] kind="const"
              declarations: VariableDeclarator[709,726]
                id: Identifier[709,713] name="read"
                init: ArrowFunctionExpression[716,726] expression
                  body: Identifier[722,726] name="item"
            body[1]: VariableDeclaration[730,748] kind="let"
              declarations: VariableDeclarator[734,747]
                id: Identifier[734,738] name="held"
                init: CallExpression[741,747]
                  callee: Identifier[741,745] name="read"
            body[2]: ExpressionStatement[751,776]
              expression: CallExpression[751,775]
                callee: Identifier[751,755] name="note"
                arguments[0]: Identifier[756,760] name="held"
                arguments[1]: CallExpression[762,768]
                  callee: Identifier[762,766] name="read"
                arguments[2]: Identifier[770,774] name="item"
      body[1]: VariableDeclaration[781,790] kind="var"
        declarations: VariableDeclarator[785,789]
          id: Identifier[785,789] name="item"
  body[5]: ExpressionStatement[793,802]
    expression: CallExpression[793,801]
      callee: Identifier[793,799] name="called"
  body[6]: ExpressionStatement[803,813]
    expression: CallExpression[803,812]
      callee: Identifier[803,810] name="pattern"
  body[7]: ExpressionStatement[814,824]
    expression: CallExpression[814,823]
      callee: Identifier[814,821] name="closure"
  body[8]: ExpressionStatement[825,849]
    expression: CallExpression[825,848]
      callee: MemberExpression[825,836]
        object: Identifier[825,832] name="console"
        property: Identifier[833,836] name="log"
      arguments: CallExpression[837,847]
        callee: MemberExpression[837,845]
          object: Identifier[837,840] name="log"
          property: Identifier[841,845] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const note = (...values) => {
  log.push(values.join("+"));
};
function called() {
  try {
    throw 1;
  } catch (item) {
    {
      function item() {
        return 2;
      }
      note(typeof item, item(), item());
    }
    note(item);
  }
}
function pattern() {
  try {
    throw { item: 3 };
  } catch ({ item }) {
    const { first, ...others } = { first: 4, second: 5 };
    for (var key in others) note(key, item);
  }
  var item;
}
function closure() {
  try {
    throw { item: 6 };
  } catch ({ item }) {
    const read = () => item;
    let held = read();
    note(held, read(), item);
  }
  var item;
}
called();
pattern();
closure();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const note=(...values)=>{log.push(values.join("+"))};function called(){try{throw 1}catch(item){{function item(){return 2}note(typeof item,item(),item())}note(item)}}function pattern(){try{throw{item:3}}catch({item}){const{first,...others}={first:4,second:5};for(var key in others)note(key,item)}var item}function closure(){try{throw{item:6}}catch({item}){const read=()=>item;let held=read();note(held,read(),item)}var item}called();pattern();closure();console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{}}: code

```
const log=[],note=(...t)=>{log.push(t.join("+"))};function called(){try{throw 1}catch(t){{function t(){return 2}note(typeof t,t(),t())}note(t)}}function pattern(){try{throw{item:3}}catch({item:e}){let{first:o,...n}={first:4,second:5};for(var t in n)note(t,e)}}function closure(){try{throw{item:6}}catch({item:t}){let e=()=>t,o=e();note(o,e(),t)}}called(),pattern(),closure(),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
const log=[],note=(...values)=>{log.push(values.join("+"))};function called(){try{throw 1}catch(item){{function item(){return 2}note(typeof item,item(),item())}note(item)}}function pattern(){try{throw{item:3}}catch({item}){let{first,...others}={first:4,second:5};for(var key in others)note(key,item)}}function closure(){try{throw{item:6}}catch({item}){let read=()=>item,held=read();note(held,read(),item)}}called(),pattern(),closure(),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{}}: code

```
const log=[];const note=(...t)=>{log.push(t.join("+"))};function called(){try{throw 1}catch(t){{function t(){return 2}note(typeof t,t(),t())}note(t)}}function pattern(){try{throw{item:3}}catch({item:e}){const{first:o,...n}={first:4,second:5};for(var t in n)note(t,e)}var e}function closure(){try{throw{item:6}}catch({item:t}){const e=()=>t;let o=e();note(o,e(),t)}var t}called();pattern();closure();console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
let t=[],e=(...e)=>{t.push(e.join("+"))};!function(){try{throw 1}catch(t){{function t(){return 2}e(typeof t,t(),t())}e(t)}}();try{throw{item:3}}catch({item:n}){let{first,...t}={first:4,second:5};for(var o in t)e(o,n)}try{throw{item:6}}catch({item:t}){let o=()=>t,n=o();e(n,o(),t)}console.log(t.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{"keepFnames":true}}: code

```
const log=[],note=(...t)=>{log.push(t.join("+"))};function called(){try{throw 1}catch(item){{function item(){return 2}note(typeof item,item(),item())}note(item)}}function pattern(){try{throw{item:3}}catch({item:e}){let{first:o,...n}={first:4,second:5};for(var t in n)note(t,e)}}function closure(){try{throw{item:6}}catch({item:t}){let read=()=>t,e=read();note(e,read(),t)}}called(),pattern(),closure(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A block's function is what reads in the block name, though a catch parameter
// spells it too; and a parameter a dropped `var` redeclares keeps its new name
// apart from those the catch body declares.
const log = [];
const note = (...values) => {
	log.push(values.join("+"));
};
function called() {
	try {
		throw 1;
	} catch (item) {
		{
			function item() {
				return 2;
			}
			note(typeof item, item(), item());
		}
		note(item);
	}
}
function pattern() {
	try {
		throw { item: 3 };
	} catch ({ item }) {
		const { first, ...others } = { first: 4, second: 5 };
		for (var key in others) note(key, item);
	}
	var item;
}
function closure() {
	try {
		throw { item: 6 };
	} catch ({ item }) {
		const read = () => item;
		let held = read();
		note(held, read(), item);
	}
	var item;
}
called();
pattern();
closure();
console.log(log.join());

```
