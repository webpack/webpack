## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,21] colon[21,22] whitespace[22,23] number[23,24]integer semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="property" name[1,9] block[16,27]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[18,24] name="bar" name[18,21] value[23,24]
      value: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  bar: 0;
}

```

## prints {"mode":"minify"}: code

```
@property --foo{bar:0}
```

## prints {"mode":"copy"}: code

```
@property --foo { bar: 0; }
```
