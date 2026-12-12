## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] return[19,25] name[26,27] +/-[28,29] name[30,31] ;[31,32] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[17,34]
      body: ReturnStatement[19,32]
        argument: BinaryExpression[26,31] operator="+"
          left: Identifier[26,27] name="a"
          right: Identifier[30,31] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  return a + b;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){return a+b}
```

## prints {"mode":"copy"}: code

```
function f(a, b) { return a + b; }
```
