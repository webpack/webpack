## tokenizes: tokens

```
var[0,3] name[4,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: VariableDeclaration[0,9] kind="var"
    declarations: VariableDeclarator[4,8]
      id: Identifier[4,8] name="enum"
```

## parses: errors

```
warning[4,8]:unexpected-reserved-word warning[4,8]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:4)
```
