## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,16] [[17,18] name[18,19] ][19,20] =[20,21] name[21,22] ;[22,23] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: FunctionDeclaration[0,24]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,24]
      body: VariableDeclaration[13,23] kind="let"
        declarations: VariableDeclarator[17,22]
          id: ArrayPattern[17,20]
            elements: Identifier[18,19] name="a"
          init: Identifier[21,22] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  let [a] = b;
}
```

## prints {"mode":"minify"}: code

```
function f(){let[a]=b}
```

## prints {"mode":"copy"}: code

```
function f(){let [a]=b;}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"setText","args":[{"Part":"kind"},"using"]}]}}: code

```
function f(){let[a]=b}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"setText","args":[{"Part":"kind"},"using"]}]}}: visits

```
VariableDeclaration[13,23] !setText: javascript syntax: a VariableDeclaration's kind cannot be "using": a using declaration binds names only
```
