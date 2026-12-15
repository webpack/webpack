## tokenizes: tokens

```
ident[0,5] colon[5,6] function[6,10|6,9] left-square-bracket[10,11] ident[11,15] delim[15,16] string[16,24|17,23] right-square-bracket[24,25] right-parenthesis[25,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[27,30]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Function[6,26] name="not" name[6,9]
      value: SimpleBlock[10,25] value="["
        value[0]: Ident[11,15] value="type"
        value[1]: Delim[15,16] value="="
        value[2]: String[16,24] value="submit" value[17,23]
    prelude[3]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
input:not([type="submit"]) {
}

```

## prints {"mode":"copy"}: code

```
input:not([type='submit']) { }
```
