## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] ...[14,17] name[17,18] )[18,19] {[20,21] }[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: FunctionDeclaration[0,22]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: RestElement[14,18]
      argument: Identifier[17,18] name="b"
    body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
function f(a, ...b) {}
```

## prints {"mode":"minify"}: code

```
function f(a,...b){}
```

## prints {"mode":"copy"}: code

```
function f(a, ...b) {}

```
