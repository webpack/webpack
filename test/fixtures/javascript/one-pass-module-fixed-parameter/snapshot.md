## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] {[12,13] name[15,17] :[17,18] function[19,27] ([28,29] name[29,35] ,[35,36] name[37,42] )[42,43] {[44,45] return[48,54] name[55,60] </>/<=/>=[61,63] num[64,65] ?[69,70] name[71,77] ([77,78] this[78,82] [[82,83] name[83,88] ][88,89] )[89,90] :[94,95] name[96,102] ([102,103] this[103,107] [[107,108] this[108,112] .[112,113] name[113,119] +/-[120,121] name[122,127] ][127,128] )[128,129] ;[129,130] }[132,133] }[134,135] ;[135,136] name[137,144] .[144,145] name[145,148] ([148,149] name[151,154] .[154,155] name[155,157] ([157,158] function[161,169] ([170,171] name[171,176] )[176,177] {[178,179] name[183,190] .[190,191] name[191,194] ([194,195] string[195,201|196,200]="call" ,[201,202] name[203,208] )[208,209] ;[209,210] return[214,220] name[221,226] ;[226,227] }[230,231] ,[231,232] {[235,236] name[240,247] :[247,248] function[249,257] ([258,259] )[259,260] {[261,262] name[267,274] .[274,275] name[275,278] ([278,279] string[279,288|280,287]="convert" )[288,289] ;[289,290] return[295,301] num[302,303] ;[303,304] }[308,309] }[312,313] )[315,316] )[317,318] ;[318,319] function[320,328] name[329,344] ([344,345] name[345,353] ,[353,354] name[355,360] )[360,361] {[362,363] name[365,374] [[374,375] num[375,376] ][376,377] =[378,379] function[380,388] ([389,390] )[390,391] {[392,393] name[396,403] .[403,404] name[404,407] ([407,408] string[408,421|409,420]="replacement" )[421,422] ;[422,423] }[425,426] ;[426,427] return[429,435] name[436,441] </>/<=/>=[442,444] num[445,446] ?[447,448] name[449,457] ([457,458] num[458,459] )[459,460] :[461,462] name[463,471] ([471,472] num[472,473] )[473,474] ;[474,475] }[476,477] name[478,485] .[485,486] name[486,489] ([489,490] name[492,507] ([507,508] function[508,516] ([517,518] name[518,523] )[523,524] {[525,526] name[529,536] .[536,537] name[537,540] ([540,541] string[541,552|542,551]="parameter" ,[552,553] name[554,559] )[559,560] ;[560,561] return[564,570] name[571,576] ;[576,577] }[579,580] ,[580,581] name[582,589] .[589,590] name[590,595] )[595,596] )[597,598] ;[598,599] export[601,607] {[608,609] name[610,613] ,[613,614] name[615,630] }[631,632] ;[632,633] end=634
```

## parses: tree

```
Program[0,634] sourceType="module"
  body[0]: VariableDeclaration[0,136] kind="const"
    declarations: VariableDeclarator[6,135]
      id: Identifier[6,9] name="obj"
      init: ObjectExpression[12,135]
        properties: Property[15,133] kind="init"
          key: Identifier[15,17] name="eq"
          value: FunctionExpression[19,133]
            params[0]: Identifier[29,35] name="jqLite"
            params[1]: Identifier[37,42] name="index"
            body: BlockStatement[44,133]
              body: ReturnStatement[48,130]
                argument: ConditionalExpression[55,129]
                  test: BinaryExpression[55,65] operator=">="
                    left: Identifier[55,60] name="index"
                    right: Literal[64,65] value=0 raw="0"
                  consequent: CallExpression[71,90]
                    callee: Identifier[71,77] name="jqLite"
                    arguments: MemberExpression[78,89] computed
                      object: ThisExpression[78,82]
                      property: Identifier[83,88] name="index"
                  alternate: CallExpression[96,129]
                    callee: Identifier[96,102] name="jqLite"
                    arguments: MemberExpression[103,128] computed
                      object: ThisExpression[103,107]
                      property: BinaryExpression[108,127] operator="+"
                        left: MemberExpression[108,119]
                          object: ThisExpression[108,112]
                          property: Identifier[113,119] name="length"
                        right: Identifier[122,127] name="index"
  body[1]: ExpressionStatement[137,319]
    expression: CallExpression[137,318]
      callee: MemberExpression[137,148]
        object: Identifier[137,144] name="console"
        property: Identifier[145,148] name="log"
      arguments: CallExpression[151,316]
        callee: MemberExpression[151,157]
          object: Identifier[151,154] name="obj"
          property: Identifier[155,157] name="eq"
        arguments[0]: FunctionExpression[161,231]
          params: Identifier[171,176] name="value"
          body: BlockStatement[178,231]
            body[0]: ExpressionStatement[183,210]
              expression: CallExpression[183,209]
                callee: MemberExpression[183,194]
                  object: Identifier[183,190] name="console"
                  property: Identifier[191,194] name="log"
                arguments[0]: Literal[195,201] value="call" raw="\"call\""
                arguments[1]: Identifier[203,208] name="value"
            body[1]: ReturnStatement[214,227]
              argument: Identifier[221,226] name="value"
        arguments[1]: ObjectExpression[235,313]
          properties: Property[240,309] kind="init"
            key: Identifier[240,247] name="valueOf"
            value: FunctionExpression[249,309]
              body: BlockStatement[261,309]
                body[0]: ExpressionStatement[267,290]
                  expression: CallExpression[267,289]
                    callee: MemberExpression[267,278]
                      object: Identifier[267,274] name="console"
                      property: Identifier[275,278] name="log"
                    arguments: Literal[279,288] value="convert" raw="\"convert\""
                body[1]: ReturnStatement[295,304]
                  argument: Literal[302,303] value=0 raw="0"
  body[2]: FunctionDeclaration[320,477]
    id: Identifier[329,344] name="moduleArguments"
    params[0]: Identifier[345,353] name="callback"
    params[1]: Identifier[355,360] name="index"
    body: BlockStatement[362,477]
      body[0]: ExpressionStatement[365,427]
        expression: AssignmentExpression[365,426] operator="="
          left: MemberExpression[365,377] computed
            object: Identifier[365,374] name="arguments"
            property: Literal[375,376] value=0 raw="0"
          right: FunctionExpression[380,426]
            body: BlockStatement[392,426]
              body: ExpressionStatement[396,423]
                expression: CallExpression[396,422]
                  callee: MemberExpression[396,407]
                    object: Identifier[396,403] name="console"
                    property: Identifier[404,407] name="log"
                  arguments: Literal[408,421] value="replacement" raw="\"replacement\""
      body[1]: ReturnStatement[429,475]
        argument: ConditionalExpression[436,474]
          test: BinaryExpression[436,446] operator=">="
            left: Identifier[436,441] name="index"
            right: Literal[445,446] value=0 raw="0"
          consequent: CallExpression[449,460]
            callee: Identifier[449,457] name="callback"
            arguments: Literal[458,459] value=1 raw="1"
          alternate: CallExpression[463,474]
            callee: Identifier[463,471] name="callback"
            arguments: Literal[472,473] value=2 raw="2"
  body[3]: ExpressionStatement[478,599]
    expression: CallExpression[478,598]
      callee: MemberExpression[478,489]
        object: Identifier[478,485] name="console"
        property: Identifier[486,489] name="log"
      arguments: CallExpression[492,596]
        callee: Identifier[492,507] name="moduleArguments"
        arguments[0]: FunctionExpression[508,580]
          params: Identifier[518,523] name="value"
          body: BlockStatement[525,580]
            body[0]: ExpressionStatement[529,561]
              expression: CallExpression[529,560]
                callee: MemberExpression[529,540]
                  object: Identifier[529,536] name="console"
                  property: Identifier[537,540] name="log"
                arguments[0]: Literal[541,552] value="parameter" raw="\"parameter\""
                arguments[1]: Identifier[554,559] name="value"
            body[1]: ReturnStatement[564,577]
              argument: Identifier[571,576] name="value"
        arguments[1]: MemberExpression[582,595]
          object: Identifier[582,589] name="console"
          property: Identifier[590,595] name="index"
  body[4]: ExportNamedDeclaration[601,633]
    specifiers[0]: ExportSpecifier[610,613]
      local: Identifier[610,613] name="obj"
      exported: Identifier[610,613] name="obj"
    specifiers[1]: ExportSpecifier[615,630]
      local: Identifier[615,630] name="moduleArguments"
      exported: Identifier[615,630] name="moduleArguments"
