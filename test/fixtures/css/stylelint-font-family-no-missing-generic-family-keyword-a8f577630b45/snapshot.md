## tokenizes: tokens

```
at-keyword[0,20|1,20] whitespace[20,21] ident[21,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] ident[29,40] colon[40,41] whitespace[41,42] ident[42,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="font-palette-values" name[1,20] block[27,48]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: Ident[21,26] value="--foo"
    prelude[2]: Whitespace[26,27] value=" "
    declarations: Declaration[29,45] name="font-family" name[29,40] value[42,45]
      value: Ident[42,45] value="bar"
```

## prints {"mode":"beautify"}: code

```
@font-palette-values --foo {
  font-family: bar;
}

```

## prints {"mode":"minify"}: code

```
@font-palette-values --foo{font-family:bar}
```

## prints {"mode":"copy"}: code

```
@font-palette-values --foo { font-family: bar; }
```
