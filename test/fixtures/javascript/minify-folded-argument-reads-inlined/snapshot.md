## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] ([17,18] function[18,26] ([27,28] )[28,29] {[30,31] comment[33,99|35,99|33,35]// function[101,109] name[110,115] ([115,116] name[116,117] )[117,118] {[119,120] return[123,129] name[130,136] ([136,137] num[137,138] ,[138,139] name[140,141] ,[141,142] name[143,144] ||[145,147] name[148,149] )[149,150] ;[150,151] }[153,154] function[156,164] name[165,171] ([171,172] name[172,177] ,[177,178] name[179,185] ,[185,186] name[187,191] )[191,192] {[193,194] return[197,203] name[204,208] ;[208,209] }[211,212] name[214,217] .[217,218] name[218,222] ([222,223] name[223,228] ([228,229] null[229,233] )[233,234] )[234,235] ;[235,236] }[237,238] )[238,239] ([239,240] )[240,241] ;[241,242] name[244,251] .[251,252] name[252,255] ([255,256] name[256,260] .[260,261] name[261,270] ([270,271] name[271,274] )[274,275] )[275,276] ;[276,277] end=278
```

## parses: tree

```
Program[0,278] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: ExpressionStatement[17,242]
    expression: CallExpression[17,241]
      callee: FunctionExpression[18,238]
        body: BlockStatement[30,238]
          body[0]: FunctionDeclaration[101,154]
            id: Identifier[110,115] name="start"
            params: Identifier[116,117] name="v"
            body: BlockStatement[119,154]
              body: ReturnStatement[123,151]
                argument: CallExpression[130,150]
                  callee: Identifier[130,136] name="second"
                  arguments[0]: Literal[137,138] value=1 raw="1"
                  arguments[1]: Identifier[140,141] name="v"
                  arguments[2]: LogicalExpression[143,149] operator="||"
                    left: Identifier[143,144] name="v"
                    right: Identifier[148,149] name="v"
          body[1]: FunctionDeclaration[156,212]
            id: Identifier[165,171] name="second"
            params[0]: Identifier[172,177] name="first"
            params[1]: Identifier[179,185] name="unread"
            params[2]: Identifier[187,191] name="last"
            body: BlockStatement[193,212]
              body: ReturnStatement[197,209]
                argument: Identifier[204,208] name="last"
          body[2]: ExpressionStatement[214,236]
            expression: CallExpression[214,235]
              callee: MemberExpression[214,222]
                object: Identifier[214,217] name="log"
                property: Identifier[218,222] name="push"
              arguments: CallExpression[223,234]
                callee: Identifier[223,228] name="start"
                arguments: Literal[229,233] raw="null"
  body[2]: ExpressionStatement[244,277]
    expression: CallExpression[244,276]
      callee: MemberExpression[244,255]
        object: Identifier[244,251] name="console"
        property: Identifier[252,255] name="log"
      arguments: CallExpression[256,275]
        callee: MemberExpression[256,270]
          object: Identifier[256,260] name="JSON"
          property: Identifier[261,270] name="stringify"
        arguments: Identifier[271,274] name="log"
```

## prints {"mode":"beautify"}: code

```
const log = [];

(
  function () {
    function start(v) {
      return second(1, v, v || v);
    }
    function second(first, unread, last) {
      return last;
    }
    log.push(start(null));
  }
)();

console.log(JSON.stringify(log));
```

## prints {"mode":"minify"}: code

```
const log=[];(function(){function start(v){return second(1,v,v||v)}function second(first,unread,last){return last}log.push(start(null))})();console.log(JSON.stringify(log));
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
	// `v||v` folds to the constant passed, so its reads print nothing
	function start(v) {
		return second(1, v, v || v);
	}
	function second(first, unread, last) {
		return last;
	}
	log.push(start(null));
})();

console.log(JSON.stringify(log));

```
