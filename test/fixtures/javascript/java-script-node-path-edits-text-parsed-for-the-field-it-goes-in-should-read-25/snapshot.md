## tokenizes: tokens

```
export[0,6] default[7,14] num[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExportDefaultDeclaration[0,17]
    declaration: Literal[15,16] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export default 1;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"replace","with":"class {}"}]}}: code

```
export default class{}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"replace","with":"class {}"}]}}: visits

```
Literal[15,16] !replace
```
