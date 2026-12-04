## tokenizes: tokens

```
class[0,5] name[6,15] {[16,17] }[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ClassDeclaration[0,18]
    id: Identifier[6,15] name="arguments"
    body: ClassBody[16,18]
```

## parses: errors

```
warning[6,15]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding arguments in strict mode (1:6)
```
