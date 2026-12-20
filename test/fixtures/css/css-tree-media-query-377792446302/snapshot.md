## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] function[7,11|7,10] number[11,12]integer whitespace[12,13] number[13,14]integer right-parenthesis[14,15] whitespace[15,16] ident[16,19] whitespace[19,20] left-parenthesis[20,21] number[21,22]integer whitespace[22,23] number[23,24]integer right-parenthesis[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="media" name[1,6] block[25,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Function[7,15] name="foo" name[7,10]
      value[0]: Number[11,12] value=1 integer value[11,12]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Number[13,14] value=2 integer value[13,14]
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Ident[16,19] value="and"
    prelude[4]: Whitespace[19,20] value=" "
    prelude[5]: SimpleBlock[20,25] value="("
      value[0]: Number[21,22] value=1 integer value[21,22]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Number[23,24] value=2 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
@media foo(1 2) and (1 2) {
}

```

## prints {"mode":"copy"}: code

```
@media foo(1 2) and (1 2){}
```
