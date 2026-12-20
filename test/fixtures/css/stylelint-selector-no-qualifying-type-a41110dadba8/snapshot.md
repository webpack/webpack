## tokenizes: tokens

```
ident[0,1] comment[1,14|3,12|1,3]/* delim[14,15] ident[15,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[21,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Delim[14,15] value="."
    prelude[2]: Ident[15,20] value="class"
    prelude[3]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
a/* comment */.class {
}

```

## prints {"mode":"copy"}: code

```
a/* comment */.class {}
```
