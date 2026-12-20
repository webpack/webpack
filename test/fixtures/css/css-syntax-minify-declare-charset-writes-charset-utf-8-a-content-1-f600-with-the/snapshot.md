## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,26] colon[26,27] string[27,35|28,34] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="UTF-8" value[10,15]
  rules[1]: QualifiedRule[17,36] block[18,36]
    prelude: Ident[17,18] value="a"
    declarations: Declaration[19,35] name="content" name[19,26] value[27,35]
      value: String[27,35] value="😀" value[28,34]
```

## prints {"mode":"beautify"}: code

```
@charset "UTF-8";
a {
  content: "\1F600";
}

```

## prints {"mode":"minify"}: code

```
a{content:"\1F600"}
```

## prints {"mode":"minify","declareCharset":true}: code

```
@charset "UTF-8";a{content:"😀"}
```

## prints {"mode":"copy"}: code

```
@charset "UTF-8";a{content:"\1F600"}
```
