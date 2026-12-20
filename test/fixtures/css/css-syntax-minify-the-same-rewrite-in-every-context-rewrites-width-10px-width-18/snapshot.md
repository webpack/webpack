## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] dimension[31,35|31,33|33,35]integer semicolon[35,36] ident[36,41] colon[41,42] function[42,47|42,46] function[47,51|47,50] ident[51,54] right-parenthesis[54,55] delim[55,56] number[56,57]integer right-parenthesis[57,58] right-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[2,60]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,59] name="media" name[4,9] block[24,59]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations[0]: Declaration[25,35] name="width" name[25,30] value[31,35]
        value: Dimension[31,35] name="px" value=10 integer name[33,35] value[31,33]
      declarations[1]: Declaration[36,58] name="width" name[36,41] value[42,58]
        value: Function[42,58] name="calc" name[42,46]
          value[0]: Function[47,55] name="var" name[47,50]
            value: Ident[51,54] value="--w"
          value[1]: Delim[55,56] value="*"
          value[2]: Number[56,57] value=2 integer value[56,57]
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    width: 10px;
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){width:10px;width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){width:10px;width:calc(var(--w)*2)}}
```
