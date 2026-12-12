## tokenizes: tokens

```
export[0,6] default[7,14] {[14,15] }[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExportDefaultDeclaration[0,17]
    declaration: ObjectExpression[14,16]
```

## prints {"mode":"beautify"}: code

```
export default {};
```

## prints {"mode":"minify"}: code

```
export default{};
```

## prints {"mode":"copy"}: code

```
export default{};
```
