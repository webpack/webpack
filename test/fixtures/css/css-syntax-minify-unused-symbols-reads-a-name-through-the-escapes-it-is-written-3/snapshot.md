## tokenizes: tokens

```
delim[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] delim[12,13] ident[13,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Delim[0,1] value="."
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,29] block[17,29]
    prelude[0]: Delim[12,13] value="."
    prelude[1]: Ident[13,17] value="kept"
    declarations: Declaration[18,28] name="color" name[18,23] value[24,28]
      value: Ident[24,28] value="blue"
```

## prints {"mode":"beautify"}: code

```
. {
  color: red;
}
.kept {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
.{color:red}.kept{color:blue}
```

## prints {"mode":"minify","unusedSymbols":["gone"]}: code

```
.{color:red}.kept{color:blue}
```

## prints {"mode":"copy"}: code

```
.{color:red}.kept{color:blue}
```
