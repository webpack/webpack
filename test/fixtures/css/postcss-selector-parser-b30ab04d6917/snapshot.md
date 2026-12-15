## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] delim[6,7] string[7,17|8,16] right-square-bracket[17,18] left-square-bracket[18,19] ident[19,22] delim[22,23] string[23,33|24,32] right-square-bracket[33,34] left-square-bracket[34,35] ident[35,37] right-square-bracket[37,38] left-square-bracket[38,39] ident[39,44] delim[44,45] delim[45,46] string[46,52|47,51] right-square-bracket[52,53] whitespace[53,54] delim[54,55] whitespace[55,56] left-square-bracket[56,57] ident[57,61] right-square-bracket[61,62] left-curly-bracket[62,63] ident[63,68] colon[68,69] ident[69,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: QualifiedRule[0,73] block[62,73]
    prelude[0]: SimpleBlock[0,18] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="*"
      value[2]: Delim[6,7] value="="
      value[3]: String[7,17] value="test.com" value[8,16]
    prelude[1]: SimpleBlock[18,34] value="["
      value[0]: Ident[19,22] value="rel"
      value[1]: Delim[22,23] value="="
      value[2]: String[23,33] value="external" value[24,32]
    prelude[2]: SimpleBlock[34,38] value="["
      value: Ident[35,37] value="id"
    prelude[3]: SimpleBlock[38,53] value="["
      value[0]: Ident[39,44] value="class"
      value[1]: Delim[44,45] value="~"
      value[2]: Delim[45,46] value="="
      value[3]: String[46,52] value="test" value[47,51]
    prelude[4]: Whitespace[53,54] value=" "
    prelude[5]: Delim[54,55] value=">"
    prelude[6]: Whitespace[55,56] value=" "
    prelude[7]: SimpleBlock[56,62] value="["
      value: Ident[57,61] value="name"
    declarations: Declaration[63,72] name="color" name[63,68] value[69,72]
      value: Ident[69,72] value="red"
```

## prints {"mode":"beautify"}: code

```
[href*="test.com"][rel="external"][id][class~="test"] > [name] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href*="test.com"][rel=external][id][class~=test]>[name]{color:red}
```

## prints {"mode":"copy"}: code

```
[href*="test.com"][rel='external'][id][class~="test"] > [name]{color:red}
```
