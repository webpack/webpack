## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] at-keyword[10,16|11,16] whitespace[16,17] ident[17,18] left-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules[0]: AtRule[0,10] name="layer" name[1,6] block[8,10]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="l"
  rules[1]: AtRule[10,19] name="layer" name[11,16] block[18,19]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Ident[17,18] value="l"
```

## prints {"mode":"beautify"}: code

```
@layer l {
}
@layer l {
}

```

## prints {"mode":"minify"}: code

```
@layer l{}
```

## prints {"mode":"copy"}: code

```
@layer l{}@layer l{
```
