## tokenizes: tokens

```
ident[0,1] whitespace[1,2] colon[2,3] ident[3,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[8,10]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,7] value="host"
    prelude[4]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
a :host {
}

```

## prints {"mode":"copy"}: code

```
a :host {}
```
