## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] left-square-bracket[5,6] ident[6,10] delim[10,11] string[11,17|12,16] right-square-bracket[17,18] left-square-bracket[18,19] ident[19,23] delim[23,24] string[24,33|25,32] right-square-bracket[33,34] left-square-bracket[34,35] ident[35,43] right-square-bracket[43,44] right-parenthesis[44,45] whitespace[45,46] left-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[46,48]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,45] name="not" name[1,4]
      value[0]: SimpleBlock[5,18] value="["
        value[0]: Ident[6,10] value="type"
        value[1]: Delim[10,11] value="="
        value[2]: String[11,17] value="text" value[12,16]
      value[1]: SimpleBlock[18,34] value="["
        value[0]: Ident[19,23] value="name"
        value[1]: Delim[23,24] value="="
        value[2]: String[24,33] value="message" value[25,32]
      value[2]: SimpleBlock[34,44] value="["
        value: Ident[35,43] value="disabled"
    prelude[2]: Whitespace[45,46] value=" "
```

## prints {"mode":"beautify"}: code

```
:not([type="text"][name="message"][disabled]) {
}

```

## prints {"mode":"copy"}: code

```
:not([type="text"][name="message"][disabled]) {}
```
