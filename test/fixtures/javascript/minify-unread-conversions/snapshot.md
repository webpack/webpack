## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] const[16,21] name[22,26] =[27,28] ([29,30] name[30,34] ,[34,35] name[36,41] )[41,42] =>[43,45] ([46,47] {[47,48] name[50,57] ([57,58] )[58,59] {[60,61] name[64,67] .[67,68] name[68,72] ([72,73] name[73,77] )[77,78] ;[78,79] return[82,88] name[89,94] ;[94,95] }[97,98] }[99,100] )[100,101] ;[101,102] function[103,111] name[112,118] ([118,119] name[119,120] ,[120,121] name[122,123] )[123,124] {[125,126] name[128,129] ==/!=/===/!==[130,132] num[133,134] ;[134,135] name[137,138] </>/<=/>=[139,140] name[141,142] ;[142,143] name[145,146] +/-[147,148] name[149,150] ;[150,151] class[153,158] name[159,164] {[165,166] [[169,170] name[170,171] ][171,172] ([172,173] )[173,174] {[175,176] }[176,177] name[180,186] [[187,188] name[188,189] ][189,190] =[191,192] num[193,194] ;[194,195] }[197,198] return[200,206] name[207,210] .[210,211] name[211,217] ;[217,218] }[219,220] function[221,229] name[230,234] ([234,235] name[235,236] )[236,237] {[238,239] const[241,246] name[247,253] =[254,255] name[256,259] .[259,260] name[260,266] ;[266,267] const[269,274] name[275,280] =[281,282] name[283,284] ==/!=/===/!==[285,287] num[288,289] ;[289,290] return[292,298] [[299,300] name[300,305] ,[305,306] name[307,313] ,[313,314] name[315,318] .[318,319] name[319,325] ][325,326] .[326,327] name[327,331] ([331,332] )[332,333] ;[333,334] }[335,336] function[337,345] name[346,352] ([352,353] name[353,356] )[356,357] {[358,359] try[361,364] {[365,366] name[369,372] ([372,373] )[373,374] ;[374,375] }[377,378] catch[379,384] ([385,386] name[386,391] )[391,392] {[393,394] return[397,403] name[404,409] .[409,410] name[410,414] ;[414,415] }[417,418] }[419,420] const[421,426] name[427,440] =[441,442] ([443,444] name[444,445] ,[445,446] name[447,448] )[448,449] =>[450,452] [[453,454] typeof[454,460] name[461,462] ==/!=/===/!==[463,466] string[467,478|468,477]="undefined" ,[478,479] typeof[480,486] name[487,488] .[488,489] name[489,490] ==/!=/===/!==[491,494] string[495,506|496,505]="undefined" ,[506,507] typeof[508,514] name[515,522] ==/!=/===/!==[523,526] string[527,538|528,537]="undefined" ][538,539] ;[539,540] name[541,548] .[548,549] name[549,552] ([552,553] name[553,559] ([559,560] num[560,561] ,[561,562] num[563,564] )[564,565] ,[565,566] name[567,571] ([571,572] name[572,576] ([576,577] string[577,583|578,582]="read" ,[583,584] num[585,586] )[586,587] )[587,588] ,[588,589] name[590,603] ([603,604] void[604,608] num[609,610] ,[610,611] {[612,613] }[613,614] )[614,615] .[615,616] name[616,620] ([620,621] )[621,622] )[622,623] ;[623,624] name[625,632] .[632,633] name[633,636] ([636,637] name[637,643] ([643,644] ([644,645] )[645,646] =>[647,649] {[650,651] class[652,657] name[658,667] {[668,669] name[670,676] [[677,678] string[678,689|679,688]="prototype" ][689,690] ([690,691] )[691,692] {[693,694] }[694,695] }[696,697] }[698,699] )[699,700] )[700,701] ;[701,702] name[703,710] .[710,711] name[711,714] ([714,715] name[715,721] ([721,722] ([722,723] )[723,724] =>[725,727] {[728,729] class[730,735] name[736,744] {[745,746] name[747,753] [[754,755] `[755,756] template[756,765] `[765,766] ][766,767] ([767,768] )[768,769] {[770,771] }[771,772] }[773,774] }[775,776] )[776,777] )[777,778] ;[778,779] end=780
```

## parses: tree

```
Program[0,780] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,102] kind="const"
    declarations: VariableDeclarator[22,101]
      id: Identifier[22,26] name="make"
      init: ArrowFunctionExpression[29,101] expression
        params[0]: Identifier[30,34] name="name"
        params[1]: Identifier[36,41] name="value"
        body: ObjectExpression[47,100]
          properties: Property[50,98] method kind="init"
            key: Identifier[50,57] name="valueOf"
            value: FunctionExpression[57,98]
              body: BlockStatement[60,98]
                body[0]: ExpressionStatement[64,79]
                  expression: CallExpression[64,78]
                    callee: MemberExpression[64,72]
                      object: Identifier[64,67] name="log"
                      property: Identifier[68,72] name="push"
                    arguments: Identifier[73,77] name="name"
                body[1]: ReturnStatement[82,95]
                  argument: Identifier[89,94] name="value"
  body[2]: FunctionDeclaration[103,220]
    id: Identifier[112,118] name="unread"
    params[0]: Identifier[119,120] name="a"
    params[1]: Identifier[122,123] name="b"
    body: BlockStatement[125,220]
      body[0]: ExpressionStatement[128,135]
        expression: BinaryExpression[128,134] operator="=="
          left: Identifier[128,129] name="a"
          right: Literal[133,134] value=1 raw="1"
      body[1]: ExpressionStatement[137,143]
        expression: BinaryExpression[137,142] operator="<"
          left: Identifier[137,138] name="a"
          right: Identifier[141,142] name="b"
      body[2]: ExpressionStatement[145,151]
        expression: BinaryExpression[145,150] operator="-"
          left: Identifier[145,146] name="a"
          right: Identifier[149,150] name="b"
      body[3]: ClassDeclaration[153,198]
        id: Identifier[159,164] name="Keyed"
        body: ClassBody[165,198]
          body[0]: MethodDefinition[169,177] computed kind="method"
            key: Identifier[170,171] name="a"
            value: FunctionExpression[172,177]
              body: BlockStatement[175,177]
          body[1]: PropertyDefinition[180,195] computed static
            key: Identifier[188,189] name="b"
            value: Literal[193,194] value=1 raw="1"
      body[4]: ReturnStatement[200,218]
        argument: MemberExpression[207,217]
          object: Identifier[207,210] name="log"
          property: Identifier[211,217] name="length"
  body[3]: FunctionDeclaration[221,336]
    id: Identifier[230,234] name="read"
    params: Identifier[235,236] name="a"
    body: BlockStatement[238,336]
      body[0]: VariableDeclaration[241,267] kind="const"
        declarations: VariableDeclarator[247,266]
          id: Identifier[247,253] name="before"
          init: MemberExpression[256,266]
            object: Identifier[256,259] name="log"
            property: Identifier[260,266] name="length"
      body[1]: VariableDeclaration[269,290] kind="const"
        declarations: VariableDeclarator[275,289]
          id: Identifier[275,280] name="equal"
          init: BinaryExpression[283,289] operator="=="
            left: Identifier[283,284] name="a"
            right: Literal[288,289] value=1 raw="1"
      body[2]: ReturnStatement[292,334]
        argument: CallExpression[299,333]
          callee: MemberExpression[299,331]
            object: ArrayExpression[299,326]
              elements[0]: Identifier[300,305] name="equal"
              elements[1]: Identifier[307,313] name="before"
              elements[2]: MemberExpression[315,325]
                object: Identifier[315,318] name="log"
                property: Identifier[319,325] name="length"
            property: Identifier[327,331] name="join"
  body[4]: FunctionDeclaration[337,420]
    id: Identifier[346,352] name="throws"
    params: Identifier[353,356] name="run"
    body: BlockStatement[358,420]
      body: TryStatement[361,418]
        block: BlockStatement[365,378]
          body: ExpressionStatement[369,375]
            expression: CallExpression[369,374]
              callee: Identifier[369,372] name="run"
        handler: CatchClause[379,418]
          param: Identifier[386,391] name="error"
          body: BlockStatement[393,418]
            body: ReturnStatement[397,415]
              argument: MemberExpression[404,414]
                object: Identifier[404,409] name="error"
                property: Identifier[410,414] name="name"
  body[5]: VariableDeclaration[421,540] kind="const"
    declarations: VariableDeclarator[427,539]
      id: Identifier[427,440] name="undefinedOnes"
      init: ArrowFunctionExpression[443,539] expression
        params[0]: Identifier[444,445] name="a"
        params[1]: Identifier[447,448] name="b"
        body: ArrayExpression[453,539]
          elements[0]: BinaryExpression[454,478] operator="==="
            left: UnaryExpression[454,462] prefix operator="typeof"
              argument: Identifier[461,462] name="a"
            right: Literal[467,478] value="undefined" raw="\"undefined\""
          elements[1]: BinaryExpression[480,506] operator="!=="
            left: UnaryExpression[480,490] prefix operator="typeof"
              argument: MemberExpression[487,490]
                object: Identifier[487,488] name="b"
                property: Identifier[489,490] name="c"
            right: Literal[495,506] value="undefined" raw="\"undefined\""
          elements[2]: BinaryExpression[508,538] operator="==="
            left: UnaryExpression[508,522] prefix operator="typeof"
              argument: Identifier[515,522] name="missing"
            right: Literal[527,538] value="undefined" raw="\"undefined\""
  body[6]: ExpressionStatement[541,624]
    expression: CallExpression[541,623]
      callee: MemberExpression[541,552]
        object: Identifier[541,548] name="console"
        property: Identifier[549,552] name="log"
      arguments[0]: CallExpression[553,565]
        callee: Identifier[553,559] name="unread"
        arguments[0]: Literal[560,561] value=1 raw="1"
        arguments[1]: Literal[563,564] value=2 raw="2"
      arguments[1]: CallExpression[567,588]
        callee: Identifier[567,571] name="read"
        arguments: CallExpression[572,587]
          callee: Identifier[572,576] name="make"
          arguments[0]: Literal[577,583] value="read" raw="\"read\""
          arguments[1]: Literal[585,586] value=1 raw="1"
      arguments[2]: CallExpression[590,622]
        callee: MemberExpression[590,620]
          object: CallExpression[590,615]
            callee: Identifier[590,603] name="undefinedOnes"
            arguments[0]: UnaryExpression[604,610] prefix operator="void"
              argument: Literal[609,610] value=0 raw="0"
            arguments[1]: ObjectExpression[612,614]
          property: Identifier[616,620] name="join"
  body[7]: ExpressionStatement[625,702]
    expression: CallExpression[625,701]
      callee: MemberExpression[625,636]
        object: Identifier[625,632] name="console"
        property: Identifier[633,636] name="log"
      arguments: CallExpression[637,700]
        callee: Identifier[637,643] name="throws"
        arguments: ArrowFunctionExpression[644,699]
          body: BlockStatement[650,699]
            body: ClassDeclaration[652,697]
              id: Identifier[658,667] name="Prototype"
              body: ClassBody[668,697]
                body: MethodDefinition[670,695] computed static kind="method"
                  key: Literal[678,689] value="prototype" raw="\"prototype\""
                  value: FunctionExpression[690,695]
                    body: BlockStatement[693,695]
  body[8]: ExpressionStatement[703,779]
    expression: CallExpression[703,778]
      callee: MemberExpression[703,714]
        object: Identifier[703,710] name="console"
        property: Identifier[711,714] name="log"
      arguments: CallExpression[715,777]
        callee: Identifier[715,721] name="throws"
        arguments: ArrowFunctionExpression[722,776]
          body: BlockStatement[728,776]
            body: ClassDeclaration[730,774]
              id: Identifier[736,744] name="Template"
              body: ClassBody[745,774]
                body: MethodDefinition[747,772] computed static kind="method"
                  key: TemplateLiteral[755,766]
                    quasis: TemplateElement[756,765] value={"raw":"prototype","cooked":"prototype"} tail
                  value: FunctionExpression[767,772]
                    body: BlockStatement[770,772]
