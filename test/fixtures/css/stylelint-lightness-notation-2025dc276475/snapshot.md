## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] number[17,21]number whitespace[21,22] number[22,23]integer whitespace[23,24] number[24,25]integer right-parenthesis[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="color" name[4,9] value[11,26]
      value: Function[11,26] name="oklch" name[11,16]
        value[0]: Number[17,21] value=0.57 value[17,21]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Number[22,23] value=0 integer value[22,23]
        value[3]: Whitespace[23,24] value=" "
        value[4]: Number[24,25] value=0 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(0.57 0 0);
}

```

## prints {"mode":"minify"}: code

```
a{color:#777}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(0.57 0 0) }
```
