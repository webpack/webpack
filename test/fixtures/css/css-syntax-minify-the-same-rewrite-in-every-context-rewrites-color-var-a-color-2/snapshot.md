## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] function[31,35|31,34] ident[35,38] right-parenthesis[38,39] semicolon[39,40] ident[40,45] colon[45,46] function[46,50|46,49] ident[50,53] right-parenthesis[53,54] right-curly-bracket[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: AtRule[0,56] name="media" name[1,6] block[21,56]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,55] block[24,55]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations[0]: Declaration[25,39] name="color" name[25,30] value[31,39]
        value: Function[31,39] name="var" name[31,34]
          value: Ident[35,38] value="--a"
      declarations[1]: Declaration[40,54] name="color" name[40,45] value[46,54]
        value: Function[46,54] name="var" name[46,49]
          value: Ident[50,53] value="--b"
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    color: var(--a);
    color: var(--b);
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{color:var(--a);color:var(--b)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{color:var(--b)}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{color:var(--a);color:var(--b)}}
```
