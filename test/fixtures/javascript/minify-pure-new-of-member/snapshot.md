## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,31] ([31,32] name[32,37] )[37,38] {[39,40] name[43,50] .[50,51] name[51,54] ([54,55] name[55,60] )[60,61] ;[61,62] return[65,71] [[72,73] num[73,74] ][74,75] ;[75,76] }[78,79] const[81,86] name[87,94] =[95,96] {[97,98] name[99,103] :[103,104] function[105,113] ([114,115] )[115,116] {[117,118] }[118,119] }[120,121] ;[121,122] comment[124,137|126,135|124,126]/* new[138,141] name[142,149] .[149,150] name[150,154] ([154,155] ...[155,158] name[158,164] ([164,165] string[165,176|166,175]="statement" )[176,177] )[177,178] ;[178,179] const[181,186] name[187,190] =[191,192] {[193,194] name[195,196] ([196,197] )[197,198] {[199,200] }[200,201] ,[201,202] name[203,204] :[204,205] function[206,214] ([215,216] )[216,217] {[218,219] }[219,220] }[221,222] ;[222,223] var[225,228] name[229,233] =[234,235] comment[236,249|238,247|236,238]/* name[250,253] .[253,254] name[254,255] ([255,256] ...[256,259] name[259,265] ([265,266] string[266,272|267,271]="call" )[272,273] )[273,274] ;[274,275] var[277,280] name[281,286] =[287,288] comment[289,302|291,300|289,291]/* new[303,306] name[307,310] .[310,311] name[311,312] ([312,313] ...[313,316] name[316,322] ([322,323] string[323,328|324,327]="new" )[328,329] )[329,330] ;[330,331] const[333,338] name[339,344] =[345,346] {[347,348] name[351,356] :[356,357] function[358,366] ([367,368] name[368,369] )[369,370] {[371,372] this[376,380] .[380,381] name[381,382] =[383,384] name[385,386] ;[386,387] }[390,391] }[393,394] ;[394,395] name[397,404] .[404,405] name[405,408] ([408,409] new[409,412] name[413,418] .[418,419] name[419,424] ([424,425] num[425,426] )[426,427] .[427,428] name[428,429] )[429,430] ;[430,431] const[433,438] name[439,443] =[444,445] {[446,447] name[450,454] :[454,455] function[456,464] ([465,466] )[466,467] {[468,469] return[473,479] {[480,481] name[482,486] :[486,487] true[488,492] }[493,494] ;[494,495] }[498,499] }[501,502] ;[502,503] name[505,512] .[512,513] name[513,516] ([516,517] new[517,520] name[521,525] .[525,526] name[526,530] ([530,531] )[531,532] .[532,533] name[533,537] )[537,538] ;[538,539] }[540,541] )[541,542] ([542,543] )[543,544] ;[544,545] name[547,557] .[557,558] name[558,572] =[573,574] function[575,583] ([584,585] )[585,586] {[587,588] const[590,595] name[596,599] =[600,601] {[602,603] name[604,609] :[609,610] function[611,619] ([620,621] )[621,622] {[623,624] this[625,629] .[629,630] name[630,635] =[636,637] true[638,642] ;[642,643] }[644,645] }[646,647] ;[647,648] name[650,653] name[654,659] ;[659,660] for[662,665] ([666,667] name[667,670] name[671,676] =[677,678] num[679,680] ;[680,681] name[682,687] </>/<=/>=[688,689] num[690,691] ;[691,692] name[693,698] ++/--[698,700] )[700,701] {[702,703] const[706,711] name[712,721] =[722,723] name[724,730] .[730,731] name[731,745] ([745,746] new[746,749] name[750,753] .[753,754] name[754,759] ([759,760] )[760,761] )[761,762] ;[762,763] if[766,768] ([769,770] name[770,775] )[775,776] name[777,784] .[784,785] name[785,788] ([788,789] name[789,794] ==/!=/===/!==[795,798] name[799,808] )[808,809] ;[809,810] name[813,818] =[819,820] name[821,830] ;[830,831] }[833,834] }[835,836] ;[836,837] name[838,848] .[848,849] name[849,863] ([863,864] )[864,865] ;[865,866] end=867
```

## parses: tree

```
Program[0,867] sourceType="module"
  body[0]: ExpressionStatement[0,545]
    expression: CallExpression[0,544]
      callee: FunctionExpression[1,541]
        body: BlockStatement[13,541]
          body[0]: FunctionDeclaration[16,79]
            id: Identifier[25,31] name="effect"
            params: Identifier[32,37] name="label"
            body: BlockStatement[39,79]
              body[0]: ExpressionStatement[43,62]
                expression: CallExpression[43,61]
                  callee: MemberExpression[43,54]
                    object: Identifier[43,50] name="console"
                    property: Identifier[51,54] name="log"
                  arguments: Identifier[55,60] name="label"
              body[1]: ReturnStatement[65,76]
                argument: ArrayExpression[72,75]
                  elements: Literal[73,74] value=1 raw="1"
          body[1]: VariableDeclaration[81,122] kind="const"
            declarations: VariableDeclarator[87,121]
              id: Identifier[87,94] name="factory"
              init: ObjectExpression[97,121]
                properties: Property[99,119] kind="init"
                  key: Identifier[99,103] name="make"
                  value: FunctionExpression[105,119]
                    body: BlockStatement[117,119]
          body[2]: ExpressionStatement[138,179]
            expression: NewExpression[138,178]
              callee: MemberExpression[142,154]
                object: Identifier[142,149] name="factory"
                property: Identifier[150,154] name="make"
              arguments: SpreadElement[155,177]
                argument: CallExpression[158,177]
                  callee: Identifier[158,164] name="effect"
                  arguments: Literal[165,176] value="statement" raw="\"statement\""
          body[3]: VariableDeclaration[181,223] kind="const"
            declarations: VariableDeclarator[187,222]
              id: Identifier[187,190] name="api"
              init: ObjectExpression[193,222]
                properties[0]: Property[195,201] method kind="init"
                  key: Identifier[195,196] name="h"
                  value: FunctionExpression[196,201]
                    body: BlockStatement[199,201]
                properties[1]: Property[203,220] kind="init"
                  key: Identifier[203,204] name="H"
                  value: FunctionExpression[206,220]
                    body: BlockStatement[218,220]
          body[4]: VariableDeclaration[225,275] kind="var"
            declarations: VariableDeclarator[229,274]
              id: Identifier[229,233] name="call"
              init: CallExpression[250,274]
                callee: MemberExpression[250,255]
                  object: Identifier[250,253] name="api"
                  property: Identifier[254,255] name="h"
                arguments: SpreadElement[256,273]
                  argument: CallExpression[259,273]
                    callee: Identifier[259,265] name="effect"
                    arguments: Literal[266,272] value="call" raw="\"call\""
          body[5]: VariableDeclaration[277,331] kind="var"
            declarations: VariableDeclarator[281,330]
              id: Identifier[281,286] name="built"
              init: NewExpression[303,330]
                callee: MemberExpression[307,312]
                  object: Identifier[307,310] name="api"
                  property: Identifier[311,312] name="H"
                arguments: SpreadElement[313,329]
                  argument: CallExpression[316,329]
                    callee: Identifier[316,322] name="effect"
                    arguments: Literal[323,328] value="new" raw="\"new\""
          body[6]: VariableDeclaration[333,395] kind="const"
            declarations: VariableDeclarator[339,394]
              id: Identifier[339,344] name="shape"
              init: ObjectExpression[347,394]
                properties: Property[351,391] kind="init"
                  key: Identifier[351,356] name="Point"
                  value: FunctionExpression[358,391]
                    params: Identifier[368,369] name="x"
                    body: BlockStatement[371,391]
                      body: ExpressionStatement[376,387]
                        expression: AssignmentExpression[376,386] operator="="
                          left: MemberExpression[376,382]
                            object: ThisExpression[376,380]
                            property: Identifier[381,382] name="x"
                          right: Identifier[385,386] name="x"
          body[7]: ExpressionStatement[397,431]
            expression: CallExpression[397,430]
              callee: MemberExpression[397,408]
                object: Identifier[397,404] name="console"
                property: Identifier[405,408] name="log"
              arguments: MemberExpression[409,429]
                object: NewExpression[409,427]
                  callee: MemberExpression[413,424]
                    object: Identifier[413,418] name="shape"
                    property: Identifier[419,424] name="Point"
                  arguments: Literal[425,426] value=3 raw="3"
                property: Identifier[428,429] name="x"
          body[8]: VariableDeclaration[433,503] kind="const"
            declarations: VariableDeclarator[439,502]
              id: Identifier[439,443] name="kept"
              init: ObjectExpression[446,502]
                properties: Property[450,499] kind="init"
                  key: Identifier[450,454] name="Make"
                  value: FunctionExpression[456,499]
                    body: BlockStatement[468,499]
                      body: ReturnStatement[473,495]
                        argument: ObjectExpression[480,494]
                          properties: Property[482,492] kind="init"
                            key: Identifier[482,486] name="made"
                            value: Literal[488,492] value=true raw="true"
          body[9]: ExpressionStatement[505,539]
            expression: CallExpression[505,538]
              callee: MemberExpression[505,516]
                object: Identifier[505,512] name="console"
                property: Identifier[513,516] name="log"
              arguments: MemberExpression[517,537]
                object: NewExpression[517,532]
                  callee: MemberExpression[521,530]
                    object: Identifier[521,525] name="kept"
                    property: Identifier[526,530] name="Make"
                property: Identifier[533,537] name="made"
  body[1]: ExpressionStatement[547,837]
    expression: AssignmentExpression[547,836] operator="="
      left: MemberExpression[547,572]
        object: Identifier[547,557] name="globalThis"
        property: Identifier[558,572] name="checkPrototype"
      right: FunctionExpression[575,836]
        body: BlockStatement[587,836]
          body[0]: VariableDeclaration[590,648] kind="const"
            declarations: VariableDeclarator[596,647]
              id: Identifier[596,599] name="api"
              init: ObjectExpression[602,647]
                properties: Property[604,645] kind="init"
                  key: Identifier[604,609] name="Point"
                  value: FunctionExpression[611,645]
                    body: BlockStatement[623,645]
                      body: ExpressionStatement[625,643]
                        expression: AssignmentExpression[625,642] operator="="
                          left: MemberExpression[625,635]
                            object: ThisExpression[625,629]
                            property: Identifier[630,635] name="point"
                          right: Literal[638,642] value=true raw="true"
          body[1]: VariableDeclaration[650,660] kind="let"
            declarations: VariableDeclarator[654,659]
              id: Identifier[654,659] name="first"
          body[2]: ForStatement[662,834]
            init: VariableDeclaration[667,680] kind="let"
              declarations: VariableDeclarator[671,680]
                id: Identifier[671,676] name="index"
                init: Literal[679,680] value=0 raw="0"
            test: BinaryExpression[682,691] operator="<"
              left: Identifier[682,687] name="index"
              right: Literal[690,691] value=2 raw="2"
            update: UpdateExpression[693,700] operator="++"
              argument: Identifier[693,698] name="index"
            body: BlockStatement[702,834]
              body[0]: VariableDeclaration[706,763] kind="const"
                declarations: VariableDeclarator[712,762]
                  id: Identifier[712,721] name="prototype"
                  init: CallExpression[724,762]
                    callee: MemberExpression[724,745]
                      object: Identifier[724,730] name="Object"
                      property: Identifier[731,745] name="getPrototypeOf"
                    arguments: NewExpression[746,761]
                      callee: MemberExpression[750,759]
                        object: Identifier[750,753] name="api"
                        property: Identifier[754,759] name="Point"
              body[1]: IfStatement[766,810]
                test: Identifier[770,775] name="index"
                consequent: ExpressionStatement[777,810]
                  expression: CallExpression[777,809]
                    callee: MemberExpression[777,788]
                      object: Identifier[777,784] name="console"
                      property: Identifier[785,788] name="log"
                    arguments: BinaryExpression[789,808] operator="==="
                      left: Identifier[789,794] name="first"
                      right: Identifier[799,808] name="prototype"
              body[2]: ExpressionStatement[813,831]
                expression: AssignmentExpression[813,830] operator="="
                  left: Identifier[813,818] name="first"
                  right: Identifier[821,830] name="prototype"
  body[2]: ExpressionStatement[838,866]
    expression: CallExpression[838,865]
      callee: MemberExpression[838,863]
        object: Identifier[838,848] name="globalThis"
        property: Identifier[849,863] name="checkPrototype"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    function effect(label) {
      console.log(label);
      return [1];
    }
    const factory = { make: function() {} };
    new factory.make(...effect("statement"));
    const api = { h() {}, H: function() {} };
    var call = api.h(...effect("call"));
    var built = new api.H(...effect("new"));
    const shape =
      {
        Point: function(x) {
          this.x = x;
        }
      };
    console.log(new shape.Point(3).x);
    const kept =
      {
        Make: function() {
          return { made: true };
        }
      };
    console.log((new kept.Make).made);
  }
)();
globalThis.checkPrototype =
  function() {
    const api =
      {
        Point: function() {
          this.point = true;
        }
      };
    let first;
    for (let index = 0; index < 2; index++) {
      const prototype = Object.getPrototypeOf(new api.Point);
      if (index) console.log(first === prototype);
      first = prototype;
    }
  };
