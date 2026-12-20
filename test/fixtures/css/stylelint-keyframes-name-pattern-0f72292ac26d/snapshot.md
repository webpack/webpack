## tokenizes: tokens

```
whitespace[0,1] at-keyword[1,11|2,11] whitespace[11,12] ident[12,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[1,22] name="KeyFrames" name[2,11] block[20,22]
    prelude[0]: Whitespace[11,12] value=" "
    prelude[1]: Ident[12,19] value="foo-bar"
    prelude[2]: Whitespace[19,20] value=" "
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
 @KeyFrames foo-bar {}
```
