## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] function[9,14|9,13] number[14,17]integer comma[17,18] number[18,19]integer comma[19,20] number[20,21]integer comma[21,22] number[22,24]number right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,25] name="color" name[3,8] value[9,25]
      value: Function[9,25] name="rgba" name[9,13]
        value[0]: Number[14,17] value=255 integer value[14,17]
        value[1]: Comma[17,18] value=","
        value[2]: Number[18,19] value=0 integer value[18,19]
        value[3]: Comma[19,20] value=","
        value[4]: Number[20,21] value=0 integer value[20,21]
        value[5]: Comma[21,22] value=","
        value[6]: Number[22,24] value=0.5 value[22,24]
```

## prints {"mode":"beautify"}: code

```
.a {
  color: rgba(255, 0, 0, 0.5);
}

```

## prints {"mode":"minify"}: code

```
.a{color:#ff000080}
```

## prints {"mode":"copy"}: code

```
.a{color:rgba(255,0,0,.5)}
```
