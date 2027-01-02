## tokenizes: tokens

```
comment[0,80|2,80|0,2]// comment[81,149|83,149|81,83]// const[150,155] name[156,159] =[160,161] [[162,163] ][163,164] ;[164,165] const[166,171] name[172,176] =[177,178] ([179,180] ...[180,183] name[183,189] )[189,190] =>[191,193] {[194,195] name[197,200] .[200,201] name[201,205] ([205,206] name[206,212] .[212,213] name[213,217] ([217,218] string[218,221|219,220]="+" )[221,222] )[222,223] ;[223,224] }[225,226] ;[226,227] export[228,234] function[235,243] name[244,250] ([250,251] name[251,254] )[254,255] {[256,257] var[259,262] name[263,270] ;[270,271] try[273,276] {[277,278] name[281,284] ([284,285] )[285,286] ;[286,287] }[289,290] catch[291,296] ([297,298] {[298,299] name[300,304] ,[304,305] name[306,313] =[314,315] string[316,322|317,321]="none" }[323,324] )[324,325] {[326,327] name[330,334] ([334,335] name[335,339] ,[339,340] name[341,348] )[348,349] ;[349,350] }[352,353] }[354,355] export[356,362] function[363,371] name[372,376] ([376,377] name[377,380] )[380,381] {[382,383] var[385,388] name[389,394] ;[394,395] try[397,400] {[401,402] name[405,408] ([408,409] )[409,410] ;[410,411] }[413,414] catch[415,420] ([421,422] {[422,423] name[424,429] ,[429,430] name[431,437] ,[437,438] name[439,444] }[445,446] )[446,447] {[448,449] name[452,456] ([456,457] name[457,462] ,[462,463] name[464,470] ,[470,471] name[472,477] )[477,478] ;[478,479] }[481,482] }[483,484] export[485,491] function[492,500] name[501,505] ([505,506] name[506,509] )[509,510] {[511,512] var[514,517] name[518,524] ;[524,525] try[527,530] {[531,532] name[535,538] ([538,539] )[539,540] ;[540,541] }[543,544] catch[545,550] ([551,552] {[552,553] name[554,559] ,[559,560] name[561,567] }[568,569] )[569,570] {[571,572] const[575,580] name[581,585] =[586,587] ([588,589] )[589,590] =>[591,593] name[594,599] ;[599,600] name[603,606] name[607,611] =[612,613] name[614,618] ([618,619] )[619,620] ;[620,621] name[624,628] ([628,629] name[629,633] ,[633,634] name[635,639] ([639,640] )[640,641] ,[641,642] name[643,648] ,[648,649] name[650,656] )[656,657] ;[657,658] }[660,661] }[662,663] name[664,670] ([670,671] ([671,672] )[672,673] =>[674,676] {[677,678] throw[680,685] {[686,687] name[688,692] :[692,693] num[694,695] }[696,697] ;[697,698] }[699,700] )[700,701] ;[701,702] name[703,709] ([709,710] ([710,711] )[711,712] =>[713,715] {[716,717] throw[719,724] {[725,726] name[727,731] :[731,732] num[733,734] ,[734,735] name[736,743] :[743,744] num[745,746] }[747,748] ;[748,749] }[750,751] )[751,752] ;[752,753] name[754,758] ([758,759] ([759,760] )[760,761] =>[762,764] {[765,766] throw[768,773] {[774,775] name[776,781] :[781,782] num[783,784] ,[784,785] name[786,792] :[792,793] num[794,795] ,[795,796] name[797,802] :[802,803] num[804,805] }[806,807] ;[807,808] }[809,810] )[810,811] ;[811,812] name[813,817] ([817,818] ([818,819] )[819,820] =>[821,823] {[824,825] throw[827,832] {[833,834] name[835,840] :[840,841] num[842,843] ,[843,844] name[845,851] :[851,852] num[853,854] }[855,856] ;[856,857] }[858,859] )[859,860] ;[860,861] name[862,869] .[869,870] name[870,873] ([873,874] name[874,877] .[877,878] name[878,882] ([882,883] )[883,884] )[884,885] ;[885,886] end=887
```

