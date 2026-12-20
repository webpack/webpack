## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] ident[22,60] semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[2,63]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,60] name="background-color" name[4,20] value[22,60]
      value: Ident[22,60] value="-apple-wireless-playback-target-active"
```

## prints {"mode":"beautify"}: code

```
a {
  background-color: -apple-wireless-playback-target-active;
}

```

## prints {"mode":"minify"}: code

```
a{background-color:-apple-wireless-playback-target-active}
```

## prints {"mode":"copy"}: code

```
a { background-color: -apple-wireless-playback-target-active; }
```
