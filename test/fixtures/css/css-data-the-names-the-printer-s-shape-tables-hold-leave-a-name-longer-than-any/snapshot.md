## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,36] colon[36,37] number[37,38]integer semicolon[38,39] ident[39,45] colon[45,46] number[46,47]integer right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,38] name="abcdefghijklmnopqrstuvwxyzabcdefgh" name[2,36] value[37,38]
      value: Number[37,38] value=1 integer value[37,38]
    declarations[1]: Declaration[39,47] name="margin" name[39,45] value[46,47]
      value: Number[46,47] value=0 integer value[46,47]
```

## prints {"mode":"beautify"}: code

```
a {
  abcdefghijklmnopqrstuvwxyzabcdefgh: 1;
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
a{abcdefghijklmnopqrstuvwxyzabcdefgh:1;margin:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{abcdefghijklmnopqrstuvwxyzabcdefgh:1;margin:0}
```

## prints {"mode":"copy"}: code

```
a{abcdefghijklmnopqrstuvwxyzabcdefgh:1;margin:0}
```
