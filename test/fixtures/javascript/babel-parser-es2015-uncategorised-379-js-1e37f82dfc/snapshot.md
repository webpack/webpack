## tokenizes: tokens

```
class[0,5] name[6,10] {[11,12] }[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ClassDeclaration[0,13]
    id: Identifier[6,10] name="enum"
    body: ClassBody[11,13]
```

## parses: errors

```
warning[6,10]:unexpected-reserved-word warning[6,10]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:6)
```
