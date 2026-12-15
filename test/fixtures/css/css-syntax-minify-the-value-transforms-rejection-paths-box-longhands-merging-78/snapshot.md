## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] colon[3,4] ident[4,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Ident[4,15] value="-khtml-gone"
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
.a :-khtml-gone {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a :-khtml-gone{color:red}
```

## prints {"mode":"copy"}: code

```
.a :-khtml-gone{color:red}
```
