## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] }[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: FunctionDeclaration[0,19]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {}
```

## prints {"mode":"minify"}: code

```
function f(a,b){}
```

## prints {"mode":"copy"}: code

```
function f(a, b) {}

```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"b","do":"setName","args":["a"]}]}}: code

```
throws: javascript syntax: the tree the visitors edited prints as code that does not parse: Argument name clash (1:13)
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"b","do":"setName","args":["a"]}]}}: visits

```
Identifier[9,10]
Identifier[11,12]
Identifier[14,15] !setName
```
