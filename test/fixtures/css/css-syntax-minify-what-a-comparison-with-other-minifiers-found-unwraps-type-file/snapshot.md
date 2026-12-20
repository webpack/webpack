## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] ident[6,10] right-square-bracket[10,11] colon[11,12] colon[12,13] ident[13,33] colon[33,34] function[34,37|34,36] left-square-bracket[37,38] ident[38,50] right-square-bracket[50,51] right-parenthesis[51,52] left-curly-bracket[52,53] ident[53,54] colon[54,55] number[55,56]integer right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[52,57]
    prelude[0]: SimpleBlock[0,11] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: Ident[6,10] value="file"
    prelude[1]: Colon[11,12] value=":"
    prelude[2]: Colon[12,13] value=":"
    prelude[3]: Ident[13,33] value="file-selector-button"
    prelude[4]: Colon[33,34] value=":"
    prelude[5]: Function[34,52] name="is" name[34,36]
      value: SimpleBlock[37,51] value="["
        value: Ident[38,50] value="aria-current"
    declarations: Declaration[53,56] name="x" name[53,54] value[55,56]
      value: Number[55,56] value=1 integer value[55,56]
```

## prints {"mode":"beautify"}: code

```
[type="file"]::file-selector-button:is([aria-current]) {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
[type=file]::file-selector-button:is([aria-current]){x:1}
```

## prints {"mode":"copy"}: code

```
[type=file]::file-selector-button:is([aria-current]){x:1}
```
