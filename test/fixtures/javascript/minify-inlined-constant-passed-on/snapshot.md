## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] ([17,18] function[18,26] ([27,28] )[28,29] {[30,31] comment[33,109|35,109|33,35]// function[111,119] name[120,124] ([124,125] name[125,130] )[130,131] {[132,133] name[136,141] ?[142,143] name[144,149] :[150,151] name[152,155] .[155,156] name[156,160] ([160,161] name[161,166] )[166,167] ;[167,168] }[170,171] function[173,181] name[182,187] ([187,188] name[188,192] )[192,193] {[194,195] name[198,202] ([202,203] name[203,207] )[207,208] ;[208,209] }[211,212] function[214,222] name[223,228] ([228,229] name[229,234] )[234,235] {[236,237] name[240,245] ([245,246] name[246,251] )[251,252] ;[252,253] }[255,256] name[258,263] ([263,264] null[264,268] )[268,269] ;[269,270] }[271,272] )[272,273] ([273,274] )[274,275] ;[275,276] name[278,285] .[285,286] name[286,289] ([289,290] name[290,294] .[294,295] name[295,304] ([304,305] name[305,308] )[308,309] )[309,310] ;[310,311] end=312
```

## parses: tree

```
Program[0,312] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: ExpressionStatement[17,276]
    expression: CallExpression[17,275]
      callee: FunctionExpression[18,272]
        body: BlockStatement[30,272]
          body[0]: FunctionDeclaration[111,171]
            id: Identifier[120,124] name="show"
            params: Identifier[125,130] name="value"
            body: BlockStatement[132,171]
              body: ExpressionStatement[136,168]
                expression: ConditionalExpression[136,167]
                  test: Identifier[136,141] name="value"
                  consequent: Identifier[144,149] name="value"
                  alternate: CallExpression[152,167]
                    callee: MemberExpression[152,160]
                      object: Identifier[152,155] name="log"
                      property: Identifier[156,160] name="push"
                    arguments: Identifier[161,166] name="value"
          body[1]: FunctionDeclaration[173,212]
            id: Identifier[182,187] name="start"
            params: Identifier[188,192] name="item"
            body: BlockStatement[194,212]
              body: ExpressionStatement[198,209]
                expression: CallExpression[198,208]
                  callee: Identifier[198,202] name="show"
                  arguments: Identifier[203,207] name="item"
          body[2]: FunctionDeclaration[214,256]
            id: Identifier[223,228] name="begin"
            params: Identifier[229,234] name="first"
            body: BlockStatement[236,256]
              body: ExpressionStatement[240,253]
                expression: CallExpression[240,252]
                  callee: Identifier[240,245] name="start"
                  arguments: Identifier[246,251] name="first"
          body[3]: ExpressionStatement[258,270]
            expression: CallExpression[258,269]
              callee: Identifier[258,263] name="begin"
              arguments: Literal[264,268] raw="null"
  body[2]: ExpressionStatement[278,311]
    expression: CallExpression[278,310]
      callee: MemberExpression[278,289]
        object: Identifier[278,285] name="console"
        property: Identifier[286,289] name="log"
      arguments: CallExpression[290,309]
        callee: MemberExpression[290,304]
          object: Identifier[290,294] name="JSON"
          property: Identifier[295,304] name="stringify"
        arguments: Identifier[305,308] name="log"
```

## prints {"mode":"beautify"}: code

```
const log = [];

(
  function () {
    function show(value) {
      value ? value : log.push(value);
    }
    function start(item) {
      show(item);
    }
    function begin(first) {
      start(first);
    }
    begin(null);
  }
)();

console.log(JSON.stringify(log));
```

## prints {"mode":"minify"}: code

```
const log=[];(function(){function show(value){value?value:log.push(value)}function start(item){show(item)}function begin(first){start(first)}begin(null)})();console.log(JSON.stringify(log));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[];log.push(null),console.log(JSON.stringify(log));
```

## prints {"mode":"minify","compress":{}}: code

```
const log=[];log.push(null),console.log(JSON.stringify(log));
```

## prints {"mode":"copy"}: code

```
const log = [];

(function () {
	// read often enough to keep its name, `value` is passed one already inlined
	function show(value) {
		value ? value : log.push(value);
	}
	function start(item) {
		show(item);
	}
	function begin(first) {
		start(first);
	}
	begin(null);
})();

console.log(JSON.stringify(log));

```
