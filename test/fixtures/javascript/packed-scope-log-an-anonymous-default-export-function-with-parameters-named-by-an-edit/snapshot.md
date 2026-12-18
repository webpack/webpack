## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] ([23,24] name[24,28] )[28,29] {[30,31] return[33,39] name[40,44] ;[44,45] }[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExportDefaultDeclaration[0,47]
    declaration: FunctionDeclaration[15,47]
      params: Identifier[24,28] name="name"
      body: BlockStatement[30,47]
        body: ReturnStatement[33,45]
          argument: Identifier[40,44] name="name"
```

## prints {"mode":"beautify"}: code

```
export default function (name) {
  return name;
}
```

## prints {"mode":"minify"}: code

```
export default function(name){return name}
```

## prints {"mode":"copy"}: code

```
export default function(name) {
	return name;
}

```
