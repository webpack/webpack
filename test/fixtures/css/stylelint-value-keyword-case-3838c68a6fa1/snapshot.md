## tokenizes: tokens

```
delim[0,1] ident[1,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] delim[11,12] ident[12,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,26] colon[26,27] whitespace[27,28] ident[28,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[9,38]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,8] value="content"
    prelude[2]: Whitespace[8,9] value=" "
    rules: QualifiedRule[11,36] block[17,36]
      prelude[0]: Delim[11,12] value="."
      prelude[1]: Ident[12,16] value="link"
      prelude[2]: Whitespace[16,17] value=" "
      declarations: Declaration[19,33] name="display" name[19,26] value[28,33]
        value: Ident[28,33] value="block"
```

## prints {"mode":"beautify"}: code

```
.content {
  .link {
    display: block;
  }
}

```

## prints {"mode":"minify"}: code

```
.content{.link{display:block}}
```

## prints {"mode":"copy"}: code

```
.content { .link { display: block; } }
```
