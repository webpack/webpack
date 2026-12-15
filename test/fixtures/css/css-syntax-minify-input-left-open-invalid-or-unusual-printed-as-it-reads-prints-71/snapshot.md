## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,27] colon[27,28] dimension[28,31|28,29|29,31]integer whitespace[31,32] dimension[32,35|32,33|33,35]integer whitespace[35,36] delim[36,37] whitespace[37,38] dimension[38,41|38,39|39,41]integer whitespace[41,42] dimension[42,45|42,43|43,45]integer right-curly-bracket[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,49] colon[49,50] number[50,51]integer right-curly-bracket[51,52] ident[52,53] left-curly-bracket[53,54] ident[54,55] colon[55,56] right-curly-bracket[56,57] ident[57,58] left-curly-bracket[58,59] ident[59,72] colon[72,73] dimension[73,76|73,74|74,76]integer whitespace[76,77] dimension[77,80|77,78|78,80]integer whitespace[80,81] delim[81,82] whitespace[82,83] dimension[83,86|83,84|84,86]integer whitespace[86,87] dimension[87,90|87,88|88,90]integer right-curly-bracket[90,91] end=91
```

## parses: tree

```
Stylesheet[0,91]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="x" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
  rules[1]: QualifiedRule[6,12] block[7,12]
    prelude: Ident[6,7] value="b"
    declarations: Declaration[8,11] name="x" name[8,9] value[10,11]
      value: Number[10,11] value=1 integer value[10,11]
  rules[2]: QualifiedRule[12,46] block[13,46]
    prelude: Ident[12,13] value="a"
    declarations: Declaration[14,45] name="border-radius" name[14,27] value[28,45]
      value[0]: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
      value[1]: Whitespace[31,32] value=" "
      value[2]: Dimension[32,35] name="px" value=2 integer name[33,35] value[32,33]
      value[3]: Whitespace[35,36] value=" "
      value[4]: Delim[36,37] value="/"
      value[5]: Whitespace[37,38] value=" "
      value[6]: Dimension[38,41] name="px" value=3 integer name[39,41] value[38,39]
      value[7]: Whitespace[41,42] value=" "
      value[8]: Dimension[42,45] name="px" value=4 integer name[43,45] value[42,43]
  rules[3]: QualifiedRule[46,52] block[47,52]
    prelude: Ident[46,47] value="a"
    declarations: Declaration[48,51] name="x" name[48,49] value[50,51]
      value: Number[50,51] value=1 integer value[50,51]
  rules[4]: QualifiedRule[52,57] block[53,57]
    prelude: Ident[52,53] value="b"
    declarations: Declaration[54,56] name="x" name[54,55]
  rules[5]: QualifiedRule[57,91] block[58,91]
    prelude: Ident[57,58] value="a"
    declarations: Declaration[59,90] name="border-radius" name[59,72] value[73,90]
      value[0]: Dimension[73,76] name="px" value=1 integer name[74,76] value[73,74]
      value[1]: Whitespace[76,77] value=" "
      value[2]: Dimension[77,80] name="px" value=2 integer name[78,80] value[77,78]
      value[3]: Whitespace[80,81] value=" "
      value[4]: Delim[81,82] value="/"
      value[5]: Whitespace[82,83] value=" "
      value[6]: Dimension[83,86] name="px" value=3 integer name[84,86] value[83,84]
      value[7]: Whitespace[86,87] value=" "
      value[8]: Dimension[87,90] name="px" value=4 integer name[88,90] value[87,88]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1;
}
b {
  x: 1;
}
a {
  border-radius: 1px 2px / 3px 4px;
}
a {
  x: 1;
}
b {
  x: ;
}
a {
  border-radius: 1px 2px / 3px 4px;
}

```

## prints {"mode":"minify"}: code

```
a,b{x:1}a{x:1;border-radius:1px 2px/3px 4px}
```

## prints {"mode":"copy"}: code

```
a{x:1}b{x:1}a{border-radius:1px 2px / 3px 4px}a{x:1}b{x:}a{border-radius:1px 2px / 3px 4px}
```
