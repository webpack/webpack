## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,29] ([29,30] name[30,35] )[35,36] {[37,38] if[41,43] ([44,45] name[45,49] ([49,50] name[50,55] )[55,56] )[56,57] return[58,64] num[65,66] ;[66,67] name[70,77] .[77,78] name[78,81] ([81,82] string[82,90|83,89]="tested" )[90,91] ;[91,92] }[94,95] function[97,105] name[106,110] ([110,111] name[111,116] )[116,117] {[118,119] return[122,128] name[129,134] ;[134,135] }[137,138] function[140,148] name[149,152] ([152,153] name[153,158] )[158,159] {[160,161] name[164,167] name[168,174] =[175,176] name[177,181] ([181,182] num[182,183] )[183,184] ;[184,185] return[188,194] {[195,196] name[197,198] :[198,199] name[200,204] ([204,205] name[205,210] )[210,211] }[212,213] ;[213,214] }[216,217] name[219,226] .[226,227] name[227,230] ([230,231] name[231,234] ([234,235] num[235,236] )[236,237] .[237,238] name[238,239] )[239,240] ;[240,241] }[242,243] )[243,244] ([244,245] )[245,246] ;[246,247] end=248
```

## parses: tree

```
Program[0,248] sourceType="module"
  body: ExpressionStatement[0,247]
    expression: CallExpression[0,246]
      callee: FunctionExpression[1,243]
        body: BlockStatement[13,243]
          body[0]: FunctionDeclaration[16,95]
            id: Identifier[25,29] name="test"
            params: Identifier[30,35] name="value"
            body: BlockStatement[37,95]
              body[0]: IfStatement[41,67]
                test: CallExpression[45,56]
                  callee: Identifier[45,49] name="same"
                  arguments: Identifier[50,55] name="value"
                consequent: ReturnStatement[58,67]
                  argument: Literal[65,66] value=1 raw="1"
              body[1]: ExpressionStatement[70,92]
                expression: CallExpression[70,91]
                  callee: MemberExpression[70,81]
                    object: Identifier[70,77] name="console"
                    property: Identifier[78,81] name="log"
                  arguments: Literal[82,90] value="tested" raw="\"tested\""
          body[1]: FunctionDeclaration[97,138]
            id: Identifier[106,110] name="same"
            params: Identifier[111,116] name="value"
            body: BlockStatement[118,138]
              body: ReturnStatement[122,135]
                argument: Identifier[129,134] name="value"
          body[2]: FunctionDeclaration[140,217]
            id: Identifier[149,152] name="run"
            params: Identifier[153,158] name="value"
            body: BlockStatement[160,217]
              body[0]: VariableDeclaration[164,185] kind="let"
                declarations: VariableDeclarator[168,184]
                  id: Identifier[168,174] name="unused"
                  init: CallExpression[177,184]
                    callee: Identifier[177,181] name="test"
                    arguments: Literal[182,183] value=0 raw="0"
              body[1]: ReturnStatement[188,214]
                argument: ObjectExpression[195,213]
                  properties: Property[197,211] kind="init"
                    key: Identifier[197,198] name="a"
                    value: CallExpression[200,211]
                      callee: Identifier[200,204] name="same"
                      arguments: Identifier[205,210] name="value"
          body[3]: ExpressionStatement[219,241]
            expression: CallExpression[219,240]
              callee: MemberExpression[219,230]
                object: Identifier[219,226] name="console"
                property: Identifier[227,230] name="log"
              arguments: MemberExpression[231,239]
                object: CallExpression[231,237]
                  callee: Identifier[231,234] name="run"
                  arguments: Literal[235,236] value=2 raw="2"
                property: Identifier[238,239] name="a"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function test(value) {
      if (same(value)) return 1;
      console.log("tested");
    }
    function same(value) {
      return value;
    }
    function run(value) {
      let unused = test(0);
      return { a: same(value) };
    }
    console.log(run(2).a);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function test(value){if(same(value))return 1;console.log("tested")}function same(value){return value}function run(value){let unused=test(0);return{a:same(value)}}console.log(run(2).a)})();
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
console.log((console.log("tested"),{a:2}).a);
```

## prints {"mode":"copy"}: code

```
(function () {
	function test(value) {
		if (same(value)) return 1;
		console.log("tested");
	}
	function same(value) {
		return value;
	}
	function run(value) {
		let unused = test(0);
		return { a: same(value) };
	}
	console.log(run(2).a);
})();

```
