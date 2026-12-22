## tokenizes: tokens

```
try[0,3] {[3,4] }[4,5] finally[5,12] {[12,13] }[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: TryStatement[0,14]
    block: BlockStatement[3,5]
    finalizer: BlockStatement[12,14]
```

## prints {"mode":"beautify"}: code

```
try {} finally {}
```

## prints {"mode":"minify"}: code

```
try{}finally{}
```

## prints {"mode":"copy"}: code

```
try{}finally{}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["TryStatement"],"exit":false,"at":[{"type":"TryStatement","do":"insert","args":[{"Field":"handler"},"catch{}"]}]}}: code

```
try{}catch{}finally{}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["TryStatement"],"exit":false,"at":[{"type":"TryStatement","do":"insert","args":[{"Field":"handler"},"catch{}"]}]}}: visits

```
TryStatement[0,14] !insert
```
