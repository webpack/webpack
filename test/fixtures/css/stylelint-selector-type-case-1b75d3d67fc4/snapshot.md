## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] ident[6,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[2,11]
    prelude[0]: Ident[0,1] value="A"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,10] block[8,10]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Whitespace[5,6] value=" "
      prelude[2]: Ident[6,7] value="B"
      prelude[3]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
A {
  & B {
  }
}

```

## prints {"mode":"copy"}: code

```
A { & B {}}
```
