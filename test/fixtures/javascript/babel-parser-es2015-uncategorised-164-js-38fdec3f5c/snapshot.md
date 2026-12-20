## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] [[11,12] name[13,14] ,[14,15] name[16,17] ][18,19] )[19,20] {[20,21] }[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: FunctionDeclaration[0,22]
    id: Identifier[9,10] name="x"
    params: ArrayPattern[11,19]
      elements[0]: Identifier[13,14] name="a"
      elements[1]: Identifier[16,17] name="b"
    body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
function x([a, b]) {}
```

## prints {"mode":"minify"}: code

```
function x([a,b]){}
```

## prints {"mode":"copy"}: code

```
function x([ a, b ]){}
```
