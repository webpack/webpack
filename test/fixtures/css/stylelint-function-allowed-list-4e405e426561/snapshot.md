## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,16]integer comma[16,17] whitespace[17,18] number[18,19]integer comma[19,20] whitespace[20,21] number[21,22]integer right-parenthesis[22,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="color" name[4,9] value[11,23]
      value: Function[11,23] name="rgb" name[11,14]
        value[0]: Number[15,16] value=0 integer value[15,16]
        value[1]: Comma[16,17] value=","
        value[2]: Whitespace[17,18] value=" "
        value[3]: Number[18,19] value=0 integer value[18,19]
        value[4]: Comma[19,20] value=","
        value[5]: Whitespace[20,21] value=" "
        value[6]: Number[21,22] value=0 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(0, 0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{color:#000}
```

## prints {"mode":"copy"}: code

```
a { color: rgb(0, 0, 0); }
```
