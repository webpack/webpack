## tokenizes: tokens

```
name[0,3] name[4,8] ;[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: VariableDeclaration[0,9] kind="let"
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
throws: The keyword 'enum' is reserved (2:0)
```
