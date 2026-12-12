## tokenizes: tokens

```
export[0,6] {[7,8] }[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExportNamedDeclaration[0,9]
```

## prints {"mode":"beautify"}: code

```
export {};
```

## prints {"mode":"minify"}: code

```
export{};
```

## prints {"mode":"copy"}: code

```
export {}
```
