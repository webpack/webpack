## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,16|6,15] function[16,21|16,20] percentage[21,23|21,22]integer whitespace[23,24] delim[24,25] whitespace[25,26] dimension[26,30|26,28|28,30]integer right-parenthesis[30,31] comma[31,32] function[32,37|32,36] percentage[37,39|37,38]integer whitespace[39,40] delim[40,41] whitespace[41,42] dimension[42,46|42,44|44,46]integer right-parenthesis[46,47] comma[47,48] function[48,53|48,52] percentage[53,55|53,54]integer whitespace[55,56] delim[56,57] whitespace[57,58] dimension[58,61|58,59|59,61]integer right-parenthesis[61,62] right-parenthesis[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[1,64]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,63] name="--x" name[2,5] value[6,63]
      value: Function[6,63] name="translate" name[6,15]
        value[0]: Function[16,31] name="calc" name[16,20]
          value[0]: Percentage[21,23] value=0 integer value[21,22]
          value[1]: Whitespace[23,24] value=" "
          value[2]: Delim[24,25] value="-"
          value[3]: Whitespace[25,26] value=" "
          value[4]: Dimension[26,30] name="px" value=-5 integer name[28,30] value[26,28]
        value[1]: Comma[31,32] value=","
        value[2]: Function[32,47] name="calc" name[32,36]
          value[0]: Percentage[37,39] value=0 integer value[37,38]
          value[1]: Whitespace[39,40] value=" "
          value[2]: Delim[40,41] value="-"
          value[3]: Whitespace[41,42] value=" "
          value[4]: Dimension[42,46] name="px" value=5 integer name[44,46] value[42,44]
        value[3]: Comma[47,48] value=","
        value[4]: Function[48,62] name="calc" name[48,52]
          value[0]: Percentage[53,55] value=0 integer value[53,54]
          value[1]: Whitespace[55,56] value=" "
          value[2]: Delim[56,57] value="-"
          value[3]: Whitespace[57,58] value=" "
          value[4]: Dimension[58,61] name="px" value=5 integer name[59,61] value[58,59]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: translate(calc(0% - -5px), calc(0% - +5px), calc(0% - 5px));
}

```

## prints {"mode":"minify"}: code

```
a{--x:translate(calc(0% - -5px),calc(0% - +5px),calc(0% - 5px))}
```

## prints {"mode":"minify","rewriteCustomProperties":true}: code

```
a{--x:translate(5px,-5px,-5px)}
```

## prints {"mode":"copy"}: code

```
a{--x:translate(calc(0% - -5px),calc(0% - +5px),calc(0% - 5px))}
```
