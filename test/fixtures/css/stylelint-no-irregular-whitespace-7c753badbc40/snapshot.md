## tokenizes: tokens

```
delim[0,1] ident[1,12] delim[12,13] ident[13,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,32] colon[32,33] whitespace[33,34] ident[34,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[25,41]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,12] value="firstClass "
    prelude[2]: Delim[12,13] value="."
    prelude[3]: Ident[13,24] value="secondClass"
    prelude[4]: Whitespace[24,25] value=" "
    declarations: Declaration[27,38] name="color" name[27,32] value[34,38]
      value: Ident[34,38] value="pink"
```

## prints {"mode":"beautify"}: code

```
.firstClass .secondClass {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
.firstClass .secondClass{color:pink}
```

## prints {"mode":"copy"}: code

```
.firstClass .secondClass { color: pink; }
```
