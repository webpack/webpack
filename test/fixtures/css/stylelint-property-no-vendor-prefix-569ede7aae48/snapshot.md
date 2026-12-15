## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] ident[17,35] colon[35,36] whitespace[36,37] dimension[37,40|37,38|38,40]integer semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[17,40] name="--webkit-transform" name[17,35] value[37,40]
      value: Dimension[37,40] name="px" value=1 integer name[38,40] value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  --webkit-transform: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;--webkit-transform:1px}
```

## prints {"mode":"copy"}: code

```
a { color: pink; --webkit-transform: 1px; }
```
