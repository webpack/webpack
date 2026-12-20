## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="keyframes" name[1,10] block[18,20]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,17] value="foofoo"
    prelude[2]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foofoo {
}

```

## prints {"mode":"minify"}: code

```
@keyframes foofoo{}
```

## prints {"mode":"copy"}: code

```
@keyframes foofoo {}
```
