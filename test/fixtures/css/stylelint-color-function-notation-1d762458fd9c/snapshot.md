## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] hash[16,20|17,20]# comma[20,21] whitespace[21,22] number[22,26]number right-parenthesis[26,27] whitespace[27,28] right-curly-bracket[28,29] whitespace[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="color" name[4,9] value[11,27]
      value: Function[11,27] name="rgba" name[11,15]
        value[0]: Hash[16,20] value="fff" id name[17,20]
        value[1]: Comma[20,21] value=","
        value[2]: Whitespace[21,22] value=" "
        value[3]: Number[22,26] value=0.85 value[22,26]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(#fff, 0.85);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgba(#fff,.85)}
```

## prints {"mode":"copy"}: code

```
a { color: rgba(#fff, 0.85) }

```
