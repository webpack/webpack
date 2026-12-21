## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] semicolon[17,18] ident[18,19] colon[19,20] hash[20,24|21,24]# right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="media" name[1,6] block[8,25]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: AtRule[9,17] name="layer" name[10,15]
      prelude[0]: Whitespace[15,16] value=" "
      prelude[1]: Ident[16,17] value="y"
    declarations: Declaration[18,24] name="b" name[18,19] value[20,24]
      value: Hash[20,24] value="f00" id name[21,24]
```

## prints {"mode":"beautify"}: code

```
@media x {
  @layer y;
  b: #f00;
}

```

## prints {"mode":"minify"}: code

```
@media x{@layer y;b:red}
```

## prints {"mode":"copy"}: code

```
@media x{@layer y;b:#f00}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
@media x{@layer y;b:blue}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
Hash[20,24] !replace
```
