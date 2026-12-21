## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] ,[15,16] name[17,18] )[18,19] {[20,21] name[23,26] name[27,34] =[35,36] name[37,38] =>[39,41] name[42,43] ;[43,44] return[46,52] ([53,54] ([54,55] name[55,62] =[63,64] name[65,66] =>[67,69] [[70,71] string[71,76|72,75]="not" ,[76,77] name[78,79] ][79,80] )[80,81] ,[81,82] name[83,84] )[84,85] ?[86,87] name[88,95] ([95,96] name[96,97] )[97,98] :[99,100] name[101,108] ([108,109] num[109,110] )[110,111] ;[111,112] }[113,114] name[115,122] .[122,123] name[123,126] ([126,127] name[127,131] ([131,132] true[132,136] ,[136,137] string[138,143|139,142]="bad" )[143,144] ,[144,145] name[146,150] ([150,151] false[151,156] ,[156,157] string[158,166|159,165]="unused" )[166,167] )[167,168] ;[168,169] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body[0]: FunctionDeclaration[0,114]
    id: Identifier[9,13] name="test"
    params[0]: Identifier[14,15] name="a"
    params[1]: Identifier[17,18] name="b"
    body: BlockStatement[20,114]
      body[0]: VariableDeclaration[23,44] kind="let"
        declarations: VariableDeclarator[27,43]
          id: Identifier[27,34] name="wrapper"
          init: ArrowFunctionExpression[37,43] expression
            params: Identifier[37,38] name="e"
            body: Identifier[42,43] name="e"
      body[1]: ReturnStatement[46,112]
        argument: ConditionalExpression[53,111]
          test: SequenceExpression[54,84]
            expressions[0]: AssignmentExpression[55,80] operator="="
              left: Identifier[55,62] name="wrapper"
              right: ArrowFunctionExpression[65,80] expression
                params: Identifier[65,66] name="e"
                body: ArrayExpression[70,80]
                  elements[0]: Literal[71,76] value="not" raw="\"not\""
                  elements[1]: Identifier[78,79] name="e"
            expressions[1]: Identifier[83,84] name="a"
          consequent: CallExpression[88,98]
            callee: Identifier[88,95] name="wrapper"
            arguments: Identifier[96,97] name="b"
          alternate: CallExpression[101,111]
            callee: Identifier[101,108] name="wrapper"
            arguments: Literal[109,110] value=1 raw="1"
  body[1]: ExpressionStatement[115,169]
    expression: CallExpression[115,168]
      callee: MemberExpression[115,126]
        object: Identifier[115,122] name="console"
        property: Identifier[123,126] name="log"
      arguments[0]: CallExpression[127,144]
        callee: Identifier[127,131] name="test"
        arguments[0]: Literal[132,136] value=true raw="true"
        arguments[1]: Literal[138,143] value="bad" raw="\"bad\""
      arguments[1]: CallExpression[146,167]
        callee: Identifier[146,150] name="test"
        arguments[0]: Literal[151,156] value=false raw="false"
        arguments[1]: Literal[158,166] value="unused" raw="\"unused\""
```

## prints {"mode":"beautify"}: code

```
function test(a, b) {
  let wrapper = (e) => e;
  return (wrapper = (e) => ["not", e], a) ? wrapper(b) : wrapper(1);
}
console.log(test(true, "bad"), test(false, "unused"));
```

## prints {"mode":"minify"}: code

```
function test(a,b){let wrapper=e=>e;return(wrapper=e=>["not",e],a)?wrapper(b):wrapper(1)}console.log(test(true,"bad"),test(false,"unused"));
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{},"mangle":false}: code

```
function test(a,b){let wrapper=e=>e;return wrapper=e=>[`not`,e],wrapper(a?b:1)}console.log(test(!0,`bad`),test(!1,`unused`));
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{},"mangle":true}: code

```
function test(t,e){let n=t=>t;return n=t=>[`not`,t],n(t?e:1)}console.log(test(!0,`bad`),test(!1,`unused`));
```

## prints {"mode":"copy"}: code

```
function test(a, b) {
	let wrapper = e => e;
	return ((wrapper = e => ["not", e]), a) ? wrapper(b) : wrapper(1);
}
console.log(test(true, "bad"), test(false, "unused"));

```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":false,"mangle":false}: code

```
function test(a,b){let wrapper=e=>e;return(wrapper=e=>["not",e],a)?wrapper(b):wrapper(1)}console.log(test(true,"bad"),test(false,"unused"));
```
