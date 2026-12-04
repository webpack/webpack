## tokenizes: tokens

```
comment[0,21|2,19|0,2]/* name[22,27] ([27,28] )[28,29] ;[29,30] comment[31,45|33,43|31,33]/* name[46,52] ([52,53] )[53,54] ;[54,55] comment[56,76|58,74|56,58]/* name[77,81] ([81,82] )[82,83] ;[83,84] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body[0]: ExpressionStatement[22,30]
    expression: CallExpression[22,29]
      callee: Identifier[22,27] name="first"
  body[1]: ExpressionStatement[46,55]
    expression: CallExpression[46,54]
      callee: Identifier[46,52] name="second"
  body[2]: ExpressionStatement[77,84]
    expression: CallExpression[77,83]
      callee: Identifier[77,81] name="last"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
first();second();last();
```

## prints {"print":"jsMinify","format":{"comments":"first|last"},"minimizer":{"extractComments":{"condition":"@license"},"sourceMap":"input.js.map","asset":"comments.js"}}: code

```
/*! @license first */first();second();
/*! @license last */last();
```

## prints {"print":"jsMinify","format":{"comments":"first|last"},"minimizer":{"extractComments":{"condition":"@license"},"sourceMap":"input.js.map","asset":"comments.js"}}: minimizer

```
{"map":{"version":3,"file":"comments.js","sources":["comments.js"],"sourcesContent":["/*! @license first */ first();\n/* ordinary */ second();\n/*! @license last */ last();"],"names":["first","second","last"],"mappings":"AAAA,qBAAsBA,QACPC;oBACMC"},"extractedComments":["/*! @license first */","/*! @license last */"]}
```

## prints {"print":"jsMinify","format":{"comments":{"regexp":"first|last"}},"minimizer":{"extractComments":{"condition":{"regexp":"@license"}},"sourceMap":"input.js.map","asset":"comments.js"}}: code

```
/*! @license first */first();second();
/*! @license last */last();
```

## prints {"print":"jsMinify","format":{"comments":{"regexp":"first|last"}},"minimizer":{"extractComments":{"condition":{"regexp":"@license"}},"sourceMap":"input.js.map","asset":"comments.js"}}: minimizer

```
{"map":{"version":3,"file":"comments.js","sources":["comments.js"],"sourcesContent":["/*! @license first */ first();\n/* ordinary */ second();\n/*! @license last */ last();"],"names":["first","second","last"],"mappings":"AAAA,qBAAsBA,QACPC;oBACMC"},"extractedComments":["/*! @license first */","/*! @license last */"]}
```
