## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="a"
      init: Literal[10,11] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const a = 1;
```

## prints {"mode":"minify"}: code

```
const a=1;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"remove"}]}}: code

```
const a=1;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"remove"}]}}: visits

```
Literal[10,11] !remove: javascript syntax: a const declaration gives each declarator a value
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"insert","args":[{"Field":"declarations"},"b"]}]}}: code

```
const a=1;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"insert","args":[{"Field":"declarations"},"b"]}]}}: visits

```
VariableDeclaration[0,12] !insert: javascript syntax: a const declaration gives each declarator a value
```
