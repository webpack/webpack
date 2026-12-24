## tokenizes: tokens

```
comment[0,65|2,65|0,2]// var[66,69] name[70,73] =[74,75] [[76,77] ][77,78] ;[78,79] function[80,88] name[89,92] ([92,93] name[93,98] )[98,99] {[100,101] name[103,106] .[106,107] name[107,111] ([111,112] name[112,117] )[117,118] ;[118,119] return[121,127] name[128,133] ;[133,134] }[135,136] if[137,139] ([140,141] name[141,144] ([144,145] num[145,146] )[146,147] )[147,148] {[149,150] string[152,158|153,157]="text" ||[159,161] num[162,163] ;[163,164] }[165,166] if[167,169] ([170,171] name[171,174] ([174,175] num[175,176] )[176,177] )[177,178] string[179,185|180,184]="text" ||[186,188] name[189,192] ([192,193] num[193,194] )[194,195] ;[195,196] name[197,204] .[204,205] name[205,208] ([208,209] name[209,212] .[212,213] name[213,217] ([217,218] )[218,219] )[219,220] ;[220,221] end=222
```

## parses: tree

```
Program[0,222] sourceType="module"
  body[0]: VariableDeclaration[66,79] kind="var"
    declarations: VariableDeclarator[70,78]
      id: Identifier[70,73] name="log"
      init: ArrayExpression[76,78]
  body[1]: FunctionDeclaration[80,136]
    id: Identifier[89,92] name="hit"
    params: Identifier[93,98] name="value"
    body: BlockStatement[100,136]
      body[0]: ExpressionStatement[103,119]
        expression: CallExpression[103,118]
          callee: MemberExpression[103,111]
            object: Identifier[103,106] name="log"
            property: Identifier[107,111] name="push"
          arguments: Identifier[112,117] name="value"
      body[1]: ReturnStatement[121,134]
        argument: Identifier[128,133] name="value"
  body[2]: IfStatement[137,166]
    test: CallExpression[141,147]
      callee: Identifier[141,144] name="hit"
      arguments: Literal[145,146] value=1 raw="1"
    consequent: BlockStatement[149,166]
      body: ExpressionStatement[152,164]
        expression: LogicalExpression[152,163] operator="||"
          left: Literal[152,158] value="text" raw="\"text\""
          right: Literal[162,163] value=0 raw="0"
  body[3]: IfStatement[167,196]
    test: CallExpression[171,177]
      callee: Identifier[171,174] name="hit"
      arguments: Literal[175,176] value=0 raw="0"
    consequent: ExpressionStatement[179,196]
      expression: LogicalExpression[179,195] operator="||"
        left: Literal[179,185] value="text" raw="\"text\""
        right: CallExpression[189,195]
          callee: Identifier[189,192] name="hit"
          arguments: Literal[193,194] value=2 raw="2"
  body[4]: ExpressionStatement[197,221]
    expression: CallExpression[197,220]
      callee: MemberExpression[197,208]
        object: Identifier[197,204] name="console"
        property: Identifier[205,208] name="log"
      arguments: CallExpression[209,219]
        callee: MemberExpression[209,217]
          object: Identifier[209,212] name="log"
          property: Identifier[213,217] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function hit(value) {
  log.push(value);
  return value;
}
if (hit(1)) {
  "text" || 0;
}
if (hit(0)) "text" || hit(2);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function hit(value){log.push(value);return value}if(hit(1)){"text"||0}if(hit(0))"text"||hit(2);console.log(log.join());
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":{}}: code

```
var log=[];function hit(t){return log.push(t),t}if(hit(1));"text";hit(0)&&("text"),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];function hit(t){return log.push(t),t}hit(1),hit(0),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A string an `if` keeps prints as a statement `&&` cannot hold.
var log = [];
function hit(value) {
	log.push(value);
	return value;
}
if (hit(1)) {
	"text" || 0;
}
if (hit(0)) "text" || hit(2);
console.log(log.join());

```
