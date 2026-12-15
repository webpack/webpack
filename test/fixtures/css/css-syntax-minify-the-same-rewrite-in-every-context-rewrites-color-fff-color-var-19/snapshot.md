## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] delim[16,17] delim[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] function[31,35|31,34] ident[35,38] right-parenthesis[38,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,40] name="media" name[4,9] block[24,40]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,24] value="("
        value[0]: Ident[11,16] value="width"
        value[1]: Delim[16,17] value=">"
        value[2]: Delim[17,18] value="="
        value[3]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
      declarations: Declaration[25,39] name="color" name[25,30] value[31,39]
        value: Function[31,39] name="var" name[31,34]
          value: Ident[35,38] value="--c"
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (width>=600px) {
    color: var(--c);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@media (width>=600px){color:var(--c)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{@media (width>=600px){color:var(--c)}}
```

## prints {"mode":"copy"}: code

```
.p{@media (width>=600px){color:var(--c)}}
```
