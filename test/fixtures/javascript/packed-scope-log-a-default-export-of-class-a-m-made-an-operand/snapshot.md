## tokenizes: tokens

```
export[0,6] default[7,14] class[15,20] name[21,22] {[23,24] name[26,27] ([27,28] )[28,29] {[30,31] }[31,32] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExportDefaultDeclaration[0,34]
    declaration: ClassDeclaration[15,34]
      id: Identifier[21,22] name="A"
      body: ClassBody[23,34]
        body: MethodDefinition[26,32] kind="method"
          key: Identifier[26,27] name="m"
          value: FunctionExpression[27,32]
            body: BlockStatement[30,32]
```

## prints {"mode":"beautify"}: code

```
export default class A {
  m() {}
}
```

## prints {"mode":"minify"}: code

```
export default class A{m(){}}
```

## prints {"mode":"copy"}: code

```
export default class A {
	m() {}
}

```
