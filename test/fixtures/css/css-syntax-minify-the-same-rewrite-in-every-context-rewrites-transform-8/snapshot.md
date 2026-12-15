## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,24] colon[24,25] function[25,37|25,36] function[37,42|37,41] percentage[42,44|42,43]integer whitespace[44,45] delim[45,46] whitespace[46,47] dimension[47,50|47,48|48,50]integer right-parenthesis[50,51] comma[51,52] number[52,53]integer comma[53,54] function[54,59|54,58] percentage[59,61|59,60]integer whitespace[61,62] delim[62,63] whitespace[63,64] dimension[64,67|64,65|65,67]integer right-parenthesis[67,68] right-parenthesis[68,69] right-curly-bracket[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: AtRule[0,71] name="layer" name[1,6] block[11,71]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,70] block[14,70]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,69] name="transform" name[15,24] value[25,69]
        value: Function[25,69] name="translate3d" name[25,36]
          value[0]: Function[37,51] name="calc" name[37,41]
            value[0]: Percentage[42,44] value=0 integer value[42,43]
            value[1]: Whitespace[44,45] value=" "
            value[2]: Delim[45,46] value="+"
            value[3]: Whitespace[46,47] value=" "
            value[4]: Dimension[47,50] name="px" value=1 integer name[48,50] value[47,48]
          value[1]: Comma[51,52] value=","
          value[2]: Number[52,53] value=0 integer value[52,53]
          value[3]: Comma[53,54] value=","
          value[4]: Function[54,68] name="calc" name[54,58]
            value[0]: Percentage[59,61] value=0 integer value[59,60]
            value[1]: Whitespace[61,62] value=" "
            value[2]: Delim[62,63] value="+"
            value[3]: Whitespace[63,64] value=" "
            value[4]: Dimension[64,67] name="px" value=2 integer name[65,67] value[64,65]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    transform: translate3d(calc(0% + 1px), 0, calc(0% + 2px));
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{transform:translate3d(calc(0% + 1px),0,calc(0% + 2px))}}
```
