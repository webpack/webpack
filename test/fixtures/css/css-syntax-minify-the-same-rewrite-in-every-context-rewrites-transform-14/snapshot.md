## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,15] colon[15,16] function[16,28|16,27] function[28,33|28,32] percentage[33,35|33,34]integer whitespace[35,36] delim[36,37] whitespace[37,38] dimension[38,41|38,39|39,41]integer right-parenthesis[41,42] comma[42,43] number[43,44]integer comma[44,45] function[45,50|45,49] percentage[50,52|50,51]integer whitespace[52,53] delim[53,54] whitespace[54,55] dimension[55,58|55,56|56,58]integer right-parenthesis[58,59] right-parenthesis[59,60] right-curly-bracket[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[2,62]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,61] block[5,61]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,60] name="transform" name[6,15] value[16,60]
        value: Function[16,60] name="translate3d" name[16,27]
          value[0]: Function[28,42] name="calc" name[28,32]
            value[0]: Percentage[33,35] value=0 integer value[33,34]
            value[1]: Whitespace[35,36] value=" "
            value[2]: Delim[36,37] value="+"
            value[3]: Whitespace[37,38] value=" "
            value[4]: Dimension[38,41] name="px" value=1 integer name[39,41] value[38,39]
          value[1]: Comma[42,43] value=","
          value[2]: Number[43,44] value=0 integer value[43,44]
          value[3]: Comma[44,45] value=","
          value[4]: Function[45,59] name="calc" name[45,49]
            value[0]: Percentage[50,52] value=0 integer value[50,51]
            value[1]: Whitespace[52,53] value=" "
            value[2]: Delim[53,54] value="+"
            value[3]: Whitespace[54,55] value=" "
            value[4]: Dimension[55,58] name="px" value=2 integer name[56,58] value[55,56]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    transform: translate3d(calc(0% + 1px), 0, calc(0% + 2px));
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"copy"}: code

```
.p{.a{transform:translate3d(calc(0% + 1px),0,calc(0% + 2px))}}
```
