## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,23] left-curly-bracket[23,24] ident[24,28] left-curly-bracket[28,29] ident[29,36] colon[36,37] number[37,38]integer right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="-webkit-keyframes" name[1,18] block[23,40]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,23] value="gone"
    rules: QualifiedRule[24,39] block[28,39]
      prelude: Ident[24,28] value="from"
      declarations: Declaration[29,38] name="opacity" name[29,36] value[37,38]
        value: Number[37,38] value=0 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes gone {
  from {
    opacity: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes gone{0%{opacity:0}}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes gone{from{opacity:0}}
```
