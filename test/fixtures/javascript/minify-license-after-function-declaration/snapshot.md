## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,33] ([33,34] name[34,39] ,[39,40] name[41,45] )[45,46] {[47,48] return[51,57] name[58,63] ;[63,64] }[66,67] comment[69,96|71,94|69,71]/* function[98,106] name[107,112] ([112,113] name[113,118] )[118,119] {[120,121] const[124,129] name[130,135] =[136,137] name[138,146] ([146,147] name[147,152] )[152,153] ;[153,154] return[157,163] name[164,169] .[169,170] name[170,171] ;[171,172] }[174,175] function[177,185] name[186,191] ([191,192] name[192,197] )[197,198] {[199,200] const[203,208] name[209,214] =[215,216] name[217,225] ([225,226] name[226,231] )[231,232] ;[232,233] return[236,242] name[243,248] .[248,249] name[249,250] ;[250,251] }[253,254] name[256,263] .[263,264] name[264,267] ([267,268] name[268,273] ([273,274] {[274,275] name[276,277] :[277,278] num[279,280] }[281,282] )[282,283] ,[283,284] name[285,290] ([290,291] {[291,292] name[293,294] :[294,295] num[296,297] }[298,299] )[299,300] ,[300,301] name[302,307] ([307,308] {[308,309] name[310,311] :[311,312] num[313,314] }[315,316] )[316,317] ,[317,318] name[319,324] ([324,325] {[325,326] name[327,328] :[328,329] num[330,331] }[332,333] )[333,334] )[334,335] ;[335,336] }[337,338] )[338,339] ([339,340] )[340,341] ;[341,342] end=343
```

## parses: tree

```
Program[0,343] sourceType="module"
  body: ExpressionStatement[0,342]
    expression: CallExpression[0,341]
      callee: FunctionExpression[1,338]
        body: BlockStatement[13,338]
          body[0]: FunctionDeclaration[16,67]
            id: Identifier[25,33] name="identity"
            params[0]: Identifier[34,39] name="value"
            params[1]: Identifier[41,45] name="type"
            body: BlockStatement[47,67]
              body: ReturnStatement[51,64]
                argument: Identifier[58,63] name="value"
          body[1]: FunctionDeclaration[98,175]
            id: Identifier[107,112] name="readA"
            params: Identifier[113,118] name="input"
            body: BlockStatement[120,175]
              body[0]: VariableDeclaration[124,154] kind="const"
                declarations: VariableDeclarator[130,153]
                  id: Identifier[130,135] name="value"
                  init: CallExpression[138,153]
                    callee: Identifier[138,146] name="identity"
                    arguments: Identifier[147,152] name="input"
              body[1]: ReturnStatement[157,172]
                argument: MemberExpression[164,171]
                  object: Identifier[164,169] name="value"
                  property: Identifier[170,171] name="a"
          body[2]: FunctionDeclaration[177,254]
            id: Identifier[186,191] name="readB"
            params: Identifier[192,197] name="input"
            body: BlockStatement[199,254]
              body[0]: VariableDeclaration[203,233] kind="const"
                declarations: VariableDeclarator[209,232]
                  id: Identifier[209,214] name="value"
                  init: CallExpression[217,232]
                    callee: Identifier[217,225] name="identity"
                    arguments: Identifier[226,231] name="input"
              body[1]: ReturnStatement[236,251]
                argument: MemberExpression[243,250]
                  object: Identifier[243,248] name="value"
                  property: Identifier[249,250] name="b"
          body[3]: ExpressionStatement[256,336]
            expression: CallExpression[256,335]
              callee: MemberExpression[256,267]
                object: Identifier[256,263] name="console"
                property: Identifier[264,267] name="log"
              arguments[0]: CallExpression[268,283]
                callee: Identifier[268,273] name="readA"
                arguments: ObjectExpression[274,282]
                  properties: Property[276,280] kind="init"
                    key: Identifier[276,277] name="a"
                    value: Literal[279,280] value=1 raw="1"
              arguments[1]: CallExpression[285,300]
                callee: Identifier[285,290] name="readA"
                arguments: ObjectExpression[291,299]
                  properties: Property[293,297] kind="init"
                    key: Identifier[293,294] name="a"
                    value: Literal[296,297] value=2 raw="2"
              arguments[2]: CallExpression[302,317]
                callee: Identifier[302,307] name="readB"
                arguments: ObjectExpression[308,316]
                  properties: Property[310,314] kind="init"
                    key: Identifier[310,311] name="b"
                    value: Literal[313,314] value=3 raw="3"
              arguments[3]: CallExpression[319,334]
                callee: Identifier[319,324] name="readB"
                arguments: ObjectExpression[325,333]
                  properties: Property[327,331] kind="init"
                    key: Identifier[327,328] name="b"
                    value: Literal[330,331] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function identity(value, type) {
      return value;
    }
    function readA(input) {
      const value = identity(input);
      return value.a;
    }
    function readB(input) {
      const value = identity(input);
      return value.b;
    }
    console.log(
      readA({ a: 1 }),
      readA({ a: 2 }),
      readB({ b: 3 }),
      readB({ b: 4 })
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function identity(value,type){return value}function readA(input){const value=identity(input);return value.a}function readB(input){const value=identity(input);return value.b}console.log(readA({a:1}),readA({a:2}),readB({b:3}),readB({b:4}))})();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
!function(){
/** @license Example 1.0 */
function n(n){return n.a}function e(n){return n.b}console.log(n({a:1}),n({a:2}),e({b:3}),e({b:4}))}();
```

## prints {"mode":"copy"}: code

```
(function () {
	function identity(value, type) {
		return value;
	}
	/** @license Example 1.0 */
	function readA(input) {
		const value = identity(input);
		return value.a;
	}
	function readB(input) {
		const value = identity(input);
		return value.b;
	}
	console.log(readA({ a: 1 }), readA({ a: 2 }), readB({ b: 3 }), readB({ b: 4 }));
})();

```
