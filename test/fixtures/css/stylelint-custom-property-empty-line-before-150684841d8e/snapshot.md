## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] comment[17,37|19,35|17,19]/* whitespace[37,38] ident[38,52] colon[52,53] whitespace[53,54] ident[54,59] semicolon[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[2,61]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    declarations[1]: Declaration[38,59] name="--custom-prop2" name[38,52] value[54,59]
      value: Ident[54,59] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink; /* I am a comment */
  --custom-prop2: value;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;--custom-prop2:value}
```

## prints {"mode":"copy"}: code

```
a {
color: pink; /* I am a comment */
--custom-prop2: value;}
```
