## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[13,16|14,15]="é" )[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: CallExpression[0,18]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: Literal[13,16] value="é" raw="\"é\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
console.log("é");
```

## prints {"print":"jsMinify","minimizer":{"buffer":true,"asset":"a.js"}}: code

```
console.log("é");
```

## prints {"print":"jsMinify","minimizer":{"buffer":true,"asset":"a.js"}}: minimizer

```
{"extractedComments":[]}
```
