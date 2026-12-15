## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] whitespace[8,10] ident[10,13] whitespace[13,15] colon[15,16] whitespace[16,18] function[18,23|18,22] whitespace[23,24] number[24,25]integer whitespace[25,27] delim[27,28] whitespace[28,30] number[30,31]integer whitespace[31,32] delim[32,33] whitespace[33,34] number[34,35]integer right-parenthesis[35,36] whitespace[36,38] right-parenthesis[38,39] left-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="media" name[1,6] block[39,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,39] value="("
      value[0]: Whitespace[8,10] value="  "
      value[1]: Ident[10,13] value="foo"
      value[2]: Whitespace[13,15] value="  "
      value[3]: Colon[15,16] value=":"
      value[4]: Whitespace[16,18] value="  "
      value[5]: Function[18,36] name="calc" name[18,22]
        value[0]: Whitespace[23,24] value=" "
        value[1]: Number[24,25] value=3 integer value[24,25]
        value[2]: Whitespace[25,27] value="  "
        value[3]: Delim[27,28] value="/"
        value[4]: Whitespace[28,30] value="  "
        value[5]: Number[30,31] value=4 integer value[30,31]
        value[6]: Whitespace[31,32] value=" "
        value[7]: Delim[32,33] value="+"
        value[8]: Whitespace[33,34] value=" "
        value[9]: Number[34,35] value=2 integer value[34,35]
      value[6]: Whitespace[36,38] value="  "
```

## prints {"mode":"beautify"}: code

```
@media (  foo  :  calc( 3  /  4 + 2)  ) {
}

```

## prints {"mode":"copy"}: code

```
@media (  foo  :  calc( 3  /  4 + 2)  ){}
```
