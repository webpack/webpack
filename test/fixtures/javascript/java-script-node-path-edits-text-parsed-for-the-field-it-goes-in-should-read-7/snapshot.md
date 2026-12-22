## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] }[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: FunctionDeclaration[0,15]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,15]
```

## prints {"mode":"beautify"}: code

```
function f(a) {}
```

## prints {"mode":"minify"}: code

```
function f(a){}
```

## prints {"mode":"copy"}: code

```
function f(a){}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"insert","args":["after","b = 1, ...c"]}]}}: code

```
function f(a,b=1,...c){}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"insert","args":["after","b = 1, ...c"]}]}}: visits

```
Identifier[9,10]
Identifier[11,12] !insert
Identifier[12,12]
Identifier[12,12]
```
