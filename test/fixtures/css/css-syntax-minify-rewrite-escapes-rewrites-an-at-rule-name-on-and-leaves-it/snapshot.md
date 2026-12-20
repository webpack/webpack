## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] left-curly-bracket[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="media" name[1,9] block[15,25]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="print"
    rules: QualifiedRule[16,24] block[17,24]
      prelude: Ident[16,17] value="a"
      declarations: Declaration[18,23] name="top" name[18,21] value[22,23]
        value: Number[22,23] value=0 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
@m\65 dia print {
  a {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"rewriteEscapes":false}}: code

```
@m\65 dia print{a{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"rewriteEscapes":true}}: code

```
@media print{a{top:0}}
```

## prints {"mode":"copy"}: code

```
@m\65 dia print{a{top:0}}
```
