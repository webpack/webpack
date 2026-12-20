## tokenizes: tokens

```
export[0,6] {[7,8] }[8,9] ;[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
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

## prints {"mode":"copy"}: code

```
export {};

```
