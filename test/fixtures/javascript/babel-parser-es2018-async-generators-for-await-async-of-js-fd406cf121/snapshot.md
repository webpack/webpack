## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] for[23,26] name[27,32] ([33,34] name[34,39] name[40,42] name[43,44] )[44,45] ;[45,46] }[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,48] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,48]
      body: ForOfStatement[23,46] await
        left: Identifier[34,39] name="async"
        right: Identifier[43,44] name="x"
        body: EmptyStatement[45,46]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  for await (async of x) ;
}
```

## prints {"mode":"minify"}: code

```
async function f(){for await(async of x);}
```

## prints {"mode":"copy"}: code

```
async function f() {
  for await (async of x);
}

```
