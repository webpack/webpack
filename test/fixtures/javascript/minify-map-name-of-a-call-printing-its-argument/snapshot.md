## tokenizes: tokens

```
comment[0,80|2,80|0,2]// comment[81,98|83,98|81,83]// function[99,107] name[108,113] ([113,114] name[114,119] )[119,120] {[121,122] function[124,132] name[133,139] ([139,140] name[140,141] )[141,142] {[143,144] return[147,153] name[154,161] .[161,162] name[162,165] ([165,166] name[166,167] ==/!=/===/!==[168,171] name[172,173] ,[173,174] name[175,181] ([181,182] name[182,183] )[183,184] )[184,185] ;[185,186] }[188,189] function[191,199] name[200,206] ([206,207] name[207,211] )[211,212] {[213,214] return[217,223] name[224,228] ;[228,229] }[231,232] name[234,240] ([240,241] null[241,245] )[245,246] ;[246,247] name[249,256] .[256,257] name[257,260] ([260,261] name[261,266] )[266,267] ;[267,268] }[269,270] name[271,278] .[278,279] name[279,282] ([282,283] typeof[283,289] name[290,295] ([295,296] num[296,297] )[297,298] )[298,299] ;[299,300] name[301,308] .[308,309] name[309,312] ([312,313] typeof[313,319] name[320,325] ([325,326] num[326,327] )[327,328] )[328,329] ;[329,330] end=331
```

## parses: tree

```
Program[0,331] sourceType="module"
  body[0]: FunctionDeclaration[99,270]
    id: Identifier[108,113] name="outer"
    params: Identifier[114,119] name="value"
    body: BlockStatement[121,270]
      body[0]: FunctionDeclaration[124,189]
        id: Identifier[133,139] name="around"
        params: Identifier[140,141] name="x"
        body: BlockStatement[143,189]
          body: ReturnStatement[147,186]
            argument: CallExpression[154,185]
              callee: MemberExpression[154,165]
                object: Identifier[154,161] name="console"
                property: Identifier[162,165] name="log"
              arguments[0]: BinaryExpression[166,173] operator="==="
                left: Identifier[166,167] name="x"
                right: Identifier[172,173] name="x"
              arguments[1]: CallExpression[175,184]
                callee: Identifier[175,181] name="called"
                arguments: Identifier[182,183] name="x"
      body[1]: FunctionDeclaration[191,232]
        id: Identifier[200,206] name="called"
        params: Identifier[207,211] name="item"
        body: BlockStatement[213,232]
          body: ReturnStatement[217,229]
            argument: Identifier[224,228] name="item"
      body[2]: ExpressionStatement[234,247]
        expression: CallExpression[234,246]
          callee: Identifier[234,240] name="around"
          arguments: Literal[241,245] raw="null"
      body[3]: ExpressionStatement[249,268]
        expression: CallExpression[249,267]
          callee: MemberExpression[249,260]
            object: Identifier[249,256] name="console"
            property: Identifier[257,260] name="log"
          arguments: Identifier[261,266] name="value"
  body[1]: ExpressionStatement[271,300]
    expression: CallExpression[271,299]
      callee: MemberExpression[271,282]
        object: Identifier[271,278] name="console"
        property: Identifier[279,282] name="log"
      arguments: UnaryExpression[283,298] prefix operator="typeof"
        argument: CallExpression[290,298]
          callee: Identifier[290,295] name="outer"
          arguments: Literal[296,297] value=1 raw="1"
  body[2]: ExpressionStatement[301,330]
    expression: CallExpression[301,329]
      callee: MemberExpression[301,312]
        object: Identifier[301,308] name="console"
        property: Identifier[309,312] name="log"
      arguments: UnaryExpression[313,328] prefix operator="typeof"
        argument: CallExpression[320,328]
          callee: Identifier[320,325] name="outer"
          arguments: Literal[326,327] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function outer(value) {
  function around(x) {
    return console.log(x === x, called(x));
  }
  function called(item) {
    return item;
  }
  around(null);
  console.log(value);
}
console.log(typeof outer(1));
console.log(typeof outer(2));
```

## prints {"mode":"minify"}: code

```
function outer(value){function around(x){return console.log(x===x,called(x))}function called(item){return item}around(null);console.log(value)}console.log(typeof outer(1));console.log(typeof outer(2));
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{}}: code

```
function outer(o){!function(o){console.log(!0,o)}(null),console.log(o)}console.log(typeof outer(1)),console.log(typeof outer(2));
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{},"map":true}: code

```
function outer(o){!function(o){console.log(!0,o)}(null),console.log(o)}console.log(typeof outer(1)),console.log(typeof outer(2));
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{},"map":true}: map

```
1:0 function  <- 3:0
1:9 outer( <- 3:9 outer
1:15 o){ <- 3:15 value
1:18 ! <- 10:1
1:19 function( <- 4:1
1:28 o){ <- 4:17 x
1:31 console.log( <- 5:9 console
1:43 !0, <- 5:21
1:46 o)}( <- 5:37 x
1:50 null), <- 10:8
1:56 console.log( <- 11:1 console
1:68 o)} <- 11:13 value
1:71 console.log( <- 13:0 console
1:83 typeof  <- 13:12
1:90 outer( <- 13:19 outer
1:96 1)), <- 13:25
1:100 console.log( <- 14:0 console
1:112 typeof  <- 14:12
1:119 outer( <- 14:19 outer
1:125 2)); <- 14:25
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"map":true}: code

```
function outer(value){!function(x){console.log(!0,x)}(null),console.log(value)}console.log(typeof outer(1)),console.log(typeof outer(2));
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"map":true}: map

```
1:0 function  <- 3:0
1:9 outer( <- 3:9 outer
1:15 value){ <- 3:15 value
1:22 ! <- 10:1
1:23 function( <- 4:1
1:32 x){ <- 4:17 x
1:35 console.log( <- 5:9 console
1:47 !0, <- 5:21
1:50 x)}( <- 5:37 x
1:54 null), <- 10:8
1:60 console.log( <- 11:1 console
1:72 value)} <- 11:13 value
1:79 console.log( <- 13:0 console
1:91 typeof  <- 13:12
1:98 outer( <- 13:19 outer
1:104 1)), <- 13:25
1:108 console.log( <- 14:0 console
1:120 typeof  <- 14:12
1:127 outer( <- 14:19 outer
1:133 2)); <- 14:25
```

## prints {"mode":"copy"}: code

```
// A call printing as the name passed to it is mapped to that name, not under it
// at the callee.
function outer(value) {
	function around(x) {
		return console.log(x === x, called(x));
	}
	function called(item) {
		return item;
	}
	around(null);
	console.log(value);
}
console.log(typeof outer(1));
console.log(typeof outer(2));

```
