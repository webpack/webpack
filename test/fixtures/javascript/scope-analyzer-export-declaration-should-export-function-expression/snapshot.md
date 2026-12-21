## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] ([23,24] )[24,25] {[25,26] }[26,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,27]
    declaration: FunctionDeclaration[15,27]
      body: BlockStatement[25,27]
  body[1]: EmptyStatement[27,28]
```

## prints {"mode":"beautify"}: code

```
export default function () {}
```

## prints {"mode":"minify"}: code

```
export default function(){}
```

## prints {"mode":"copy"}: code

```
export default function(){};
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionDeclaration@15
      arguments
```
