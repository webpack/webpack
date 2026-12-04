## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] {[14,15] name[16,17] }[18,19] )[19,20] {[20,21] }[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: FunctionDeclaration[0,22]
    id: Identifier[9,10] name="x"
    params[0]: Identifier[11,12] name="a"
    params[1]: ObjectPattern[14,19]
      properties: Property[16,17] shorthand kind="init"
        key: Identifier[16,17] name="a"
        value: Identifier[16,17] name="a"
    body: BlockStatement[20,22]
```

## parses: errors

```
warning[16,17]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:16)
```
