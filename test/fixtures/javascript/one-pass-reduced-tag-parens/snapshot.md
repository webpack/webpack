## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] ([13,14] function[14,22] ([23,24] )[24,25] {[26,27] function[29,37] name[38,44] ([44,45] )[45,46] {[47,48] return[51,57] ([58,59] )[59,60] =>[61,63] ([64,65] {[65,66] }[66,67] `[67,68] template[68,69] `[69,70] )[70,71] ;[71,72] }[74,75] function[77,85] name[86,91] ([91,92] )[92,93] {[94,95] return[98,104] ([105,106] )[106,107] =>[108,110] ([111,112] {[112,113] }[113,114] `[114,115] template[115,116] `[116,117] )[117,118] ;[118,119] }[121,122] function[124,132] name[133,139] ([139,140] )[140,141] {[142,143] return[146,152] ([153,154] )[154,155] =>[156,158] ([159,160] {[160,161] }[161,162] .[162,163] name[163,166] )[166,167] ;[167,168] }[170,171] return[173,179] [[180,181] function[184,192] ([193,194] )[194,195] {[196,197] return[201,207] name[208,214] ([214,215] )[215,216] ([216,217] )[217,218] ;[218,219] }[222,223] ,[223,224] function[227,235] ([236,237] )[237,238] {[239,240] return[244,250] num[251,252] +/-[253,254] name[255,260] ([260,261] )[261,262] ([262,263] )[263,264] ;[264,265] }[268,269] ,[269,270] function[273,281] ([282,283] )[283,284] {[285,286] return[290,296] name[297,303] ([303,304] )[304,305] ([305,306] )[306,307] ;[307,308] }[311,312] ][314,315] ;[315,316] }[317,318] )[318,319] ([319,320] )[320,321] ;[321,322] name[323,330] .[330,331] name[331,334] ([334,335] name[335,341] .[341,342] name[342,348] ,[348,349] name[350,356] [[356,357] num[357,358] ][358,359] ([359,360] )[360,361] )[361,362] ;[362,363] end=364
```

## parses: tree

```
Program[0,364] sourceType="module"
  body[0]: VariableDeclaration[0,322] kind="var"
    declarations: VariableDeclarator[4,321]
      id: Identifier[4,10] name="checks"
      init: CallExpression[13,321]
        callee: FunctionExpression[14,318]
          body: BlockStatement[26,318]
            body[0]: FunctionDeclaration[29,75]
              id: Identifier[38,44] name="object"
              body: BlockStatement[47,75]
                body: ReturnStatement[51,72]
                  argument: ArrowFunctionExpression[58,71] expression
                    body: TaggedTemplateExpression[65,70]
                      tag: ObjectExpression[65,67]
                      quasi: TemplateLiteral[67,70]
                        quasis: TemplateElement[68,69] value={"raw":"x","cooked":"x"} tail
            body[1]: FunctionDeclaration[77,122]
              id: Identifier[86,91] name="added"
              body: BlockStatement[94,122]
                body: ReturnStatement[98,119]
                  argument: ArrowFunctionExpression[105,118] expression
                    body: TaggedTemplateExpression[112,117]
                      tag: ObjectExpression[112,114]
                      quasi: TemplateLiteral[114,117]
                        quasis: TemplateElement[115,116] value={"raw":"x","cooked":"x"} tail
            body[2]: FunctionDeclaration[124,171]
              id: Identifier[133,139] name="member"
              body: BlockStatement[142,171]
                body: ReturnStatement[146,168]
                  argument: ArrowFunctionExpression[153,167] expression
                    body: MemberExpression[160,166]
                      object: ObjectExpression[160,162]
                      property: Identifier[163,166] name="key"
            body[3]: ReturnStatement[173,316]
              argument: ArrayExpression[180,315]
                elements[0]: FunctionExpression[184,223]
                  body: BlockStatement[196,223]
                    body: ReturnStatement[201,219]
                      argument: CallExpression[208,218]
                        callee: CallExpression[208,216]
                          callee: Identifier[208,214] name="object"
                elements[1]: FunctionExpression[227,269]
                  body: BlockStatement[239,269]
                    body: ReturnStatement[244,265]
                      argument: BinaryExpression[251,264] operator="+"
                        left: Literal[251,252] value=1 raw="1"
                        right: CallExpression[255,264]
                          callee: CallExpression[255,262]
                            callee: Identifier[255,260] name="added"
                elements[2]: FunctionExpression[273,312]
                  body: BlockStatement[285,312]
                    body: ReturnStatement[290,308]
                      argument: CallExpression[297,307]
                        callee: CallExpression[297,305]
                          callee: Identifier[297,303] name="member"
  body[1]: ExpressionStatement[323,363]
    expression: CallExpression[323,362]
      callee: MemberExpression[323,334]
        object: Identifier[323,330] name="console"
        property: Identifier[331,334] name="log"
      arguments[0]: MemberExpression[335,348]
        object: Identifier[335,341] name="checks"
        property: Identifier[342,348] name="length"
      arguments[1]: CallExpression[350,361]
        callee: MemberExpression[350,359] computed
          object: Identifier[350,356] name="checks"
          property: Literal[357,358] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var checks =
  function () {
    function object() {
      return () => ({}`x`);
    }
    function added() {
      return () => ({}`x`);
    }
    function member() {
      return () => ({}.key);
    }
    return [
      function () {
        return object()();
      },
      function () {
        return 1 + added()();
      },
      function () {
        return member()();
      }
    ];
  }();
console.log(checks.length, checks[2]());
```

## prints {"mode":"minify"}: code

```
var checks=function(){function object(){return()=>({}`x`)}function added(){return()=>({}`x`)}function member(){return()=>({}.key)}return[function(){return object()()},function(){return 1+added()()},function(){return member()()}]}();console.log(checks.length,checks[2]());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var checks=[function(){return{}`x`},function(){return 1+{}`x`},function(){return{}.key}];console.log(checks.length,checks[2]());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var checks=[function(){return{}`x`},function(){return 1+{}`x`},function(){return{}.key}];console.log(checks.length,checks[2]());
```

## prints {"mode":"copy"}: code

```
var checks = (function () {
	function object() {
		return () => ({}`x`);
	}
	function added() {
		return () => ({}`x`);
	}
	function member() {
		return () => ({}.key);
	}
	return [
		function () {
			return object()();
		},
		function () {
			return 1 + added()();
		},
		function () {
			return member()();
		}
	];
})();
console.log(checks.length, checks[2]());

```
