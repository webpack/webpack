## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] }[14,15] name[16,19] name[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body[0]: FunctionDeclaration[0,15]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,15]
  body[1]: VariableDeclaration[16,22] kind="let"
    declarations: VariableDeclarator[20,21]
      id: Identifier[20,21] name="f"
```

## parses: errors

```
warning[20,21]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'f' has already been declared (1:20)
```
