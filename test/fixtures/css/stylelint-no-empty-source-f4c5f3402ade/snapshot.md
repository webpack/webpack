## tokenizes: tokens

```
whitespace[0,3] delim[3,4] ident[4,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] whitespace[12,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[3,12] block[10,12]
    prelude[0]: Delim[3,4] value="."
    prelude[1]: Ident[4,9] value="class"
    prelude[2]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
.class {
}

```

## prints {"mode":"copy"}: code

```
   .class {}   
```
