## tokenizes: tokens

```
delim[0,1] ident[1,11] whitespace[11,12] delim[12,13] ident[13,24] whitespace[24,25] ident[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,33] colon[33,34] whitespace[34,35] ident[35,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[26,42]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,11] value="firstClass"
    prelude[2]: Whitespace[11,12] value=" "
    prelude[3]: Delim[12,13] value="."
    prelude[4]: Ident[13,24] value="secondClass"
    prelude[5]: Whitespace[24,25] value=" "
    prelude[6]: Ident[25,26] value=" "
    declarations: Declaration[28,39] name="color" name[28,33] value[35,39]
      value: Ident[35,39] value="pink"
```

## prints {"mode":"beautify"}: code

```
.firstClass .secondClass   {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
.firstClass .secondClass  {color:pink}
```

## prints {"mode":"copy"}: code

```
.firstClass .secondClass  { color: pink; }
```
