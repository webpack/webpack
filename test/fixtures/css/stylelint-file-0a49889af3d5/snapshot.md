## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,17] name="keyframes" name[1,10] block[15,17]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="bar"
    prelude[2]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes bar {
}

```

## prints {"mode":"minify"}: code

```
@keyframes bar{}
```

## prints {"mode":"copy"}: code

```
@keyframes bar {}

```
