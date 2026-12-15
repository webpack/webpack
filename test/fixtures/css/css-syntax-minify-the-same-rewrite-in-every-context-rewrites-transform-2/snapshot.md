## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,34] colon[34,35] function[35,47|35,46] function[47,52|47,51] percentage[52,54|52,53]integer whitespace[54,55] delim[55,56] whitespace[56,57] dimension[57,60|57,58|58,60]integer right-parenthesis[60,61] comma[61,62] number[62,63]integer comma[63,64] function[64,69|64,68] percentage[69,71|69,70]integer whitespace[71,72] delim[72,73] whitespace[73,74] dimension[74,77|74,75|75,77]integer right-parenthesis[77,78] right-parenthesis[78,79] right-curly-bracket[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: AtRule[0,81] name="media" name[1,6] block[21,81]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,80] block[24,80]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations: Declaration[25,79] name="transform" name[25,34] value[35,79]
        value: Function[35,79] name="translate3d" name[35,46]
          value[0]: Function[47,61] name="calc" name[47,51]
            value[0]: Percentage[52,54] value=0 integer value[52,53]
            value[1]: Whitespace[54,55] value=" "
            value[2]: Delim[55,56] value="+"
            value[3]: Whitespace[56,57] value=" "
            value[4]: Dimension[57,60] name="px" value=1 integer name[58,60] value[57,58]
          value[1]: Comma[61,62] value=","
          value[2]: Number[62,63] value=0 integer value[62,63]
          value[3]: Comma[63,64] value=","
          value[4]: Function[64,78] name="calc" name[64,68]
            value[0]: Percentage[69,71] value=0 integer value[69,70]
            value[1]: Whitespace[71,72] value=" "
            value[2]: Delim[72,73] value="+"
            value[3]: Whitespace[73,74] value=" "
            value[4]: Dimension[74,77] name="px" value=2 integer name[75,77] value[74,75]
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    transform: translate3d(calc(0% + 1px), 0, calc(0% + 2px));
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{transform:translate3d(calc(0% + 1px),0,calc(0% + 2px))}}
```
