## tokenizes: tokens

```
comment[0,12|2,10|0,2]/* name[13,14] ([14,15] )[15,16] ;[16,17] comment[18,26|20,26|18,20]// name[27,28] ([28,29] )[29,30] ;[30,31] comment[32,44|34,42|32,34]/* name[45,46] ([46,47] )[47,48] ;[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: ExpressionStatement[13,17]
    expression: CallExpression[13,16]
      callee: Identifier[13,14] name="a"
  body[1]: ExpressionStatement[27,31]
    expression: CallExpression[27,30]
      callee: Identifier[27,28] name="b"
  body[2]: ExpressionStatement[45,49]
    expression: CallExpression[45,48]
      callee: Identifier[45,46] name="c"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a();b();c();
```

## prints {"print":"jsMinify","minimizer":{"extractComments":true,"asset":"lines.js"}}: code

```
a(),b(),c();
```

## prints {"print":"jsMinify","minimizer":{"extractComments":true,"asset":"lines.js"}}: minimizer

```
{"extractedComments":["/*! twice */","//! line"]}
```

## prints {"print":"jsMinify","minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"lines.js"}}: code

```
a(),b(),c();
```

## prints {"print":"jsMinify","minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"lines.js"}}: minimizer

```
{"map":{"version":3,"file":"lines.js","sources":["lines.js"],"sourcesContent":["/*! twice */ a();\n//! line\nb();\n/*! twice */ c();"],"names":["a","b","c"],"mappings":"AAAaA,IAEbC,IACaC"},"extractedComments":["/*! twice */","//! line"]}
```
