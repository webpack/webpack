## tokenizes: tokens

```
export[0,6] default[7,14] class[15,20] {[21,22] name[24,25] ([25,26] )[26,27] {[28,29] }[29,30] }[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExportDefaultDeclaration[0,32]
    declaration: ClassDeclaration[15,32]
      body: ClassBody[21,32]
        body: MethodDefinition[24,30] kind="method"
          key: Identifier[24,25] name="m"
          value: FunctionExpression[25,30]
            body: BlockStatement[28,30]
```

## prints {"mode":"beautify"}: code

```
export default class {
  m() {}
}
```

## prints {"mode":"minify"}: code

```
export default class{m(){}}
```

## prints {"mode":"copy"}: code

```
export default class {
	m() {}
}

```
