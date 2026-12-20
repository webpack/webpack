## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,6] delim[6,7] whitespace[7,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[11,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,6] value=" \n"
    prelude[3]: Delim[6,7] value="+"
    prelude[4]: Whitespace[7,9] value="\n "
    prelude[5]: Ident[9,10] value="a"
    prelude[6]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo + a {
}

```

## prints {"mode":"copy"}: code

```
.foo 
+
 a {}
```
