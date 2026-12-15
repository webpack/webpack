## tokenizes: tokens

```
ident[0,9] delim[9,10] ident[10,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Ident[0,9] value="namespace"
    prelude[1]: Delim[9,10] value="|"
    prelude[2]: Ident[10,13] value="tag"
    prelude[3]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
namespace|tag {
}

```

## prints {"mode":"copy"}: code

```
namespace|tag {}
```
