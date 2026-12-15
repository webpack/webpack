## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] colon[11,12] function[12,17|12,16] number[17,18]integer whitespace[18,19] delim[19,20] whitespace[20,21] number[21,22]integer right-parenthesis[22,23] delim[23,24] number[24,25]integer right-parenthesis[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="media" name[1,6] block[26,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value[0]: Ident[8,11] value="foo"
      value[1]: Colon[11,12] value=":"
      value[2]: Function[12,23] name="calc" name[12,16]
        value[0]: Number[17,18] value=2 integer value[17,18]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Delim[19,20] value="+"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Number[21,22] value=3 integer value[21,22]
      value[3]: Delim[23,24] value="/"
      value[4]: Number[24,25] value=1 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
@media (foo:calc(2 + 3)/1) {
}

```

## prints {"mode":"copy"}: code

```
@media (foo:calc(2 + 3)/1){}
```
