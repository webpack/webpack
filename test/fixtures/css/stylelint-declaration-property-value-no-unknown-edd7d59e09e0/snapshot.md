## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,27] colon[27,28] whitespace[28,29] ident[29,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="keyframes" name[1,10] block[15,41]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules: QualifiedRule[17,39] block[22,39]
      prelude[0]: Ident[17,21] value="from"
      prelude[1]: Whitespace[21,22] value=" "
      declarations: Declaration[24,36] name="top" name[24,27] value[29,36]
        value: Ident[29,36] value="unknown"
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  from {
    top: unknown;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{0%{top:unknown}}
```

## prints {"mode":"copy"}: code

```
@keyframes foo { from { top: unknown; } }
```
