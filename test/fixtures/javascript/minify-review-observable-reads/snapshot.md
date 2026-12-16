## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,32] ,[32,33] string[34,37|35,36]="c" ,[37,38] {[39,40] name[42,45] ([45,46] )[46,47] {[48,49] }[49,50] ,[50,51] name[53,56] ([56,57] )[57,58] {[59,60] return[63,69] {[70,71] name[72,79] ([79,80] )[80,81] {[82,83] return[84,90] num[91,92] ;[92,93] }[94,95] }[96,97] ;[97,98] }[100,101] }[102,103] )[103,104] ;[104,105] name[106,112] .[112,113] name[113,119] ([119,120] name[120,130] ,[130,131] {[132,133] name[134,135] :[135,136] +/-[137,138] num[138,139] }[140,141] )[141,142] ;[142,143] name[144,151] .[151,152] name[152,155] ([155,156] num[156,157] *[158,159] name[160,161] /[162,163] num[164,165] )[165,166] ;[166,167] name[169,179] .[179,180] name[180,181] =[182,183] function[184,192] ([193,194] )[194,195] {[196,197] name[199,209] .[209,210] name[210,211] =[212,213] ([214,215] )[215,216] =>[217,219] name[220,227] .[227,228] name[228,231] ([231,232] string[232,237|233,236]="new" )[237,238] ;[238,239] return[241,247] num[248,249] ;[249,250] }[251,252] ;[252,253] name[254,264] .[264,265] name[265,266] =[267,268] ([269,270] )[270,271] =>[272,274] name[275,282] .[282,283] name[283,286] ([286,287] string[287,292|288,291]="old" )[292,293] ;[293,294] name[295,305] .[305,306] name[306,309] =[310,311] function[312,320] ([321,322] )[322,323] {[324,325] var[327,330] name[331,336] =[337,338] name[339,340] ([340,341] )[341,342] ;[342,343] name[345,346] ([346,347] {[347,348] name[349,352] name[353,354] ([354,355] )[355,356] {[357,358] }[358,359] ,[359,360] name[361,362] :[362,363] name[364,369] }[370,371] )[371,372] ;[372,373] }[374,375] ;[375,376] name[377,387] .[387,388] name[388,391] ([391,392] )[392,393] ;[393,394] name[396,406] .[406,407] name[407,416] =[417,418] function[419,427] ([428,429] )[429,430] {[431,432] const[434,439] name[440,443] =[444,445] {[446,447] name[450,455] :[455,456] function[457,465] ([466,467] )[467,468] {[469,470] name[474,481] .[481,482] name[482,485] ([485,486] this[486,490] .[490,491] name[491,502] .[502,503] name[503,507] )[507,508] ;[508,509] }[512,513] }[515,516] ;[516,517] new[519,522] name[523,526] .[526,527] name[527,532] ([532,533] )[533,534] ;[534,535] }[536,537] ;[537,538] name[539,549] .[549,550] name[550,559] ([559,560] )[560,561] ;[561,562] name[564,571] .[571,572] name[572,575] ([575,576] ([576,577] function[577,585] ([586,587] )[587,588] {[589,590] return[592,598] string[599,607|600,606]="value7" ==/!=/===/!==[608,611] typeof[612,618] string[619,627|620,626]="value7" &&[628,630] string[631,639|632,638]="value7" ;[639,640] }[641,642] )[642,643] ([643,644] )[644,645] )[645,646] ;[646,647] name[649,659] .[659,660] name[660,666] =[667,668] function[669,677] ([678,679] )[679,680] {[681,682] name[684,694] .[694,695] name[695,700] =[701,702] function[703,711] ([712,713] )[713,714] {[715,716] name[719,726] .[726,727] name[727,730] ([730,731] string[731,744|732,743]="replacement" )[744,745] ;[745,746] }[748,749] ;[749,750] return[752,758] num[759,760] ;[760,761] }[762,763] ;[763,764] name[765,775] .[775,776] name[776,781] =[782,783] function[784,792] ([793,794] )[794,795] {[796,797] name[799,806] .[806,807] name[807,810] ([810,811] string[811,821|812,820]="original" )[821,822] ;[822,823] }[824,825] ;[825,826] name[827,837] .[837,838] name[838,847] =[848,849] function[850,858] ([859,860] )[860,861] {[862,863] var[865,868] name[869,874] =[875,876] name[877,883] ([883,884] )[884,885] ;[885,886] new[888,891] name[892,897] ([897,898] {[898,899] name[900,908] :[908,909] function[910,918] ([919,920] )[920,921] {[922,923] }[923,924] ,[924,925] name[926,931] :[931,932] name[933,938] }[939,940] )[940,941] ;[941,942] }[943,944] ;[944,945] name[946,956] .[956,957] name[957,966] ([966,967] )[967,968] ;[968,969] end=970
```

## parses: tree

```
Program[0,970] sourceType="module"
  body[0]: ExpressionStatement[0,105]
    expression: CallExpression[0,104]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: Identifier[22,32] name="globalThis"
      arguments[1]: Literal[34,37] value="c" raw="\"c\""
      arguments[2]: ObjectExpression[39,103]
        properties[0]: Property[42,50] method kind="init"
          key: Identifier[42,45] name="set"
          value: FunctionExpression[45,50]
            body: BlockStatement[48,50]
        properties[1]: Property[53,101] method kind="init"
          key: Identifier[53,56] name="get"
          value: FunctionExpression[56,101]
            body: BlockStatement[59,101]
              body: ReturnStatement[63,98]
                argument: ObjectExpression[70,97]
                  properties: Property[72,95] method kind="init"
                    key: Identifier[72,79] name="valueOf"
                    value: FunctionExpression[79,95]
                      body: BlockStatement[82,95]
                        body: ReturnStatement[84,93]
                          argument: Literal[91,92] value=2 raw="2"
  body[1]: ExpressionStatement[106,143]
    expression: CallExpression[106,142]
      callee: MemberExpression[106,119]
        object: Identifier[106,112] name="Object"
        property: Identifier[113,119] name="assign"
      arguments[0]: Identifier[120,130] name="globalThis"
      arguments[1]: ObjectExpression[132,141]
        properties: Property[134,139] kind="init"
          key: Identifier[134,135] name="c"
          value: UnaryExpression[137,139] prefix operator="-"
            argument: Literal[138,139] value=0 raw="0"
  body[2]: ExpressionStatement[144,167]
    expression: CallExpression[144,166]
      callee: MemberExpression[144,155]
        object: Identifier[144,151] name="console"
        property: Identifier[152,155] name="log"
      arguments: BinaryExpression[156,165] operator="/"
        left: BinaryExpression[156,161] operator="*"
          left: Literal[156,157] value=1 raw="1"
          right: Identifier[160,161] name="c"
        right: Literal[164,165] value=1 raw="1"
  body[3]: ExpressionStatement[169,253]
    expression: AssignmentExpression[169,252] operator="="
      left: MemberExpression[169,181]
        object: Identifier[169,179] name="globalThis"
        property: Identifier[180,181] name="g"
      right: FunctionExpression[184,252]
        body: BlockStatement[196,252]
          body[0]: ExpressionStatement[199,239]
            expression: AssignmentExpression[199,238] operator="="
              left: MemberExpression[199,211]
                object: Identifier[199,209] name="globalThis"
                property: Identifier[210,211] name="h"
              right: ArrowFunctionExpression[214,238] expression
                body: CallExpression[220,238]
                  callee: MemberExpression[220,231]
                    object: Identifier[220,227] name="console"
                    property: Identifier[228,231] name="log"
                  arguments: Literal[232,237] value="new" raw="\"new\""
          body[1]: ReturnStatement[241,250]
            argument: Literal[248,249] value=1 raw="1"
  body[4]: ExpressionStatement[254,294]
    expression: AssignmentExpression[254,293] operator="="
      left: MemberExpression[254,266]
        object: Identifier[254,264] name="globalThis"
        property: Identifier[265,266] name="h"
      right: ArrowFunctionExpression[269,293] expression
        body: CallExpression[275,293]
          callee: MemberExpression[275,286]
            object: Identifier[275,282] name="console"
            property: Identifier[283,286] name="log"
          arguments: Literal[287,292] value="old" raw="\"old\""
  body[5]: ExpressionStatement[295,376]
    expression: AssignmentExpression[295,375] operator="="
      left: MemberExpression[295,309]
        object: Identifier[295,305] name="globalThis"
        property: Identifier[306,309] name="run"
      right: FunctionExpression[312,375]
        body: BlockStatement[324,375]
          body[0]: VariableDeclaration[327,343] kind="var"
            declarations: VariableDeclarator[331,342]
              id: Identifier[331,336] name="value"
              init: CallExpression[339,342]
                callee: Identifier[339,340] name="g"
          body[1]: ExpressionStatement[345,373]
            expression: CallExpression[345,372]
              callee: Identifier[345,346] name="h"
              arguments: ObjectExpression[347,371]
                properties[0]: Property[349,359] kind="get"
                  key: Identifier[353,354] name="x"
                  value: FunctionExpression[354,359]
                    body: BlockStatement[357,359]
                properties[1]: Property[361,369] kind="init"
                  key: Identifier[361,362] name="y"
                  value: Identifier[364,369] name="value"
  body[6]: ExpressionStatement[377,394]
    expression: CallExpression[377,393]
      callee: MemberExpression[377,391]
        object: Identifier[377,387] name="globalThis"
        property: Identifier[388,391] name="run"
  body[7]: ExpressionStatement[396,538]
    expression: AssignmentExpression[396,537] operator="="
      left: MemberExpression[396,416]
        object: Identifier[396,406] name="globalThis"
        property: Identifier[407,416] name="checkName"
      right: FunctionExpression[419,537]
        body: BlockStatement[431,537]
          body[0]: VariableDeclaration[434,517] kind="const"
            declarations: VariableDeclarator[440,516]
              id: Identifier[440,443] name="api"
              init: ObjectExpression[446,516]
                properties: Property[450,513] kind="init"
                  key: Identifier[450,455] name="Maker"
                  value: FunctionExpression[457,513]
                    body: BlockStatement[469,513]
                      body: ExpressionStatement[474,509]
                        expression: CallExpression[474,508]
                          callee: MemberExpression[474,485]
                            object: Identifier[474,481] name="console"
                            property: Identifier[482,485] name="log"
                          arguments: MemberExpression[486,507]
                            object: MemberExpression[486,502]
                              object: ThisExpression[486,490]
                              property: Identifier[491,502] name="constructor"
                            property: Identifier[503,507] name="name"
          body[1]: ExpressionStatement[519,535]
            expression: NewExpression[519,534]
              callee: MemberExpression[523,532]
                object: Identifier[523,526] name="api"
                property: Identifier[527,532] name="Maker"
  body[8]: ExpressionStatement[539,562]
    expression: CallExpression[539,561]
      callee: MemberExpression[539,559]
        object: Identifier[539,549] name="globalThis"
        property: Identifier[550,559] name="checkName"
  body[9]: ExpressionStatement[564,647]
    expression: CallExpression[564,646]
      callee: MemberExpression[564,575]
        object: Identifier[564,571] name="console"
        property: Identifier[572,575] name="log"
      arguments: CallExpression[576,645]
        callee: FunctionExpression[577,642]
          body: BlockStatement[589,642]
            body: ReturnStatement[592,640]
              argument: LogicalExpression[599,639] operator="&&"
                left: BinaryExpression[599,627] operator="==="
                  left: Literal[599,607] value="value7" raw="\"value7\""
                  right: UnaryExpression[612,627] prefix operator="typeof"
                    argument: Literal[619,627] value="value7" raw="\"value7\""
                right: Literal[631,639] value="value7" raw="\"value7\""
  body[10]: ExpressionStatement[649,764]
    expression: AssignmentExpression[649,763] operator="="
      left: MemberExpression[649,666]
        object: Identifier[649,659] name="globalThis"
        property: Identifier[660,666] name="change"
      right: FunctionExpression[669,763]
        body: BlockStatement[681,763]
          body[0]: ExpressionStatement[684,750]
            expression: AssignmentExpression[684,749] operator="="
              left: MemberExpression[684,700]
                object: Identifier[684,694] name="globalThis"
                property: Identifier[695,700] name="Build"
              right: FunctionExpression[703,749]
                body: BlockStatement[715,749]
                  body: ExpressionStatement[719,746]
                    expression: CallExpression[719,745]
                      callee: MemberExpression[719,730]
                        object: Identifier[719,726] name="console"
                        property: Identifier[727,730] name="log"
                      arguments: Literal[731,744] value="replacement" raw="\"replacement\""
          body[1]: ReturnStatement[752,761]
            argument: Literal[759,760] value=1 raw="1"
  body[11]: ExpressionStatement[765,826]
    expression: AssignmentExpression[765,825] operator="="
      left: MemberExpression[765,781]
        object: Identifier[765,775] name="globalThis"
        property: Identifier[776,781] name="Build"
      right: FunctionExpression[784,825]
        body: BlockStatement[796,825]
          body: ExpressionStatement[799,823]
            expression: CallExpression[799,822]
              callee: MemberExpression[799,810]
                object: Identifier[799,806] name="console"
                property: Identifier[807,810] name="log"
              arguments: Literal[811,821] value="original" raw="\"original\""
  body[12]: ExpressionStatement[827,945]
    expression: AssignmentExpression[827,944] operator="="
      left: MemberExpression[827,847]
        object: Identifier[827,837] name="globalThis"
        property: Identifier[838,847] name="construct"
      right: FunctionExpression[850,944]
        body: BlockStatement[862,944]
          body[0]: VariableDeclaration[865,886] kind="var"
            declarations: VariableDeclarator[869,885]
              id: Identifier[869,874] name="value"
              init: CallExpression[877,885]
                callee: Identifier[877,883] name="change"
          body[1]: ExpressionStatement[888,942]
            expression: NewExpression[888,941]
              callee: Identifier[892,897] name="Build"
              arguments: ObjectExpression[898,940]
                properties[0]: Property[900,924] kind="init"
                  key: Identifier[900,908] name="callback"
                  value: FunctionExpression[910,924]
                    body: BlockStatement[922,924]
                properties[1]: Property[926,938] kind="init"
                  key: Identifier[926,931] name="value"
                  value: Identifier[933,938] name="value"
  body[13]: ExpressionStatement[946,969]
    expression: CallExpression[946,968]
      callee: MemberExpression[946,966]
        object: Identifier[946,956] name="globalThis"
        property: Identifier[957,966] name="construct"
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(
  globalThis,
  "c",
  {
    set() {},
    get() {
      return {
        valueOf() {
          return 2;
        }
      };
    }
  }
);
Object.assign(globalThis, { c: -0 });
console.log(1 * c / 1);
globalThis.g =
  function() {
    globalThis.h = () => console.log("new");
    return 1;
  };
