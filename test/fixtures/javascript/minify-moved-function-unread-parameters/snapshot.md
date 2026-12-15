## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] }[11,12] ;[12,13] ([14,15] function[15,23] ([24,25] name[25,32] )[32,33] {[34,35] function[37,45] name[46,52] ([52,53] name[53,58] ,[58,59] name[60,66] )[66,67] {[68,69] var[72,75] name[76,80] =[81,82] name[83,88] .[88,89] name[89,94] ([94,95] )[95,96] ;[96,97] try[100,103] {[104,105] name[109,113] .[113,114] name[114,118] ([118,119] num[119,120] )[120,121] ;[121,122] }[125,126] catch[127,132] ([133,134] name[134,139] )[139,140] {[141,142] }[142,143] return[146,152] name[153,157] ;[157,158] }[160,161] function[163,171] name[172,178] ([178,179] name[179,184] ,[184,185] name[186,192] )[192,193] {[194,195] try[198,201] {[202,203] name[207,212] .[212,213] name[213,217] ([217,218] name[218,227] .[227,228] name[228,234] )[234,235] ;[235,236] }[239,240] catch[241,246] ([247,248] name[248,253] )[253,254] {[255,256] }[256,257] return[260,266] name[267,272] ;[272,273] }[275,276] name[278,285] .[285,286] name[286,292] =[293,294] function[295,303] ([304,305] name[305,310] )[310,311] {[312,313] return[316,322] name[323,329] ([329,330] name[330,335] )[335,336] ;[336,337] }[339,340] ;[340,341] name[343,350] .[350,351] name[351,357] =[358,359] function[360,368] ([369,370] name[370,375] )[375,376] {[377,378] return[381,387] name[388,394] ([394,395] name[395,400] )[400,401] ;[401,402] }[404,405] ;[405,406] }[407,408] )[408,409] ([409,410] name[410,413] )[413,414] ;[414,415] name[416,423] .[423,424] name[424,427] ([427,428] name[428,431] .[431,432] name[432,438] ([438,439] [[439,440] num[440,441] ][441,442] )[442,443] ,[443,444] name[445,448] .[448,449] name[449,455] ([455,456] [[456,457] num[457,458] ][458,459] )[459,460] )[460,461] ;[461,462] end=463
```

## parses: tree

```
Program[0,463] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="out"
      init: ObjectExpression[10,12]
  body[1]: ExpressionStatement[14,415]
    expression: CallExpression[14,414]
      callee: FunctionExpression[15,408]
        params: Identifier[25,32] name="exports"
        body: BlockStatement[34,408]
          body[0]: FunctionDeclaration[37,161]
            id: Identifier[46,52] name="settle"
            params[0]: Identifier[53,58] name="value"
            params[1]: Identifier[60,66] name="unused"
            body: BlockStatement[68,161]
              body[0]: VariableDeclaration[72,97] kind="var"
                declarations: VariableDeclarator[76,96]
                  id: Identifier[76,80] name="copy"
                  init: CallExpression[83,96]
                    callee: MemberExpression[83,94]
                      object: Identifier[83,88] name="value"
                      property: Identifier[89,94] name="slice"
              body[1]: TryStatement[100,143]
                block: BlockStatement[104,126]
                  body: ExpressionStatement[109,122]
                    expression: CallExpression[109,121]
                      callee: MemberExpression[109,118]
                        object: Identifier[109,113] name="copy"
                        property: Identifier[114,118] name="push"
                      arguments: Literal[119,120] value=1 raw="1"
                handler: CatchClause[127,143]
                  param: Identifier[134,139] name="error"
                  body: BlockStatement[141,143]
              body[2]: ReturnStatement[146,158]
                argument: Identifier[153,157] name="copy"
          body[1]: FunctionDeclaration[163,276]
            id: Identifier[172,178] name="counts"
            params[0]: Identifier[179,184] name="value"
            params[1]: Identifier[186,192] name="unused"
            body: BlockStatement[194,276]
              body[0]: TryStatement[198,257]
                block: BlockStatement[202,240]
                  body: ExpressionStatement[207,236]
                    expression: CallExpression[207,235]
                      callee: MemberExpression[207,217]
                        object: Identifier[207,212] name="value"
                        property: Identifier[213,217] name="push"
                      arguments: MemberExpression[218,234]
                        object: Identifier[218,227] name="arguments"
                        property: Identifier[228,234] name="length"
                handler: CatchClause[241,257]
                  param: Identifier[248,253] name="error"
                  body: BlockStatement[255,257]
              body[1]: ReturnStatement[260,273]
                argument: Identifier[267,272] name="value"
          body[2]: ExpressionStatement[278,341]
            expression: AssignmentExpression[278,340] operator="="
              left: MemberExpression[278,292]
                object: Identifier[278,285] name="exports"
                property: Identifier[286,292] name="settle"
              right: FunctionExpression[295,340]
                params: Identifier[305,310] name="value"
                body: BlockStatement[312,340]
                  body: ReturnStatement[316,337]
                    argument: CallExpression[323,336]
                      callee: Identifier[323,329] name="settle"
                      arguments: Identifier[330,335] name="value"
          body[3]: ExpressionStatement[343,406]
            expression: AssignmentExpression[343,405] operator="="
              left: MemberExpression[343,357]
                object: Identifier[343,350] name="exports"
                property: Identifier[351,357] name="counts"
              right: FunctionExpression[360,405]
                params: Identifier[370,375] name="value"
                body: BlockStatement[377,405]
                  body: ReturnStatement[381,402]
                    argument: CallExpression[388,401]
                      callee: Identifier[388,394] name="counts"
                      arguments: Identifier[395,400] name="value"
      arguments: Identifier[410,413] name="out"
  body[2]: ExpressionStatement[416,462]
    expression: CallExpression[416,461]
      callee: MemberExpression[416,427]
        object: Identifier[416,423] name="console"
        property: Identifier[424,427] name="log"
      arguments[0]: CallExpression[428,443]
        callee: MemberExpression[428,438]
          object: Identifier[428,431] name="out"
          property: Identifier[432,438] name="settle"
        arguments: ArrayExpression[439,442]
          elements: Literal[440,441] value=0 raw="0"
      arguments[1]: CallExpression[445,460]
        callee: MemberExpression[445,455]
          object: Identifier[445,448] name="out"
          property: Identifier[449,455] name="counts"
        arguments: ArrayExpression[456,459]
          elements: Literal[457,458] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var out = {};
