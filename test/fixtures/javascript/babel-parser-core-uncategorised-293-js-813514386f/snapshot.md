## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] ,[16,17] ...[18,21] name[21,25] )[25,26] {[27,28] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,30]
    id: Identifier[9,14] name="hello"
    params[0]: Identifier[15,16] name="a"
    params[1]: RestElement[18,25]
      argument: Identifier[21,25] name="rest"
    body: BlockStatement[27,30]
```

## prints {"mode":"beautify"}: code

```
function hello(a, ...rest) {}
```

## prints {"mode":"minify"}: code

```
function hello(a,...rest){}
```

## prints {"mode":"copy"}: code

```
function hello(a, ...rest) { }
```
