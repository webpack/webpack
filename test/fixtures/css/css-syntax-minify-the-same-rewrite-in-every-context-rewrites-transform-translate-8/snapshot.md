## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,24] colon[24,25] function[25,35|25,34] function[35,40|35,39] percentage[40,42|40,41]integer whitespace[42,43] delim[43,44] whitespace[44,45] dimension[45,48|45,46|46,48]integer right-parenthesis[48,49] comma[49,50] function[50,55|50,54] percentage[55,57|55,56]integer whitespace[57,58] delim[58,59] whitespace[59,60] dimension[60,63|60,61|61,63]integer right-parenthesis[63,64] right-parenthesis[64,65] right-curly-bracket[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: AtRule[0,67] name="layer" name[1,6] block[11,67]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,66] block[14,66]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,65] name="transform" name[15,24] value[25,65]
        value: Function[25,65] name="translate" name[25,34]
          value[0]: Function[35,49] name="calc" name[35,39]
            value[0]: Percentage[40,42] value=0 integer value[40,41]
            value[1]: Whitespace[42,43] value=" "
            value[2]: Delim[43,44] value="+"
            value[3]: Whitespace[44,45] value=" "
            value[4]: Dimension[45,48] name="px" value=1 integer name[46,48] value[45,46]
          value[1]: Comma[49,50] value=","
          value[2]: Function[50,64] name="calc" name[50,54]
            value[0]: Percentage[55,57] value=0 integer value[55,56]
            value[1]: Whitespace[57,58] value=" "
            value[2]: Delim[58,59] value="-"
            value[3]: Whitespace[59,60] value=" "
            value[4]: Dimension[60,63] name="vw" value=2 integer name[61,63] value[60,61]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    transform: translate(calc(0% + 1px), calc(0% - 2vw));
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{transform:translate(calc(0% + 1px),calc(0% - 2vw))}}
```
