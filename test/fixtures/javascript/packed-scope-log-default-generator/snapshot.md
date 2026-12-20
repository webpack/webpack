## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] *[23,24] ([25,26] )[26,27] {[28,29] name[31,36] name[37,38] ;[38,39] }[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExportDefaultDeclaration[0,41]
    declaration: FunctionDeclaration[15,41] generator
      body: BlockStatement[28,41]
        body: ExpressionStatement[31,39]
          expression: YieldExpression[31,38]
            argument: Identifier[37,38] name="c"
```

## prints {"mode":"beautify"}: code

```
export default function* () {
  yield c;
}
```

## prints {"mode":"minify"}: code

```
export default function*(){yield c}
```

## prints {"mode":"copy"}: code

```
export default function* () {
	yield c;
}

```
