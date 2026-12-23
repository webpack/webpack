## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,24] )[24,25] {[26,27] return[29,35] name[36,37] ([37,38] name[38,51] )[51,52] ;[52,53] }[54,55] )[55,56] ([56,57] num[57,58] )[58,59] ;[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: ExpressionStatement[0,60]
    expression: CallExpression[0,59]
      callee: FunctionExpression[1,55]
        params: Identifier[11,24] name="longParameter"
        body: BlockStatement[26,55]
          body: ReturnStatement[29,53]
            argument: CallExpression[36,52]
              callee: Identifier[36,37] name="x"
              arguments: Identifier[38,51] name="longParameter"
      arguments: Literal[57,58] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function (longParameter) {
    return x(longParameter);
  }
)(1);
```

## prints {"mode":"minify"}: code

```
(function(longParameter){return x(longParameter)})(1);
```

## prints {"mode":"copy"}: code

```
(function (longParameter) {
	return x(longParameter);
})(1);

```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{"nthIdentifier":{"fixture":"nthIdentifier"}},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"x","do":"setName","args":["z"]}]}}: code

```
(function(z){return x(z)})(1);
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{"nthIdentifier":{"fixture":"nthIdentifier"}},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"x","do":"setName","args":["z"]}]}}: visits

```
Identifier[11,24]
Identifier[36,37] !setName: javascript syntax: path.setName() sets "z", which mangling already gave another binding
Identifier[38,51]
```
