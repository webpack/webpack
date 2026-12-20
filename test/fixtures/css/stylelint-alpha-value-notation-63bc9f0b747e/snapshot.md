## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,16]integer whitespace[16,17] number[17,18]integer whitespace[18,19] number[19,20]integer whitespace[20,21] delim[21,22] whitespace[22,23] comment[23,34|25,32|23,25]/* number[34,37]number right-parenthesis[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="color" name[4,9] value[11,38]
      value: Function[11,38] name="rgb" name[11,14]
        value[0]: Number[15,16] value=0 integer value[15,16]
        value[1]: Whitespace[16,17] value=" "
        value[2]: Number[17,18] value=0 integer value[17,18]
        value[3]: Whitespace[18,19] value=" "
        value[4]: Number[19,20] value=0 integer value[19,20]
        value[5]: Whitespace[20,21] value=" "
        value[6]: Delim[21,22] value="/"
        value[7]: Whitespace[22,23] value=" "
        value[8]: Number[34,37] value=0.5 value[34,37]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(0 0 0 / /*comment*/0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:#00000080}
```

## prints {"mode":"copy"}: code

```
a { color: rgb(0 0 0 / /*comment*/0.5) }
```
