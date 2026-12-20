## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] delim[7,8] whitespace[8,9] delim[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[16,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Delim[7,8] value="~"
    prelude[4]: Whitespace[8,9] value=" "
    prelude[5]: Delim[9,10] value="."
    prelude[6]: Ident[10,15] value="class"
    prelude[7]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
.class ~ .class {
}

```

## prints {"mode":"copy"}: code

```
.class ~ .class { }
```
