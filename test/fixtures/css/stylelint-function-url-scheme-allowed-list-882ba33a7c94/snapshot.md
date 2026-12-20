## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] url[16,24|20,23] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="background" name[4,14] value[16,24]
      value: Url[16,24] value="://" value[20,23]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(://);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(://)}
```

## prints {"mode":"copy"}: code

```
a { background: url(://); }
```
