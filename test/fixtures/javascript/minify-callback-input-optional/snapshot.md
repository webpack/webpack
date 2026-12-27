## tokenizes: tokens

```
([0,1] ([1,2] name[2,10] )[10,11] =>[12,14] {[15,16] const[18,23] name[24,30] =[31,32] name[33,40] .[40,41] name[41,44] ([44,45] string[45,53|46,52]="always" )[53,54] ;[54,55] name[57,65] ?.[65,67] ([67,68] name[68,74] )[74,75] ;[75,76] }[77,78] )[78,79] ([79,80] name[80,84] .[84,85] name[85,90] ([90,91] string[91,97|92,96]="null" )[97,98] )[98,99] ;[99,100] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body: ExpressionStatement[0,100]
    expression: CallExpression[0,99]
      callee: ArrowFunctionExpression[1,78]
        params: Identifier[2,10] name="callback"
        body: BlockStatement[15,78]
          body[0]: VariableDeclaration[18,55] kind="const"
            declarations: VariableDeclarator[24,54]
              id: Identifier[24,30] name="result"
              init: CallExpression[33,54]
                callee: MemberExpression[33,44]
                  object: Identifier[33,40] name="console"
                  property: Identifier[41,44] name="log"
                arguments: Literal[45,53] value="always" raw="\"always\""
          body[1]: ExpressionStatement[57,76]
            expression: ChainExpression[57,75]
              expression: CallExpression[57,75] optional
                callee: Identifier[57,65] name="callback"
                arguments: Identifier[68,74] name="result"
      arguments: CallExpression[80,98]
        callee: MemberExpression[80,90]
          object: Identifier[80,84] name="JSON"
          property: Identifier[85,90] name="parse"
        arguments: Literal[91,97] value="null" raw="\"null\""
```

## prints {"mode":"beautify"}: code

```
(
  (callback) => {
    const result = console.log("always");
    callback?.(result);
  }
)(JSON.parse("null"));
```

## prints {"mode":"minify"}: code

```
(callback=>{const result=console.log("always");callback?.(result)})(JSON.parse("null"));
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"module":false,"mangle":true}: code

```
{let l=JSON.parse(`null`),o=console.log(`always`);l?.(o)}
```

## prints {"mode":"copy"}: code

```
((callback) => {
	const result = console.log("always");
	callback?.(result);
})(JSON.parse("null"));

```
