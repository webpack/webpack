## tokenizes: tokens

```
var[0,3] {[4,5] name[5,6] }[6,7] =[8,9] name[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: ObjectPattern[4,7]
        properties: Property[5,6] shorthand kind="init"
          key: Identifier[5,6] name="a"
          value: Identifier[5,6] name="a"
      init: Identifier[10,11] name="d"
```

## prints {"mode":"beautify"}: code

```
var { a } = d;
```

## prints {"mode":"minify"}: code

```
var{a}=d;
```

## prints {"mode":"copy"}: code

```
var {a} = d;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ObjectPattern"],"exit":false,"at":[{"type":"ObjectPattern","do":"insert","args":[{"Field":"properties"},"b, ...c"]}]}}: code

```
var{a,b,...c}=d;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ObjectPattern"],"exit":false,"at":[{"type":"ObjectPattern","do":"insert","args":[{"Field":"properties"},"b, ...c"]}]}}: visits

```
ObjectPattern[4,7] !insert
```
