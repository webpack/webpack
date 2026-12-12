## tokenizes: tokens

```
export[0,6] default[7,14] class[15,20] name[21,24] {[25,26] }[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExportDefaultDeclaration[0,27]
    declaration: ClassDeclaration[15,27]
      id: Identifier[21,24] name="Foo"
      body: ClassBody[25,27]
```

## prints {"mode":"beautify"}: code

```
export default class Foo {}
```

## prints {"mode":"minify"}: code

```
export default class Foo{}
```

## prints {"mode":"copy"}: code

```
export default class Foo {}

```
