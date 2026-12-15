## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] ident[16,24] semicolon[24,25] ident[25,34] colon[34,35] ident[35,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="overflow-wrap" name[2,15] value[16,24]
      value: Ident[16,24] value="anywhere"
    declarations[1]: Declaration[25,45] name="word-wrap" name[25,34] value[35,45]
      value: Ident[35,45] value="break-word"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow-wrap: anywhere;
  word-wrap: break-word;
}

```

## prints {"mode":"minify"}: code

```
a{overflow-wrap:anywhere;word-wrap:break-word}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{overflow-wrap:anywhere;word-wrap:break-word}
```

## prints {"mode":"copy"}: code

```
a{overflow-wrap:anywhere;word-wrap:break-word}
```
