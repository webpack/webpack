## tokenizes: tokens

```
export[0,6] default[7,14] class[15,20] {[21,22] name[24,25] ([25,26] )[26,27] {[28,29] return[32,38] name[39,40] ;[40,41] }[43,44] }[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ExportDefaultDeclaration[0,46]
    declaration: ClassDeclaration[15,46]
      body: ClassBody[21,46]
        body: MethodDefinition[24,44] kind="method"
          key: Identifier[24,25] name="m"
          value: FunctionExpression[25,44]
            body: BlockStatement[28,44]
              body: ReturnStatement[32,41]
                argument: Identifier[39,40] name="c"
```

## prints {"mode":"beautify"}: code

```
export default class {
  m() {
    return c;
  }
}
```

## prints {"mode":"minify"}: code

```
export default class{m(){return c}}
```

## prints {"mode":"copy"}: code

```
export default class {
	m() {
		return c;
	}
}

```
