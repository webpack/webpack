## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] whitespace[11,12] left-parenthesis[12,13] ident[13,24] colon[24,25] whitespace[25,26] dimension[26,30|26,28|28,30]integer right-parenthesis[30,31] whitespace[31,32] ident[32,34] whitespace[34,35] left-parenthesis[35,36] ident[36,55] colon[55,56] whitespace[56,57] dimension[57,61|57,59|59,61]integer right-parenthesis[61,62] whitespace[62,63] right-parenthesis[63,64] whitespace[64,65] left-curly-bracket[65,66] whitespace[66,67] ident[67,76] colon[76,77] whitespace[77,78] dimension[78,82|78,80|80,82]integer whitespace[82,83] right-curly-bracket[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules: AtRule[0,84] name="supports" name[1,9] block[65,84]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,64] value="("
      value[0]: Whitespace[11,12] value=" "
      value[1]: SimpleBlock[12,31] value="("
        value[0]: Ident[13,24] value="perspective"
        value[1]: Colon[24,25] value=":"
        value[2]: Whitespace[25,26] value=" "
        value[3]: Dimension[26,30] name="px" value=10 integer name[28,30] value[26,28]
      value[2]: Whitespace[31,32] value=" "
      value[3]: Ident[32,34] value="or"
      value[4]: Whitespace[34,35] value=" "
      value[5]: SimpleBlock[35,62] value="("
        value[0]: Ident[36,55] value="-webkit-perspective"
        value[1]: Colon[55,56] value=":"
        value[2]: Whitespace[56,57] value=" "
        value[3]: Dimension[57,61] name="px" value=10 integer name[59,61] value[57,59]
      value[6]: Whitespace[62,63] value=" "
    prelude[2]: Whitespace[64,65] value=" "
    declarations: Declaration[67,83] name="font-size" name[67,76] value[78,82]
      value: Dimension[78,82] name="pt" value=10 integer name[80,82] value[78,80]
```

## prints {"mode":"beautify"}: code

```
@supports ( (perspective: 10px) or (-webkit-perspective: 10px) ) {
  font-size: 10pt;
}
```

## prints {"mode":"minify"}: code

```
@supports(perspective:10px) or (-webkit-perspective:10px){font-size:10pt}
```

## prints {"mode":"copy"}: code

```
@supports ( (perspective: 10px) or (-webkit-perspective: 10px) ) { font-size: 10pt }
```
