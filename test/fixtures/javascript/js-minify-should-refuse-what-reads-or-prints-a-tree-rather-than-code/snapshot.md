## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] end=3
```

## parses: tree

```
Program[0,3] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="a"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a();
```

## prints {"print":"jsMinify","parse":{"spidermonkey":true},"minimizer":{"extractComments":false,"asset":"a.js"}}: code

```
throws: javascript syntax: the one-pass minify reads one source text and prints code: `parse.spidermonkey`, `format.ast`, `format.spidermonkey` and `format.code: false` are not supported
```

## prints {"print":"jsMinify","format":{"ast":true},"minimizer":{"extractComments":false,"asset":"a.js"}}: code

```
throws: javascript syntax: the one-pass minify reads one source text and prints code: `parse.spidermonkey`, `format.ast`, `format.spidermonkey` and `format.code: false` are not supported
```

## prints {"print":"jsMinify","format":{"spidermonkey":true},"minimizer":{"extractComments":false,"asset":"a.js"}}: code

```
throws: javascript syntax: the one-pass minify reads one source text and prints code: `parse.spidermonkey`, `format.ast`, `format.spidermonkey` and `format.code: false` are not supported
```

## prints {"print":"jsMinify","format":{"code":false},"minimizer":{"extractComments":false,"asset":"a.js"}}: code

```
throws: javascript syntax: the one-pass minify reads one source text and prints code: `parse.spidermonkey`, `format.ast`, `format.spidermonkey` and `format.code: false` are not supported
```

## prints {"print":"jsMinify","parse":{"spidermonkey":false},"format":{"ast":false,"spidermonkey":false,"code":true},"minimizer":{"extractComments":false,"asset":"a.js"}}: code

```
a();
```

## prints {"print":"jsMinify","parse":{"spidermonkey":false},"format":{"ast":false,"spidermonkey":false,"code":true},"minimizer":{"extractComments":false,"asset":"a.js"}}: minimizer

```
{"extractedComments":[]}
```
