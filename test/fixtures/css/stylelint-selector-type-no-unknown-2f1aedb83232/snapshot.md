## tokenizes: tokens

```
ident[0,9] delim[9,10] ident[10,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Ident[0,9] value="namespace"
    prelude[1]: Delim[9,10] value="|"
    prelude[2]: Ident[10,17] value="unknown"
    prelude[3]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
namespace|unknown {
}

```

## prints {"mode":"copy"}: code

```
namespace|unknown {}
```
