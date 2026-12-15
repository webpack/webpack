## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,21|16,20] number[21,24]integer comma[24,25] whitespace[25,26] number[26,29]integer right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="background" name[4,14] value[16,30]
      value: Function[16,30] name="rgba" name[16,20]
        value[0]: Number[21,24] value=255 integer value[21,24]
        value[1]: Comma[24,25] value=","
        value[2]: Whitespace[25,26] value=" "
        value[3]: Number[26,29] value=255 integer value[26,29]
```

## prints {"mode":"beautify"}: code

```
a {
  background: rgba(255, 255);
}

```

## prints {"mode":"minify"}: code

```
a{background:rgba(255,255)}
```

## prints {"mode":"copy"}: code

```
a { background: rgba(255, 255); }
```
