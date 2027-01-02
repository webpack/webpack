## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] const[16,21] name[22,29] =[30,31] ([32,33] name[33,37] ,[37,38] name[39,42] )[42,43] =>[44,46] {[47,48] try[50,53] {[54,55] name[58,61] ([61,62] )[62,63] ;[63,64] name[67,70] .[70,71] name[71,75] ([75,76] name[76,80] )[80,81] ;[81,82] }[84,85] catch[86,91] ([92,93] name[93,98] )[98,99] {[100,101] name[104,107] .[107,108] name[108,112] ([112,113] `[113,114] template[114,114] ${[114,116] name[116,120] }[120,121] template[121,122] ${[122,124] name[124,129] .[129,130] name[130,134] }[134,135] template[135,135] `[135,136] )[136,137] ;[137,138] }[140,141] }[142,143] ;[143,144] name[145,152] ([152,153] string[153,162|154,161]="extends" ,[162,163] ([164,165] )[165,166] =>[167,169] {[170,171] class[173,178] name[179,185] extends[186,193] name[194,203] {[204,205] }[205,206] }[207,208] )[208,209] ;[209,210] name[211,218] ([218,219] string[219,231|220,230]="expression" ,[231,232] ([233,234] )[234,235] =>[236,238] {[239,240] ([242,243] class[243,248] extends[249,256] regexp[257,260|258,259]=/a/ {[261,262] }[262,263] )[263,264] ;[264,265] }[266,267] )[267,268] ;[268,269] name[270,277] ([277,278] string[278,285|279,284]="arrow" ,[285,286] ([287,288] )[288,289] =>[290,292] {[293,294] class[296,301] name[302,308] extends[309,316] ([317,318] ([318,319] )[319,320] =>[321,323] {[324,325] }[325,326] )[326,327] {[328,329] }[329,330] }[331,332] )[332,333] ;[333,334] name[335,342] ([342,343] string[343,354|344,353]="dead zone" ,[354,355] ([356,357] )[357,358] =>[359,361] {[362,363] name[365,370] ;[370,371] name[373,376] name[377,382] =[383,384] num[385,386] ;[386,387] }[388,389] )[389,390] ;[390,391] name[392,399] ([399,400] string[400,416|401,415]="dead zone read" ,[416,417] ([418,419] )[419,420] =>[421,423] {[424,425] name[427,430] .[430,431] name[431,435] ([435,436] name[436,441] )[441,442] ;[442,443] name[445,448] name[449,454] =[455,456] num[457,458] ;[458,459] }[460,461] )[461,462] ;[462,463] name[464,471] ([471,472] string[472,488|473,487]="dead zone kept" ,[488,489] ([490,491] )[491,492] =>[493,495] {[496,497] const[499,504] name[505,509] =[510,511] name[512,517] ;[517,518] name[520,523] name[524,529] =[530,531] num[532,533] ;[533,534] name[536,539] .[539,540] name[540,544] ([544,545] name[545,549] ,[549,550] name[551,556] )[556,557] ;[557,558] }[559,560] )[560,561] ;[561,562] const[563,568] name[569,576] =[577,578] ([579,580] name[580,585] )[585,586] =>[587,589] [[590,591] name[591,596] *[597,598] num[599,600] ,[600,601] num[602,603] *[604,605] name[606,611] ,[611,612] name[613,618] /[619,620] num[621,622] ,[622,623] name[624,629] +/-[630,631] num[632,633] ][633,634] .[634,635] name[635,639] ([639,640] )[640,641] ;[641,642] name[643,650] ([650,651] string[651,659|652,658]="number" ,[659,660] ([661,662] )[662,663] =>[664,666] {[667,668] name[670,673] .[673,674] name[674,678] ([678,679] name[679,686] ([686,687] string[687,690|688,689]="2" )[690,691] ,[691,692] name[693,700] ([700,701] +/-[701,702] num[702,703] )[703,704] ,[704,705] num[706,707] /[708,709] ([710,711] name[711,714] .[714,715] name[715,721] *[722,723] num[724,725] +/-[726,727] num[728,729] )[729,730] )[730,731] ;[731,732] }[733,734] )[734,735] ;[735,736] name[737,744] ([744,745] string[745,753|746,752]="bigint" ,[753,754] ([755,756] )[756,757] =>[758,760] {[761,762] name[764,771] ([771,772] name[772,778] ([778,779] num[779,780] )[780,781] )[781,782] ;[782,783] }[784,785] )[785,786] ;[786,787] name[788,795] ([795,796] string[796,804|797,803]="choice" ,[804,805] ([806,807] )[807,808] =>[809,811] {[812,813] name[815,818] .[818,819] name[819,825] ?[826,827] name[828,831] ==/!=/===/!==[832,834] num[835,836] :[837,838] name[839,842] ==/!=/===/!==[843,845] num[846,847] ;[847,848] }[849,850] )[850,851] ;[851,852] name[853,860] .[860,861] name[861,864] ([864,865] name[865,868] .[868,869] name[869,873] ([873,874] )[874,875] )[875,876] ;[876,877] end=878
```

## parses: tree

```
Program[0,878] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,144] kind="const"
    declarations: VariableDeclarator[22,143]
      id: Identifier[22,29] name="attempt"
      init: ArrowFunctionExpression[32,143]
        params[0]: Identifier[33,37] name="name"
        params[1]: Identifier[39,42] name="run"
        body: BlockStatement[47,143]
          body: TryStatement[50,141]
            block: BlockStatement[54,85]
              body[0]: ExpressionStatement[58,64]
                expression: CallExpression[58,63]
                  callee: Identifier[58,61] name="run"
              body[1]: ExpressionStatement[67,82]
                expression: CallExpression[67,81]
                  callee: MemberExpression[67,75]
                    object: Identifier[67,70] name="log"
                    property: Identifier[71,75] name="push"
                  arguments: Identifier[76,80] name="name"
            handler: CatchClause[86,141]
              param: Identifier[93,98] name="error"
              body: BlockStatement[100,141]
                body: ExpressionStatement[104,138]
                  expression: CallExpression[104,137]
                    callee: MemberExpression[104,112]
                      object: Identifier[104,107] name="log"
                      property: Identifier[108,112] name="push"
                    arguments: TemplateLiteral[113,136]
                      quasis[0]: TemplateElement[114,114] value={"raw":"","cooked":""}
                      quasis[1]: TemplateElement[121,122] value={"raw":":","cooked":":"}
                      quasis[2]: TemplateElement[135,135] value={"raw":"","cooked":""} tail
                      expressions[0]: Identifier[116,120] name="name"
                      expressions[1]: MemberExpression[124,134]
                        object: Identifier[124,129] name="error"
                        property: Identifier[130,134] name="name"
  body[2]: ExpressionStatement[145,210]
    expression: CallExpression[145,209]
      callee: Identifier[145,152] name="attempt"
      arguments[0]: Literal[153,162] value="extends" raw="\"extends\""
      arguments[1]: ArrowFunctionExpression[164,208]
        body: BlockStatement[170,208]
          body: ClassDeclaration[173,206]
            id: Identifier[179,185] name="Unread"
            superClass: Identifier[194,203] name="undefined"
            body: ClassBody[204,206]
  body[3]: ExpressionStatement[211,269]
    expression: CallExpression[211,268]
      callee: Identifier[211,218] name="attempt"
      arguments[0]: Literal[219,231] value="expression" raw="\"expression\""
      arguments[1]: ArrowFunctionExpression[233,267]
        body: BlockStatement[239,267]
          body: ExpressionStatement[242,265]
            expression: ClassExpression[243,263]
              superClass: Literal[257,260] raw="/a/"
              body: ClassBody[261,263]
  body[4]: ExpressionStatement[270,334]
    expression: CallExpression[270,333]
      callee: Identifier[270,277] name="attempt"
      arguments[0]: Literal[278,285] value="arrow" raw="\"arrow\""
      arguments[1]: ArrowFunctionExpression[287,332]
        body: BlockStatement[293,332]
          body: ClassDeclaration[296,330]
            id: Identifier[302,308] name="Unread"
            superClass: ArrowFunctionExpression[318,326]
              body: BlockStatement[324,326]
            body: ClassBody[328,330]
  body[5]: ExpressionStatement[335,391]
    expression: CallExpression[335,390]
      callee: Identifier[335,342] name="attempt"
      arguments[0]: Literal[343,354] value="dead zone" raw="\"dead zone\""
      arguments[1]: ArrowFunctionExpression[356,389]
        body: BlockStatement[362,389]
          body[0]: ExpressionStatement[365,371]
            expression: Identifier[365,370] name="value"
          body[1]: VariableDeclaration[373,387] kind="let"
            declarations: VariableDeclarator[377,386]
              id: Identifier[377,382] name="value"
              init: Literal[385,386] value=1 raw="1"
  body[6]: ExpressionStatement[392,463]
    expression: CallExpression[392,462]
      callee: Identifier[392,399] name="attempt"
      arguments[0]: Literal[400,416] value="dead zone read" raw="\"dead zone read\""
      arguments[1]: ArrowFunctionExpression[418,461]
        body: BlockStatement[424,461]
          body[0]: ExpressionStatement[427,443]
            expression: CallExpression[427,442]
              callee: MemberExpression[427,435]
                object: Identifier[427,430] name="log"
                property: Identifier[431,435] name="push"
              arguments: Identifier[436,441] name="value"
          body[1]: VariableDeclaration[445,459] kind="let"
            declarations: VariableDeclarator[449,458]
              id: Identifier[449,454] name="value"
              init: Literal[457,458] value=1 raw="1"
  body[7]: ExpressionStatement[464,562]
    expression: CallExpression[464,561]
      callee: Identifier[464,471] name="attempt"
      arguments[0]: Literal[472,488] value="dead zone kept" raw="\"dead zone kept\""
      arguments[1]: ArrowFunctionExpression[490,560]
        body: BlockStatement[496,560]
          body[0]: VariableDeclaration[499,518] kind="const"
            declarations: VariableDeclarator[505,517]
              id: Identifier[505,509] name="kept"
              init: Identifier[512,517] name="value"
          body[1]: VariableDeclaration[520,534] kind="let"
            declarations: VariableDeclarator[524,533]
              id: Identifier[524,529] name="value"
              init: Literal[532,533] value=1 raw="1"
          body[2]: ExpressionStatement[536,558]
            expression: CallExpression[536,557]
              callee: MemberExpression[536,544]
                object: Identifier[536,539] name="log"
                property: Identifier[540,544] name="push"
              arguments[0]: Identifier[545,549] name="kept"
              arguments[1]: Identifier[551,556] name="value"
  body[8]: VariableDeclaration[563,642] kind="const"
    declarations: VariableDeclarator[569,641]
      id: Identifier[569,576] name="convert"
      init: ArrowFunctionExpression[579,641] expression
        params: Identifier[580,585] name="value"
        body: CallExpression[590,641]
          callee: MemberExpression[590,639]
            object: ArrayExpression[590,634]
              elements[0]: BinaryExpression[591,600] operator="*"
                left: Identifier[591,596] name="value"
                right: Literal[599,600] value=1 raw="1"
              elements[1]: BinaryExpression[602,611] operator="*"
                left: Literal[602,603] value=1 raw="1"
                right: Identifier[606,611] name="value"
              elements[2]: BinaryExpression[613,622] operator="/"
                left: Identifier[613,618] name="value"
                right: Literal[621,622] value=1 raw="1"
              elements[3]: BinaryExpression[624,633] operator="-"
                left: Identifier[624,629] name="value"
                right: Literal[632,633] value=0 raw="0"
            property: Identifier[635,639] name="join"
  body[9]: ExpressionStatement[643,736]
    expression: CallExpression[643,735]
      callee: Identifier[643,650] name="attempt"
      arguments[0]: Literal[651,659] value="number" raw="\"number\""
      arguments[1]: ArrowFunctionExpression[661,734]
        body: BlockStatement[667,734]
          body: ExpressionStatement[670,732]
            expression: CallExpression[670,731]
              callee: MemberExpression[670,678]
                object: Identifier[670,673] name="log"
                property: Identifier[674,678] name="push"
              arguments[0]: CallExpression[679,691]
                callee: Identifier[679,686] name="convert"
                arguments: Literal[687,690] value="2" raw="\"2\""
              arguments[1]: CallExpression[693,704]
                callee: Identifier[693,700] name="convert"
                arguments: UnaryExpression[701,703] prefix operator="-"
                  argument: Literal[702,703] value=0 raw="0"
              arguments[2]: BinaryExpression[706,730] operator="/"
                left: Literal[706,707] value=1 raw="1"
                right: BinaryExpression[711,729] operator="-"
                  left: BinaryExpression[711,725] operator="*"
                    left: MemberExpression[711,721]
                      object: Identifier[711,714] name="log"
                      property: Identifier[715,721] name="length"
                    right: Literal[724,725] value=0 raw="0"
                  right: Literal[728,729] value=0 raw="0"
  body[10]: ExpressionStatement[737,787]
    expression: CallExpression[737,786]
      callee: Identifier[737,744] name="attempt"
      arguments[0]: Literal[745,753] value="bigint" raw="\"bigint\""
      arguments[1]: ArrowFunctionExpression[755,785]
        body: BlockStatement[761,785]
          body: ExpressionStatement[764,783]
            expression: CallExpression[764,782]
              callee: Identifier[764,771] name="convert"
              arguments: CallExpression[772,781]
                callee: Identifier[772,778] name="BigInt"
                arguments: Literal[779,780] value=1 raw="1"
  body[11]: ExpressionStatement[788,852]
    expression: CallExpression[788,851]
      callee: Identifier[788,795] name="attempt"
      arguments[0]: Literal[796,804] value="choice" raw="\"choice\""
      arguments[1]: ArrowFunctionExpression[806,850]
        body: BlockStatement[812,850]
          body: ExpressionStatement[815,848]
            expression: ConditionalExpression[815,847]
              test: MemberExpression[815,825]
                object: Identifier[815,818] name="log"
                property: Identifier[819,825] name="length"
              consequent: BinaryExpression[828,836] operator="=="
                left: Identifier[828,831] name="log"
                right: Literal[835,836] value=1 raw="1"
              alternate: BinaryExpression[839,847] operator="!="
                left: Identifier[839,842] name="log"
                right: Literal[846,847] value=1 raw="1"
  body[12]: ExpressionStatement[853,877]
    expression: CallExpression[853,876]
      callee: MemberExpression[853,864]
        object: Identifier[853,860] name="console"
        property: Identifier[861,864] name="log"
      arguments: CallExpression[865,875]
        callee: MemberExpression[865,873]
          object: Identifier[865,868] name="log"
          property: Identifier[869,873] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const attempt = (name, run) => {
  try {
    run();
    log.push(name);
  } catch (error) {
    log.push(`${name}:${error.name}`);
  }
};
attempt("extends", () => {
  class Unread extends undefined {}
});
attempt("expression", () => {
  (class extends(/a/){});
});
attempt("arrow", () => {
  class Unread extends(() => {}){}
});
attempt("dead zone", () => {
  value;
  let value = 1;
});
attempt("dead zone read", () => {
  log.push(value);
  let value = 1;
});
attempt("dead zone kept", () => {
  const kept = value;
  let value = 1;
  log.push(kept, value);
});
const convert = (value) => [value * 1, 1 * value, value / 1, value - 0].join();
attempt("number", () => {
  log.push(convert("2"), convert(-0), 1 / (log.length * 0 - 0));
});
attempt("bigint", () => {
  convert(BigInt(1));
});
attempt("choice", () => {
  log.length ? log == 1 : log != 1;
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const attempt=(name,run)=>{try{run();log.push(name)}catch(error){log.push(`${name}:${error.name}`)}};attempt("extends",()=>{class Unread extends undefined{}});attempt("expression",()=>{(class extends(/a/){})});attempt("arrow",()=>{class Unread extends(()=>{}){}});attempt("dead zone",()=>{value;let value=1});attempt("dead zone read",()=>{log.push(value);let value=1});attempt("dead zone kept",()=>{const kept=value;let value=1;log.push(kept,value)});const convert=value=>[value*1,1*value,value/1,value-0].join();attempt("number",()=>{log.push(convert("2"),convert(-0),1/(log.length*0-0))});attempt("bigint",()=>{convert(BigInt(1))});attempt("choice",()=>{log.length?log==1:log!=1});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
let log=[],attempt=(name,run)=>{try{run(),log.push(name)}catch(error){log.push(`${name}:${error.name}`)}};attempt("extends",()=>{class Unread extends undefined{}}),attempt("expression",()=>{(class extends(/a/){})}),attempt("arrow",()=>{class Unread extends(()=>{}){}}),attempt("dead zone",()=>{value;let value=1}),attempt("dead zone read",()=>{log.push(value);let value=1}),attempt("dead zone kept",()=>{let kept=value,value=1;log.push(kept,1)});let convert=value=>[value*1,1*value,value/1,value-0].join();attempt("number",()=>{log.push(convert("2"),convert(-0),1/(log.length*0))}),attempt("bigint",()=>{convert(BigInt(1))}),attempt("choice",()=>{log.length?1==log:1!=log}),console.log(log.join());
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false,"module":true}: code

```
let log=[],attempt=(name,run)=>{try{run(),log.push(name)}catch(error){log.push(`${name}:${error.name}`)}};attempt("extends",()=>{class Unread extends undefined{}}),attempt("expression",()=>{(class extends(/a/){})}),attempt("arrow",()=>{class Unread extends(()=>{}){}}),attempt("dead zone",()=>{value;let value=1}),attempt("dead zone read",()=>{log.push(value);let value=1}),attempt("dead zone kept",()=>{let kept=value,value=1;log.push(kept,1)});let convert=value=>[value*1,1*value,value/1,value-0].join();attempt("number",()=>{log.push(convert("2"),convert(-0),1/(log.length*0))}),attempt("bigint",()=>{convert(BigInt(1))}),attempt("choice",()=>{log.length?1==log:1!=log}),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
let e=[],t=(t,a)=>{try{a(),e.push(t)}catch(a){e.push(`${t}:${a.name}`)}};t("extends",()=>{class e extends undefined{}}),t("expression",()=>{(class extends(/a/){})}),t("arrow",()=>{class e extends(()=>{}){}}),t("dead zone",()=>{e;let e=1}),t("dead zone read",()=>{e.push(t);let t=1}),t("dead zone kept",()=>{let t=a,a=1;e.push(t,1)});let a=e=>[e*1,1*e,e/1,e-0].join();t("number",()=>{e.push(a("2"),a(-0),1/(e.length*0))}),t("bigint",()=>{a(BigInt(1))}),t("choice",()=>{e.length?e==1:e!=1}),console.log(e.join());
```

## prints {"mode":"copy"}: code

```
const log = [];
const attempt = (name, run) => {
	try {
		run();
		log.push(name);
	} catch (error) {
		log.push(`${name}:${error.name}`);
	}
};
attempt("extends", () => {
	class Unread extends undefined {}
});
attempt("expression", () => {
	(class extends /a/ {});
});
attempt("arrow", () => {
	class Unread extends (() => {}) {}
});
attempt("dead zone", () => {
	value;
	let value = 1;
});
attempt("dead zone read", () => {
	log.push(value);
	let value = 1;
});
attempt("dead zone kept", () => {
	const kept = value;
	let value = 1;
	log.push(kept, value);
});
const convert = (value) => [value * 1, 1 * value, value / 1, value - 0].join();
attempt("number", () => {
	log.push(convert("2"), convert(-0), 1 / (log.length * 0 - 0));
});
attempt("bigint", () => {
	convert(BigInt(1));
});
attempt("choice", () => {
	log.length ? log == 1 : log != 1;
});
console.log(log.join());

```
