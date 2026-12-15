## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,12] ident[12,19] colon[19,20] whitespace[20,21] ident[21,25] semicolon[25,26] whitespace[26,30] right-curly-bracket[30,31] whitespace[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,31] block[7,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Whitespace[6,7] value=" "
    declarations: Declaration[12,25] name="display" name[12,19] value[21,25]
      value: Ident[21,25] value="none"
```

## prints {"mode":"beautify"}: code

```
.class {
  display: none;
}

```

## prints {"mode":"minify"}: code

```
.class{display:none}
```

## prints {"mode":"copy"}: code

```
.class {    display: none;    }

```
