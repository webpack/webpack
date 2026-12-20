## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,12|9,12]# semicolon[12,13] ident[13,18] colon[18,19] function[19,23|19,22] percentage[23,26|23,25]integer whitespace[26,27] number[27,29]integer whitespace[29,30] number[30,33]integer right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="color" name[2,7] value[8,12]
      value: Hash[8,12] value="eee" id name[9,12]
    declarations[1]: Declaration[13,34] name="color" name[13,18] value[19,34]
      value: Function[19,34] name="lab" name[19,22]
        value[0]: Percentage[23,26] value=50 integer value[23,25]
        value[1]: Whitespace[26,27] value=" "
        value[2]: Number[27,29] value=40 integer value[27,29]
        value[3]: Whitespace[29,30] value=" "
        value[4]: Number[30,33] value=-30 integer value[30,33]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #eee;
  color: lab(50% 40 -30);
}

```

## prints {"mode":"minify"}: code

```
a{color:#eee;color:lab(50% 40 -30)}
```

## prints {"mode":"copy"}: code

```
a{color:#eee;color:lab(50% 40 -30)}
```
