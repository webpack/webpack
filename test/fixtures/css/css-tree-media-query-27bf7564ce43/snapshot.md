## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] whitespace[8,10] ident[10,13] whitespace[13,15] colon[15,16] whitespace[16,18] number[18,19]integer whitespace[19,21] right-parenthesis[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="media" name[1,6] block[22,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Whitespace[8,10] value="  "
      value[1]: Ident[10,13] value="foo"
      value[2]: Whitespace[13,15] value="  "
      value[3]: Colon[15,16] value=":"
      value[4]: Whitespace[16,18] value="  "
      value[5]: Number[18,19] value=1 integer value[18,19]
      value[6]: Whitespace[19,21] value="  "
```

## prints {"mode":"beautify"}: code

```
@media (  foo  :  1  ) {}
```

## prints {"mode":"copy"}: code

```
@media (  foo  :  1  ){}
```
