## tokenizes: tokens

```
var[0,3] name[4,11] =[12,13] {[14,15] num[17,18] :[18,19] function[20,28] ([29,30] name[30,36] ,[36,37] name[38,45] ,[45,46] name[47,54] )[54,55] {[56,57] comment[60,83|62,81|60,62]/* name[86,93] .[93,94] name[94,95] ([95,96] name[96,103] )[103,104] ;[104,105] name[108,115] .[115,116] name[116,117] ([117,118] name[118,125] ,[125,126] {[127,128] default[129,136] :[136,137] ([138,139] )[139,140] =>[141,143] name[144,148] }[149,150] )[150,151] ;[151,152] name[155,158] name[159,164] =[165,166] num[167,168] ;[168,169] const[172,177] name[178,183] =[184,185] {[186,187] }[187,188] ;[188,189] const[192,197] name[198,201] =[202,203] {[204,205] name[209,217] ([217,218] )[218,219] {[220,221] name[226,231] ++/--[231,233] ;[233,234] return[239,245] string[246,249|247,248]="x" ;[249,250] }[254,255] }[258,259] ;[259,260] const[263,268] name[269,273] =[274,275] ([276,277] name[277,282] )[282,283] =>[284,286] [[287,288] name[288,293] [[293,294] name[294,297] ][297,298] ,[298,299] name[300,305] ][305,306] ;[306,307] function[310,318] name[319,323] ([323,324] )[324,325] {[326,327] return[331,337] [[338,339] name[339,343] ([343,344] name[344,349] )[349,350] ,[350,351] name[352,356] ([356,357] name[357,362] )[362,363] ][363,364] ;[364,365] }[368,369] }[371,372] }[373,374] ;[374,375] var[376,379] name[380,387] =[388,389] {[390,391] name[393,394] :[394,395] function[396,404] ([405,406] name[406,412] )[412,413] {[414,415] name[418,424] .[424,425] name[425,439] ([439,440] name[440,446] ,[446,447] string[448,460|449,459]="__esModule" ,[460,461] {[462,463] name[464,469] :[469,470] true[471,475] }[476,477] )[477,478] ;[478,479] }[481,482] ,[482,483] name[485,486] :[486,487] function[488,496] ([497,498] name[498,504] ,[504,505] name[506,513] )[513,514] {[515,516] for[519,522] ([523,524] var[524,527] name[528,532] in[533,535] name[536,543] )[543,544] {[545,546] name[550,556] .[556,557] name[557,571] ([571,572] name[572,578] ,[578,579] name[580,584] ,[584,585] {[586,587] name[588,598] :[598,599] true[600,604] ,[604,605] name[606,609] :[609,610] name[611,618] [[618,619] name[619,623] ][623,624] }[625,626] )[626,627] ;[627,628] }[631,632] }[634,635] }[636,637] ;[637,638] var[639,642] name[643,650] =[651,652] {[653,654] }[654,655] ;[655,656] name[657,664] [[664,665] num[665,666] ][666,667] ([667,668] {[668,669] name[670,677] :[677,678] name[679,686] }[687,688] ,[688,689] name[690,697] ,[697,698] name[699,706] )[706,707] ;[707,708] name[709,716] .[716,717] name[717,720] ([720,721] name[721,725] .[725,726] name[726,735] ([735,736] name[736,743] .[743,744] default[744,751] ([751,752] )[752,753] )[753,754] )[754,755] ;[755,756] end=757
```

## parses: tree

