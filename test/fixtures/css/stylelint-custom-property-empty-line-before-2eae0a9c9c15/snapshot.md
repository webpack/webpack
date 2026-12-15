## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] comment[6,26|8,24|6,8]/* whitespace[26,32] ident[32,46] colon[46,47] whitespace[47,48] ident[48,53] semicolon[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[32,53] name="--custom-prop2" name[32,46] value[48,53]
      value: Ident[48,53] value="value"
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
"a {\r\n /* I am a comment */ \r\n\r\n --custom-prop2: value;}"
```
