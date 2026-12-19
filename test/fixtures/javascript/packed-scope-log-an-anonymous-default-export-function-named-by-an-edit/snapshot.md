## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] ([23,24] )[24,25] {[26,27] name[29,30] ([30,31] )[31,32] ;[32,33] }[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExportDefaultDeclaration[0,35]
    declaration: FunctionDeclaration[15,35]
      body: BlockStatement[26,35]
        body: ExpressionStatement[29,33]
          expression: CallExpression[29,32]
            callee: Identifier[29,30] name="c"
```

## prints {"mode":"beautify"}: code

```
export default function () {
  c();
}
```

## prints {"mode":"minify"}: code

```
export default function(){c()}
```

## prints {"mode":"copy"}: code

```
export default function() {
	c();
}

```
