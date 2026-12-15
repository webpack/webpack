## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] function[31,35|31,34] ident[35,38] right-parenthesis[38,39] semicolon[39,40] ident[40,45] colon[45,46] function[46,50|46,49] ident[50,53] right-parenthesis[53,54] right-curly-bracket[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,55] name="media" name[4,9] block[24,55]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations[0]: Declaration[25,39] name="color" name[25,30] value[31,39]
        value: Function[31,39] name="var" name[31,34]
          value: Ident[35,38] value="--a"
      declarations[1]: Declaration[40,54] name="color" name[40,45] value[46,54]
        value: Function[46,54] name="var" name[46,49]
          value: Ident[50,53] value="--b"
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    color: var(--a);
    color: var(--b);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){color:var(--a);color:var(--b)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){color:var(--b)}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){color:var(--a);color:var(--b)}}
```