```

## prints {"mode":"beautify"}: code

```
const obj =
  {
    eq: function(jqLite, index) {
      return index >= 0 ? jqLite(this[index]) : jqLite(
        this[this.length + index]
      );
    }
  };
console.log(
  obj.eq(
    function(value) {
      console.log("call", value);
      return value;
    },
    {
      valueOf: function() {
        console.log("convert");
        return 0;
      }
    }
  )
);
function moduleArguments(callback, index) {
  arguments[0] =
    function() {
      console.log("replacement");
    };
  return index >= 0 ? callback(1) : callback(2);
}
console.log(
  moduleArguments(
    function(value) {
      console.log("parameter", value);
      return value;
    },
    console.index
  )
);
export { obj, moduleArguments };
```

## prints {"mode":"minify"}: code

```
const obj={eq:function(jqLite,index){return index>=0?jqLite(this[index]):jqLite(this[this.length+index])}};console.log(obj.eq(function(value){console.log("call",value);return value},{valueOf:function(){console.log("convert");return 0}}));function moduleArguments(callback,index){arguments[0]=function(){console.log("replacement")};return index>=0?callback(1):callback(2)}console.log(moduleArguments(function(value){console.log("parameter",value);return value},console.index));export{obj,moduleArguments};
```

## prints {"mode":"minify","module":false,"compress":{},"mangle":false}: code

```
let obj={eq:function(jqLite,index){return jqLite(index>=0?this[index]:this[this.length+index])}};console.log(obj.eq(function(value){return console.log("call",value),value},{valueOf:function(){return console.log("convert"),0}}));function moduleArguments(callback,index){return arguments[0]=function(){console.log("replacement")},callback(index>=0?1:2)}console.log(moduleArguments(function(value){return console.log("parameter",value),value},console.index));export{obj,moduleArguments};
```

## prints {"mode":"minify","module":false,"compress":{},"mangle":true}: code

```
let e={eq:function(e,n){return e(n>=0?this[n]:this[this.length+n])}};console.log(e.eq(function(e){return console.log("call",e),e},{valueOf:function(){return console.log("convert"),0}}));function n(e,n){return arguments[0]=function(){console.log("replacement")},e(n>=0?1:2)}console.log(n(function(e){return console.log("parameter",e),e},console.index));export{e as obj,n as moduleArguments};
```

## prints {"mode":"copy"}: code

```
const obj = {
	eq: function (jqLite, index) {
		return index >= 0
			? jqLite(this[index])
			: jqLite(this[this.length + index]);
	}
};
console.log(
	obj.eq(
		function (value) {
			console.log("call", value);
			return value;
		},
		{
			valueOf: function () {
				console.log("convert");
				return 0;
			}
		}
	)
);
function moduleArguments(callback, index) {
	arguments[0] = function () {
		console.log("replacement");
	};
	return index >= 0 ? callback(1) : callback(2);
}
console.log(
	moduleArguments(function (value) {
		console.log("parameter", value);
		return value;
	}, console.index)
);

export { obj, moduleArguments };

```