globalThis.checkPrototype();
```

## prints {"mode":"minify"}: code

```
(function(){function effect(label){console.log(label);return[1]}const factory={make:function(){}};new factory.make(...effect("statement"));const api={h(){},H:function(){}};var call=api.h(...effect("call"));var built=new api.H(...effect("new"));const shape={Point:function(x){this.x=x}};console.log(new shape.Point(3).x);const kept={Make:function(){return{made:true}}};console.log((new kept.Make).made)})();globalThis.checkPrototype=function(){const api={Point:function(){this.point=true}};let first;for(let index=0;index<2;index++){const prototype=Object.getPrototypeOf(new api.Point);if(index)console.log(first===prototype);first=prototype}};globalThis.checkPrototype();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){function effect(label){console.log(label);return[1]}[...effect("statement")],[...effect("call")],[...effect("new")],console.log(new function(x){this.x=x}(3).x),console.log((new function(){return{made:!0}}).made)}(),globalThis.checkPrototype=function(){let api={Point:function(){this.point=!0}},first;for(let index=0;index<2;index++){let prototype=Object.getPrototypeOf(new api.Point);index&&console.log(first===prototype),first=prototype}},globalThis.checkPrototype();
```

## prints {"mode":"copy"}: code

```
(function () {
	function effect(label) {
		console.log(label);
		return [1];
	}
	const factory = { make: function () {} };
	/*#__PURE__*/ new factory.make(...effect("statement"));
	const api = { h() {}, H: function () {} };
	var call = /*#__PURE__*/ api.h(...effect("call"));
	var built = /*#__PURE__*/ new api.H(...effect("new"));
	const shape = {
		Point: function (x) {
			this.x = x;
		}
	};
	console.log(new shape.Point(3).x);
	const kept = {
		Make: function () {
			return { made: true };
		}
	};
	console.log(new kept.Make().made);
})();

globalThis.checkPrototype = function () {
	const api = { Point: function () { this.point = true; } };
	let first;
	for (let index = 0; index < 2; index++) {
		const prototype = Object.getPrototypeOf(new api.Point());
		if (index) console.log(first === prototype);
		first = prototype;
	}
};
globalThis.checkPrototype();

```
