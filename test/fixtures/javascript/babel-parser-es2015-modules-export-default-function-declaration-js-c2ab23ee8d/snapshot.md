## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] }[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExportDefaultDeclaration[0,30]
    declaration: FunctionDeclaration[15,30]
      id: Identifier[24,25] name="a"
      body: BlockStatement[28,30]
```

## prints {"mode":"beautify"}: code

```
export default function a() {}
```

## prints {"mode":"minify"}: code

```
export default function a(){}
```

## prints {"mode":"copy"}: code

```
export default function a() {}

```
