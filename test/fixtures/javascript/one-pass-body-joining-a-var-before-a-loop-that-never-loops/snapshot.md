## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] num[11,12] ;[12,13] function[14,22] name[23,28] ([28,29] )[29,30] {[31,32] name[34,38] ++/--[38,40] ;[40,41] }[42,43] function[44,52] name[53,56] ([56,57] name[57,61] )[61,62] {[63,64] if[66,68] ([69,70] name[70,74] )[74,75] {[76,77] var[80,83] name[84,88] =[89,90] num[91,92] ;[92,93] while[96,101] ([102,103] void[103,107] name[108,113] ([113,114] )[114,115] &&[116,118] ++/--[119,121] name[121,125] </>/<=/>=[126,127] num[128,129] )[129,130] var[131,134] name[135,140] ;[140,141] }[143,144] return[146,152] [[153,154] name[154,158] ,[158,159] name[160,165] ][165,166] ;[166,167] }[168,169] name[170,177] .[177,178] name[178,181] ([181,182] name[182,185] ([185,186] false[186,191] )[191,192] ,[192,193] name[194,198] )[198,199] ;[199,200] end=201
```

## parses: tree

```
Program[0,201] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,8] name="runs"
      init: Literal[11,12] value=0 raw="0"
  body[1]: FunctionDeclaration[14,43]
    id: Identifier[23,28] name="count"
    body: BlockStatement[31,43]
      body: ExpressionStatement[34,41]
        expression: UpdateExpression[34,40] operator="++"
          argument: Identifier[34,38] name="runs"
  body[2]: FunctionDeclaration[44,169]
    id: Identifier[53,56] name="run"
    params: Identifier[57,61] name="flag"
    body: BlockStatement[63,169]
      body[0]: IfStatement[66,144]
        test: Identifier[70,74] name="flag"
        consequent: BlockStatement[76,144]
          body[0]: VariableDeclaration[80,93] kind="var"
            declarations: VariableDeclarator[84,92]
              id: Identifier[84,88] name="left"
              init: Literal[91,92] value=5 raw="5"
          body[1]: WhileStatement[96,141]
            test: LogicalExpression[103,129] operator="&&"
              left: UnaryExpression[103,115] prefix operator="void"
                argument: CallExpression[108,115]
                  callee: Identifier[108,113] name="count"
              right: BinaryExpression[119,129] operator=">"
                left: UpdateExpression[119,125] prefix operator="--"
                  argument: Identifier[121,125] name="left"
                right: Literal[128,129] value=0 raw="0"
            body: VariableDeclaration[131,141] kind="var"
              declarations: VariableDeclarator[135,140]
                id: Identifier[135,140] name="later"
      body[1]: ReturnStatement[146,167]
        argument: ArrayExpression[153,166]
          elements[0]: Identifier[154,158] name="left"
          elements[1]: Identifier[160,165] name="later"
  body[3]: ExpressionStatement[170,200]
    expression: CallExpression[170,199]
      callee: MemberExpression[170,181]
        object: Identifier[170,177] name="console"
        property: Identifier[178,181] name="log"
      arguments[0]: CallExpression[182,192]
        callee: Identifier[182,185] name="run"
        arguments: Literal[186,191] value=false raw="false"
      arguments[1]: Identifier[194,198] name="runs"
```

## prints {"mode":"beautify"}: code

```
var runs = 0;
function count() {
  runs++;
}
function run(flag) {
  if (flag) {
    var left = 5;
    while (void count() && --left > 0) var later;
  }
  return [left, later];
}
console.log(run(false), runs);
```

## prints {"mode":"minify"}: code

```
var runs=0;function count(){runs++}function run(flag){if(flag){var left=5;while(void count()&&--left>0)var later}return[left,later]}console.log(run(false),runs);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var runs=0;function count(){runs++}function run(n){if(n){var r=5,l;count()}return[r,l]}console.log(run(!1),runs);
```

## prints {"mode":"copy"}: code

```
var runs = 0;
function count() {
	runs++;
}
function run(flag) {
	if (flag) {
		var left = 5;
		while (void count() && --left > 0) var later;
	}
	return [left, later];
}
console.log(run(false), runs);

```
