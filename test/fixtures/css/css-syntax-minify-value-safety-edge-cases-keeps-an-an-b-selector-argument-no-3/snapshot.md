## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] number[12,13]integer whitespace[13,14] ident[14,16] whitespace[16,17] delim[17,18] ident[18,19] right-parenthesis[19,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] ident[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[20,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,20] name="nth-child" name[2,11]
      value[0]: Number[12,13] value=1 integer value[12,13]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,16] value="of"
      value[3]: Whitespace[16,17] value=" "
      value[4]: Delim[17,18] value="."
      value[5]: Ident[18,19] value="x"
    declarations: Declaration[21,24] name="b" name[21,22] value[23,24]
      value: Ident[23,24] value="c"
```

## prints {"mode":"beautify"}: code

```
a:nth-child(1 of .x) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:nth-child(1 of .x){b:c}
```

## prints {"mode":"copy"}: code

```
a:nth-child(1 of .x){b:c}
```
