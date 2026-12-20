## tokenizes: tokens

```
colon[0,1] function[1,16|1,15] comment[16,24|18,22|16,18]/* dimension[24,27|24,26|26,27]integer comment[27,35|29,33|27,29]/* delim[35,36] comment[36,44|38,42|36,38]/* number[44,45]integer comment[45,53|47,51|45,47]/* right-parenthesis[53,54] left-curly-bracket[54,55] ident[55,60] colon[60,61] ident[61,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[54,65]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,54] name="nth-last-child" name[1,15]
      value[0]: Dimension[24,27] name="n" value=3 integer name[26,27] value[24,26]
      value[1]: Delim[35,36] value="-"
      value[2]: Number[44,45] value=2 integer value[44,45]
    declarations: Declaration[55,64] name="color" name[55,60] value[61,64]
      value: Ident[61,64] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-last-child(/*test*/+3n/*test*/-/*test*/2/*test*/) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-last-child(+3n/**/-/**/2){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-last-child(/*test*/+3n/*test*/-/*test*/2/*test*/){color:red}
```
