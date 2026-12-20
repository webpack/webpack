## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] hash[11,15|12,15]# semicolon[15,16] whitespace[16,17] ident[17,26] colon[26,27] whitespace[27,28] function[28,34|28,33] number[34,37]number right-parenthesis[37,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Hash[11,15] value="fff" id name[12,15]
    declarations[1]: Declaration[17,38] name="transform" name[17,26] value[28,38]
      value: Function[28,38] name="scale" name[28,33]
        value: Number[34,37] value=0.7 value[34,37]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #fff;
  transform: scale(0.7);
}

```

## prints {"mode":"minify"}: code

```
a{color:#fff;transform:scale(.7)}
```

## prints {"mode":"copy"}: code

```
a { color: #fff; transform: scale(0.7); }
```
