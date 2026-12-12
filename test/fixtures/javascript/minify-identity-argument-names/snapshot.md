## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] {[7,8] function[10,18] name[19,27] ([27,28] name[28,33] )[33,34] {[35,36] return[39,45] name[46,51] ;[51,52] }[54,55] const[57,62] name[63,69] =[70,71] ([72,73] name[73,78] )[78,79] =>[80,82] name[83,88] ;[88,89] const[91,96] name[97,106] =[107,108] name[109,117] ([117,118] {[118,119] name[122,127] ([127,128] name[128,133] )[133,134] {[135,136] const[140,145] name[146,150] =[151,152] name[153,157] .[157,158] name[158,161] ([161,162] name[162,167] )[167,168] ;[168,169] return[173,179] name[180,184] </>/<=/>=[185,186] num[187,188] &&[189,191] name[192,196] </>/<=/>=[197,198] num[199,200] ?[201,202] string[203,207|204,206]="in" :[208,209] string[210,215|211,214]="out" ;[215,216] }[219,220] }[222,223] )[223,224] ;[224,225] const[227,232] name[233,240] =[241,242] name[243,249] ([249,250] {[250,251] name[254,258] :[258,259] {[260,261] name[262,269] :[269,270] ([271,272] name[272,273] )[273,274] =>[275,277] name[278,279] *[280,281] num[282,284] }[285,286] ,[286,287] name[290,297] :[297,298] {[299,300] name[304,311] :[311,312] ([313,314] name[314,315] )[315,316] =>[317,319] {[320,321] const[326,331] name[332,336] =[337,338] name[339,346] .[346,347] name[347,351] .[351,352] name[352,359] ([359,360] name[360,361] )[361,362] ;[362,363] return[368,374] name[375,379] </>/<=/>=[380,382] num[383,386] &&[387,389] name[390,394] </>/<=/>=[395,397] num[398,401] ?[402,403] num[404,405] :[406,407] num[408,409] ;[409,410] }[414,415] }[418,419] }[421,422] )[422,423] ;[423,424] const[426,431] name[432,436] =[437,438] name[439,447] ([447,448] [[448,449] ([452,453] name[453,454] )[454,455] =>[456,458] {[459,460] const[464,469] name[470,475] =[476,477] name[478,479] *[480,481] num[482,483] ;[483,484] return[488,494] ([495,496] )[496,497] =>[498,500] name[501,506] +/-[507,508] name[509,514] ;[514,515] }[518,519] ][521,522] )[522,523] ;[523,524] const[526,531] name[532,537] =[538,539] name[540,548] ([548,549] {[552,553] name[557,560] ([560,561] name[561,562] )[562,563] {[564,565] const[570,575] name[576,582] =[583,584] name[585,589] .[589,590] name[590,595] ([595,596] name[596,597] )[597,598] ;[598,599] name[604,605] ++/--[605,607] ;[607,608] return[613,619] name[620,626] +/-[627,628] name[629,630] ;[630,631] }[635,636] }[639,640] ,[640,641] {[644,645] name[646,652] :[652,653] true[654,658] }[659,660] )[662,663] ;[663,664] name[666,673] .[673,674] name[674,677] ([677,678] name[681,690] .[690,691] name[691,696] ([696,697] num[697,698] )[698,699] ,[699,700] name[703,712] .[712,713] name[713,718] ([718,719] num[719,720] )[720,721] ,[721,722] name[725,732] .[732,733] name[733,740] .[740,741] name[741,748] ([748,749] num[749,750] )[750,751] ,[751,752] name[755,762] .[762,763] name[763,770] .[770,771] name[771,778] ([778,779] num[779,780] )[780,781] ,[781,782] name[785,789] [[789,790] num[790,791] ][791,792] ([792,793] num[793,794] )[794,795] ([795,796] )[796,797] ,[797,798] name[801,806] .[806,807] name[807,810] ([810,811] num[811,814] )[814,815] )[817,818] ;[818,819] }[820,821] )[821,822] ([822,823] )[823,824] ;[824,825] end=826
```

## parses: tree

```
Program[0,826] sourceType="module"
  body: ExpressionStatement[0,825]
    expression: CallExpression[0,824]
      callee: ArrowFunctionExpression[1,821]
        body: BlockStatement[7,821]
          body[0]: FunctionDeclaration[10,55]
            id: Identifier[19,27] name="identity"
            params: Identifier[28,33] name="value"
            body: BlockStatement[35,55]
              body: ReturnStatement[39,52]
                argument: Identifier[46,51] name="value"
          body[1]: VariableDeclaration[57,89] kind="const"
            declarations: VariableDeclarator[63,88]
              id: Identifier[63,69] name="define"
              init: ArrowFunctionExpression[72,88] expression
                params: Identifier[73,78] name="value"
                body: Identifier[83,88] name="value"
          body[2]: VariableDeclaration[91,225] kind="const"
            declarations: VariableDeclarator[97,224]
              id: Identifier[97,106] name="component"
              init: CallExpression[109,224]
                callee: Identifier[109,117] name="identity"
                arguments: ObjectExpression[118,223]
                  properties: Property[122,220] method kind="init"
                    key: Identifier[122,127] name="setup"
                    value: FunctionExpression[127,220]
                      params: Identifier[128,133] name="props"
                      body: BlockStatement[135,220]
                        body[0]: VariableDeclaration[140,169] kind="const"
                          declarations: VariableDeclarator[146,168]
                            id: Identifier[146,150] name="size"
                            init: CallExpression[153,168]
                              callee: MemberExpression[153,161]
                                object: Identifier[153,157] name="Math"
                                property: Identifier[158,161] name="abs"
                              arguments: Identifier[162,167] name="props"
                        body[1]: ReturnStatement[173,216]
                          argument: ConditionalExpression[180,215]
                            test: LogicalExpression[180,200] operator="&&"
                              left: BinaryExpression[180,188] operator=">"
                                left: Identifier[180,184] name="size"
                                right: Literal[187,188] value=3 raw="3"
                              right: BinaryExpression[192,200] operator="<"
                                left: Identifier[192,196] name="size"
                                right: Literal[199,200] value=9 raw="9"
                            consequent: Literal[203,207] value="in" raw="\"in\""
                            alternate: Literal[210,215] value="out" raw="\"out\""
          body[3]: VariableDeclaration[227,424] kind="const"
            declarations: VariableDeclarator[233,423]
              id: Identifier[233,240] name="options"
              init: CallExpression[243,423]
                callee: Identifier[243,249] name="define"
                arguments: ObjectExpression[250,422]
                  properties[0]: Property[254,286] kind="init"
                    key: Identifier[254,258] name="base"
                    value: ObjectExpression[260,286]
                      properties: Property[262,284] kind="init"
                        key: Identifier[262,269] name="compute"
                        value: ArrowFunctionExpression[271,284] expression
                          params: Identifier[272,273] name="n"
                          body: BinaryExpression[278,284] operator="*"
                            left: Identifier[278,279] name="n"
                            right: Literal[282,284] value=30 raw="30"
                  properties[1]: Property[290,419] kind="init"
                    key: Identifier[290,297] name="derived"
                    value: ObjectExpression[299,419]
                      properties: Property[304,415] kind="init"
                        key: Identifier[304,311] name="compute"
                        value: ArrowFunctionExpression[313,415]
                          params: Identifier[314,315] name="n"
                          body: BlockStatement[320,415]
                            body[0]: VariableDeclaration[326,363] kind="const"
                              declarations: VariableDeclarator[332,362]
                                id: Identifier[332,336] name="base"
                                init: CallExpression[339,362]
                                  callee: MemberExpression[339,359]
                                    object: MemberExpression[339,351]
                                      object: Identifier[339,346] name="options"
                                      property: Identifier[347,351] name="base"
                                    property: Identifier[352,359] name="compute"
                                  arguments: Identifier[360,361] name="n"
                            body[1]: ReturnStatement[368,410]
                              argument: ConditionalExpression[375,409]
                                test: LogicalExpression[375,401] operator="&&"
                                  left: BinaryExpression[375,386] operator=">="
                                    left: Identifier[375,379] name="base"
                                    right: Literal[383,386] value=100 raw="100"
                                  right: BinaryExpression[390,401] operator="<="
                                    left: Identifier[390,394] name="base"
                                    right: Literal[398,401] value=199 raw="199"
                                consequent: Literal[404,405] value=3 raw="3"
                                alternate: Literal[408,409] value=2 raw="2"
          body[4]: VariableDeclaration[426,524] kind="const"
            declarations: VariableDeclarator[432,523]
              id: Identifier[432,436] name="list"
              init: CallExpression[439,523]
                callee: Identifier[439,447] name="identity"
                arguments: ArrayExpression[448,522]
                  elements: ArrowFunctionExpression[452,519]
                    params: Identifier[453,454] name="n"
                    body: BlockStatement[459,519]
                      body[0]: VariableDeclaration[464,484] kind="const"
                        declarations: VariableDeclarator[470,483]
                          id: Identifier[470,475] name="twice"
                          init: BinaryExpression[478,483] operator="*"
                            left: Identifier[478,479] name="n"
                            right: Literal[482,483] value=2 raw="2"
                      body[1]: ReturnStatement[488,515]
                        argument: ArrowFunctionExpression[495,514] expression
                          body: BinaryExpression[501,514] operator="+"
                            left: Identifier[501,506] name="twice"
                            right: Identifier[509,514] name="twice"
          body[5]: VariableDeclaration[526,664] kind="const"
            declarations: VariableDeclarator[532,663]
              id: Identifier[532,537] name="extra"
              init: CallExpression[540,663]
                callee: Identifier[540,548] name="identity"
                arguments[0]: ObjectExpression[552,640]
                  properties: Property[557,636] method kind="init"
                    key: Identifier[557,560] name="run"
                    value: FunctionExpression[560,636]
                      params: Identifier[561,562] name="n"
                      body: BlockStatement[564,636]
                        body[0]: VariableDeclaration[570,599] kind="const"
                          declarations: VariableDeclarator[576,598]
                            id: Identifier[576,582] name="before"
                            init: CallExpression[585,598]
                              callee: MemberExpression[585,595]
                                object: Identifier[585,589] name="Math"
                                property: Identifier[590,595] name="floor"
                              arguments: Identifier[596,597] name="n"
                        body[1]: ExpressionStatement[604,608]
                          expression: UpdateExpression[604,607] operator="++"
                            argument: Identifier[604,605] name="n"
                        body[2]: ReturnStatement[613,631]
                          argument: BinaryExpression[620,630] operator="+"
                            left: Identifier[620,626] name="before"
                            right: Identifier[629,630] name="n"
                arguments[1]: ObjectExpression[644,660]
                  properties: Property[646,658] kind="init"
                    key: Identifier[646,652] name="unread"
                    value: Literal[654,658] value=true raw="true"
          body[6]: ExpressionStatement[666,819]
            expression: CallExpression[666,818]
              callee: MemberExpression[666,677]
                object: Identifier[666,673] name="console"
                property: Identifier[674,677] name="log"
              arguments[0]: CallExpression[681,699]
                callee: MemberExpression[681,696]
                  object: Identifier[681,690] name="component"
                  property: Identifier[691,696] name="setup"
                arguments: Literal[697,698] value=5 raw="5"
              arguments[1]: CallExpression[703,721]
                callee: MemberExpression[703,718]
                  object: Identifier[703,712] name="component"
                  property: Identifier[713,718] name="setup"
                arguments: Literal[719,720] value=1 raw="1"
              arguments[2]: CallExpression[725,751]
                callee: MemberExpression[725,748]
                  object: MemberExpression[725,740]
                    object: Identifier[725,732] name="options"
                    property: Identifier[733,740] name="derived"
                  property: Identifier[741,748] name="compute"
                arguments: Literal[749,750] value=5 raw="5"
              arguments[3]: CallExpression[755,781]
                callee: MemberExpression[755,778]
                  object: MemberExpression[755,770]
                    object: Identifier[755,762] name="options"
                    property: Identifier[763,770] name="derived"
                  property: Identifier[771,778] name="compute"
                arguments: Literal[779,780] value=1 raw="1"
              arguments[4]: CallExpression[785,797]
                callee: CallExpression[785,795]
                  callee: MemberExpression[785,792] computed
                    object: Identifier[785,789] name="list"
                    property: Literal[790,791] value=0 raw="0"
                  arguments: Literal[793,794] value=2 raw="2"
              arguments[5]: CallExpression[801,815]
                callee: MemberExpression[801,810]
                  object: Identifier[801,806] name="extra"
                  property: Identifier[807,810] name="run"
                arguments: Literal[811,814] value=2.5 raw="2.5"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    function identity(value) {
      return value;
    }
    const define = value => value;
    const component =
      identity(
        {
          setup(props) {
            const size = Math.abs(props);
            return size > 3 && size < 9 ? "in" : "out";
          }
        }
      );
    const options =
      define(
        {
          base: { compute: n => n * 30 },
          derived: {
            compute: n => {
              const base = options.base.compute(n);
              return base >= 100 && base <= 199 ? 3 : 2;
            }
          }
        }
      );
    const list =
      identity(
        [
          n => {
            const twice = n * 2;
            return () => twice + twice;
          }
        ]
      );
    const extra =
      identity(
        {
          run(n) {
            const before = Math.floor(n);
            n++;
            return before + n;
          }
        },
        { unread: true }
      );
    console.log(
      component.setup(5),
      component.setup(1),
      options.derived.compute(5),
      options.derived.compute(1),
      list[0](2)(),
      extra.run(2.5)
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{function identity(value){return value}const define=value=>value;const component=identity({setup(props){const size=Math.abs(props);return size>3&&size<9?"in":"out"}});const options=define({base:{compute:n=>n*30},derived:{compute:n=>{const base=options.base.compute(n);return base>=100&&base<=199?3:2}}});const list=identity([n=>{const twice=n*2;return()=>twice+twice}]);const extra=identity({run(n){const before=Math.floor(n);n++;return before+n}},{unread:true});console.log(component.setup(5),component.setup(1),options.derived.compute(5),options.derived.compute(1),list[0](2)(),extra.run(2.5))})();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
{let e={setup(e){let t=Math.abs(e);return t>3&&t<9?"in":"out"}},t={base:{compute:e=>e*30},derived:{compute:e=>{let n=t.base.compute(e);return n>=100&&n<=199?3:2}}},n=[e=>{let t=e*2;return()=>t+t}],o={run(e){let t=Math.floor(e);return e++,t+e}};console.log(e.setup(5),e.setup(1),t.derived.compute(5),t.derived.compute(1),n[0](2)(),o.run(2.5))}
```

## prints {"mode":"copy"}: code

```
(() => {
	function identity(value) {
		return value;
	}
	const define = (value) => value;
	const component = identity({
		setup(props) {
			const size = Math.abs(props);
			return size > 3 && size < 9 ? "in" : "out";
		}
	});
	const options = define({
		base: { compute: (n) => n * 30 },
		derived: {
			compute: (n) => {
				const base = options.base.compute(n);
				return base >= 100 && base <= 199 ? 3 : 2;
			}
		}
	});
	const list = identity([
		(n) => {
			const twice = n * 2;
			return () => twice + twice;
		}
	]);
	const extra = identity(
		{
			run(n) {
				const before = Math.floor(n);
				n++;
				return before + n;
			}
		},
		{ unread: true }
	);
	console.log(
		component.setup(5),
		component.setup(1),
		options.derived.compute(5),
		options.derived.compute(1),
		list[0](2)(),
		extra.run(2.5)
	);
})();

```
