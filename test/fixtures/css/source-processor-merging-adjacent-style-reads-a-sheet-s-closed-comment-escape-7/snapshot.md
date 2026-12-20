## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] semicolon[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] hash[27,31|28,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules[0]: AtRule[0,18] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="x.css" value[12,17]
  rules[1]: QualifiedRule[19,32] block[20,32]
    prelude: Ident[19,20] value="c"
    declarations: Declaration[21,31] name="color" name[21,26] value[27,31]
      value: Hash[27,31] value="00f" name[28,31]
```

## prints {"mode":"beautify"}: code

```
@import url(x.css);
c {
  color: #00f;
}

```

## prints {"mode":"minify"}: code

```
@import url(x.css);c{color:#00f}
```

## prints {"mode":"copy"}: code

```
@import url(x.css);c{color:#00f}
```
