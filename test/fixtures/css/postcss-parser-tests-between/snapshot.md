## tokenizes: tokens

```
ident[0,1] comment[1,5|3,3|1,3]/* whitespace[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] whitespace[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,8] block[6,8]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[5,6] value="\n"
```

## prints {"mode":"beautify"}: code

```
a/**/ {
}

```

## prints {"mode":"copy"}: code

```
a/**/
{}

```
