## tokenizes: tokens

```
name[0,3] ([3,4] name[4,6] ,[6,7] name[8,12] )[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: CallExpression[0,13]
      callee: Identifier[0,3] name="__a"
      arguments[0]: Identifier[4,6] name="_b"
      arguments[1]: Identifier[8,12] name="___c"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
__a(_b,___c);
```

## prints {"print":"jsMinify","as":"event-handler","minimizer":{"extractComments":true,"asset":"handler.js"}}: code

```
__a(_b,___c)
```

## prints {"print":"jsMinify","as":"event-handler","minimizer":{"extractComments":true,"asset":"handler.js"}}: minimizer

```
{"extractedComments":[]}
```

## prints {"print":"jsMinify","as":"event-handler","minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"handler.js"}}: code

```
__a(_b,___c)
```

## prints {"print":"jsMinify","as":"event-handler","minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"handler.js"}}: minimizer

```
{"map":{"version":3,"file":"handler.js","sources":["handler.js"],"sourcesContent":["__a(_b, ___c);"],"names":["__a","_b","___c"],"mappings":"AAAAA,IAAIC,GAAIC"},"extractedComments":[]}
```
