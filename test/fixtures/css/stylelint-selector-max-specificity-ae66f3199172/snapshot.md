## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] delim[4,5] ident[5,7] whitespace[7,8] left-curly-bracket[8,9] delim[9,10] whitespace[10,11] delim[11,12] ident[12,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[8,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="cd"
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Delim[4,5] value="."
    prelude[4]: Ident[5,7] value="de"
    prelude[5]: Whitespace[7,8] value=" "
    rules: QualifiedRule[9,17] block[15,17]
      prelude[0]: Delim[9,10] value="&"
      prelude[1]: Whitespace[10,11] value=" "
      prelude[2]: Delim[11,12] value="."
      prelude[3]: Ident[12,14] value="fg"
      prelude[4]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
.cd .de {
  & .fg {
  }
}

```

## prints {"mode":"copy"}: code

```
.cd .de {& .fg {}}
```
