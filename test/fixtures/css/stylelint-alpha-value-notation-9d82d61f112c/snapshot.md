## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,23] colon[23,24] whitespace[24,25] function[25,30|25,29] number[30,31]integer comma[31,32] whitespace[32,33] number[33,34]integer comma[34,35] whitespace[35,36] number[36,37]integer comma[37,38] whitespace[38,39] percentage[39,42|39,41]integer right-parenthesis[42,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="keyframes" name[1,10] block[16,46]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="name"
    prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[18,43] name="color" name[18,23] value[25,43]
      value: Function[25,43] name="rgba" name[25,29]
        value[0]: Number[30,31] value=0 integer value[30,31]
        value[1]: Comma[31,32] value=","
        value[2]: Whitespace[32,33] value=" "
        value[3]: Number[33,34] value=0 integer value[33,34]
        value[4]: Comma[34,35] value=","
        value[5]: Whitespace[35,36] value=" "
        value[6]: Number[36,37] value=0 integer value[36,37]
        value[7]: Comma[37,38] value=","
        value[8]: Whitespace[38,39] value=" "
        value[9]: Percentage[39,42] value=45 integer value[39,41]
```

## prints {"mode":"beautify"}: code

```
@keyframes name {
  color: rgba(0, 0, 0, 45%);
}

```

## prints {"mode":"minify"}: code

```
@keyframes name{color:#00000073}
```

## prints {"mode":"copy"}: code

```
@keyframes name { color: rgba(0, 0, 0, 45%); }
```
