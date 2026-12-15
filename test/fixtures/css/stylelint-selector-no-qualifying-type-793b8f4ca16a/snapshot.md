## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] delim[6,7] ident[7,9] right-square-bracket[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[11,14]
    prelude[0]: SimpleBlock[0,10] value="["
      value[0]: Ident[1,5] value="lang"
      value[1]: Delim[5,6] value="|"
      value[2]: Delim[6,7] value="="
      value[3]: Ident[7,9] value="en"
    prelude[1]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
[lang|="en"] {
}

```

## prints {"mode":"copy"}: code

```
[lang|=en] { }
```
