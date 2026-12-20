## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,17]integer whitespace[17,18] number[18,19]integer whitespace[19,20] number[20,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] number[24,25]integer right-parenthesis[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="color" name[4,9] value[11,26]
      value: Function[11,26] name="rgba" name[11,15]
        value[0]: Number[16,17] value=0 integer value[16,17]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Number[18,19] value=0 integer value[18,19]
        value[3]: Whitespace[19,20] value=" "
        value[4]: Number[20,21] value=0 integer value[20,21]
        value[5]: Whitespace[21,22] value=" "
        value[6]: Delim[22,23] value="/"
        value[7]: Whitespace[23,24] value=" "
        value[8]: Number[24,25] value=1 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(0 0 0 / 1);
}

```

## prints {"mode":"minify"}: code

```
a{color:#000}
```

## prints {"mode":"copy"}: code

```
a { color: rgba(0 0 0 / 1) }
```
