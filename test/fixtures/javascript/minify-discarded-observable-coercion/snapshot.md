## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] function[19,27] name[28,32] ([32,33] )[33,34] {[35,36] name[38,44] .[44,45] name[45,49] ([49,50] string[50,56|51,55]="make" )[56,57] ;[57,58] return[60,66] {[67,68] name[71,78] ([78,79] )[79,80] {[81,82] name[86,92] .[92,93] name[93,97] ([97,98] string[98,107|99,106]="valueOf" )[107,108] ;[108,109] return[113,119] num[120,121] ;[121,122] }[125,126] }[128,129] ;[129,130] }[131,132] function[133,141] name[142,145] ([145,146] )[146,147] {[148,149] name[151,157] .[157,158] name[158,162] ([162,163] string[163,168|164,167]="key" )[168,169] ;[169,170] return[172,178] {[179,180] [[183,184] name[184,190] .[190,191] name[191,202] ][202,203] ([203,204] )[204,205] {[206,207] name[211,217] .[217,218] name[218,222] ([222,223] string[223,232|224,231]="convert" )[232,233] ;[233,234] return[238,244] string[245,248|246,247]="x" ;[248,249] }[252,253] }[255,256] ;[256,257] }[258,259] name[260,266] .[266,267] name[267,271] ([271,272] string[272,276|273,275]="eq" )[276,277] ;[277,278] name[279,283] ([283,284] )[284,285] ==/!=/===/!==[286,288] num[289,290] ;[290,291] name[292,298] .[298,299] name[299,303] ([303,304] string[304,309|305,308]="neq" )[309,310] ;[310,311] name[312,316] ([316,317] )[317,318] ==/!=/===/!==[319,321] num[322,323] ;[323,324] name[325,331] .[331,332] name[332,336] ([336,337] string[337,345|338,344]="nested" )[345,346] ;[346,347] ([348,349] num[349,350] ==/!=/===/!==[351,353] name[354,358] ([358,359] )[359,360] )[360,361] |[362,363] num[364,365] ;[365,366] name[367,373] .[373,374] name[374,378] ([378,379] string[379,389|380,388]="instance" )[389,390] ;[390,391] ([392,393] class[393,398] {[399,400] [[402,403] name[403,406] ([406,407] )[407,408] ][408,409] ([409,410] )[410,411] {[412,413] }[413,414] }[415,416] )[416,417] ;[417,418] name[419,425] .[425,426] name[426,430] ([430,431] string[431,439|432,438]="static" )[439,440] ;[440,441] ([442,443] class[443,448] {[449,450] name[452,458] [[459,460] name[460,463] ([463,464] )[464,465] ][465,466] =[467,468] num[469,470] ;[470,471] }[472,473] )[473,474] ;[474,475] name[476,482] .[482,483] name[483,487] ([487,488] string[488,497|489,496]="nullish" )[497,498] ;[498,499] name[500,504] ([504,505] )[505,506] ==/!=/===/!==[507,509] null[510,514] ;[514,515] const[516,521] name[522,527] =[528,529] {[530,531] [[533,534] name[534,540] .[540,541] name[541,552] ][552,553] ([553,554] )[554,555] {[556,557] name[560,566] .[566,567] name[567,571] ([571,572] string[572,587|573,586]="bound:convert" )[587,588] ;[588,589] return[592,598] num[599,600] ;[600,601] }[603,604] }[605,606] ;[606,607] name[608,614] .[614,615] name[615,619] ([619,620] string[620,630|621,629]="bound:eq" )[630,631] ;[631,632] name[633,638] ==/!=/===/!==[639,641] num[642,643] ;[643,644] name[645,651] .[651,652] name[652,656] ([656,657] string[657,668|658,667]="bound:neq" )[668,669] ;[669,670] name[671,676] ==/!=/===/!==[677,679] num[680,681] ;[681,682] name[683,689] .[689,690] name[690,694] ([694,695] string[695,709|696,708]="bound:nested" )[709,710] ;[710,711] ([712,713] num[713,714] ==/!=/===/!==[715,717] name[718,723] )[723,724] |[725,726] num[727,728] ;[728,729] name[730,737] .[737,738] name[738,741] ([741,742] name[742,748] .[748,749] name[749,753] ([753,754] string[754,757|755,756]="," )[757,758] )[758,759] ;[759,760] end=761
```

## parses: tree

```
Program[0,761] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: FunctionDeclaration[19,132]
    id: Identifier[28,32] name="make"
    body: BlockStatement[35,132]
      body[0]: ExpressionStatement[38,58]
        expression: CallExpression[38,57]
          callee: MemberExpression[38,49]
            object: Identifier[38,44] name="events"
            property: Identifier[45,49] name="push"
          arguments: Literal[50,56] value="make" raw="\"make\""
      body[1]: ReturnStatement[60,130]
        argument: ObjectExpression[67,129]
          properties: Property[71,126] method kind="init"
            key: Identifier[71,78] name="valueOf"
            value: FunctionExpression[78,126]
              body: BlockStatement[81,126]
                body[0]: ExpressionStatement[86,109]
                  expression: CallExpression[86,108]
                    callee: MemberExpression[86,97]
                      object: Identifier[86,92] name="events"
                      property: Identifier[93,97] name="push"
                    arguments: Literal[98,107] value="valueOf" raw="\"valueOf\""
                body[1]: ReturnStatement[113,122]
                  argument: Literal[120,121] value=1 raw="1"
  body[2]: FunctionDeclaration[133,259]
    id: Identifier[142,145] name="key"
    body: BlockStatement[148,259]
      body[0]: ExpressionStatement[151,170]
        expression: CallExpression[151,169]
          callee: MemberExpression[151,162]
            object: Identifier[151,157] name="events"
            property: Identifier[158,162] name="push"
          arguments: Literal[163,168] value="key" raw="\"key\""
      body[1]: ReturnStatement[172,257]
        argument: ObjectExpression[179,256]
          properties: Property[183,253] computed method kind="init"
            key: MemberExpression[184,202]
              object: Identifier[184,190] name="Symbol"
              property: Identifier[191,202] name="toPrimitive"
            value: FunctionExpression[203,253]
              body: BlockStatement[206,253]
                body[0]: ExpressionStatement[211,234]
                  expression: CallExpression[211,233]
                    callee: MemberExpression[211,222]
                      object: Identifier[211,217] name="events"
                      property: Identifier[218,222] name="push"
                    arguments: Literal[223,232] value="convert" raw="\"convert\""
                body[1]: ReturnStatement[238,249]
                  argument: Literal[245,248] value="x" raw="\"x\""
  body[3]: ExpressionStatement[260,278]
    expression: CallExpression[260,277]
      callee: MemberExpression[260,271]
        object: Identifier[260,266] name="events"
        property: Identifier[267,271] name="push"
      arguments: Literal[272,276] value="eq" raw="\"eq\""
  body[4]: ExpressionStatement[279,291]
    expression: BinaryExpression[279,290] operator="=="
      left: CallExpression[279,285]
        callee: Identifier[279,283] name="make"
      right: Literal[289,290] value=1 raw="1"
  body[5]: ExpressionStatement[292,311]
    expression: CallExpression[292,310]
      callee: MemberExpression[292,303]
        object: Identifier[292,298] name="events"
        property: Identifier[299,303] name="push"
      arguments: Literal[304,309] value="neq" raw="\"neq\""
  body[6]: ExpressionStatement[312,324]
    expression: BinaryExpression[312,323] operator="!="
      left: CallExpression[312,318]
        callee: Identifier[312,316] name="make"
      right: Literal[322,323] value=1 raw="1"
  body[7]: ExpressionStatement[325,347]
    expression: CallExpression[325,346]
      callee: MemberExpression[325,336]
        object: Identifier[325,331] name="events"
        property: Identifier[332,336] name="push"
      arguments: Literal[337,345] value="nested" raw="\"nested\""
  body[8]: ExpressionStatement[348,366]
    expression: BinaryExpression[348,365] operator="|"
      left: BinaryExpression[349,360] operator="=="
        left: Literal[349,350] value=1 raw="1"
        right: CallExpression[354,360]
          callee: Identifier[354,358] name="make"
      right: Literal[364,365] value=3 raw="3"
  body[9]: ExpressionStatement[367,391]
    expression: CallExpression[367,390]
      callee: MemberExpression[367,378]
        object: Identifier[367,373] name="events"
        property: Identifier[374,378] name="push"
      arguments: Literal[379,389] value="instance" raw="\"instance\""
  body[10]: ExpressionStatement[392,418]
    expression: ClassExpression[393,416]
      body: ClassBody[399,416]
        body: MethodDefinition[402,414] computed kind="method"
          key: CallExpression[403,408]
            callee: Identifier[403,406] name="key"
          value: FunctionExpression[409,414]
            body: BlockStatement[412,414]
  body[11]: ExpressionStatement[419,441]
    expression: CallExpression[419,440]
      callee: MemberExpression[419,430]
        object: Identifier[419,425] name="events"
        property: Identifier[426,430] name="push"
      arguments: Literal[431,439] value="static" raw="\"static\""
  body[12]: ExpressionStatement[442,475]
    expression: ClassExpression[443,473]
      body: ClassBody[449,473]
        body: PropertyDefinition[452,471] computed static
          key: CallExpression[460,465]
            callee: Identifier[460,463] name="key"
          value: Literal[469,470] value=2 raw="2"
  body[13]: ExpressionStatement[476,499]
    expression: CallExpression[476,498]
      callee: MemberExpression[476,487]
        object: Identifier[476,482] name="events"
        property: Identifier[483,487] name="push"
      arguments: Literal[488,497] value="nullish" raw="\"nullish\""
  body[14]: ExpressionStatement[500,515]
    expression: BinaryExpression[500,514] operator="=="
      left: CallExpression[500,506]
        callee: Identifier[500,504] name="make"
      right: Literal[510,514] raw="null"
  body[15]: VariableDeclaration[516,607] kind="const"
    declarations: VariableDeclarator[522,606]
      id: Identifier[522,527] name="bound"
      init: ObjectExpression[530,606]
        properties: Property[533,604] computed method kind="init"
          key: MemberExpression[534,552]
            object: Identifier[534,540] name="Symbol"
            property: Identifier[541,552] name="toPrimitive"
          value: FunctionExpression[553,604]
            body: BlockStatement[556,604]
              body[0]: ExpressionStatement[560,589]
                expression: CallExpression[560,588]
                  callee: MemberExpression[560,571]
                    object: Identifier[560,566] name="events"
                    property: Identifier[567,571] name="push"
                  arguments: Literal[572,587] value="bound:convert" raw="\"bound:convert\""
              body[1]: ReturnStatement[592,601]
                argument: Literal[599,600] value=1 raw="1"
  body[16]: ExpressionStatement[608,632]
    expression: CallExpression[608,631]
      callee: MemberExpression[608,619]
        object: Identifier[608,614] name="events"
        property: Identifier[615,619] name="push"
      arguments: Literal[620,630] value="bound:eq" raw="\"bound:eq\""
  body[17]: ExpressionStatement[633,644]
    expression: BinaryExpression[633,643] operator="=="
      left: Identifier[633,638] name="bound"
      right: Literal[642,643] value=1 raw="1"
  body[18]: ExpressionStatement[645,670]
    expression: CallExpression[645,669]
      callee: MemberExpression[645,656]
        object: Identifier[645,651] name="events"
        property: Identifier[652,656] name="push"
      arguments: Literal[657,668] value="bound:neq" raw="\"bound:neq\""
  body[19]: ExpressionStatement[671,682]
    expression: BinaryExpression[671,681] operator="!="
      left: Identifier[671,676] name="bound"
      right: Literal[680,681] value=1 raw="1"
  body[20]: ExpressionStatement[683,711]
    expression: CallExpression[683,710]
      callee: MemberExpression[683,694]
        object: Identifier[683,689] name="events"
        property: Identifier[690,694] name="push"
      arguments: Literal[695,709] value="bound:nested" raw="\"bound:nested\""
  body[21]: ExpressionStatement[712,729]
    expression: BinaryExpression[712,728] operator="|"
      left: BinaryExpression[713,723] operator="=="
        left: Literal[713,714] value=1 raw="1"
        right: Identifier[718,723] name="bound"
      right: Literal[727,728] value=3 raw="3"
  body[22]: ExpressionStatement[730,760]
    expression: CallExpression[730,759]
      callee: MemberExpression[730,741]
        object: Identifier[730,737] name="console"
        property: Identifier[738,741] name="log"
      arguments: CallExpression[742,758]
        callee: MemberExpression[742,753]
          object: Identifier[742,748] name="events"
          property: Identifier[749,753] name="join"
        arguments: Literal[754,757] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
