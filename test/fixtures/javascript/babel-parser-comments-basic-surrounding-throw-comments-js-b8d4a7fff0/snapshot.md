## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] comment[19,31|21,29|19,21]/* throw[36,41] num[42,44] ;[44,45] comment[50,61|52,59|50,52]/* }[62,63] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body: FunctionDeclaration[0,63]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,63]
      body: ThrowStatement[36,45]
        argument: Literal[42,44] value=55 raw="55"
```

## prints {"mode":"beautify"}: code

```
function a() {
  throw 55;
}
```

## prints {"mode":"minify"}: code

```
function a(){throw 55}
```

## prints {"mode":"copy"}: code

```
function a() {
    /* before */
    throw 55;
    /* after */
}

```