```
Program[0,757] sourceType="module"
  body[0]: VariableDeclaration[0,375] kind="var"
    declarations: VariableDeclarator[4,374]
      id: Identifier[4,11] name="modules"
      init: ObjectExpression[14,374]
        properties: Property[17,372] kind="init"
          key: Literal[17,18] value=1 raw="1"
          value: FunctionExpression[20,372]
            params[0]: Identifier[30,36] name="module"
            params[1]: Identifier[38,45] name="exports"
            params[2]: Identifier[47,54] name="require"
            body: BlockStatement[56,372]
              body[0]: ExpressionStatement[86,105]
                expression: CallExpression[86,104]
                  callee: MemberExpression[86,95]
                    object: Identifier[86,93] name="require"
                    property: Identifier[94,95] name="r"
                  arguments: Identifier[96,103] name="exports"
              body[1]: ExpressionStatement[108,152]
                expression: CallExpression[108,151]
                  callee: MemberExpression[108,117]
                    object: Identifier[108,115] name="require"
                    property: Identifier[116,117] name="d"
                  arguments[0]: Identifier[118,125] name="exports"
                  arguments[1]: ObjectExpression[127,150]
                    properties: Property[129,148] kind="init"
                      key: Identifier[129,136] name="default"
                      value: ArrowFunctionExpression[138,148] expression
                        body: Identifier[144,148] name="Page"
              body[2]: VariableDeclaration[155,169] kind="let"
                declarations: VariableDeclarator[159,168]
                  id: Identifier[159,164] name="count"
                  init: Literal[167,168] value=0 raw="0"
              body[3]: VariableDeclaration[172,189] kind="const"
                declarations: VariableDeclarator[178,188]
                  id: Identifier[178,183] name="table"
                  init: ObjectExpression[186,188]
              body[4]: VariableDeclaration[192,260] kind="const"
                declarations: VariableDeclarator[198,259]
                  id: Identifier[198,201] name="key"
                  init: ObjectExpression[204,259]
                    properties: Property[209,255] method kind="init"
                      key: Identifier[209,217] name="toString"
                      value: FunctionExpression[217,255]
                        body: BlockStatement[220,255]
                          body[0]: ExpressionStatement[226,234]
                            expression: UpdateExpression[226,233] operator="++"
                              argument: Identifier[226,231] name="count"
                          body[1]: ReturnStatement[239,250]
                            argument: Literal[246,249] value="x" raw="\"x\""
              body[5]: VariableDeclaration[263,307] kind="const"
                declarations: VariableDeclarator[269,306]
                  id: Identifier[269,273] name="pair"
                  init: ArrowFunctionExpression[276,306] expression
                    params: Identifier[277,282] name="value"
                    body: ArrayExpression[287,306]
                      elements[0]: MemberExpression[288,298] computed
                        object: Identifier[288,293] name="table"
                        property: Identifier[294,297] name="key"
                      elements[1]: Identifier[300,305] name="value"
              body[6]: FunctionDeclaration[310,369]
                id: Identifier[319,323] name="Page"
                body: BlockStatement[326,369]
                  body: ReturnStatement[331,365]
                    argument: ArrayExpression[338,364]
                      elements[0]: CallExpression[339,350]
                        callee: Identifier[339,343] name="pair"
                        arguments: Identifier[344,349] name="count"
                      elements[1]: CallExpression[352,363]
                        callee: Identifier[352,356] name="pair"
                        arguments: Identifier[357,362] name="count"
  body[1]: VariableDeclaration[376,638] kind="var"
    declarations: VariableDeclarator[380,637]
      id: Identifier[380,387] name="require"
      init: ObjectExpression[390,637]
        properties[0]: Property[393,482] kind="init"
          key: Identifier[393,394] name="r"
          value: FunctionExpression[396,482]
            params: Identifier[406,412] name="target"
            body: BlockStatement[414,482]
              body: ExpressionStatement[418,479]
                expression: CallExpression[418,478]
                  callee: MemberExpression[418,439]
                    object: Identifier[418,424] name="Object"
                    property: Identifier[425,439] name="defineProperty"
                  arguments[0]: Identifier[440,446] name="target"
                  arguments[1]: Literal[448,460] value="__esModule" raw="\"__esModule\""
                  arguments[2]: ObjectExpression[462,477]
                    properties: Property[464,475] kind="init"
                      key: Identifier[464,469] name="value"
                      value: Literal[471,475] value=true raw="true"
        properties[1]: Property[485,635] kind="init"
          key: Identifier[485,486] name="d"
          value: FunctionExpression[488,635]
            params[0]: Identifier[498,504] name="target"
            params[1]: Identifier[506,513] name="getters"
            body: BlockStatement[515,635]
              body: ForInStatement[519,632]
                left: VariableDeclaration[524,532] kind="var"
                  declarations: VariableDeclarator[528,532]
                    id: Identifier[528,532] name="name"
                right: Identifier[536,543] name="getters"
                body: BlockStatement[545,632]
                  body: ExpressionStatement[550,628]
                    expression: CallExpression[550,627]
                      callee: MemberExpression[550,571]
                        object: Identifier[550,556] name="Object"
                        property: Identifier[557,571] name="defineProperty"
                      arguments[0]: Identifier[572,578] name="target"
                      arguments[1]: Identifier[580,584] name="name"
                      arguments[2]: ObjectExpression[586,626]
                        properties[0]: Property[588,604] kind="init"
                          key: Identifier[588,598] name="enumerable"
                          value: Literal[600,604] value=true raw="true"
                        properties[1]: Property[606,624] kind="init"
                          key: Identifier[606,609] name="get"
                          value: MemberExpression[611,624] computed
                            object: Identifier[611,618] name="getters"
                            property: Identifier[619,623] name="name"
  body[2]: VariableDeclaration[639,656] kind="var"
    declarations: VariableDeclarator[643,655]
      id: Identifier[643,650] name="exports"
      init: ObjectExpression[653,655]
  body[3]: ExpressionStatement[657,708]
    expression: CallExpression[657,707]
      callee: MemberExpression[657,667] computed
        object: Identifier[657,664] name="modules"
        property: Literal[665,666] value=1 raw="1"
      arguments[0]: ObjectExpression[668,688]
        properties: Property[670,686] kind="init"
          key: Identifier[670,677] name="exports"
          value: Identifier[679,686] name="exports"
      arguments[1]: Identifier[690,697] name="exports"
      arguments[2]: Identifier[699,706] name="require"
  body[4]: ExpressionStatement[709,756]
    expression: CallExpression[709,755]
      callee: MemberExpression[709,720]
        object: Identifier[709,716] name="console"
        property: Identifier[717,720] name="log"
      arguments: CallExpression[721,754]
        callee: MemberExpression[721,735]
          object: Identifier[721,725] name="JSON"
          property: Identifier[726,735] name="stringify"
        arguments: CallExpression[736,753]
          callee: MemberExpression[736,751]
            object: Identifier[736,743] name="exports"
            property: Identifier[744,751] name="default"
```

