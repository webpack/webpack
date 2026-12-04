## tokenizes: tokens

```
export[0,6] default[7,14] num[15,16] ;[16,17] export[18,24] default[25,32] function[33,41] ([42,43] )[43,44] {[45,46] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,17]
    declaration: Literal[15,16] value=1 raw="1"
  body[1]: ExportDefaultDeclaration[18,47]
    declaration: FunctionDeclaration[33,47]
      body: BlockStatement[45,47]
```

## parses: errors

```
warning[25,32]:duplicate-default-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'default' (1:25)
```
