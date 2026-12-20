## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] comment[22,35|24,33|22,24]/* )[35,36] comment[37,50|39,48|37,39]/* {[51,52] }[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: FunctionDeclaration[0,54]
    id: Identifier[9,15] name="method"
    params: Identifier[16,21] name="param"
    body: BlockStatement[51,54]
```

## prints {"mode":"beautify"}: code

```
function method(param) {}
```

## prints {"mode":"minify"}: code

```
function method(param){}
```

## prints {"mode":"copy"}: code

```
function method(param /*: string */) /*: number */ {
}

```
