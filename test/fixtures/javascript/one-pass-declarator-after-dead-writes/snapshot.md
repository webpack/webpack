## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] name[21,22] =[23,24] {[25,26] }[26,27] ;[27,28] var[30,33] name[34,35] =[36,37] [[38,39] ][39,40] ;[40,41] return[43,49] name[50,51] ;[51,52] }[53,54] function[55,63] name[64,73] ([73,74] name[74,75] )[75,76] {[77,78] var[80,83] name[84,85] =[86,87] [[88,89] num[89,90] ][90,91] ;[91,92] return[94,100] name[101,102] ;[102,103] }[104,105] function[106,114] name[115,128] ([128,129] name[129,130] )[130,131] {[132,133] name[135,136] =[137,138] {[139,140] }[140,141] ;[141,142] var[144,147] name[148,149] =[150,151] [[152,153] num[153,154] ][154,155] ;[155,156] return[158,164] name[165,166] ;[166,167] }[168,169] function[170,178] name[179,187] ([187,188] name[188,189] )[189,190] {[191,192] var[194,197] name[198,199] =[200,201] {[202,203] }[203,204] ;[204,205] name[207,208] =[209,210] [[211,212] num[212,213] ][213,214] ;[214,215] return[217,223] name[224,225] ;[225,226] }[227,228] function[229,237] name[238,244] ([244,245] name[245,246] )[246,247] {[248,249] var[251,254] name[255,256] =[257,258] [[259,260] num[260,261] ][261,262] ;[262,263] return[265,271] [[272,273] name[273,274] ,[274,275] name[276,285] [[285,286] num[286,287] ][287,288] ][288,289] ;[289,290] }[291,292] function[293,301] name[302,307] ([307,308] name[308,309] )[309,310] {[311,312] var[314,317] name[318,321] =[322,323] function[324,332] ([333,334] )[334,335] {[336,337] name[340,341] =[342,343] num[344,345] ;[345,346] }[348,349] ;[349,350] var[352,355] name[356,357] =[358,359] [[360,361] num[361,362] ][362,363] ;[363,364] name[366,369] ([369,370] )[370,371] ;[371,372] return[374,380] name[381,382] ;[382,383] }[384,385] function[386,394] name[395,401] ([401,402] name[402,403] )[403,404] {[405,406] var[408,411] name[412,413] =[414,415] name[416,423] .[423,424] name[424,427] ([427,428] string[428,436|429,435]="effect" )[436,437] ;[437,438] return[440,446] num[447,448] ;[448,449] }[450,451] name[452,459] .[459,460] name[460,463] ([463,464] name[464,470] ([470,471] )[471,472] ,[472,473] name[474,483] ([483,484] )[484,485] ,[485,486] name[487,500] ([500,501] num[501,502] )[502,503] ,[503,504] name[505,513] ([513,514] num[514,515] )[515,516] ,[516,517] name[518,524] ([524,525] num[525,526] )[526,527] ,[527,528] name[529,534] ([534,535] num[535,536] )[536,537] ,[537,538] name[539,545] ([545,546] num[546,547] )[547,548] )[548,549] ;[549,550] var[552,555] name[556,563] =[564,565] [[566,567] ][567,568] ;[568,569] ([570,571] function[571,579] ([580,581] )[581,582] {[583,584] var[586,589] name[590,597] =[598,599] num[600,601] ;[601,602] var[604,607] name[608,615] =[616,617] {[618,619] name[622,629] :[629,630] function[631,639] ([640,641] )[641,642] {[643,644] name[648,655] .[655,656] name[656,660] ([660,661] string[661,670|662,669]="valueOf" )[670,671] ;[671,672] return[676,682] num[683,684] ;[684,685] }[688,689] }[691,692] ;[692,693] name[695,702] ++/--[702,704] ;[704,705] }[706,707] )[707,708] ([708,709] )[709,710] ;[710,711] name[712,719] .[719,720] name[720,723] ([723,724] name[724,731] )[731,732] ;[732,733] end=734
```

## parses: tree

```
Program[0,734] sourceType="module"
  body[0]: FunctionDeclaration[0,54]
    id: Identifier[9,15] name="before"
    body: BlockStatement[18,54]
      body[0]: ExpressionStatement[21,28]
        expression: AssignmentExpression[21,27] operator="="
          left: Identifier[21,22] name="a"
          right: ObjectExpression[25,27]
      body[1]: VariableDeclaration[30,41] kind="var"
        declarations: VariableDeclarator[34,40]
          id: Identifier[34,35] name="a"
          init: ArrayExpression[38,40]
      body[2]: ReturnStatement[43,52]
        argument: Identifier[50,51] name="a"
  body[1]: FunctionDeclaration[55,105]
    id: Identifier[64,73] name="parameter"
    params: Identifier[74,75] name="a"
    body: BlockStatement[77,105]
      body[0]: VariableDeclaration[80,92] kind="var"
        declarations: VariableDeclarator[84,91]
          id: Identifier[84,85] name="a"
          init: ArrayExpression[88,91]
            elements: Literal[89,90] value=1 raw="1"
      body[1]: ReturnStatement[94,103]
        argument: Identifier[101,102] name="a"
  body[2]: FunctionDeclaration[106,169]
    id: Identifier[115,128] name="deadParameter"
    params: Identifier[129,130] name="a"
    body: BlockStatement[132,169]
      body[0]: ExpressionStatement[135,142]
        expression: AssignmentExpression[135,141] operator="="
          left: Identifier[135,136] name="a"
          right: ObjectExpression[139,141]
      body[1]: VariableDeclaration[144,156] kind="var"
        declarations: VariableDeclarator[148,155]
          id: Identifier[148,149] name="a"
          init: ArrayExpression[152,155]
            elements: Literal[153,154] value=2 raw="2"
      body[2]: ReturnStatement[158,167]
        argument: Identifier[165,166] name="a"
  body[3]: FunctionDeclaration[170,228]
    id: Identifier[179,187] name="setAgain"
    params: Identifier[188,189] name="a"
    body: BlockStatement[191,228]
      body[0]: VariableDeclaration[194,205] kind="var"
        declarations: VariableDeclarator[198,204]
          id: Identifier[198,199] name="a"
          init: ObjectExpression[202,204]
      body[1]: ExpressionStatement[207,215]
        expression: AssignmentExpression[207,214] operator="="
          left: Identifier[207,208] name="a"
          right: ArrayExpression[211,214]
            elements: Literal[212,213] value=3 raw="3"
      body[2]: ReturnStatement[217,226]
        argument: Identifier[224,225] name="a"
  body[4]: FunctionDeclaration[229,292]
    id: Identifier[238,244] name="mapped"
    params: Identifier[245,246] name="a"
    body: BlockStatement[248,292]
      body[0]: VariableDeclaration[251,263] kind="var"
        declarations: VariableDeclarator[255,262]
          id: Identifier[255,256] name="a"
          init: ArrayExpression[259,262]
            elements: Literal[260,261] value=4 raw="4"
      body[1]: ReturnStatement[265,290]
        argument: ArrayExpression[272,289]
          elements[0]: Identifier[273,274] name="a"
          elements[1]: MemberExpression[276,288] computed
            object: Identifier[276,285] name="arguments"
            property: Literal[286,287] value=0 raw="0"
  body[5]: FunctionDeclaration[293,385]
    id: Identifier[302,307] name="later"
    params: Identifier[308,309] name="a"
    body: BlockStatement[311,385]
      body[0]: VariableDeclaration[314,350] kind="var"
        declarations: VariableDeclarator[318,349]
          id: Identifier[318,321] name="set"
          init: FunctionExpression[324,349]
            body: BlockStatement[336,349]
              body: ExpressionStatement[340,346]
                expression: AssignmentExpression[340,345] operator="="
                  left: Identifier[340,341] name="a"
                  right: Literal[344,345] value=5 raw="5"
      body[1]: VariableDeclaration[352,364] kind="var"
        declarations: VariableDeclarator[356,363]
          id: Identifier[356,357] name="a"
          init: ArrayExpression[360,363]
            elements: Literal[361,362] value=6 raw="6"
      body[2]: ExpressionStatement[366,372]
        expression: CallExpression[366,371]
          callee: Identifier[366,369] name="set"
      body[3]: ReturnStatement[374,383]
        argument: Identifier[381,382] name="a"
  body[6]: FunctionDeclaration[386,451]
    id: Identifier[395,401] name="effect"
    params: Identifier[402,403] name="a"
    body: BlockStatement[405,451]
      body[0]: VariableDeclaration[408,438] kind="var"
        declarations: VariableDeclarator[412,437]
          id: Identifier[412,413] name="a"
          init: CallExpression[416,437]
            callee: MemberExpression[416,427]
              object: Identifier[416,423] name="console"
              property: Identifier[424,427] name="log"
            arguments: Literal[428,436] value="effect" raw="\"effect\""
      body[1]: ReturnStatement[440,449]
        argument: Literal[447,448] value=7 raw="7"
  body[7]: ExpressionStatement[452,550]
    expression: CallExpression[452,549]
      callee: MemberExpression[452,463]
        object: Identifier[452,459] name="console"
        property: Identifier[460,463] name="log"
      arguments[0]: CallExpression[464,472]
        callee: Identifier[464,470] name="before"
      arguments[1]: CallExpression[474,485]
        callee: Identifier[474,483] name="parameter"
      arguments[2]: CallExpression[487,503]
        callee: Identifier[487,500] name="deadParameter"
        arguments: Literal[501,502] value=0 raw="0"
      arguments[3]: CallExpression[505,516]
        callee: Identifier[505,513] name="setAgain"
        arguments: Literal[514,515] value=0 raw="0"
      arguments[4]: CallExpression[518,527]
        callee: Identifier[518,524] name="mapped"
        arguments: Literal[525,526] value=0 raw="0"
      arguments[5]: CallExpression[529,537]
        callee: Identifier[529,534] name="later"
        arguments: Literal[535,536] value=0 raw="0"
      arguments[6]: CallExpression[539,548]
        callee: Identifier[539,545] name="effect"
        arguments: Literal[546,547] value=0 raw="0"
  body[8]: VariableDeclaration[552,569] kind="var"
    declarations: VariableDeclarator[556,568]
      id: Identifier[556,563] name="updated"
      init: ArrayExpression[566,568]
  body[9]: ExpressionStatement[570,711]
    expression: CallExpression[570,710]
      callee: FunctionExpression[571,707]
        body: BlockStatement[583,707]
          body[0]: VariableDeclaration[586,602] kind="var"
            declarations: VariableDeclarator[590,601]
              id: Identifier[590,597] name="counted"
              init: Literal[600,601] value=1 raw="1"
          body[1]: VariableDeclaration[604,693] kind="var"
            declarations: VariableDeclarator[608,692]
              id: Identifier[608,615] name="counted"
              init: ObjectExpression[618,692]
                properties: Property[622,689] kind="init"
                  key: Identifier[622,629] name="valueOf"
                  value: FunctionExpression[631,689]
                    body: BlockStatement[643,689]
                      body[0]: ExpressionStatement[648,672]
                        expression: CallExpression[648,671]
                          callee: MemberExpression[648,660]
                            object: Identifier[648,655] name="updated"
                            property: Identifier[656,660] name="push"
                          arguments: Literal[661,670] value="valueOf" raw="\"valueOf\""
                      body[1]: ReturnStatement[676,685]
                        argument: Literal[683,684] value=1 raw="1"
          body[2]: ExpressionStatement[695,705]
            expression: UpdateExpression[695,704] operator="++"
              argument: Identifier[695,702] name="counted"
  body[10]: ExpressionStatement[712,733]
    expression: CallExpression[712,732]
      callee: MemberExpression[712,723]
        object: Identifier[712,719] name="console"
        property: Identifier[720,723] name="log"
      arguments: Identifier[724,731] name="updated"
