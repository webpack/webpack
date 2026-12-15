## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] string[12,15|13,14] whitespace[15,16] dimension[16,18|16,17|17,18]integer whitespace[18,19] dimension[19,21|19,20|20,21]integer right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="animation" name[2,11] value[12,21]
      value[0]: String[12,15] value="x" value[13,14]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Dimension[16,18] name="s" value=1 integer name[17,18] value[16,17]
      value[3]: Whitespace[18,19] value=" "
      value[4]: Dimension[19,21] name="s" value=0 integer name[20,21] value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: "x" 1s 0s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:"x"1s 0s}
```

## prints {"mode":"copy"}: code

```
a{animation:"x" 1s 0s}
```
