## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] ident[26,29] semicolon[29,30] whitespace[30,31] ident[31,39] colon[39,40] whitespace[40,41] ident[41,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="property" name[1,9] block[16,47]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations[0]: Declaration[18,29] name="syntax" name[18,24] value[26,29]
      value: Ident[26,29] value="bar"
    declarations[1]: Declaration[31,44] name="inherits" name[31,39] value[41,44]
      value: Ident[41,44] value="baz"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: bar;
  inherits: baz;
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:bar;inherits:baz}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: bar; inherits: baz; }
```
