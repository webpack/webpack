## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] ident[13,17] whitespace[17,18] hash[18,25|19,25] whitespace[25,26] ident[26,27] whitespace[27,28] ident[28,29] whitespace[29,30] ident[30,31] delim[31,32] number[32,35]number right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="color" name[2,7] value[8,36]
      value: Function[8,36] name="rgba" name[8,12]
        value[0]: Ident[13,17] value="from"
        value[1]: Whitespace[17,18] value=" "
        value[2]: Hash[18,25] value="808080" name[19,25]
        value[3]: Whitespace[25,26] value=" "
        value[4]: Ident[26,27] value="r"
        value[5]: Whitespace[27,28] value=" "
        value[6]: Ident[28,29] value="g"
        value[7]: Whitespace[29,30] value=" "
        value[8]: Ident[30,31] value="b"
        value[9]: Delim[31,32] value="/"
        value[10]: Number[32,35] value=0.5 value[32,35]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(from #808080 r g b/0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:#80808080}
```

## prints {"mode":"copy"}: code

```
a{color:rgba(from #808080 r g b/0.5)}
```
