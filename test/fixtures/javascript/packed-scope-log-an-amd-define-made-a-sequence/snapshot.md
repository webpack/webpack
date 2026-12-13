## tokenizes: tokens

```
name[0,6] ([6,7] [[7,8] string[8,13|9,12]="./a" ][13,14] ,[14,15] function[16,24] ([25,26] name[26,27] )[27,28] {[29,30] return[32,38] name[39,40] ;[40,41] }[42,43] )[43,44] ;[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ExpressionStatement[0,45]
    expression: CallExpression[0,44]
      callee: Identifier[0,6] name="define"
      arguments[0]: ArrayExpression[7,14]
        elements: Literal[8,13] value="./a" raw="\"./a\""
      arguments[1]: FunctionExpression[16,43]
        params: Identifier[26,27] name="a"
        body: BlockStatement[29,43]
          body: ReturnStatement[32,41]
            argument: Identifier[39,40] name="a"
```

## prints {"mode":"beautify"}: code

```
define(
  ["./a"],
  function(a) {
    return a;
  }
);
```

## prints {"mode":"minify"}: code

```
define(["./a"],function(a){return a});
```

## prints {"mode":"copy"}: code

```
define(["./a"], function (a) {
	return a;
});

```
