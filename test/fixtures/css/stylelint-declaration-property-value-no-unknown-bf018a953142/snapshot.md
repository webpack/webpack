## tokenizes: tokens

```
at-keyword[0,14|1,14] whitespace[14,15] ident[15,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,30] colon[30,31] whitespace[31,32] ident[32,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="counter-style" name[1,14] block[22,41]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Ident[15,21] value="thumbs"
    prelude[2]: Whitespace[21,22] value=" "
    declarations: Declaration[24,38] name="system" name[24,30] value[32,38]
      value: Ident[32,38] value="cyclic"
```

## prints {"mode":"beautify"}: code

```
@counter-style thumbs {
  system: cyclic;
}

```

## prints {"mode":"minify"}: code

```
@counter-style thumbs{system:cyclic}
```

## prints {"mode":"copy"}: code

```
@counter-style thumbs { system: cyclic; }
```
