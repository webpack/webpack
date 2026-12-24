## tokenizes: tokens

```
var[0,3] name[4,11] =[12,13] {[14,15] num[17,18] :[18,19] function[20,28] ([29,30] name[30,36] ,[36,37] name[38,45] ,[45,46] name[47,54] )[54,55] {[56,57] comment[60,83|62,81|60,62]/* name[86,93] .[93,94] name[94,95] ([95,96] name[96,103] )[103,104] ;[104,105] name[108,115] .[115,116] name[116,117] ([117,118] name[118,125] ,[125,126] {[127,128] name[129,135] :[135,136] ([137,138] )[138,139] =>[140,142] name[143,149] ,[149,150] name[151,156] :[156,157] ([158,159] )[159,160] =>[161,163] name[164,169] }[170,171] )[171,172] ;[172,173] const[176,181] name[182,188] =[189,190] [[191,192] num[192,193] ,[193,194] num[195,196] ,[196,197] num[198,199] ][199,200] .[200,201] name[201,204] ([204,205] ([205,206] name[206,211] )[211,212] =>[213,215] name[216,221] *[222,223] num[224,225] )[225,226] ;[226,227] const[230,235] name[236,241] =[242,243] string[244,253|245,252]="Revenue" ;[253,254] const[257,262] name[263,269] =[270,271] ([272,273] name[273,278] )[278,279] =>[280,282] name[283,288] +/-[289,290] string[291,295|292,294]=": " +/-[296,297] name[298,303] ;[303,304] function[307,315] name[316,322] ([322,323] name[323,330] )[330,331] {[332,333] return[337,343] name[344,350] ([350,351] name[351,358] .[358,359] name[359,365] )[365,366] +/-[367,368] name[369,375] .[375,376] name[376,380] ([380,381] )[381,382] ;[382,383] }[386,387] function[390,398] name[399,404] ([404,405] )[405,406] {[407,408] return[412,418] name[419,424] ;[424,425] }[428,429] }[431,432] }[433,434] ;[434,435] end=436
```

## parses: tree

```
Program[0,436] sourceType="module"
  body: VariableDeclaration[0,435] kind="var"
    declarations: VariableDeclarator[4,434]
      id: Identifier[4,11] name="modules"
      init: ObjectExpression[14,434]
        properties: Property[17,432] kind="init"
          key: Literal[17,18] value=1 raw="1"
          value: FunctionExpression[20,432]
            params[0]: Identifier[30,36] name="module"
            params[1]: Identifier[38,45] name="exports"
            params[2]: Identifier[47,54] name="require"
            body: BlockStatement[56,432]
              body[0]: ExpressionStatement[86,105]
                expression: CallExpression[86,104]
                  callee: MemberExpression[86,95]
                    object: Identifier[86,93] name="require"
                    property: Identifier[94,95] name="r"
                  arguments: Identifier[96,103] name="exports"
              body[1]: ExpressionStatement[108,173]
                expression: CallExpression[108,172]
                  callee: MemberExpression[108,117]
                    object: Identifier[108,115] name="require"
                    property: Identifier[116,117] name="d"
                  arguments[0]: Identifier[118,125] name="exports"
                  arguments[1]: ObjectExpression[127,171]
                    properties[0]: Property[129,149] kind="init"
                      key: Identifier[129,135] name="Metric"
                      value: ArrowFunctionExpression[137,149] expression
                        body: Identifier[143,149] name="Metric"
                    properties[1]: Property[151,169] kind="init"
                      key: Identifier[151,156] name="Other"
                      value: ArrowFunctionExpression[158,169] expression
                        body: Identifier[164,169] name="Other"
              body[2]: VariableDeclaration[176,227] kind="const"
                declarations: VariableDeclarator[182,226]
                  id: Identifier[182,188] name="counts"
                  init: CallExpression[191,226]
                    callee: MemberExpression[191,204]
                      object: ArrayExpression[191,200]
                        elements[0]: Literal[192,193] value=1 raw="1"
                        elements[1]: Literal[195,196] value=2 raw="2"
                        elements[2]: Literal[198,199] value=3 raw="3"
                      property: Identifier[201,204] name="map"
                    arguments: ArrowFunctionExpression[205,225] expression
                      params: Identifier[206,211] name="count"
                      body: BinaryExpression[216,225] operator="*"
                        left: Identifier[216,221] name="count"
                        right: Literal[224,225] value=2 raw="2"
              body[3]: VariableDeclaration[230,254] kind="const"
                declarations: VariableDeclarator[236,253]
                  id: Identifier[236,241] name="label"
                  init: Literal[244,253] value="Revenue" raw="\"Revenue\""
              body[4]: VariableDeclaration[257,304] kind="const"
                declarations: VariableDeclarator[263,303]
                  id: Identifier[263,269] name="format"
                  init: ArrowFunctionExpression[272,303] expression
                    params: Identifier[273,278] name="value"
                    body: BinaryExpression[283,303] operator="+"
                      left: BinaryExpression[283,295] operator="+"
                        left: Identifier[283,288] name="label"
                        right: Literal[291,295] value=": " raw="\": \""
                      right: Identifier[298,303] name="value"
              body[5]: FunctionDeclaration[307,387]
                id: Identifier[316,322] name="Metric"
                params: Identifier[323,330] name="records"
                body: BlockStatement[332,387]
                  body: ReturnStatement[337,383]
                    argument: BinaryExpression[344,382] operator="+"
                      left: CallExpression[344,366]
                        callee: Identifier[344,350] name="format"
                        arguments: MemberExpression[351,365]
                          object: Identifier[351,358] name="records"
                          property: Identifier[359,365] name="length"
                      right: CallExpression[369,382]
                        callee: MemberExpression[369,380]
                          object: Identifier[369,375] name="counts"
                          property: Identifier[376,380] name="join"
              body[6]: FunctionDeclaration[390,429]
                id: Identifier[399,404] name="Other"
                body: BlockStatement[407,429]
                  body: ReturnStatement[412,425]
                    argument: Identifier[419,424] name="label"
```

## prints {"mode":"beautify"}: code

```
var modules = {
  1: function (module, exports, require) {
    require.r(exports);
    require.d(exports, { Metric: () => Metric, Other: () => Other });
    const counts = [1, 2, 3].map((count) => count * 2);
    const label = "Revenue";
    const format = (value) => label + ": " + value;
    function Metric(records) {
      return format(records.length) + counts.join();
    }
    function Other() {
      return label;
    }
  },
};
```

## prints {"mode":"minify"}: code

```
var modules={1:function(module,exports,require){require.r(exports);require.d(exports,{Metric:()=>Metric,Other:()=>Other});const counts=[1,2,3].map(count=>count*2);const label="Revenue";const format=value=>label+": "+value;function Metric(records){return format(records.length)+counts.join()}function Other(){return label}}};
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
var modules={1:function(module,exports,require){require.r(exports),require.d(exports,{Metric:()=>Metric,Other:()=>Other});let counts=[1,2,3].map(count=>count*2),format=value=>"Revenue: "+value;function Metric(records){return format(records.length)+counts.join()}function Other(){return"Revenue"}}};
```

## prints {"mode":"copy"}: code

```
var modules = {
	1: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { Metric: () => Metric, Other: () => Other });
		const counts = [1, 2, 3].map((count) => count * 2);
		const label = "Revenue";
		const format = (value) => label + ": " + value;
		function Metric(records) {
			return format(records.length) + counts.join();
		}
		function Other() {
			return label;
		}
	}
};

```
