## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] var[7,10] name[11,12] ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: IfStatement[0,13]
    test: Identifier[4,5] name="x"
    consequent: VariableDeclaration[7,13] kind="var"
      declarations: VariableDeclarator[11,12]
        id: Identifier[11,12] name="a"
```

## prints {"mode":"beautify"}: code

```
if (x) var a;
```

## prints {"mode":"minify"}: code

```
if(x)var a;
```

## prints {"mode":"copy"}: code

```
if (x) var a;

```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"setText","args":[{"Part":"kind"},"let"]}]}}: code

```
if(x)var a;
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"setText","args":[{"Part":"kind"},"let"]}]}}: visits

```
VariableDeclaration[7,13] !setText: javascript syntax: a VariableDeclaration's kind cannot be "let": no declaration reads so here
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"setText","args":[{"Part":"kind"},"const"]}]}}: code

```
if(x)var a;
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"setText","args":[{"Part":"kind"},"const"]}]}}: visits

```
VariableDeclaration[7,13] !setText: javascript syntax: a VariableDeclaration's kind cannot be "const": no declaration reads so here
```
