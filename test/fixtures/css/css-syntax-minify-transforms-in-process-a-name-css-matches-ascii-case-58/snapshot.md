## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,21|10,20] semicolon[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,25] colon[25,26] ident[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: AtRule[0,21] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,21] value="iso-8859-1" value[10,20]
  rules[1]: QualifiedRule[22,28] block[23,28]
    prelude: Ident[22,23] value="a"
    declarations: Declaration[24,27] name="b" name[24,25] value[26,27]
      value: Ident[26,27] value="c"
```

## prints {"mode":"beautify"}: code

```
@charset "iso-8859-1";
a {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a{b:c}
```

## prints {"mode":"copy"}: code

```
@charset "iso-8859-1";a{b:c}
```
