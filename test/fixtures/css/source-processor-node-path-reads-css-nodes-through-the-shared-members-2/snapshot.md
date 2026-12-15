## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] function[12,16|12,15] number[16,17]integer comma[17,18] whitespace[18,19] number[19,20]integer comma[20,21] whitespace[21,22] number[22,23]integer right-parenthesis[23,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,24] name="color" name[5,10] value[12,24]
      value: Function[12,24] name="rgb" name[12,15]
        value[0]: Number[16,17] value=1 integer value[16,17]
        value[1]: Comma[17,18] value=","
        value[2]: Whitespace[18,19] value=" "
        value[3]: Number[19,20] value=2 integer value[19,20]
        value[4]: Comma[20,21] value=","
        value[5]: Whitespace[21,22] value="\n"
        value[6]: Number[22,23] value=3 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(1, 2, 3);
}

```

## prints {"mode":"minify"}: code

```
a{color:#010203}
```

## prints {"mode":"copy"}: code

```
a {
	color: rgb(1, 2,
3);
}
```
