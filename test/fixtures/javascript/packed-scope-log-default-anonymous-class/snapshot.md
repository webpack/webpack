## tokenizes: tokens

```
export[0,6] default[7,14] class[15,20] {[21,22] }[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExportDefaultDeclaration[0,23]
    declaration: ClassDeclaration[15,23]
      body: ClassBody[21,23]
```

## prints {"mode":"beautify"}: code

```
export default class {}
```

## prints {"mode":"minify"}: code

```
export default class{}
```

## prints {"mode":"copy"}: code

```
export default class {}

```
