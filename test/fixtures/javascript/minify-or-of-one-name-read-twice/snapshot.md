## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,29] ([29,30] name[30,31] )[31,32] {[33,34] return[37,43] name[44,45] ([45,46] num[46,47] )[47,48] ;[48,49] }[51,52] function[54,62] name[63,67] ([67,68] name[68,71] )[71,72] {[73,74] name[77,84] .[84,85] name[85,88] ([88,89] name[89,92] )[92,93] ;[93,94] name[97,100] name[101,106] =[107,108] name[109,113] ([113,114] ([114,115] name[115,119] )[119,120] =>[121,123] {[124,125] }[125,126] )[126,127] ;[127,128] return[131,137] name[138,143] ||[144,146] name[147,152] ||[153,155] null[156,160] ;[160,161] }[163,164] name[166,173] .[173,174] name[174,177] ([177,178] name[178,182] ([182,183] null[183,187] )[187,188] ==/!=/===/!==[189,192] null[193,197] )[197,198] ;[198,199] }[200,201] )[201,202] ([202,203] )[203,204] ;[204,205] name[206,213] .[213,214] name[214,217] ([217,218] ([220,221] function[221,229] ([230,231] )[231,232] {[233,234] name[237,240] name[241,246] =[247,248] name[249,253] .[253,254] name[254,257] ([257,258] +/-[258,259] num[259,260] )[260,261] ;[261,262] return[265,271] name[272,277] &&[278,280] name[281,286] &&[287,289] num[290,291] ;[291,292] }[294,295] )[295,296] ([296,297] )[297,298] )[299,300] ;[300,301] end=302
```

## parses: tree

```
Program[0,302] sourceType="module"
  body[0]: ExpressionStatement[0,205]
    expression: CallExpression[0,204]
      callee: FunctionExpression[1,201]
        body: BlockStatement[13,201]
          body[0]: FunctionDeclaration[16,52]
            id: Identifier[25,29] name="call"
            params: Identifier[30,31] name="f"
            body: BlockStatement[33,52]
              body: ReturnStatement[37,49]
                argument: CallExpression[44,48]
                  callee: Identifier[44,45] name="f"
                  arguments: Literal[46,47] value=1 raw="1"
          body[1]: FunctionDeclaration[54,164]
            id: Identifier[63,67] name="read"
            params: Identifier[68,71] name="key"
            body: BlockStatement[73,164]
              body[0]: ExpressionStatement[77,94]
                expression: CallExpression[77,93]
                  callee: MemberExpression[77,88]
                    object: Identifier[77,84] name="console"
                    property: Identifier[85,88] name="log"
                  arguments: Identifier[89,92] name="key"
              body[1]: VariableDeclaration[97,128] kind="let"
                declarations: VariableDeclarator[101,127]
                  id: Identifier[101,106] name="value"
                  init: CallExpression[109,127]
                    callee: Identifier[109,113] name="call"
                    arguments: ArrowFunctionExpression[114,126]
                      params: Identifier[115,119] name="item"
                      body: BlockStatement[124,126]
              body[2]: ReturnStatement[131,161]
                argument: LogicalExpression[138,160] operator="||"
                  left: LogicalExpression[138,152] operator="||"
                    left: Identifier[138,143] name="value"
                    right: Identifier[147,152] name="value"
                  right: Literal[156,160] raw="null"
          body[2]: ExpressionStatement[166,199]
            expression: CallExpression[166,198]
              callee: MemberExpression[166,177]
                object: Identifier[166,173] name="console"
                property: Identifier[174,177] name="log"
              arguments: BinaryExpression[178,197] operator="==="
                left: CallExpression[178,188]
                  callee: Identifier[178,182] name="read"
                  arguments: Literal[183,187] raw="null"
                right: Literal[193,197] raw="null"
  body[1]: ExpressionStatement[206,301]
    expression: CallExpression[206,300]
      callee: MemberExpression[206,217]
        object: Identifier[206,213] name="console"
        property: Identifier[214,217] name="log"
      arguments: CallExpression[220,298]
        callee: FunctionExpression[221,295]
          body: BlockStatement[233,295]
            body[0]: VariableDeclaration[237,262] kind="let"
              declarations: VariableDeclarator[241,261]
                id: Identifier[241,246] name="value"
                init: CallExpression[249,261]
                  callee: MemberExpression[249,257]
                    object: Identifier[249,253] name="Math"
                    property: Identifier[254,257] name="abs"
                  arguments: UnaryExpression[258,260] prefix operator="-"
                    argument: Literal[259,260] value=3 raw="3"
            body[1]: ReturnStatement[265,292]
              argument: LogicalExpression[272,291] operator="&&"
                left: LogicalExpression[272,286] operator="&&"
                  left: Identifier[272,277] name="value"
                  right: Identifier[281,286] name="value"
                right: Literal[290,291] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function call(f) {
      return f(1);
    }
    function read(key) {
      console.log(key);
      let value = call((item) => {});
      return value || value || null;
    }
    console.log(read(null) === null);
  }
)();
console.log(
  function () {
    let value = Math.abs(-3);
    return value && value && 4;
  }()
);
```

## prints {"mode":"minify"}: code

```
(function(){function call(f){return f(1)}function read(key){console.log(key);let value=call(item=>{});return value||value||null}console.log(read(null)===null)})();console.log(function(){let value=Math.abs(-3);return value&&value&&4}());
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
console.log((console.log(null),function(l){return l(1)}(l=>{})||null)===null),console.log(4);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log((console.log(null),function(f){return f(1)}(item=>{})||null)===null),console.log(4);
```

## prints {"mode":"copy"}: code

```
(function () {
	function call(f) {
		return f(1);
	}
	function read(key) {
		console.log(key);
		let value = call((item) => {});
		return value || value || null;
	}
	console.log(read(null) === null);
})();
console.log(
	(function () {
		let value = Math.abs(-3);
		return value && value && 4;
	})()
);

```
