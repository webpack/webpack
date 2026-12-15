## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,27] =[28,29] string[30,39|31,38]="replace" ;[39,40] var[42,45] name[46,57] =[58,59] ([60,61] function[61,69] ([70,71] )[71,72] {[73,74] if[77,79] ([80,81] regexp[81,84|82,83]=/./ [[84,85] name[85,92] ][92,93] )[93,94] {[95,96] return[100,106] regexp[107,110|108,109]=/./ [[110,111] name[111,118] ][118,119] ([119,120] string[120,123|121,122]="a" ,[123,124] string[125,129|126,128]="$0" )[129,130] ==/!=/===/!==[131,134] string[135,137|136,136]="" ;[137,138] }[141,142] return[145,151] false[152,157] ;[157,158] }[160,161] )[161,162] ([162,163] )[163,164] ;[164,165] function[167,175] name[176,183] ([183,184] name[184,190] ,[190,191] name[192,200] )[200,201] {[202,203] var[206,209] name[210,216] =[217,218] ([219,220] function[220,228] ([229,230] )[230,231] {[232,233] if[237,239] ([240,241] name[241,247] .[247,248] name[248,251] )[251,252] return[253,259] name[260,266] .[266,267] name[267,272] ;[272,273] return[277,283] name[284,292] ;[292,293] }[296,297] )[297,298] ([298,299] )[299,300] ;[300,301] return[304,310] name[311,317] +/-[318,319] num[320,321] ;[321,322] }[324,325] var[327,330] name[331,336] =[337,338] {[339,340] name[343,346] :[346,347] true[348,352] ,[352,353] name[356,360] :[360,361] function[362,370] ([371,372] )[372,373] {[374,375] return[379,385] ([386,387] function[387,395] ([396,397] )[397,398] {[399,400] if[405,407] ([408,409] this[409,413] &&[414,416] this[417,421] .[421,422] name[422,425] )[425,426] return[427,433] num[434,435] ;[435,436] return[441,447] num[448,449] ;[449,450] }[454,455] )[455,456] ([456,457] )[457,458] ;[458,459] }[462,463] }[465,466] ;[466,467] name[469,476] .[476,477] name[477,480] ([480,481] name[481,492] ,[492,493] name[494,501] ([501,502] {[502,503] name[504,507] :[507,508] num[509,510] ,[510,511] name[512,517] :[517,518] num[519,520] }[521,522] ,[522,523] num[524,525] )[525,526] ,[526,527] name[528,535] ([535,536] {[536,537] }[537,538] ,[538,539] num[540,541] )[541,542] ,[542,543] name[544,549] .[549,550] name[550,554] ([554,555] )[555,556] )[556,557] ;[557,558] }[559,560] )[560,561] ([561,562] )[562,563] ;[563,564] end=565
```

## parses: tree

```
Program[0,565] sourceType="module"
  body: ExpressionStatement[0,564]
    expression: CallExpression[0,563]
      callee: FunctionExpression[1,560]
        body: BlockStatement[13,560]
          body[0]: VariableDeclaration[16,40] kind="var"
            declarations: VariableDeclarator[20,39]
              id: Identifier[20,27] name="REPLACE"
              init: Literal[30,39] value="replace" raw="\"replace\""
          body[1]: VariableDeclaration[42,165] kind="var"
            declarations: VariableDeclarator[46,164]
              id: Identifier[46,57] name="substitutes"
              init: CallExpression[60,164]
                callee: FunctionExpression[61,161]
                  body: BlockStatement[73,161]
                    body[0]: IfStatement[77,142]
                      test: MemberExpression[81,93] computed
                        object: Literal[81,84] raw="/./"
                        property: Identifier[85,92] name="REPLACE"
                      consequent: BlockStatement[95,142]
                        body: ReturnStatement[100,138]
                          argument: BinaryExpression[107,137] operator="==="
                            left: CallExpression[107,130]
                              callee: MemberExpression[107,119] computed
                                object: Literal[107,110] raw="/./"
                                property: Identifier[111,118] name="REPLACE"
                              arguments[0]: Literal[120,123] value="a" raw="\"a\""
                              arguments[1]: Literal[125,129] value="$0" raw="\"$0\""
                            right: Literal[135,137] raw="\"\""
                    body[1]: ReturnStatement[145,158]
                      argument: Literal[152,157] value=false raw="false"
          body[2]: FunctionDeclaration[167,325]
            id: Identifier[176,183] name="plusOne"
            params[0]: Identifier[184,190] name="target"
            params[1]: Identifier[192,200] name="fallback"
            body: BlockStatement[202,325]
              body[0]: VariableDeclaration[206,301] kind="var"
                declarations: VariableDeclarator[210,300]
                  id: Identifier[210,216] name="picked"
                  init: CallExpression[219,300]
                    callee: FunctionExpression[220,297]
                      body: BlockStatement[232,297]
                        body[0]: IfStatement[237,273]
                          test: MemberExpression[241,251]
                            object: Identifier[241,247] name="target"
                            property: Identifier[248,251] name="key"
                          consequent: ReturnStatement[253,273]
                            argument: MemberExpression[260,272]
                              object: Identifier[260,266] name="target"
                              property: Identifier[267,272] name="value"
                        body[1]: ReturnStatement[277,293]
                          argument: Identifier[284,292] name="fallback"
              body[1]: ReturnStatement[304,322]
                argument: BinaryExpression[311,321] operator="+"
                  left: Identifier[311,317] name="picked"
                  right: Literal[320,321] value=1 raw="1"
          body[3]: VariableDeclaration[327,467] kind="var"
            declarations: VariableDeclarator[331,466]
              id: Identifier[331,336] name="bound"
              init: ObjectExpression[339,466]
                properties[0]: Property[343,352] kind="init"
                  key: Identifier[343,346] name="key"
                  value: Literal[348,352] value=true raw="true"
                properties[1]: Property[356,463] kind="init"
                  key: Identifier[356,360] name="read"
                  value: FunctionExpression[362,463]
                    body: BlockStatement[374,463]
                      body: ReturnStatement[379,459]
                        argument: CallExpression[386,458]
                          callee: FunctionExpression[387,455]
                            body: BlockStatement[399,455]
                              body[0]: IfStatement[405,436]
                                test: LogicalExpression[409,425] operator="&&"
                                  left: ThisExpression[409,413]
                                  right: MemberExpression[417,425]
                                    object: ThisExpression[417,421]
                                    property: Identifier[422,425] name="key"
                                consequent: ReturnStatement[427,436]
                                  argument: Literal[434,435] value=1 raw="1"
                              body[1]: ReturnStatement[441,450]
                                argument: Literal[448,449] value=2 raw="2"
          body[4]: ExpressionStatement[469,558]
            expression: CallExpression[469,557]
              callee: MemberExpression[469,480]
                object: Identifier[469,476] name="console"
                property: Identifier[477,480] name="log"
              arguments[0]: Identifier[481,492] name="substitutes"
              arguments[1]: CallExpression[494,526]
                callee: Identifier[494,501] name="plusOne"
                arguments[0]: ObjectExpression[502,522]
                  properties[0]: Property[504,510] kind="init"
                    key: Identifier[504,507] name="key"
                    value: Literal[509,510] value=1 raw="1"
                  properties[1]: Property[512,520] kind="init"
                    key: Identifier[512,517] name="value"
                    value: Literal[519,520] value=2 raw="2"
                arguments[1]: Literal[524,525] value=3 raw="3"
              arguments[2]: CallExpression[528,542]
                callee: Identifier[528,535] name="plusOne"
                arguments[0]: ObjectExpression[536,538]
                arguments[1]: Literal[540,541] value=4 raw="4"
              arguments[3]: CallExpression[544,556]
                callee: MemberExpression[544,554]
                  object: Identifier[544,549] name="bound"
                  property: Identifier[550,554] name="read"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    var REPLACE = "replace";
    var substitutes =
      function() {
        if (/./[REPLACE]) {
          return /./[REPLACE]("a", "$0") === "";
        }
        return false;
      }();
    function plusOne(target, fallback) {
      var picked =
        function() {
          if (target.key) return target.value;
          return fallback;
        }();
      return picked + 1;
    }
    var bound =
      {
        key: true,
        read: function() {
          return function() {
            if (this && this.key) return 1;
            return 2;
          }();
        }
      };
    console.log(
      substitutes,
      plusOne({ key: 1, value: 2 }, 3),
      plusOne({}, 4),
      bound.read()
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var REPLACE="replace";var substitutes=function(){if(/./[REPLACE]){return/./[REPLACE]("a","$0")===""}return false}();function plusOne(target,fallback){var picked=function(){if(target.key)return target.value;return fallback}();return picked+1}var bound={key:true,read:function(){return function(){if(this&&this.key)return 1;return 2}()}};console.log(substitutes,plusOne({key:1,value:2},3),plusOne({},4),bound.read())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function(){var substitutes=/./.replace?/./.replace("a","$0")==="":!1;function plusOne(target,fallback){return(target.key?target.value:fallback)+1}console.log(substitutes,plusOne({key:1,value:2},3),plusOne({},4),function(){return this&&this.key?1:2}())})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
(function(){var substitutes=/./.replace?/./.replace(`a`,`$0`)===``:!1;function plusOne(target,fallback){return(target.key?target.value:fallback)+1}console.log(substitutes,plusOne({key:1,value:2},3),plusOne({},4),function(){return this&&this.key?1:2}())})();
```

## prints {"mode":"copy"}: code

```
(function () {
	var REPLACE = "replace";
	var substitutes = (function () {
		if (/./[REPLACE]) {
			return /./[REPLACE]("a", "$0") === "";
		}
		return false;
	})();
	function plusOne(target, fallback) {
		var picked = (function () {
			if (target.key) return target.value;
			return fallback;
		})();
		return picked + 1;
	}
	var bound = {
		key: true,
		read: function () {
			return (function () {
				if (this && this.key) return 1;
				return 2;
			})();
		}
	};
	console.log(substitutes, plusOne({ key: 1, value: 2 }, 3), plusOne({}, 4), bound.read());
})();

```
