## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,18] ident[18,22] colon[22,23] whitespace[23,24] dimension[24,29|24,27|27,29]number semicolon[29,30] whitespace[30,32] ident[32,36] colon[36,37] whitespace[37,38] dimension[38,45|38,43|43,45]number semicolon[45,46] whitespace[46,48] ident[48,52] colon[52,53] whitespace[53,54] dimension[54,64|54,62|62,64]number semicolon[64,65] whitespace[65,67] ident[67,71] colon[71,72] whitespace[72,73] dimension[73,79|73,74|74,79]integer semicolon[79,80] whitespace[80,82] ident[82,86] colon[86,87] whitespace[87,88] dimension[88,90|88,89|89,90]integer semicolon[90,91] whitespace[91,93] ident[93,97] colon[97,98] whitespace[98,99] dimension[99,107|99,100|100,107]integer semicolon[107,108] whitespace[108,109] right-curly-bracket[109,110] whitespace[110,111] end=111
```

## parses: tree

```
Stylesheet[0,111]
  rules: QualifiedRule[0,110] block[2,110]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,15] name="prop" name[5,9] value[11,15]
      value: Dimension[11,15] name="px" value=10 integer name[13,15] value[11,13]
    declarations[1]: Declaration[18,29] name="prop" name[18,22] value[24,29]
      value: Dimension[24,29] name="px" value=0.1 name[27,29] value[24,27]
    declarations[2]: Declaration[32,45] name="prop" name[32,36] value[38,45]
      value: Dimension[38,45] name="px" value=12.34 name[43,45] value[38,43]
    declarations[3]: Declaration[48,64] name="prop" name[48,52] value[54,64]
      value: Dimension[54,64] name="px" value=0 name[62,64] value[54,62]
    declarations[4]: Declaration[67,79] name="prop" name[67,71] value[73,79]
      value: Dimension[73,79] name="px\\9" value=1 integer name[74,79] value[73,74]
    declarations[5]: Declaration[82,90] name="prop" name[82,86] value[88,90]
      value: Dimension[88,90] name="e" value=1 integer name[89,90] value[88,89]
    declarations[6]: Declaration[93,107] name="prop" name[93,97] value[99,107]
      value: Dimension[99,107] name="unknown" value=1 integer name[100,107] value[99,100]
```

## prints {"mode":"beautify"}: code

```
a {
  prop: 10px;
  prop: 0.1px;
  prop: 12.34px;
  prop: 0000px;
  prop: 1px\\9;
  prop: 1e;
  prop: 1unknown;
}

```

## prints {"mode":"minify"}: code

```
a{prop:12.34px;prop:0;prop:1px\\9;prop:1e;prop:1unknown}
```

## prints {"mode":"copy"}: code

```
a {
	prop: 10px;
	prop: .10px;
	prop: 12.34px;
	prop: 0000.000px;
	prop: 1px\\9;
	prop: 1e;
	prop: 1unknown;
}

```
