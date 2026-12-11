## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] const[16,21] name[22,28] =[29,30] {[31,32] name[33,38] :[38,39] num[40,42] }[43,44] ;[44,45] name[47,54] .[54,55] name[55,58] ([58,59] name[59,65] ==/!=/===/!==[66,69] null[70,74] ||[75,77] name[78,84] ==/!=/===/!==[85,88] void[89,93] num[94,95] ?[96,97] void[98,102] num[103,104] :[105,106] name[107,113] .[113,114] name[114,119] )[119,120] ;[120,121] }[122,123] )[123,124] ([124,125] )[125,126] ;[126,127] ([128,129] function[129,137] ([138,139] )[139,140] {[141,142] const[144,149] name[150,156] =[157,158] {[159,160] name[161,166] :[166,167] num[168,169] }[170,171] ;[171,172] name[174,181] .[181,182] name[182,185] ([185,186] name[186,192] ==/!=/===/!==[193,195] null[196,200] ,[200,201] name[202,208] .[208,209] name[209,214] )[214,215] ;[215,216] }[217,218] )[218,219] ([219,220] )[220,221] ;[221,222] ([223,224] function[224,232] ([233,234] )[234,235] {[236,237] const[239,244] name[245,251] =[252,253] {[254,255] name[256,261] :[261,262] num[263,264] }[265,266] ;[266,267] name[269,276] .[276,277] name[277,280] ([280,281] name[281,287] ?[288,289] name[290,296] .[296,297] name[297,302] :[303,304] num[305,306] )[306,307] ;[307,308] }[309,310] )[310,311] ([311,312] )[312,313] ;[313,314] ([315,316] function[316,324] ([325,326] )[326,327] {[328,329] const[331,336] name[337,343] =[344,345] {[346,347] name[348,353] :[353,354] num[355,356] }[357,358] ;[358,359] name[361,368] .[368,369] name[369,372] ([372,373] name[373,379] ==/!=/===/!==[380,383] name[384,394] ,[394,395] name[396,402] .[402,403] name[403,408] )[408,409] ;[409,410] }[411,412] )[412,413] ([413,414] )[414,415] ;[415,416] ([417,418] function[418,426] ([427,428] )[428,429] {[430,431] const[433,438] name[439,445] =[446,447] {[448,449] name[452,457] :[457,458] num[459,460] ,[460,461] name[464,471] ([471,472] )[472,473] {[474,475] this[479,483] .[483,484] name[484,489] =[490,491] num[492,493] ;[493,494] return[498,504] num[505,506] ;[506,507] }[510,511] }[513,514] ;[514,515] name[517,524] .[524,525] name[525,528] ([528,529] name[529,535] ==/!=/===/!==[536,538] num[539,540] ,[540,541] name[542,548] .[548,549] name[549,554] )[554,555] ;[555,556] }[557,558] )[558,559] ([559,560] )[560,561] ;[561,562] end=563
```

## parses: tree

```
Program[0,563] sourceType="module"
  body[0]: ExpressionStatement[0,127]
    expression: CallExpression[0,126]
      callee: FunctionExpression[1,123]
        body: BlockStatement[13,123]
          body[0]: VariableDeclaration[16,45] kind="const"
            declarations: VariableDeclarator[22,44]
              id: Identifier[22,28] name="object"
              init: ObjectExpression[31,44]
                properties: Property[33,42] kind="init"
                  key: Identifier[33,38] name="value"
                  value: Literal[40,42] value=42 raw="42"
          body[1]: ExpressionStatement[47,121]
            expression: CallExpression[47,120]
              callee: MemberExpression[47,58]
                object: Identifier[47,54] name="console"
                property: Identifier[55,58] name="log"
              arguments: ConditionalExpression[59,119]
                test: LogicalExpression[59,95] operator="||"
                  left: BinaryExpression[59,74] operator="==="
                    left: Identifier[59,65] name="object"
                    right: Literal[70,74] raw="null"
                  right: BinaryExpression[78,95] operator="==="
                    left: Identifier[78,84] name="object"
                    right: UnaryExpression[89,95] prefix operator="void"
                      argument: Literal[94,95] value=0 raw="0"
                consequent: UnaryExpression[98,104] prefix operator="void"
                  argument: Literal[103,104] value=0 raw="0"
                alternate: MemberExpression[107,119]
                  object: Identifier[107,113] name="object"
                  property: Identifier[114,119] name="value"
  body[1]: ExpressionStatement[128,222]
    expression: CallExpression[128,221]
      callee: FunctionExpression[129,218]
        body: BlockStatement[141,218]
          body[0]: VariableDeclaration[144,172] kind="const"
            declarations: VariableDeclarator[150,171]
              id: Identifier[150,156] name="object"
              init: ObjectExpression[159,171]
                properties: Property[161,169] kind="init"
                  key: Identifier[161,166] name="value"
                  value: Literal[168,169] value=1 raw="1"
          body[1]: ExpressionStatement[174,216]
            expression: CallExpression[174,215]
              callee: MemberExpression[174,185]
                object: Identifier[174,181] name="console"
                property: Identifier[182,185] name="log"
              arguments[0]: BinaryExpression[186,200] operator="=="
                left: Identifier[186,192] name="object"
                right: Literal[196,200] raw="null"
              arguments[1]: MemberExpression[202,214]
                object: Identifier[202,208] name="object"
                property: Identifier[209,214] name="value"
  body[2]: ExpressionStatement[223,314]
    expression: CallExpression[223,313]
      callee: FunctionExpression[224,310]
        body: BlockStatement[236,310]
          body[0]: VariableDeclaration[239,267] kind="const"
            declarations: VariableDeclarator[245,266]
              id: Identifier[245,251] name="object"
              init: ObjectExpression[254,266]
                properties: Property[256,264] kind="init"
                  key: Identifier[256,261] name="value"
                  value: Literal[263,264] value=2 raw="2"
          body[1]: ExpressionStatement[269,308]
            expression: CallExpression[269,307]
              callee: MemberExpression[269,280]
                object: Identifier[269,276] name="console"
                property: Identifier[277,280] name="log"
              arguments: ConditionalExpression[281,306]
                test: Identifier[281,287] name="object"
                consequent: MemberExpression[290,302]
                  object: Identifier[290,296] name="object"
                  property: Identifier[297,302] name="value"
                alternate: Literal[305,306] value=0 raw="0"
  body[3]: ExpressionStatement[315,416]
    expression: CallExpression[315,415]
      callee: FunctionExpression[316,412]
        body: BlockStatement[328,412]
          body[0]: VariableDeclaration[331,359] kind="const"
            declarations: VariableDeclarator[337,358]
              id: Identifier[337,343] name="object"
              init: ObjectExpression[346,358]
                properties: Property[348,356] kind="init"
                  key: Identifier[348,353] name="value"
                  value: Literal[355,356] value=4 raw="4"
          body[1]: ExpressionStatement[361,410]
            expression: CallExpression[361,409]
              callee: MemberExpression[361,372]
                object: Identifier[361,368] name="console"
                property: Identifier[369,372] name="log"
              arguments[0]: BinaryExpression[373,394] operator="==="
                left: Identifier[373,379] name="object"
                right: Identifier[384,394] name="globalThis"
              arguments[1]: MemberExpression[396,408]
                object: Identifier[396,402] name="object"
                property: Identifier[403,408] name="value"
  body[4]: ExpressionStatement[417,562]
    expression: CallExpression[417,561]
      callee: FunctionExpression[418,558]
        body: BlockStatement[430,558]
          body[0]: VariableDeclaration[433,515] kind="const"
            declarations: VariableDeclarator[439,514]
              id: Identifier[439,445] name="object"
              init: ObjectExpression[448,514]
                properties[0]: Property[452,460] kind="init"
                  key: Identifier[452,457] name="value"
                  value: Literal[459,460] value=5 raw="5"
                properties[1]: Property[464,511] method kind="init"
                  key: Identifier[464,471] name="valueOf"
                  value: FunctionExpression[471,511]
                    body: BlockStatement[474,511]
                      body[0]: ExpressionStatement[479,494]
                        expression: AssignmentExpression[479,493] operator="="
                          left: MemberExpression[479,489]
                            object: ThisExpression[479,483]
                            property: Identifier[484,489] name="value"
                          right: Literal[492,493] value=6 raw="6"
                      body[1]: ReturnStatement[498,507]
                        argument: Literal[505,506] value=1 raw="1"
          body[1]: ExpressionStatement[517,556]
            expression: CallExpression[517,555]
              callee: MemberExpression[517,528]
                object: Identifier[517,524] name="console"
                property: Identifier[525,528] name="log"
              arguments[0]: BinaryExpression[529,540] operator="=="
                left: Identifier[529,535] name="object"
                right: Literal[539,540] value=1 raw="1"
              arguments[1]: MemberExpression[542,554]
                object: Identifier[542,548] name="object"
                property: Identifier[549,554] name="value"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    const object = { value: 42 };
    console.log(object === null || object === void 0 ? void 0 : object.value);
  }
)();
(
  function() {
    const object = { value: 1 };
    console.log(object == null, object.value);
  }
)();
(
  function() {
    const object = { value: 2 };
    console.log(object ? object.value : 0);
  }
)();
(
  function() {
    const object = { value: 4 };
    console.log(object === globalThis, object.value);
  }
)();
(
  function() {
    const object =
      {
        value: 5,
        valueOf() {
          this.value = 6;
          return 1;
        }
      };
    console.log(object == 1, object.value);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){const object={value:42};console.log(object===null||object===void 0?void 0:object.value)})();(function(){const object={value:1};console.log(object==null,object.value)})();(function(){const object={value:2};console.log(object?object.value:0)})();(function(){const object={value:4};console.log(object===globalThis,object.value)})();(function(){const object={value:5,valueOf(){this.value=6;return 1}};console.log(object==1,object.value)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(42),console.log(!1,1),console.log(2);{let object={value:4};console.log(object===globalThis,object.value)}{let object={value:5,valueOf(){return this.value=6,1}};console.log(object==1,object.value)}
```

## prints {"mode":"copy"}: code

```
(function () {
	const object = { value: 42 };
	console.log(object === null || object === void 0 ? void 0 : object.value);
})();
(function () {
	const object = { value: 1 };
	console.log(object == null, object.value);
})();
(function () {
	const object = { value: 2 };
	console.log(object ? object.value : 0);
})();
(function () {
	const object = { value: 4 };
	console.log(object === globalThis, object.value);
})();
(function () {
	const object = {
		value: 5,
		valueOf() {
			this.value = 6;
			return 1;
		}
	};
	console.log(object == 1, object.value);
})();

```