(
  function(exports) {
    function settle(value, unused) {
      var copy = value.slice();
      try {
        copy.push(1);
      } catch (error) {}
      return copy;
    }
    function counts(value, unused) {
      try {
        value.push(arguments.length);
      } catch (error) {}
      return value;
    }
    exports.settle =
      function(value) {
        return settle(value);
      };
    exports.counts =
      function(value) {
        return counts(value);
      };
  }
)(out);
console.log(out.settle([0]), out.counts([0]));
```

## prints {"mode":"minify"}: code

```
var out={};(function(exports){function settle(value,unused){var copy=value.slice();try{copy.push(1)}catch(error){}return copy}function counts(value,unused){try{value.push(arguments.length)}catch(error){}return value}exports.settle=function(value){return settle(value)};exports.counts=function(value){return counts(value)}})(out);console.log(out.settle([0]),out.counts([0]));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var out={};(function(exports){function counts(value,unused){try{value.push(arguments.length)}catch(error){}return value}exports.settle=function(value){return function(value){var copy=value.slice();try{copy.push(1)}catch(error){}return copy}(value)},exports.counts=function(value){return counts(value)}})(out);console.log(out.settle([0]),out.counts([0]));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var out={};(function(exports){function counts(value,unused){try{value.push(arguments.length)}catch{}return value}exports.settle=function(value){return function(value){var copy=value.slice();try{copy.push(1)}catch{}return copy}(value)},exports.counts=function(value){return counts(value)}})(out);console.log(out.settle([0]),out.counts([0]));
```

## prints {"mode":"copy"}: code

```
var out = {};
(function (exports) {
	function settle(value, unused) {
		var copy = value.slice();
		try {
			copy.push(1);
		} catch (error) {}
		return copy;
	}
	function counts(value, unused) {
		try {
			value.push(arguments.length);
		} catch (error) {}
		return value;
	}
	exports.settle = function (value) {
		return settle(value);
	};
	exports.counts = function (value) {
		return counts(value);
	};
})(out);
console.log(out.settle([0]), out.counts([0]));

```