## parses: tree

```
Program[0,887] sourceType="module"
  body[0]: VariableDeclaration[150,165] kind="const"
    declarations: VariableDeclarator[156,164]
      id: Identifier[156,159] name="log"
      init: ArrayExpression[162,164]
  body[1]: VariableDeclaration[166,227] kind="const"
    declarations: VariableDeclarator[172,226]
      id: Identifier[172,176] name="note"
      init: ArrowFunctionExpression[179,226]
        params: RestElement[180,189]
          argument: Identifier[183,189] name="values"
        body: BlockStatement[194,226]
          body: ExpressionStatement[197,224]
            expression: CallExpression[197,223]
              callee: MemberExpression[197,205]
                object: Identifier[197,200] name="log"
                property: Identifier[201,205] name="push"
              arguments: CallExpression[206,222]
                callee: MemberExpression[206,217]
                  object: Identifier[206,212] name="values"
                  property: Identifier[213,217] name="join"
                arguments: Literal[218,221] value="+" raw="\"+\""
  body[2]: ExportNamedDeclaration[228,355]
    declaration: FunctionDeclaration[235,355]
      id: Identifier[244,250] name="second"
      params: Identifier[251,254] name="run"
      body: BlockStatement[256,355]
        body[0]: VariableDeclaration[259,271] kind="var"
          declarations: VariableDeclarator[263,270]
            id: Identifier[263,270] name="message"
        body[1]: TryStatement[273,353]
          block: BlockStatement[277,290]
            body: ExpressionStatement[281,287]
              expression: CallExpression[281,286]
                callee: Identifier[281,284] name="run"
          handler: CatchClause[291,353]
            param: ObjectPattern[298,324]
              properties[0]: Property[300,304] shorthand kind="init"
                key: Identifier[300,304] name="name"
                value: Identifier[300,304] name="name"
              properties[1]: Property[306,322] shorthand kind="init"
                key: Identifier[306,313] name="message"
                value: AssignmentPattern[306,322]
                  left: Identifier[306,313] name="message"
                  right: Literal[316,322] value="none" raw="\"none\""
            body: BlockStatement[326,353]
              body: ExpressionStatement[330,350]
                expression: CallExpression[330,349]
                  callee: Identifier[330,334] name="note"
                  arguments[0]: Identifier[335,339] name="name"
                  arguments[1]: Identifier[341,348] name="message"
  body[3]: ExportNamedDeclaration[356,484]
    declaration: FunctionDeclaration[363,484]
      id: Identifier[372,376] name="last"
      params: Identifier[377,380] name="run"
      body: BlockStatement[382,484]
        body[0]: VariableDeclaration[385,395] kind="var"
          declarations: VariableDeclarator[389,394]
            id: Identifier[389,394] name="third"
        body[1]: TryStatement[397,482]
          block: BlockStatement[401,414]
            body: ExpressionStatement[405,411]
              expression: CallExpression[405,410]
                callee: Identifier[405,408] name="run"
          handler: CatchClause[415,482]
            param: ObjectPattern[422,446]
              properties[0]: Property[424,429] shorthand kind="init"
                key: Identifier[424,429] name="first"
                value: Identifier[424,429] name="first"
              properties[1]: Property[431,437] shorthand kind="init"
                key: Identifier[431,437] name="second"
                value: Identifier[431,437] name="second"
              properties[2]: Property[439,444] shorthand kind="init"
                key: Identifier[439,444] name="third"
                value: Identifier[439,444] name="third"
            body: BlockStatement[448,482]
              body: ExpressionStatement[452,479]
                expression: CallExpression[452,478]
                  callee: Identifier[452,456] name="note"
                  arguments[0]: Identifier[457,462] name="first"
                  arguments[1]: Identifier[464,470] name="second"
                  arguments[2]: Identifier[472,477] name="third"
  body[4]: ExportNamedDeclaration[485,663]
    declaration: FunctionDeclaration[492,663]
      id: Identifier[501,505] name="body"
      params: Identifier[506,509] name="run"
      body: BlockStatement[511,663]
        body[0]: VariableDeclaration[514,525] kind="var"
          declarations: VariableDeclarator[518,524]
            id: Identifier[518,524] name="second"
        body[1]: TryStatement[527,661]
          block: BlockStatement[531,544]
            body: ExpressionStatement[535,541]
              expression: CallExpression[535,540]
                callee: Identifier[535,538] name="run"
          handler: CatchClause[545,661]
            param: ObjectPattern[552,569]
              properties[0]: Property[554,559] shorthand kind="init"
                key: Identifier[554,559] name="first"
                value: Identifier[554,559] name="first"
              properties[1]: Property[561,567] shorthand kind="init"
                key: Identifier[561,567] name="second"
                value: Identifier[561,567] name="second"
            body: BlockStatement[571,661]
              body[0]: VariableDeclaration[575,600] kind="const"
                declarations: VariableDeclarator[581,599]
                  id: Identifier[581,585] name="read"
                  init: ArrowFunctionExpression[588,599] expression
                    body: Identifier[594,599] name="first"
              body[1]: VariableDeclaration[603,621] kind="let"
                declarations: VariableDeclarator[607,620]
                  id: Identifier[607,611] name="held"
                  init: CallExpression[614,620]
                    callee: Identifier[614,618] name="read"
              body[2]: ExpressionStatement[624,658]
                expression: CallExpression[624,657]
                  callee: Identifier[624,628] name="note"
                  arguments[0]: Identifier[629,633] name="held"
                  arguments[1]: CallExpression[635,641]
                    callee: Identifier[635,639] name="read"
                  arguments[2]: Identifier[643,648] name="first"
                  arguments[3]: Identifier[650,656] name="second"
  body[5]: ExpressionStatement[664,702]
    expression: CallExpression[664,701]
      callee: Identifier[664,670] name="second"
      arguments: ArrowFunctionExpression[671,700]
        body: BlockStatement[677,700]
          body: ThrowStatement[680,698]
            argument: ObjectExpression[686,697]
              properties: Property[688,695] kind="init"
                key: Identifier[688,692] name="name"
                value: Literal[694,695] value=1 raw="1"
  body[6]: ExpressionStatement[703,753]
    expression: CallExpression[703,752]
      callee: Identifier[703,709] name="second"
      arguments: ArrowFunctionExpression[710,751]
        body: BlockStatement[716,751]
          body: ThrowStatement[719,749]
            argument: ObjectExpression[725,748]
              properties[0]: Property[727,734] kind="init"
                key: Identifier[727,731] name="name"
                value: Literal[733,734] value=1 raw="1"
              properties[1]: Property[736,746] kind="init"
                key: Identifier[736,743] name="message"
                value: Literal[745,746] value=2 raw="2"
  body[7]: ExpressionStatement[754,812]
    expression: CallExpression[754,811]
      callee: Identifier[754,758] name="last"
      arguments: ArrowFunctionExpression[759,810]
        body: BlockStatement[765,810]
          body: ThrowStatement[768,808]
            argument: ObjectExpression[774,807]
              properties[0]: Property[776,784] kind="init"
                key: Identifier[776,781] name="first"
                value: Literal[783,784] value=3 raw="3"
              properties[1]: Property[786,795] kind="init"
                key: Identifier[786,792] name="second"
                value: Literal[794,795] value=4 raw="4"
              properties[2]: Property[797,805] kind="init"
                key: Identifier[797,802] name="third"
                value: Literal[804,805] value=5 raw="5"
  body[8]: ExpressionStatement[813,861]
    expression: CallExpression[813,860]
      callee: Identifier[813,817] name="body"
      arguments: ArrowFunctionExpression[818,859]
        body: BlockStatement[824,859]
          body: ThrowStatement[827,857]
            argument: ObjectExpression[833,856]
              properties[0]: Property[835,843] kind="init"
                key: Identifier[835,840] name="first"
                value: Literal[842,843] value=6 raw="6"
              properties[1]: Property[845,854] kind="init"
                key: Identifier[845,851] name="second"
                value: Literal[853,854] value=7 raw="7"
  body[9]: ExpressionStatement[862,886]
    expression: CallExpression[862,885]
      callee: MemberExpression[862,873]
        object: Identifier[862,869] name="console"
        property: Identifier[870,873] name="log"
      arguments: CallExpression[874,884]
        callee: MemberExpression[874,882]
          object: Identifier[874,877] name="log"
          property: Identifier[878,882] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const note = (...values) => {
  log.push(values.join("+"));
};
export function second(run) {
  var message;
  try {
    run();
  } catch ({ name, message = "none" }) {
    note(name, message);
  }
}
export function last(run) {
  var third;
  try {
    run();
  } catch ({ first, second, third }) {
    note(first, second, third);
  }
}
export function body(run) {
  var second;
  try {
    run();
  } catch ({ first, second }) {
    const read = () => first;
    let held = read();
    note(held, read(), first, second);
  }
}
second(() => {
  throw { name: 1 };
});
second(() => {
  throw { name: 1, message: 2 };
});
last(() => {
  throw { first: 3, second: 4, third: 5 };
});
body(() => {
  throw { first: 6, second: 7 };
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const note=(...values)=>{log.push(values.join("+"))};export function second(run){var message;try{run()}catch({name,message="none"}){note(name,message)}}export function last(run){var third;try{run()}catch({first,second,third}){note(first,second,third)}}export function body(run){var second;try{run()}catch({first,second}){const read=()=>first;let held=read();note(held,read(),first,second)}}second(()=>{throw{name:1}});second(()=>{throw{name:1,message:2}});last(()=>{throw{first:3,second:4,third:5}});body(()=>{throw{first:6,second:7}});console.log(log.join());
```

