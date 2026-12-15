## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,12] colon[12,13] whitespace[13,14] ident[14,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[0,26] name="page" name[1,5] block[6,26]
    prelude: Whitespace[5,6] value=" "
    declarations: Declaration[8,23] name="size" name[8,12] value[14,23]
      value: Ident[14,23] value="landscape"
```

## prints {"mode":"beautify"}: code

```
@page {
  size: landscape;
}

```

## prints {"mode":"minify"}: code

```
@page{size:landscape}
```

## prints {"mode":"copy"}: code

```
@page { size: landscape; }
```
