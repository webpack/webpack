## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] url[16,25|20,24] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="background" name[4,14] value[16,25]
      value: Url[16,25] value="#fff" value[20,24]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(#fff);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(#fff)}
```

## prints {"mode":"copy"}: code

```
a { background: url(#fff); }
```
