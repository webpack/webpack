## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] for[21,24] name[25,30] ([31,32] name[32,37] name[38,40] name[41,42] )[42,43] ;[43,44] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,46]
      body: ForOfStatement[21,44] await
        left: Identifier[32,37] name="async"
        right: Identifier[41,42] name="x"
        body: EmptyStatement[43,44]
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
async function f() { for await (async of x); }
```
