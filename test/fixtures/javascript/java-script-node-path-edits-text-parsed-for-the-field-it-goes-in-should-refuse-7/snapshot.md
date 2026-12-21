## tokenizes: tokens

```
export[0,6] {[7,8] }[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExportNamedDeclaration[0,10]
```

## prints {"mode":"beautify"}: code

```
export {};
```

## prints {"mode":"minify"}: code

```
export{};
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExportNamedDeclaration"],"exit":false,"at":[{"type":"ExportNamedDeclaration","do":"insert","args":[{"Field":"specifiers"},"default as b"]}]}}: code

```
export{};
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExportNamedDeclaration"],"exit":false,"at":[{"type":"ExportNamedDeclaration","do":"insert","args":[{"Field":"specifiers"},"default as b"]}]}}: visits

```
ExportNamedDeclaration[0,10] !insert: javascript syntax: an export with no source exports a binding, not "default"
```
