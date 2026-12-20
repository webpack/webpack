## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] whitespace[6,7] ident[7,8] whitespace[8,10] ident[10,11] semicolon[11,12] ident[12,15] colon[15,16] whitespace[16,17] ident[17,18] whitespace[18,20] hash[20,24|21,24]# right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="--x" name[2,5] value[7,11]
      value[0]: Ident[7,8] value="a"
      value[1]: Whitespace[8,10] value="  "
      value[2]: Ident[10,11] value="b"
    declarations[1]: Declaration[12,24] name="--y" name[12,15] value[17,24]
      value[0]: Ident[17,18] value="c"
      value[1]: Whitespace[18,20] value="  "
      value[2]: Hash[20,24] value="f00" id name[21,24]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: a  b;
  --y: c  #f00;
}

```

## prints {"mode":"minify"}: code

```
a{--x:a b;--y:c #f00}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
a{--x:a b;--y:c blue}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
Hash[20,24] !replace
```

## prints {"mode":"copy"}: code

```
a{--x: a  b;--y: c  #f00}
```
