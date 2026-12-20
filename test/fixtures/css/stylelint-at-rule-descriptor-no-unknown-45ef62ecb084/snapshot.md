## tokenizes: tokens

```
at-keyword[0,14|1,14] whitespace[14,15] ident[15,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,27] colon[27,28] whitespace[28,29] ident[29,35] semicolon[35,36] whitespace[36,37] ident[37,44] colon[44,45] whitespace[45,46] url[46,58|50,57] semicolon[58,59] whitespace[59,60] ident[60,66] colon[66,67] whitespace[67,68] string[68,71|69,70] semicolon[71,72] whitespace[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: AtRule[0,74] name="counter-style" name[1,14] block[19,74]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Ident[15,18] value="foo"
    prelude[2]: Whitespace[18,19] value=" "
    declarations[0]: Declaration[21,35] name="system" name[21,27] value[29,35]
      value: Ident[29,35] value="cyclic"
    declarations[1]: Declaration[37,58] name="symbols" name[37,44] value[46,58]
      value: Url[46,58] value="bar.svg" value[50,57]
    declarations[2]: Declaration[60,71] name="suffix" name[60,66] value[68,71]
      value: String[68,71] value=" " value[69,70]
```

## prints {"mode":"beautify"}: code

```
@counter-style foo {
  system: cyclic;
  symbols: url(bar.svg);
  suffix: " ";
}

```

## prints {"mode":"minify"}: code

```
@counter-style foo{system:cyclic;symbols:url(bar.svg);suffix:" "}
```

## prints {"mode":"copy"}: code

```
@counter-style foo { system: cyclic; symbols: url(bar.svg); suffix: " "; }
```
