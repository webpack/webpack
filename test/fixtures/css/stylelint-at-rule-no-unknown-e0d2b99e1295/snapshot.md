## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,34] colon[34,35] whitespace[35,36] ident[36,41] semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="layer" name[1,6] block[17,46]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,16] value="framework"
    prelude[2]: Whitespace[16,17] value=" "
    rules: QualifiedRule[19,44] block[22,44]
      prelude[0]: Ident[19,21] value="h1"
      prelude[1]: Whitespace[21,22] value=" "
      declarations: Declaration[24,41] name="background" name[24,34] value[36,41]
        value: Ident[36,41] value="white"
```

## prints {"mode":"beautify"}: code

```
@layer framework {
  h1 {
    background: white;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer framework{h1{background:#fff}}
```

## prints {"mode":"copy"}: code

```
@layer framework { h1 { background: white; } }
```
