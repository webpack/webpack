## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] name[24,25] ([25,26] )[26,27] {[27,28] }[28,29] ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,29]
    declaration: FunctionDeclaration[15,29]
      id: Identifier[24,25] name="f"
      body: BlockStatement[27,29]
  body[1]: EmptyStatement[29,30]
```

## prints {"mode":"beautify"}: code

```
export default function f() {}
```

## prints {"mode":"minify"}: code

```
export default function f(){}
```

## prints {"mode":"copy"}: code

```
export default function f(){};
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    f [24,25]
    #2 function FunctionDeclaration@15
      arguments
```
