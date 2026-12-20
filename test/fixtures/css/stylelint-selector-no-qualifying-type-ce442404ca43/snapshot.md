## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] delim[6,7] delim[7,8] ident[8,11] right-square-bracket[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[13,16]
    prelude[0]: SimpleBlock[0,12] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="$"
      value[2]: Delim[6,7] value="="
      value[3]: Delim[7,8] value="."
      value[4]: Ident[8,11] value="pdf"
    prelude[1]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
[href$=.pdf] {
}

```

## prints {"mode":"copy"}: code

```
[href$=.pdf] { }
```
