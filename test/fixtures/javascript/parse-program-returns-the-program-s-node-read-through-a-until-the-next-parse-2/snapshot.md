## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] end=3
```

## parses: tree

```
Program[0,3] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="g"
```

## prints {"mode":"beautify"}: code

```
g();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true,"enclose":true}: code

```
(function(){g()})();
```

## prints {"mode":"minify","compress":{},"format":{},"output":{}}: code

```
throws: javascript syntax: `output` is the older name of `format`, so only one of them may be given
```

## prints {"mode":"copy"}: code

```
g()
```
