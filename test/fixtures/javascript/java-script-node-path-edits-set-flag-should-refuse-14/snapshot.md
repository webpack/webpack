## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] for[13,16] ([16,17] name[17,18] name[19,21] name[22,23] )[23,24] ;[24,25] }[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: FunctionDeclaration[0,26]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,26]
      body: ForOfStatement[13,25]
        left: Identifier[17,18] name="a"
        right: Identifier[22,23] name="b"
        body: EmptyStatement[24,25]
```

## prints {"mode":"beautify"}: code

```
function f() {
  for (a of b) ;
}
```

## prints {"mode":"minify"}: code

```
function f(){for(a of b);}
```

## prints {"mode":"copy"}: code

```
function f(){for(a of b);}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ForOfStatement"],"exit":false,"at":[{"type":"ForOfStatement","do":"setFlag","args":[{"Flag":"await"},true]}]}}: code

```
function f(){for(a of b);}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ForOfStatement"],"exit":false,"at":[{"type":"ForOfStatement","do":"setFlag","args":[{"Flag":"await"},true]}]}}: visits

```
ForOfStatement[13,25] !setFlag: javascript syntax: a ForOfStatement's await cannot be set: no async function or module holds it
```