## prints {"mode":"beautify"}: code

```
var modules = {
  1: function (module, exports, require) {
    require.r(exports);
    require.d(exports, { default: () => Page });
    let count = 0;
    const table = {};
    const key = {
      toString() {
        count++;
        return "x";
      },
    };
    const pair = (value) => [table[key], value];
    function Page() {
      return [pair(count), pair(count)];
    }
  },
};
var require = {
  r: function (target) {
    Object.defineProperty(target, "__esModule", { value: true });
  },
  d: function (target, getters) {
    for (var name in getters) {
      Object.defineProperty(
        target,
        name,
        { enumerable: true, get: getters[name] }
      );
    }
  },
};
var exports = {};
modules[1]({ exports: exports }, exports, require);
console.log(JSON.stringify(exports.default()));
```

## prints {"mode":"minify"}: code

```
var modules={1:function(module,exports,require){require.r(exports);require.d(exports,{default:()=>Page});let count=0;const table={};const key={toString(){count++;return"x"}};const pair=value=>[table[key],value];function Page(){return[pair(count),pair(count)]}}};var require={r:function(target){Object.defineProperty(target,"__esModule",{value:true})},d:function(target,getters){for(var name in getters){Object.defineProperty(target,name,{enumerable:true,get:getters[name]})}}};var exports={};modules[1]({exports:exports},exports,require);console.log(JSON.stringify(exports.default()));
```

## prints {"mode":"minify","compress":{"toplevel":false,"pure_conversions":false},"mangle":false}: code

```
var modules={1:function(module,exports,require){require.r(exports),require.d(exports,{default:()=>Page});let count=0,table={},key={toString:()=>(count++,"x")},pair=value=>[table[key],value];function Page(){return[pair(count),pair(count)]}}},require={r:function(target){Object.defineProperty(target,"__esModule",{value:!0})},d:function(target,getters){for(var name in getters)Object.defineProperty(target,name,{enumerable:!0,get:getters[name]})}},exports={};modules[1]({exports:exports},exports,require),console.log(JSON.stringify(exports.default()));
```

## prints {"mode":"copy"}: code

```
var modules = {
	1: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		let count = 0;
		const table = {};
		const key = {
			toString() {
				count++;
				return "x";
			}
		};
		const pair = (value) => [table[key], value];
		function Page() {
			return [pair(count), pair(count)];
		}
	}
};
var require = {
	r: function (target) {
		Object.defineProperty(target, "__esModule", { value: true });
	},
	d: function (target, getters) {
		for (var name in getters) {
			Object.defineProperty(target, name, { enumerable: true, get: getters[name] });
		}
	}
};
var exports = {};
modules[1]({ exports: exports }, exports, require);
console.log(JSON.stringify(exports.default()));

```
