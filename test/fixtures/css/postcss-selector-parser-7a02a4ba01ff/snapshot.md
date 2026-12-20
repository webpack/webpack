## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,16] delim[16,17] delim[17,18] string[18,57|19,56] right-square-bracket[57,58] comma[58,59] left-square-bracket[59,60] ident[60,75] delim[75,76] delim[76,77] string[77,116|78,115] right-square-bracket[116,117] comma[117,118] left-square-bracket[118,119] ident[119,134] delim[134,135] delim[135,136] string[136,175|137,174] right-square-bracket[175,176] comma[176,177] left-square-bracket[177,178] ident[178,193] delim[193,194] delim[194,195] string[195,234|196,233] right-square-bracket[234,235] left-curly-bracket[235,236] ident[236,241] colon[241,242] ident[242,245] right-curly-bracket[245,246] end=246
```

## parses: tree

```
Stylesheet[0,246]
  rules: QualifiedRule[0,246] block[235,246]
    prelude[0]: SimpleBlock[0,58] value="["
      value[0]: Ident[1,16] value="data-weird-attr"
      value[1]: Delim[16,17] value="*"
      value[2]: Delim[17,18] value="="
      value[3]: String[18,57] value="Something=weird SomethingElse=weirder" value[19,56]
    prelude[1]: Comma[58,59] value=","
    prelude[2]: SimpleBlock[59,117] value="["
      value[0]: Ident[60,75] value="data-weird-attr"
      value[1]: Delim[75,76] value="^"
      value[2]: Delim[76,77] value="="
      value[3]: String[77,116] value="Something=weird SomethingElse=weirder" value[78,115]
    prelude[3]: Comma[117,118] value=","
    prelude[4]: SimpleBlock[118,176] value="["
      value[0]: Ident[119,134] value="data-weird-attr"
      value[1]: Delim[134,135] value="$"
      value[2]: Delim[135,136] value="="
      value[3]: String[136,175] value="Something=weird SomethingElse=weirder" value[137,174]
    prelude[5]: Comma[176,177] value=","
    prelude[6]: SimpleBlock[177,235] value="["
      value[0]: Ident[178,193] value="data-weird-attr"
      value[1]: Delim[193,194] value="|"
      value[2]: Delim[194,195] value="="
      value[3]: String[195,234] value="Something=weird SomethingElse=weirder" value[196,233]
    declarations: Declaration[236,245] name="color" name[236,241] value[242,245]
      value: Ident[242,245] value="red"
```

## prints {"mode":"beautify"}: code

```
[data-weird-attr*="Something=weird SomethingElse=weirder"],
[data-weird-attr^="Something=weird SomethingElse=weirder"],
[data-weird-attr$="Something=weird SomethingElse=weirder"],
[data-weird-attr|="Something=weird SomethingElse=weirder"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[data-weird-attr$="Something=weird SomethingElse=weirder"],[data-weird-attr*="Something=weird SomethingElse=weirder"],[data-weird-attr^="Something=weird SomethingElse=weirder"],[data-weird-attr|="Something=weird SomethingElse=weirder"]{color:red}
```

## prints {"mode":"copy"}: code

```
[data-weird-attr*="Something=weird SomethingElse=weirder"],[data-weird-attr^="Something=weird SomethingElse=weirder"],[data-weird-attr$="Something=weird SomethingElse=weirder"],[data-weird-attr|="Something=weird SomethingElse=weirder"]{color:red}
```
