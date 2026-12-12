## tokenizes: tokens

```
export[7,13] {[14,15] }[15,16] ;[16,17] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExportNamedDeclaration[7,17]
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
