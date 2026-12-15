## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] url[16,45|20,44] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="background" name[4,14] value[16,45]
      value: Url[16,45] value="https://example.com:3000" value[20,44]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(https://example.com:3000);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(https://example.com:3000)}
```

## prints {"mode":"copy"}: code

```
a { background: url(https://example.com:3000); }
```
