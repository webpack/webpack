## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,24] )[24,25] {[26,27] return[29,35] name[36,39] .[39,40] name[40,41] ([41,42] name[42,55] )[55,56] ;[56,57] }[58,59] )[59,60] ([60,61] num[61,62] )[62,63] ;[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body: ExpressionStatement[0,64]
    expression: CallExpression[0,63]
      callee: FunctionExpression[1,59]
        params: Identifier[11,24] name="longParameter"
        body: BlockStatement[26,59]
          body: ReturnStatement[29,57]
            argument: CallExpression[36,56]
              callee: MemberExpression[36,41]
                object: Identifier[36,39] name="obj"
                property: Identifier[40,41] name="x"
              arguments: Identifier[42,55] name="longParameter"
      arguments: Literal[61,62] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function (longParameter) {
    return obj.x(longParameter);
  }
)(1);
```

## prints {"mode":"minify"}: code

```
(function(longParameter){return obj.x(longParameter)})(1);
```

## prints {"mode":"copy"}: code

```
(function (longParameter) {
	return obj.x(longParameter);
})(1);

```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{"nthIdentifier":{"fixture":"nthIdentifier"}},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"x","do":"setName","args":["z"]}]}}: code

```
(function(z){return obj.z(z)})(1);
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{"nthIdentifier":{"fixture":"nthIdentifier"}},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"x","do":"setName","args":["z"]}]}}: visits

```
Identifier[11,24]
Identifier[36,39]
Identifier[40,41] !setName
Identifier[42,55]
```
