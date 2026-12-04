## tokenizes: tokens

```
export[0,6] default[7,14] {[15,16] }[16,17] ;[17,18] export[19,25] default[26,33] function[34,42] ([42,43] )[43,44] {[45,46] }[46,47] ;[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,18]
    declaration: ObjectExpression[15,17]
  body[1]: ExportDefaultDeclaration[19,47]
    declaration: FunctionDeclaration[34,47]
      body: BlockStatement[45,47]
  body[2]: EmptyStatement[47,48]
```

## parses: errors

```
warning[26,33]:duplicate-default-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'default' (2:7)
```
