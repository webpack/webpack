## tokenizes: tokens

```
([0,1] ([1,2] name[2,8] ,[8,9] name[10,18] )[18,19] =>[20,22] {[23,24] return[26,32] name[33,41] ([41,42] )[42,43] ;[43,44] }[45,46] )[46,47] ([47,48] num[48,49] ,[49,50] ([51,52] )[52,53] =>[54,56] name[57,64] .[64,65] name[65,68] ([68,69] string[69,77|70,76]="effect" )[77,78] )[78,79] ;[79,80] ([82,83] ([83,84] name[84,90] ,[90,91] name[92,100] )[100,101] =>[102,104] {[105,106] return[108,114] name[115,123] ([123,124] )[124,125] ;[125,126] }[127,128] )[128,129] ([129,130] num[130,131] ,[131,132] ([133,134] )[134,135] =>[136,138] {[139,140] name[142,149] .[149,150] name[150,153] ([153,154] string[154,168|155,167]="before error" )[168,169] ;[169,170] throw[172,177] new[178,181] name[182,187] ([187,188] string[188,194|189,193]="stop" )[194,195] ;[195,196] }[197,198] )[198,199] ;[199,200] end=201
```

## parses: tree

```
Program[0,201] sourceType="module"
  body[0]: ExpressionStatement[0,80]
    expression: CallExpression[0,79]
      callee: ArrowFunctionExpression[1,46]
        params[0]: Identifier[2,8] name="unused"
        params[1]: Identifier[10,18] name="callback"
        body: BlockStatement[23,46]
          body: ReturnStatement[26,44]
            argument: CallExpression[33,43]
              callee: Identifier[33,41] name="callback"
      arguments[0]: Literal[48,49] value=0 raw="0"
      arguments[1]: ArrowFunctionExpression[51,78] expression
        body: CallExpression[57,78]
          callee: MemberExpression[57,68]
            object: Identifier[57,64] name="console"
            property: Identifier[65,68] name="log"
          arguments: Literal[69,77] value="effect" raw="\"effect\""
  body[1]: ExpressionStatement[82,200]
    expression: CallExpression[82,199]
      callee: ArrowFunctionExpression[83,128]
        params[0]: Identifier[84,90] name="unused"
        params[1]: Identifier[92,100] name="callback"
        body: BlockStatement[105,128]
          body: ReturnStatement[108,126]
            argument: CallExpression[115,125]
              callee: Identifier[115,123] name="callback"
      arguments[0]: Literal[130,131] value=0 raw="0"
      arguments[1]: ArrowFunctionExpression[133,198]
        body: BlockStatement[139,198]
          body[0]: ExpressionStatement[142,170]
            expression: CallExpression[142,169]
              callee: MemberExpression[142,153]
                object: Identifier[142,149] name="console"
                property: Identifier[150,153] name="log"
              arguments: Literal[154,168] value="before error" raw="\"before error\""
          body[1]: ThrowStatement[172,196]
            argument: NewExpression[178,195]
              callee: Identifier[182,187] name="Error"
              arguments: Literal[188,194] value="stop" raw="\"stop\""
```

## prints {"mode":"beautify"}: code

```
((unused, callback) => callback())(0, () => console.log("effect"));
((unused, callback) => callback())(
  0,
  () => {
    console.log("before error");
    throw new Error("stop");
  }
);
```

## prints {"mode":"minify"}: code

```
((unused,callback)=>callback())(0,()=>console.log("effect"));((unused,callback)=>callback())(0,()=>{console.log("before error");throw new Error("stop")});
```

## prints {"mode":"copy"}: code

```
((unused, callback) => {
	return callback();
})(0, () => console.log("effect"));

((unused, callback) => {
	return callback();
})(0, () => {
	console.log("before error");
	throw new Error("stop");
});

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("effect"),(()=>{console.log("before error");throw Error("stop")})();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log("effect"),(()=>{console.log("before error");throw Error("stop")})();
```
