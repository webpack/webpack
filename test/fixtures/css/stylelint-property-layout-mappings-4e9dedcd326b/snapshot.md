## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,27] colon[27,28] whitespace[28,29] number[29,30]integer semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="page" name[1,5] block[6,33]
    prelude: Whitespace[5,6] value=" "
    declarations: Declaration[8,30] name="margin-inline-start" name[8,27] value[29,30]
      value: Number[29,30] value=0 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
@page {
  margin-inline-start: 0;
}

```

## prints {"mode":"minify"}: code

```
@page{margin-inline-start:0}
```

## prints {"mode":"copy"}: code

```
@page { margin-inline-start: 0; }
```
