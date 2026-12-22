## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
```

## prints {"mode":"beautify"}: code

```
let a;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"insert","args":[{"Field":"declarations"},"b = 2"]}]}}: code

```
let a,b=2;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"insert","args":[{"Field":"declarations"},"b = 2"]}]}}: visits

```
VariableDeclaration[0,6] !insert
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"setText","args":[{"Part":"kind"},"const"]}]}}: visits

```
VariableDeclaration[0,6] !setText: javascript syntax: a VariableDeclaration's kind cannot be "const": a const declaration gives each declarator a value
```