## prints {"mode":"minify","sourceType":"module","module":true,"toplevel":true,"compress":{"passes":2},"mangle":true}: code

```
let e=[],n=(...n)=>{e.push(n.join("+"))};export function second(e){try{e()}catch({name:e,message:o="none"}){n(e,o)}}export function last(e){try{e()}catch({first:e,second:o,third:t}){n(e,o,t)}}export function body(e){try{e()}catch({first:e,second:o}){let t=e;n(t,e,e,o)}}second(()=>{throw{name:1}}),second(()=>{throw{name:1,message:2}}),last(()=>{throw{first:3,second:4,third:5}}),body(()=>{throw{first:6,second:7}}),console.log(e.join());
```

## prints {"mode":"minify","sourceType":"module","module":true,"toplevel":true,"compress":{"passes":2},"mangle":{"keepFnames":true}}: code

```
let e=[],note=(...n)=>{e.push(n.join("+"))};export function second(e){try{e()}catch({name:e,message:n="none"}){note(e,n)}}export function last(e){try{e()}catch({first:e,second:n,third:o}){note(e,n,o)}}export function body(e){try{e()}catch({first:e,second:n}){let o=e;note(o,e,e,n)}}second(()=>{throw{name:1}}),second(()=>{throw{name:1,message:2}}),last(()=>{throw{first:3,second:4,third:5}}),body(()=>{throw{first:6,second:7}}),console.log(e.join());
```

## prints {"mode":"copy"}: code

```
// A catch pattern's name a dropped `var` redeclares is counted in the function,
// apart from the names the pattern and the catch body already took.
const log = [];
const note = (...values) => {
	log.push(values.join("+"));
};
export function second(run) {
	var message;
	try {
		run();
	} catch ({ name, message = "none" }) {
		note(name, message);
	}
}
export function last(run) {
	var third;
	try {
		run();
	} catch ({ first, second, third }) {
		note(first, second, third);
	}
}
export function body(run) {
	var second;
	try {
		run();
	} catch ({ first, second }) {
		const read = () => first;
		let held = read();
		note(held, read(), first, second);
	}
}
second(() => {
	throw { name: 1 };
});
second(() => {
	throw { name: 1, message: 2 };
});
last(() => {
	throw { first: 3, second: 4, third: 5 };
});
body(() => {
	throw { first: 6, second: 7 };
});
console.log(log.join());

```
