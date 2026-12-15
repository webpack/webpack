## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] comment[6,26|8,24|6,8]/* whitespace[26,30] ident[30,44] colon[44,45] whitespace[45,46] ident[46,51] semicolon[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[30,51] name="--custom-prop2" name[30,44] value[46,51]
      value: Ident[46,51] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  /* I am a comment */
  --custom-prop2: value;
}

```

## prints {"mode":"minify"}: code

```
a{--custom-prop2:value}
```

## prints {"mode":"copy"}: code

```
"a {\r\n /* I am a comment */ \r\n --custom-prop2: value;}"
```
