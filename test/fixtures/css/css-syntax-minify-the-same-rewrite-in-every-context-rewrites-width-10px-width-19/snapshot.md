## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] function[31,36|31,35] function[36,40|36,39] ident[40,43] right-parenthesis[43,44] delim[44,45] number[45,46]integer right-parenthesis[46,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,48] name="media" name[4,9] block[24,48]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations: Declaration[25,47] name="width" name[25,30] value[31,47]
        value: Function[31,47] name="calc" name[31,35]
          value[0]: Function[36,44] name="var" name[36,39]
            value: Ident[40,43] value="--w"
          value[1]: Delim[44,45] value="*"
          value[2]: Number[45,46] value=2 integer value[45,46]
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){width:calc(var(--w)*2)}}
```
