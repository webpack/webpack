## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,23] colon[23,24] whitespace[24,25] ident[25,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="VIEWPORT" name[1,9] block[10,37]
    prelude: Whitespace[9,10] value=" "
    declarations: Declaration[12,34] name="orientation" name[12,23] value[25,34]
      value: Ident[25,34] value="landscape"
```

## prints {"mode":"beautify"}: code

```
@viewport {
  orientation: landscape;
}

```

## prints {"mode":"minify"}: code

```
@viewport{orientation:landscape}
```

## prints {"mode":"copy"}: code

```
@VIEWPORT { orientation: landscape; }
```
