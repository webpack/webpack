## tokenizes: tokens

```
export[0,6] default[7,14] name[15,18] if[19,21] ([22,23] name[23,24] )[24,25] {[26,27] }[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,18]
    declaration: Identifier[15,18] name="let"
  body[1]: IfStatement[19,28]
    test: Identifier[23,24] name="x"
    consequent: BlockStatement[26,28]
```

## parses: errors

```
warning[15,18]:unexpected-reserved-word
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:15)
```
