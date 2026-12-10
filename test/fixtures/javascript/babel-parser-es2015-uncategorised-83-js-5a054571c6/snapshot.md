## tokenizes: tokens

```
export[0,6] default[7,14] class[15,20] name[21,22] {[23,24] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExportDefaultDeclaration[0,25]
    declaration: ClassDeclaration[15,25]
      id: Identifier[21,22] name="A"
      body: ClassBody[23,25]
```

## prints {"mode":"beautify"}: code

```
export default class A {}
```

## prints {"mode":"minify"}: code

```
export default class A{}
```
