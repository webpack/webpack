## tokenizes: tokens

```
at-keyword[0,11|1,11] whitespace[11,12] string[12,15|13,14] semicolon[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules[0]: AtRule[0,15] name="charset" name[1,11]
    prelude[0]: Whitespace[11,12] value=" "
    prelude[1]: String[12,15] value="x" value[13,14]
  rules[1]: QualifiedRule[16,24] block[17,24]
    prelude: Ident[16,17] value="a"
    declarations: Declaration[18,23] name="top" name[18,21] value[22,23]
      value: Number[22,23] value=0 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
@char\73 et "x";
a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
@char\73 et "x";a{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"rewriteEscapes":true}}: code

```
@char\73 et "x";a{top:0}
```

## prints {"mode":"copy"}: code

```
@char\73 et "x";a{top:0}
```