globalThis.h = () => console.log("old");
globalThis.run =
  function() {
    var value = g();
    h({ get x() {}, y: value });
  };
globalThis.run();
globalThis.checkName =
  function() {
    const api =
      {
        Maker: function() {
          console.log(this.constructor.name);
        }
      };
    new api.Maker;
  };
globalThis.checkName();
console.log(
  function() {
    return "value7" === typeof "value7" && "value7";
  }()
);
globalThis.change =
  function() {
    globalThis.Build =
      function() {
        console.log("replacement");
      };
    return 1;
  };
globalThis.Build =
  function() {
    console.log("original");
  };
globalThis.construct =
  function() {
    var value = change();
    new Build({ callback: function() {}, value: value });
  };
globalThis.construct();
```

## prints {"mode":"minify"}: code

```
Object.defineProperty(globalThis,"c",{set(){},get(){return{valueOf(){return 2}}}});Object.assign(globalThis,{c:-0});console.log(1*c/1);globalThis.g=function(){globalThis.h=()=>console.log("new");return 1};globalThis.h=()=>console.log("old");globalThis.run=function(){var value=g();h({get x(){},y:value})};globalThis.run();globalThis.checkName=function(){const api={Maker:function(){console.log(this.constructor.name)}};new api.Maker};globalThis.checkName();console.log(function(){return"value7"===typeof"value7"&&"value7"}());globalThis.change=function(){globalThis.Build=function(){console.log("replacement")};return 1};globalThis.Build=function(){console.log("original")};globalThis.construct=function(){var value=change();new Build({callback:function(){},value:value})};globalThis.construct();
```

## prints {"mode":"minify","compress":{"keep_fnames":true},"mangle":false}: code

```
Object.defineProperty(globalThis,"c",{set(){},get(){return{valueOf:()=>2}}}),Object.assign(globalThis,{c:-0}),console.log(+c),globalThis.g=function(){return globalThis.h=()=>console.log("new"),1},globalThis.h=()=>console.log("old"),globalThis.run=function(){var value=g();h({get x(){},y:value})},globalThis.run(),globalThis.checkName=function(){new{Maker:function(){console.log(this.constructor.name)}}.Maker},globalThis.checkName(),console.log(!1),globalThis.change=function(){return globalThis.Build=function(){console.log("replacement")},1},globalThis.Build=function(){console.log("original")},globalThis.construct=function(){var value=change();new Build({callback:function(){},value:value})},globalThis.construct();
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(globalThis, "c", {
	set() {},
	get() {
		return { valueOf() { return 2; } };
	}
});
Object.assign(globalThis, { c: -0 });
console.log(1 * c / 1);

globalThis.g = function () {
	globalThis.h = () => console.log("new");
	return 1;
};
globalThis.h = () => console.log("old");
globalThis.run = function () {
	var value = g();
	h({ get x() {}, y: value });
};
globalThis.run();

globalThis.checkName = function () {
	const api = {
		Maker: function () {
			console.log(this.constructor.name);
		}
	};
	new api.Maker();
};
globalThis.checkName();

console.log((function () {
	return "value7" === typeof "value7" && "value7";
})());

globalThis.change = function () {
	globalThis.Build = function () {
		console.log("replacement");
	};
	return 1;
};
globalThis.Build = function () {
	console.log("original");
};
globalThis.construct = function () {
	var value = change();
	new Build({ callback: function () {}, value: value });
};
globalThis.construct();

```