```

## prints {"mode":"beautify"}: code

```
const log = [];
const make = (name, value) => (
  {
    valueOf() {
      log.push(name);
      return value;
    },
  }
);
function unread(a, b) {
  a == 1;
  a < b;
  a - b;
  class Keyed {
    [a]() {}
    static [b]=1;
  }
  return log.length;
}
function read(a) {
  const before = log.length;
  const equal = a == 1;
  return [equal, before, log.length].join();
}
function throws(run) {
  try {
    run();
  } catch (error) {
    return error.name;
  }
}
const undefinedOnes = (a, b) => [
  typeof a === "undefined",
  typeof b.c !== "undefined",
  typeof missing === "undefined"
];
console.log(
  unread(1, 2),
  read(make("read", 1)),
  undefinedOnes(void 0, {}).join()
);
console.log(
  throws(() => {
    class Prototype {
      static ["prototype"]() {}
    }
  })
);
console.log(
  throws(() => {
    class Template {
      static [`prototype`]() {}
    }
  })
);
```

## prints {"mode":"minify"}: code

```
const log=[];const make=(name,value)=>({valueOf(){log.push(name);return value}});function unread(a,b){a==1;a<b;a-b;class Keyed{[a](){}static[b]=1}return log.length}function read(a){const before=log.length;const equal=a==1;return[equal,before,log.length].join()}function throws(run){try{run()}catch(error){return error.name}}const undefinedOnes=(a,b)=>[typeof a==="undefined",typeof b.c!=="undefined",typeof missing==="undefined"];console.log(unread(1,2),read(make("read",1)),undefinedOnes(void 0,{}).join());console.log(throws(()=>{class Prototype{static["prototype"](){}}}));console.log(throws(()=>{class Template{static[`prototype`](){}}}));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
const log=[],make=(e,n)=>({valueOf:()=>(log.push(e),n)});function unread(e,n){1==e;e<n;e-n;class o{[e](){}static[n]=1}return log.length}function read(e){let n=log.length;return[1==e,n,log.length].join()}function throws(e){try{e()}catch(e){return e.name}}const undefinedOnes=(e,n)=>[typeof e>"u",typeof n.c<"u",typeof missing>"u"];console.log(unread(1,2),read(make("read",1)),undefinedOnes(void 0,{}).join());console.log(throws(()=>{class e{static["prototype"](){}}}));console.log(throws(()=>{class e{static["prototype"](){}}}));
```

## prints {"mode":"minify","compress":{"pure_conversions":false,"typeofs":false},"mangle":true}: code

```
const log=[],make=(e,n)=>({valueOf:()=>(log.push(e),n)});function unread(e,n){1==e;e<n;e-n;class o{[e](){}static[n]=1}return log.length}function read(e){let n=log.length;return[1==e,n,log.length].join()}function throws(e){try{e()}catch(e){return e.name}}const undefinedOnes=(e,n)=>[typeof e>"u",typeof n.c<"u",typeof missing>"u"];console.log(unread(1,2),read(make("read",1)),undefinedOnes(void 0,{}).join());console.log(throws(()=>{class e{static["prototype"](){}}}));console.log(throws(()=>{class e{static["prototype"](){}}}));
```

## prints {"mode":"copy"}: code

```
const log = [];
const make = (name, value) => ({
	valueOf() {
		log.push(name);
		return value;
	}
});
function unread(a, b) {
	a == 1;
	a < b;
	a - b;
	class Keyed {
		[a]() {}
		static [b] = 1;
	}
	return log.length;
}
function read(a) {
	const before = log.length;
	const equal = a == 1;
	return [equal, before, log.length].join();
}
function throws(run) {
	try {
		run();
	} catch (error) {
		return error.name;
	}
}
const undefinedOnes = (a, b) => [typeof a === "undefined", typeof b.c !== "undefined", typeof missing === "undefined"];
console.log(unread(1, 2), read(make("read", 1)), undefinedOnes(void 0, {}).join());
console.log(throws(() => { class Prototype { static ["prototype"]() {} } }));
console.log(throws(() => { class Template { static [`prototype`]() {} } }));

```
