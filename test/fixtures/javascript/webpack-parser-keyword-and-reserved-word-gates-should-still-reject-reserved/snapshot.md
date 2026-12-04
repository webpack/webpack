## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] num[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,8] name="enum"
      init: Literal[11,12] value=1 raw="1"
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
