## tokenizes: tokens

```
export[0,6] default[7,14] {[15,16] }[16,17] ;[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExportDefaultDeclaration[0,18]
    declaration: ObjectExpression[15,17]
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
export default{};
```
