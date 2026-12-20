## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] comment[19,31|21,29|19,21]/* return[36,42] ;[42,43] comment[48,59|50,57|48,50]/* }[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: FunctionDeclaration[0,61]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,61]
      body: ReturnStatement[36,43]
```

## prints {"mode":"beautify"}: code

```
function a() {
  return;
}
```

## prints {"mode":"minify"}: code

```
function a(){return}
```

## prints {"mode":"copy"}: code

```
function a() {
    /* before */
    return;
    /* after */
}

```
