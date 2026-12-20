## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] dimension[17,20|17,19|19,20]number whitespace[20,21] function[21,34|21,33] number[34,36]number comma[36,37] number[37,38]integer comma[38,39] number[39,41]number comma[41,42] number[42,43]integer right-parenthesis[43,44] comma[44,45] ident[45,50] whitespace[50,51] dimension[51,54|51,53|53,54]number whitespace[54,55] ident[55,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[1,60]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,59] name="transition" name[2,12] value[13,59]
      value[0]: Ident[13,16] value="all"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="s" value=0.3 name[19,20] value[17,19]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Function[21,44] name="cubic-bezier" name[21,33]
        value[0]: Number[34,36] value=0.4 value[34,36]
        value[1]: Comma[36,37] value=","
        value[2]: Number[37,38] value=0 integer value[37,38]
        value[3]: Comma[38,39] value=","
        value[4]: Number[39,41] value=0.2 value[39,41]
        value[5]: Comma[41,42] value=","
        value[6]: Number[42,43] value=1 integer value[42,43]
      value[5]: Comma[44,45] value=","
      value[6]: Ident[45,50] value="color"
      value[7]: Whitespace[50,51] value=" "
      value[8]: Dimension[51,54] name="s" value=0.2 name[53,54] value[51,53]
      value[9]: Whitespace[54,55] value=" "
      value[10]: Ident[55,59] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    all 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    color 0.2s ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:.3s cubic-bezier(.4,0,.2,1),color.2s}
```

## prints {"mode":"copy"}: code

```
a{transition:all .3s cubic-bezier(.4,0,.2,1),color .2s ease}
```
