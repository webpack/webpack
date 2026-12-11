## tokenizes: tokens

```
delim[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,10] comment[10,22|12,20|10,12]/* whitespace[22,25] ident[25,41] colon[41,42] whitespace[42,43] ident[43,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] whitespace[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,51] block[6,51]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="blah"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[25,48] name="background-color" name[25,41] value[43,48]
      value: Ident[43,48] value="white"
```

## prints {"mode":"beautify"}: code

```
.blah {
  background-color: white;
}
```

## prints {"mode":"minify"}: code

```
.blah{background-color:#fff}
```

## prints {"mode":"copy"}: code

```
.blah {
  /* hloow  */
  background-color: white;
}

```
