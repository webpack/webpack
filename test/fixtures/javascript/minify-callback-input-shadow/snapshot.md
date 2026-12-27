## tokenizes: tokens

```
([0,1] ([1,2] name[2,10] )[10,11] =>[12,14] {[15,16] const[18,23] name[24,28] =[29,30] name[31,38] .[38,39] name[39,42] ([42,43] string[43,53|44,52]="argument" )[53,54] ;[54,55] name[57,65] ?.[65,67] ([67,68] name[68,72] )[72,73] ;[73,74] }[75,76] )[76,77] ([77,78] name[78,82] .[82,83] name[83,88] ([88,89] string[89,95|90,94]="null" )[95,96] )[96,97] ;[97,98] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body: ExpressionStatement[0,98]
    expression: CallExpression[0,97]
      callee: ArrowFunctionExpression[1,76]
        params: Identifier[2,10] name="callback"
        body: BlockStatement[15,76]
          body[0]: VariableDeclaration[18,55] kind="const"
            declarations: VariableDeclarator[24,54]
              id: Identifier[24,28] name="JSON"
              init: CallExpression[31,54]
                callee: MemberExpression[31,42]
                  object: Identifier[31,38] name="console"
                  property: Identifier[39,42] name="log"
                arguments: Literal[43,53] value="argument" raw="\"argument\""
          body[1]: ExpressionStatement[57,74]
            expression: ChainExpression[57,73]
              expression: CallExpression[57,73] optional
                callee: Identifier[57,65] name="callback"
                arguments: Identifier[68,72] name="JSON"
      arguments: CallExpression[78,96]
        callee: MemberExpression[78,88]
          object: Identifier[78,82] name="JSON"
          property: Identifier[83,88] name="parse"
        arguments: Literal[89,95] value="null" raw="\"null\""
```

## prints {"mode":"beautify"}: code

```
(
  (callback) => {
    const JSON = console.log("argument");
    callback?.(JSON);
  }
)(JSON.parse("null"));
```

## prints {"mode":"minify"}: code

```
(callback=>{const JSON=console.log("argument");callback?.(JSON)})(JSON.parse("null"));
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"module":false,"mangle":true}: code

```
(l=>{let n=console.log(`argument`);l?.(n)})(JSON.parse(`null`));
```

## prints {"mode":"copy"}: code

```
((callback) => {
	const JSON = console.log("argument");
	callback?.(JSON);
})(JSON.parse("null"));

```
