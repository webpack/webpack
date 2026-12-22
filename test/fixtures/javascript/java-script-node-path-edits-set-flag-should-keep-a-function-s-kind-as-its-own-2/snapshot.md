## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[18,19] for[19,22] name[23,28] ([28,29] name[29,30] name[31,33] name[34,35] )[35,36] ;[36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[18,38]
      body: ForOfStatement[19,37] await
        left: Identifier[29,30] name="a"
        right: Identifier[34,35] name="b"
        body: EmptyStatement[36,37]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  for await (a of b) ;
}
```

## prints {"mode":"minify"}: code

```
async function f(){for await(a of b);}
```

## prints {"mode":"copy"}: code

```
async function f(){for await(a of b);}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["FunctionDeclaration"],"exit":false,"at":[{"type":"FunctionDeclaration","do":"setFlag","args":[{"Flag":"async"},false]}]}}: code

```
async function f(){for await(a of b);}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["FunctionDeclaration"],"exit":false,"at":[{"type":"FunctionDeclaration","do":"setFlag","args":[{"Flag":"async"},false]}]}}: visits

```
FunctionDeclaration[0,38] !setFlag: javascript syntax: a FunctionDeclaration's async cannot be cleared: its code holds await
```
