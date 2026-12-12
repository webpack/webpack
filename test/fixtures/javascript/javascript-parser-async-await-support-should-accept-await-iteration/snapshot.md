## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] for[21,24] name[25,30] ([31,32] name[32,33] name[34,36] name[37,39] )[39,40] ;[40,41] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,43]
      body: ForOfStatement[21,41] await
        left: Identifier[32,33] name="x"
        right: Identifier[37,39] name="xs"
        body: EmptyStatement[40,41]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  for await (x of xs) ;
}
```

## prints {"mode":"minify"}: code

```
async function f(){for await(x of xs);}
```

## prints {"mode":"copy"}: code

```
async function f() { for await (x of xs); }
```
