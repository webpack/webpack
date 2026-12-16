## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] )[17,18] {[19,20] name[22,29] .[29,30] name[30,33] ([33,34] name[34,38] .[38,39] name[39,45] )[45,46] ;[46,47] function[49,57] name[58,62] ([62,63] name[63,64] )[64,65] {[66,67] for[70,73] ([74,75] var[75,78] name[79,80] =[81,82] num[83,84] ;[84,85] name[86,87] </>/<=/>=[88,89] name[90,94] .[94,95] name[95,101] ;[101,102] name[103,104] ++/--[104,106] )[106,107] name[108,109] ([109,110] name[110,114] [[114,115] name[115,116] ][116,117] )[117,118] ;[118,119] }[121,122] name[124,128] ([128,129] name[129,136] .[136,137] name[137,140] )[140,141] ;[141,142] }[143,144] name[145,148] ([148,149] [[149,150] num[150,151] ,[151,152] num[153,154] ][154,155] )[155,156] ;[156,157] ([158,159] function[159,167] ([168,169] )[169,170] {[171,172] name[174,181] .[181,182] name[182,185] ([185,186] num[186,187] )[187,188] ;[188,189] }[190,191] )[191,192] .[192,193] name[193,197] ([197,198] this[198,202] )[202,203] ;[203,204] name[205,212] .[212,213] name[213,216] ([216,217] num[217,218] )[218,219] ;[219,220] end=221
```

## parses: tree

```
Program[0,221] sourceType="module"
  body[0]: FunctionDeclaration[0,144]
    id: Identifier[9,12] name="run"
    params: Identifier[13,17] name="list"
    body: BlockStatement[19,144]
      body[0]: ExpressionStatement[22,47]
        expression: CallExpression[22,46]
          callee: MemberExpression[22,33]
            object: Identifier[22,29] name="console"
            property: Identifier[30,33] name="log"
          arguments: MemberExpression[34,45]
            object: Identifier[34,38] name="list"
            property: Identifier[39,45] name="length"
      body[1]: FunctionDeclaration[49,122]
        id: Identifier[58,62] name="each"
        params: Identifier[63,64] name="f"
        body: BlockStatement[66,122]
          body: ForStatement[70,119]
            init: VariableDeclaration[75,84] kind="var"
              declarations: VariableDeclarator[79,84]
                id: Identifier[79,80] name="i"
                init: Literal[83,84] value=0 raw="0"
            test: BinaryExpression[86,101] operator="<"
              left: Identifier[86,87] name="i"
              right: MemberExpression[90,101]
                object: Identifier[90,94] name="list"
                property: Identifier[95,101] name="length"
            update: UpdateExpression[103,106] operator="++"
              argument: Identifier[103,104] name="i"
            body: ExpressionStatement[108,119]
              expression: CallExpression[108,118]
                callee: Identifier[108,109] name="f"
                arguments: MemberExpression[110,117] computed
                  object: Identifier[110,114] name="list"
                  property: Identifier[115,116] name="i"
      body[2]: ExpressionStatement[124,142]
        expression: CallExpression[124,141]
          callee: Identifier[124,128] name="each"
          arguments: MemberExpression[129,140]
            object: Identifier[129,136] name="console"
            property: Identifier[137,140] name="log"
  body[1]: ExpressionStatement[145,157]
    expression: CallExpression[145,156]
      callee: Identifier[145,148] name="run"
      arguments: ArrayExpression[149,155]
        elements[0]: Literal[150,151] value=1 raw="1"
        elements[1]: Literal[153,154] value=2 raw="2"
  body[2]: ExpressionStatement[158,204]
    expression: CallExpression[158,203]
      callee: MemberExpression[158,197]
        object: FunctionExpression[159,191]
          body: BlockStatement[171,191]
            body: ExpressionStatement[174,189]
              expression: CallExpression[174,188]
                callee: MemberExpression[174,185]
                  object: Identifier[174,181] name="console"
                  property: Identifier[182,185] name="log"
                arguments: Literal[186,187] value=3 raw="3"
        property: Identifier[193,197] name="call"
      arguments: ThisExpression[198,202]
  body[3]: ExpressionStatement[205,220]
    expression: CallExpression[205,219]
      callee: MemberExpression[205,216]
        object: Identifier[205,212] name="console"
        property: Identifier[213,216] name="log"
      arguments: Literal[217,218] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function run(list) {
  console.log(list.length);
  function each(f) {
    for (var i = 0; i < list.length; i++) f(list[i]);
  }
  each(console.log);
}
run([1, 2]);
(
  function () {
    console.log(3);
  }
).call(this);
console.log(4);
```

## prints {"mode":"minify"}: code

```
function run(list){console.log(list.length);function each(f){for(var i=0;i<list.length;i++)f(list[i])}each(console.log)}run([1,2]);(function(){console.log(3)}).call(this);console.log(4);
```

## prints {"mode":"minify","compress":{}}: code

```
function run(l){console.log(l.length),function(o){for(var n=0;n<l.length;n++)o(l[n])}(console.log)}run([1,2]),function(){console.log(3)}.call(this),console.log(4);
```

## prints {"mode":"copy"}: code

```
function run(list) {
	console.log(list.length);
	function each(f) {
		for (var i = 0; i < list.length; i++) f(list[i]);
	}
	each(console.log);
}
run([1, 2]);
(function () {
	console.log(3);
}).call(this);
console.log(4);

```
