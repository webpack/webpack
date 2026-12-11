## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] throw[20,25] num[26,27] ;[27,28] }[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,30]
    id: Identifier[9,13] name="test"
    body: BlockStatement[16,30]
      body: ThrowStatement[20,28]
        argument: Literal[26,27] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function test() {
  throw 1;
}
```

## prints {"mode":"minify"}: code

```
function test(){throw 1}
```

## prints {"mode":"copy"}: code

```
function test() {
  throw 1;
}

```
