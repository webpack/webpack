## tokenizes: tokens

```
delim[0,1] ident[1,9] comma[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,18] colon[18,19] whitespace[19,20] ident[20,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[11,26]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,9] value="selector"
    prelude[2]: Comma[9,10] value=","
    prelude[3]: Whitespace[10,11] value=" "
    declarations: Declaration[13,23] name="color" name[13,18] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
.selector, {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
,.selector{color:red}
```

## prints {"mode":"copy"}: code

```
.selector, { color: red; }
```
