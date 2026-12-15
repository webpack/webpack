## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,21] colon[21,22] whitespace[22,23] ident[23,32] whitespace[32,33] function[33,37|33,36] ident[37,46] right-parenthesis[46,47] whitespace[47,48] delim[48,49] ident[49,58] right-parenthesis[58,59] whitespace[59,60] left-curly-bracket[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: AtRule[0,62] name="supports" name[1,9] block[60,62]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,59] value="("
      value[0]: Ident[11,21] value="box-shadow"
      value[1]: Colon[21,22] value=":"
      value[2]: Whitespace[22,23] value=" "
      value[3]: Ident[23,32] value="something"
      value[4]: Whitespace[32,33] value=" "
      value[5]: Function[33,47] name="var" name[33,36]
        value: Ident[37,46] value="--complex"
      value[6]: Whitespace[47,48] value=" "
      value[7]: Delim[48,49] value="!"
      value[8]: Ident[49,58] value="important"
    prelude[2]: Whitespace[59,60] value=" "
```

## prints {"mode":"beautify"}: code

```
@supports (box-shadow: something var(--complex) !important) {
}

```

## prints {"mode":"copy"}: code

```
@supports (box-shadow: something var(--complex) !important) {}
```