```

## prints {"mode":"beautify"}: code

```
function before() {
  a = {};
  var a = [];
  return a;
}
function parameter(a) {
  var a = [1];
  return a;
}
function deadParameter(a) {
  a = {};
  var a = [2];
  return a;
}
function setAgain(a) {
  var a = {};
  a = [3];
  return a;
}
function mapped(a) {
  var a = [4];
  return [a, arguments[0]];
}
function later(a) {
  var set =
    function() {
      a = 5;
    };
  var a = [6];
  set();
  return a;
}
function effect(a) {
  var a = console.log("effect");
  return 7;
}
console.log(
  before(),
  parameter(),
  deadParameter(0),
  setAgain(0),
  mapped(0),
  later(0),
  effect(0)
);
var updated = [];
(
  function() {
    var counted = 1;
    var counted =
      {
        valueOf: function() {
          updated.push("valueOf");
          return 1;
        }
      };
    counted++;
  }
)();
console.log(updated);
```

## prints {"mode":"minify"}: code

```
function before(){a={};var a=[];return a}function parameter(a){var a=[1];return a}function deadParameter(a){a={};var a=[2];return a}function setAgain(a){var a={};a=[3];return a}function mapped(a){var a=[4];return[a,arguments[0]]}function later(a){var set=function(){a=5};var a=[6];set();return a}function effect(a){var a=console.log("effect");return 7}console.log(before(),parameter(),deadParameter(0),setAgain(0),mapped(0),later(0),effect(0));var updated=[];(function(){var counted=1;var counted={valueOf:function(){updated.push("valueOf");return 1}};counted++})();console.log(updated);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log([],[1],function(){return[2]}(),function(){return[3]}(),function(a){a=[4];return[a,arguments[0]]}(0),function(a){var a=[6];return a=5,a}(0),function(a){return console.log("effect"),7}());var updated=[],counted=1,counted={valueOf:function(){return updated.push("valueOf"),1}};counted++,console.log(updated);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function before(){return[]}function parameter(a){return[1]}function deadParameter(a){return[2]}function setAgain(a){return[3]}function mapped(a){a=[4];return[a,arguments[0]]}function later(a){var a=[6];return a=5,a}function effect(a){return console.log("effect"),7}console.log(before(),parameter(),deadParameter(),setAgain(),mapped(0),later(0),effect());var updated=[];(function(){var counted=1,counted={valueOf:function(){return updated.push("valueOf"),1}};counted++})();console.log(updated);
```

## prints {"mode":"minify","compress":{"module":true},"mangle":{"toplevel":true},"module":true}: code

```
console.log([],[1],function(){return[2]}(),function(){return[3]}(),function(a){a=[4];return[a,arguments[0]]}(0),function(a){var a=[6];return a=5,a}(0),function(a){return console.log("effect"),7}());var a=[],e=1,e={valueOf:function(){return a.push("valueOf"),1}};e++,console.log(a);
```

## prints {"mode":"copy"}: code

```
function before() {
	a = {};
	var a = [];
	return a;
}
function parameter(a) {
	var a = [1];
	return a;
}
function deadParameter(a) {
	a = {};
	var a = [2];
	return a;
}
function setAgain(a) {
	var a = {};
	a = [3];
	return a;
}
function mapped(a) {
	var a = [4];
	return [a, arguments[0]];
}
function later(a) {
	var set = function () {
		a = 5;
	};
	var a = [6];
	set();
	return a;
}
function effect(a) {
	var a = console.log("effect");
	return 7;
}
console.log(before(), parameter(), deadParameter(0), setAgain(0), mapped(0), later(0), effect(0));

var updated = [];
(function () {
	var counted = 1;
	var counted = {
		valueOf: function () {
			updated.push("valueOf");
			return 1;
		}
	};
	counted++;
})();
console.log(updated);

```