const events = [];
function make() {
  events.push("make");
  return {
    valueOf() {
      events.push("valueOf");
      return 1;
    },
  };
}
function key() {
  events.push("key");
  return {
    [Symbol.toPrimitive]() {
      events.push("convert");
      return "x";
    },
  };
}
events.push("eq");
make() == 1;
events.push("neq");
make() != 1;
events.push("nested");
1 == make() | 3;
events.push("instance");
(
  class {
    [key()]() {}
  }
);
events.push("static");
(
  class {
    static [key()]=2;
  }
);
events.push("nullish");
make() == null;
const bound = {
  [Symbol.toPrimitive]() {
    events.push("bound:convert");
    return 1;
  },
};
events.push("bound:eq");
bound == 1;
events.push("bound:neq");
bound != 1;
events.push("bound:nested");
1 == bound | 3;
console.log(events.join(","));
```

## prints {"mode":"minify"}: code

```
const events=[];function make(){events.push("make");return{valueOf(){events.push("valueOf");return 1}}}function key(){events.push("key");return{[Symbol.toPrimitive](){events.push("convert");return"x"}}}events.push("eq");make()==1;events.push("neq");make()!=1;events.push("nested");1==make()|3;events.push("instance");(class{[key()](){}});events.push("static");(class{static[key()]=2});events.push("nullish");make()==null;const bound={[Symbol.toPrimitive](){events.push("bound:convert");return 1}};events.push("bound:eq");bound==1;events.push("bound:neq");bound!=1;events.push("bound:nested");1==bound|3;console.log(events.join(","));
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
const events=[];function make(){return events.push("make"),{valueOf:()=>(events.push("valueOf"),1)}}function key(){return events.push("key"),{[Symbol.toPrimitive]:()=>(events.push("convert"),"x")}}events.push("eq"),1==make(),events.push("neq"),1!=make(),events.push("nested"),1==make(),events.push("instance"),class{[key()](){}},events.push("static"),class{static[key()]=2},events.push("nullish"),make();const bound={[Symbol.toPrimitive]:()=>(events.push("bound:convert"),1)};events.push("bound:eq"),1==bound,events.push("bound:neq"),1!=bound,events.push("bound:nested"),1==bound,console.log(events.join(","));
```

## prints {"mode":"minify","compress":{"passes":2,"pure_conversions":false},"mangle":true}: code

```
const events=[];function make(){return events.push("make"),{valueOf:()=>(events.push("valueOf"),1)}}function key(){return events.push("key"),{[Symbol.toPrimitive]:()=>(events.push("convert"),"x")}}events.push("eq"),1==make(),events.push("neq"),1!=make(),events.push("nested"),1==make(),events.push("instance"),class{[key()](){}},events.push("static"),class{static[key()]=2},events.push("nullish"),make();const bound={[Symbol.toPrimitive]:()=>(events.push("bound:convert"),1)};events.push("bound:eq"),1==bound,events.push("bound:neq"),1!=bound,events.push("bound:nested"),1==bound,console.log(events.join(","));
```

## prints {"mode":"copy"}: code

```
const events = [];
function make() {
	events.push("make");
	return {
		valueOf() {
			events.push("valueOf");
			return 1;
		}
	};
}
function key() {
	events.push("key");
	return {
		[Symbol.toPrimitive]() {
			events.push("convert");
			return "x";
		}
	};
}
events.push("eq");
make() == 1;
events.push("neq");
make() != 1;
events.push("nested");
(1 == make()) | 3;
events.push("instance");
(class {
	[key()]() {}
});
events.push("static");
(class {
	static [key()] = 2;
});
events.push("nullish");
make() == null;
const bound = {
	[Symbol.toPrimitive]() {
		events.push("bound:convert");
		return 1;
	}
};
events.push("bound:eq");
bound == 1;
events.push("bound:neq");
bound != 1;
events.push("bound:nested");
(1 == bound) | 3;
console.log(events.join(","));

```
