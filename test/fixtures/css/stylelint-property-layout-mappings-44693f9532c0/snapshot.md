## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,19] colon[19,20] whitespace[20,21] number[21,22]integer semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="page" name[1,5] block[6,25]
    prelude: Whitespace[5,6] value=" "
    declarations: Declaration[8,22] name="margin-left" name[8,19] value[21,22]
      value: Number[21,22] value=0 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
@page {
  margin-left: 0;
}

```

## prints {"mode":"minify"}: code

```
@page{margin-left:0}
```

## prints {"mode":"copy"}: code

```
@page { margin-left: 0; }
```
