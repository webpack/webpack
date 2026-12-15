## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] colon[11,12] function[12,17|12,16] number[17,18]integer whitespace[18,19] delim[19,20] whitespace[20,21] number[21,22]integer right-parenthesis[22,23] delim[23,24] function[24,29|24,28] number[29,30]integer whitespace[30,31] delim[31,32] whitespace[32,33] number[33,34]integer right-parenthesis[34,35] right-parenthesis[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="media" name[1,6] block[36,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,36] value="("
      value[0]: Ident[8,11] value="foo"
      value[1]: Colon[11,12] value=":"
      value[2]: Function[12,23] name="calc" name[12,16]
        value[0]: Number[17,18] value=2 integer value[17,18]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Delim[19,20] value="+"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Number[21,22] value=3 integer value[21,22]
      value[3]: Delim[23,24] value="/"
      value[4]: Function[24,35] name="calc" name[24,28]
        value[0]: Number[29,30] value=2 integer value[29,30]
        value[1]: Whitespace[30,31] value=" "
        value[2]: Delim[31,32] value="+"
        value[3]: Whitespace[32,33] value=" "
        value[4]: Number[33,34] value=3 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
@media (foo:calc(2 + 3)/calc(2 + 3)) {
}

```

## prints {"mode":"copy"}: code

```
@media (foo:calc(2 + 3)/calc(2 + 3)){}
```
