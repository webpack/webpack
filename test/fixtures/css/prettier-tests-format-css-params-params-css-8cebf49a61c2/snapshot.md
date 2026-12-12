## tokenizes: tokens

```
delim[0,1] ident[1,21] whitespace[21,22] ident[22,27] left-square-bracket[27,28] ident[28,32] delim[32,33] string[33,39|34,38] right-square-bracket[39,40] comma[40,41] whitespace[41,42] delim[42,43] ident[43,63] whitespace[63,64] delim[64,65] ident[65,76] whitespace[76,77] left-curly-bracket[77,78] whitespace[78,81] ident[81,86] colon[86,87] whitespace[87,88] dimension[88,93|88,91|91,93]integer semicolon[93,94] whitespace[94,95] right-curly-bracket[95,96] whitespace[96,97] end=97
```

## parses: tree

```
Stylesheet[0,97]
  rules: QualifiedRule[0,96] block[77,96]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,21] value="clusterPlannerDialog"
    prelude[2]: Whitespace[21,22] value=" "
    prelude[3]: Ident[22,27] value="input"
    prelude[4]: SimpleBlock[27,40] value="["
      value[0]: Ident[28,32] value="type"
      value[1]: Delim[32,33] value="="
      value[2]: String[33,39] value="text" value[34,38]
    prelude[5]: Comma[40,41] value=","
    prelude[6]: Whitespace[41,42] value="\n"
    prelude[7]: Delim[42,43] value="."
    prelude[8]: Ident[43,63] value="clusterPlannerDialog"
    prelude[9]: Whitespace[63,64] value=" "
    prelude[10]: Delim[64,65] value="."
    prelude[11]: Ident[65,76] value="uiTypeahead"
    prelude[12]: Whitespace[76,77] value=" "
    declarations: Declaration[81,93] name="width" name[81,86] value[88,93]
      value: Dimension[88,93] name="px" value=220 integer name[91,93] value[88,91]
```

## prints {"mode":"beautify"}: code

```
.clusterPlannerDialog input[type="text"], .clusterPlannerDialog .uiTypeahead {
  width: 220px;
}
```

## prints {"mode":"minify"}: code

```
.clusterPlannerDialog .uiTypeahead,.clusterPlannerDialog input[type=text]{width:220px}
```

## prints {"mode":"copy"}: code

```
.clusterPlannerDialog input[type="text"],
.clusterPlannerDialog .uiTypeahead {
  width: 220px;
}

```
