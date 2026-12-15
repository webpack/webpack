## tokenizes: tokens

```
whitespace[0,1] at-keyword[1,11|2,11] whitespace[11,14] ident[14,21] whitespace[21,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[1,26] name="keyframes" name[2,11] block[24,26]
    prelude[0]: Whitespace[11,14] value="   "
    prelude[1]: Ident[14,21] value="foo-bar"
    prelude[2]: Whitespace[21,24] value="   "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo-bar {
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo-bar{}
```

## prints {"mode":"copy"}: code

```
 @keyframes   foo-bar   {}
```
