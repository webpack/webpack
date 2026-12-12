## tokenizes: tokens

```
name[0,44] ([44,45] name[45,68] ,[68,69] function[70,78] ([78,79] name[79,83] )[83,84] {[85,86] return[89,95] name[96,100] }[101,102] )[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body: ExpressionStatement[0,103]
    expression: CallExpression[0,103]
      callee: Identifier[0,44] name="someFunctionCallWithBigArgumentsAndACallback"
      arguments[0]: Identifier[45,68] name="thisArgumentIsQuiteLong"
      arguments[1]: FunctionExpression[70,102]
        params: Identifier[79,83] name="cool"
        body: BlockStatement[85,102]
          body: ReturnStatement[89,100]
            argument: Identifier[96,100] name="cool"
```

## prints {"mode":"beautify"}: code

```
someFunctionCallWithBigArgumentsAndACallback(
  thisArgumentIsQuiteLong,
  function(cool) {
    return cool;
  }
);
```

## prints {"mode":"minify"}: code

```
someFunctionCallWithBigArgumentsAndACallback(thisArgumentIsQuiteLong,function(cool){return cool});
```

## prints {"mode":"copy"}: code

```
someFunctionCallWithBigArgumentsAndACallback(thisArgumentIsQuiteLong, function(cool) {
  return cool
})

```
