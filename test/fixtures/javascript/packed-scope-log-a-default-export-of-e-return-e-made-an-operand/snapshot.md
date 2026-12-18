## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] name[16,17] )[17,18] =>[19,21] {[22,23] return[25,31] name[32,33] ;[33,34] }[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExportDefaultDeclaration[0,36]
    declaration: ArrowFunctionExpression[15,36]
      params: Identifier[16,17] name="e"
      body: BlockStatement[22,36]
        body: ReturnStatement[25,34]
          argument: Identifier[32,33] name="e"
```

## prints {"mode":"beautify"}: code

```
export default (e) => e;
```

## prints {"mode":"minify"}: code

```
export default e=>e;
```

## prints {"mode":"copy"}: code

```
export default (e) => {
	return e;
}

```
