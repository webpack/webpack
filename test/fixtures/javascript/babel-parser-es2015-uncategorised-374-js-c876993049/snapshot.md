## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] {[13,14] name[15,19] }[20,21] )[21,22] {[23,24] }[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: FunctionDeclaration[0,25]
    id: Identifier[9,12] name="foo"
    params: ObjectPattern[13,21]
      properties: Property[15,19] shorthand kind="init"
        key: Identifier[15,19] name="enum"
        value: Identifier[15,19] name="enum"
    body: BlockStatement[23,25]
```

## parses: errors

```
warning[15,19]:unexpected-reserved-word warning[15,19]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:15)
```
