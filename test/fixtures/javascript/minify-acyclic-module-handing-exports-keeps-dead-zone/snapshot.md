## tokenizes: tokens

```
var[0,3] name[4,11] =[12,13] {[14,15] num[17,18] :[18,19] function[20,28] ([29,30] name[30,36] ,[36,37] name[38,45] ,[45,46] name[47,54] )[54,55] {[56,57] comment[60,83|62,81|60,62]/* name[86,93] .[93,94] name[94,95] ([95,96] name[96,103] ,[103,104] {[105,106] name[107,113] :[113,114] ([115,116] )[116,117] =>[118,120] name[121,127] }[128,129] )[129,130] ;[130,131] name[134,139] ([139,140] name[140,147] )[147,148] ;[148,149] const[152,157] name[158,163] =[164,165] string[166,175|167,174]="Revenue" ;[175,176] function[179,187] name[188,194] ([194,195] )[195,196] {[197,198] return[202,208] name[209,214] ;[214,215] }[218,219] }[221,222] ,[222,223] num[225,226] :[226,227] function[228,236] ([237,238] name[238,244] ,[244,245] name[246,253] ,[253,254] name[255,262] )[262,263] {[264,265] comment[268,291|270,289|268,270]/* name[294,301] .[301,302] name[302,303] ([303,304] name[304,311] ,[311,312] {[313,314] name[315,321] :[321,322] ([323,324] )[324,325] =>[326,328] name[329,335] }[336,337] )[337,338] ;[338,339] name[342,347] ([347,348] name[348,357] [[357,358] num[358,359] ][359,360] )[360,361] ;[361,362] const[365,370] name[371,376] =[377,378] string[379,388|380,387]="Revenue" ;[388,389] function[392,400] name[401,407] ([407,408] )[408,409] {[410,411] return[415,421] name[422,427] ;[427,428] }[431,432] }[434,435] }[436,437] ;[437,438] end=439
```

## parses: tree

```
Program[0,439] sourceType="module"
  body: VariableDeclaration[0,438] kind="var"
    declarations: VariableDeclarator[4,437]
      id: Identifier[4,11] name="modules"
      init: ObjectExpression[14,437]
        properties[0]: Property[17,222] kind="init"
          key: Literal[17,18] value=1 raw="1"
          value: FunctionExpression[20,222]
            params[0]: Identifier[30,36] name="module"
            params[1]: Identifier[38,45] name="exports"
            params[2]: Identifier[47,54] name="require"
            body: BlockStatement[56,222]
              body[0]: ExpressionStatement[86,131]
                expression: CallExpression[86,130]
                  callee: MemberExpression[86,95]
                    object: Identifier[86,93] name="require"
                    property: Identifier[94,95] name="d"
                  arguments[0]: Identifier[96,103] name="exports"
                  arguments[1]: ObjectExpression[105,129]
                    properties: Property[107,127] kind="init"
                      key: Identifier[107,113] name="Metric"
                      value: ArrowFunctionExpression[115,127] expression
                        body: Identifier[121,127] name="Metric"
              body[1]: ExpressionStatement[134,149]
                expression: CallExpression[134,148]
                  callee: Identifier[134,139] name="early"
                  arguments: Identifier[140,147] name="exports"
              body[2]: VariableDeclaration[152,176] kind="const"
                declarations: VariableDeclarator[158,175]
                  id: Identifier[158,163] name="label"
                  init: Literal[166,175] value="Revenue" raw="\"Revenue\""
              body[3]: FunctionDeclaration[179,219]
                id: Identifier[188,194] name="Metric"
                body: BlockStatement[197,219]
                  body: ReturnStatement[202,215]
                    argument: Identifier[209,214] name="label"
        properties[1]: Property[225,435] kind="init"
          key: Literal[225,226] value=2 raw="2"
          value: FunctionExpression[228,435]
            params[0]: Identifier[238,244] name="module"
            params[1]: Identifier[246,253] name="exports"
            params[2]: Identifier[255,262] name="require"
            body: BlockStatement[264,435]
              body[0]: ExpressionStatement[294,339]
                expression: CallExpression[294,338]
                  callee: MemberExpression[294,303]
                    object: Identifier[294,301] name="require"
                    property: Identifier[302,303] name="d"
                  arguments[0]: Identifier[304,311] name="exports"
                  arguments[1]: ObjectExpression[313,337]
                    properties: Property[315,335] kind="init"
                      key: Identifier[315,321] name="Metric"
                      value: ArrowFunctionExpression[323,335] expression
                        body: Identifier[329,335] name="Metric"
              body[1]: ExpressionStatement[342,362]
                expression: CallExpression[342,361]
                  callee: Identifier[342,347] name="early"
                  arguments: MemberExpression[348,360] computed
                    object: Identifier[348,357] name="arguments"
                    property: Literal[358,359] value=1 raw="1"
              body[2]: VariableDeclaration[365,389] kind="const"
                declarations: VariableDeclarator[371,388]
                  id: Identifier[371,376] name="label"
                  init: Literal[379,388] value="Revenue" raw="\"Revenue\""
              body[3]: FunctionDeclaration[392,432]
                id: Identifier[401,407] name="Metric"
                body: BlockStatement[410,432]
                  body: ReturnStatement[415,428]
                    argument: Identifier[422,427] name="label"
```

## prints {"mode":"beautify"}: code

```
var modules = {
  1: function (module, exports, require) {
    require.d(exports, { Metric: () => Metric });
    early(exports);
    const label = "Revenue";
    function Metric() {
      return label;
    }
  },
  2: function (module, exports, require) {
    require.d(exports, { Metric: () => Metric });
    early(arguments[1]);
    const label = "Revenue";
    function Metric() {
      return label;
    }
  },
};
```

## prints {"mode":"minify"}: code

```
var modules={1:function(module,exports,require){require.d(exports,{Metric:()=>Metric});early(exports);const label="Revenue";function Metric(){return label}},2:function(module,exports,require){require.d(exports,{Metric:()=>Metric});early(arguments[1]);const label="Revenue";function Metric(){return label}}};
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
var modules={1:function(module,exports,require){require.d(exports,{Metric:()=>Metric}),early(exports);let label="Revenue";function Metric(){return label}},2:function(module,exports,require){require.d(exports,{Metric:()=>Metric}),early(arguments[1]);let label="Revenue";function Metric(){return label}}};
```

## prints {"mode":"copy"}: code

```
var modules = {
	1: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.d(exports, { Metric: () => Metric });
		early(exports);
		const label = "Revenue";
		function Metric() {
			return label;
		}
	},
	2: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.d(exports, { Metric: () => Metric });
		early(arguments[1]);
		const label = "Revenue";
		function Metric() {
			return label;
		}
	}
};

```
