## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
```

## prints {"mode":"beautify"}: code

```
let a;
```

## prints {"mode":"copy"}: code

```
let a;

```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"insert","args":["after","let a;"]}]}}: code

```
throws: javascript syntax: the tree the visitors edited prints as code that does not parse: Identifier 'a' has already been declared (1:10)
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"insert","args":["after","let a;"]}]}}: visits

```
VariableDeclaration[0,6] !insert
VariableDeclaration[6,6]
```

## prints {"mode":"beautify","sourceType":"module","visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"insert","args":["after","let a;"]}]}}: code

```
throws: javascript syntax: the tree the visitors edited prints as code that does not parse: Identifier 'a' has already been declared (2:4)
```

## prints {"mode":"beautify","sourceType":"module","visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"insert","args":["after","let a;"]}]}}: visits

```
VariableDeclaration[0,6] !insert
VariableDeclaration[6,6]
```
