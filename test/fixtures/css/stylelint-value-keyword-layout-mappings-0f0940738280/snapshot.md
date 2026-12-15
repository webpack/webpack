## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] ident[12,18] semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="resize" name[4,10] value[12,18]
      value: Ident[12,18] value="inline"
```

## prints {"mode":"beautify"}: code

```
a {
  resize: inline;
}

```

## prints {"mode":"minify"}: code

```
a{resize:inline}
```

## prints {"mode":"copy"}: code

```
a { resize: inline; }
```
