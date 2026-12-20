## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,22|13,21] number[22,24]integer comma[24,25] whitespace[25,26] number[26,27]integer comma[27,28] whitespace[28,29] number[29,32]integer right-parenthesis[32,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="opacity" name[4,11] value[13,33]
      value: Function[13,33] name="progress" name[13,21]
        value[0]: Number[22,24] value=50 integer value[22,24]
        value[1]: Comma[24,25] value=","
        value[2]: Whitespace[25,26] value=" "
        value[3]: Number[26,27] value=0 integer value[26,27]
        value[4]: Comma[27,28] value=","
        value[5]: Whitespace[28,29] value=" "
        value[6]: Number[29,32] value=100 integer value[29,32]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: progress(50, 0, 100);
}

```

## prints {"mode":"minify"}: code

```
a{opacity:progress(50,0,100)}
```

## prints {"mode":"copy"}: code

```
a { opacity: progress(50, 0, 100); }
```
