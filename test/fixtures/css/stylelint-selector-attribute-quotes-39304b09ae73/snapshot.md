## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] whitespace[2,3] ident[3,8] delim[8,9] ident[9,15] whitespace[15,16] right-square-bracket[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,17] value="["
      value[0]: Whitespace[2,3] value=" "
      value[1]: Ident[3,8] value="title"
      value[2]: Delim[8,9] value="="
      value[3]: Ident[9,15] value="flower"
      value[4]: Whitespace[15,16] value=" "
    prelude[2]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a[title="flower"] {
}

```

## prints {"mode":"copy"}: code

```
a[ title=flower ] { }
```
