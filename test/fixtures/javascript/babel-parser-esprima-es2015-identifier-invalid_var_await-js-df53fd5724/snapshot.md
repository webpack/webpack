## tokenizes: tokens

```
export[0,6] var[7,10] name[11,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExportNamedDeclaration[0,17]
    declaration: VariableDeclaration[7,17] kind="var"
      declarations: VariableDeclarator[11,16]
        id: Identifier[11,16] name="await"
```

## parses: errors

```
warning[11,16]:await-not-in-async-context warning[11,16]:unexpected-reserved-word warning[11,16]:strict-eval-arguments-binding
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:11)
```
