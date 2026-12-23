## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] comment[17,91|19,91|17,19]// function[92,100] name[101,105] ([105,106] name[106,114] )[114,115] {[116,117] return[119,125] name[126,134] ([134,135] )[135,136] ;[136,137] }[138,139] {[140,141] name[143,147] ([147,148] ([148,149] )[149,150] =>[151,153] {[154,155] name[158,161] .[161,162] name[162,166] ([166,167] num[167,168] )[168,169] ;[169,170] }[172,173] )[173,174] ;[174,175] if[177,179] ([180,181] name[181,184] .[184,185] name[185,191] )[191,192] for[193,196] ([197,198] const[198,203] name[204,208] name[209,211] [[212,213] num[213,214] ][214,215] )[215,216] name[217,220] .[220,221] name[221,225] ([225,226] name[226,230] )[230,231] ;[231,232] }[233,234] name[236,243] .[243,244] name[244,247] ([247,248] name[248,252] .[252,253] name[253,262] ([262,263] name[263,266] )[266,267] )[267,268] ;[268,269] end=270
```

## parses: tree

```
Program[0,270] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[92,139]
    id: Identifier[101,105] name="call"
    params: Identifier[106,114] name="callback"
    body: BlockStatement[116,139]
      body: ReturnStatement[119,137]
        argument: CallExpression[126,136]
          callee: Identifier[126,134] name="callback"
  body[2]: BlockStatement[140,234]
    body[0]: ExpressionStatement[143,175]
      expression: CallExpression[143,174]
        callee: Identifier[143,147] name="call"
        arguments: ArrowFunctionExpression[148,173]
          body: BlockStatement[154,173]
            body: ExpressionStatement[158,170]
              expression: CallExpression[158,169]
                callee: MemberExpression[158,166]
                  object: Identifier[158,161] name="log"
                  property: Identifier[162,166] name="push"
                arguments: Literal[167,168] value=1 raw="1"
    body[1]: IfStatement[177,232]
      test: MemberExpression[181,191]
        object: Identifier[181,184] name="log"
        property: Identifier[185,191] name="length"
      consequent: ForOfStatement[193,232]
        left: VariableDeclaration[198,208] kind="const"
          declarations: VariableDeclarator[204,208]
            id: Identifier[204,208] name="item"
        right: ArrayExpression[212,215]
          elements: Literal[213,214] value=2 raw="2"
        body: ExpressionStatement[217,232]
          expression: CallExpression[217,231]
            callee: MemberExpression[217,225]
              object: Identifier[217,220] name="log"
              property: Identifier[221,225] name="push"
            arguments: Identifier[226,230] name="item"
  body[3]: ExpressionStatement[236,269]
    expression: CallExpression[236,268]
      callee: MemberExpression[236,247]
        object: Identifier[236,243] name="console"
        property: Identifier[244,247] name="log"
      arguments: CallExpression[248,267]
        callee: MemberExpression[248,262]
          object: Identifier[248,252] name="JSON"
          property: Identifier[253,262] name="stringify"
        arguments: Identifier[263,266] name="log"
```

## prints {"mode":"beautify"}: code

```
const log = [];
function call(callback) {
  return callback();
}
{
  call(() => {
    log.push(1);
  });
  if (log.length) for (const item of [2]) log.push(item);
}

console.log(JSON.stringify(log));
```

## prints {"mode":"minify"}: code

```
const log=[];function call(callback){return callback()}{call(()=>{log.push(1)});if(log.length)for(const item of[2])log.push(item)}console.log(JSON.stringify(log));
```

## prints {"mode":"minify","compress":{},"toplevel":true}: code

```
let l=[];l.push(1);if(l.length)for(let o of[2])l.push(o);console.log(JSON.stringify(l));
```

## prints {"mode":"copy"}: code

```
const log = [];

// the function passed prints as its statement, which the next one follows
function call(callback) {
	return callback();
}
{
	call(() => {
		log.push(1);
	});
	if (log.length) for (const item of [2]) log.push(item);
}

console.log(JSON.stringify(log));

```
