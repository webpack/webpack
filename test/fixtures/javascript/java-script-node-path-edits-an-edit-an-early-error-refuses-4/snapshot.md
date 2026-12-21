## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] num[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExportNamedDeclaration[0,19]
    declaration: VariableDeclaration[7,19] kind="const"
      declarations: VariableDeclarator[13,18]
        id: Identifier[13,14] name="a"
        init: Literal[17,18] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export const a = 1;
```

## prints {"mode":"minify"}: code

```
export const a=1;
```

## prints {"mode":"copy"}: code

```
export const a = 1;

```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExportNamedDeclaration"],"exit":false,"at":[{"type":"ExportNamedDeclaration","do":"insert","args":["after","export const a = 2;"]}]}}: code

```
throws: javascript syntax: the tree the visitors edited prints as code that does not parse: Identifier 'a' has already been declared (1:30)
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExportNamedDeclaration"],"exit":false,"at":[{"type":"ExportNamedDeclaration","do":"insert","args":["after","export const a = 2;"]}]}}: visits

```
ExportNamedDeclaration[0,19] !insert
ExportNamedDeclaration[19,19]
```
