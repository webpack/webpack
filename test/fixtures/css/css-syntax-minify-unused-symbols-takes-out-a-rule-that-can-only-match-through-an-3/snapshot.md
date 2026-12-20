## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] ident[6,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] delim[22,23] ident[23,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules[0]: QualifiedRule[0,22] block[11,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="."
    prelude[4]: Ident[6,11] value="child"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
  rules[1]: QualifiedRule[22,39] block[27,39]
    prelude[0]: Delim[22,23] value="."
    prelude[1]: Ident[23,27] value="kept"
    declarations: Declaration[28,38] name="color" name[28,33] value[34,38]
      value: Ident[34,38] value="blue"
```

## prints {"mode":"beautify"}: code

```
.foo .child {
  color: red;
}
.kept {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
.foo .child{color:red}.kept{color:blue}
```

## prints {"mode":"minify","unusedSymbols":["foo"]}: code

```
.kept{color:blue}
```

## prints {"mode":"copy"}: code

```
.foo .child{color:red}.kept{color:blue}
```
