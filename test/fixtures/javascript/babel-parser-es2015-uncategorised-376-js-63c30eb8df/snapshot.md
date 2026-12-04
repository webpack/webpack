## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] }[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: FunctionDeclaration[0,18]
    id: Identifier[9,13] name="enum"
    body: BlockStatement[16,18]
```

## parses: errors

```
warning[9,13]:unexpected-reserved-word warning[9,13]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:9)
```
