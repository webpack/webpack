## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] ident[26,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="property" name[1,9] block[16,32]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[18,29] name="syntax" name[18,24] value[26,29]
      value: Ident[26,29] value="bar"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: bar;
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:bar}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: bar; }
```
