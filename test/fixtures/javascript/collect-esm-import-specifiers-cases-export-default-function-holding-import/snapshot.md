## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] ([24,25] )[25,26] {[27,28] return[29,35] import[36,42] ([42,43] string[43,48|44,47]="./a" )[48,49] ;[49,50] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ExportDefaultDeclaration[0,52]
    declaration: FunctionDeclaration[15,52]
      body: BlockStatement[27,52]
        body: ReturnStatement[29,50]
          argument: ImportExpression[36,49]
            source: Literal[43,48] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export default function () {
  return import("./a");
}
```

## prints {"mode":"minify"}: code

```
export default function(){return import("./a")}
```

## prints {"mode":"copy"}: code

```
export default function () { return import("./a"); }
```
