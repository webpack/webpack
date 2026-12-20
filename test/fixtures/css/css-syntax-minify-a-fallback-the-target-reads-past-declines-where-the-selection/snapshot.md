## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,15|9,15]# semicolon[15,16] ident[16,21] colon[21,22] function[22,26|22,25] percentage[26,29|26,28]integer whitespace[29,30] number[30,33]integer whitespace[33,34] number[34,38]integer right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="color" name[2,7] value[8,15]
      value: Hash[8,15] value="c65d06" id name[9,15]
    declarations[1]: Declaration[16,39] name="color" name[16,21] value[22,39]
      value: Function[22,39] name="lab" name[22,25]
        value[0]: Percentage[26,29] value=50 integer value[26,28]
        value[1]: Whitespace[29,30] value=" "
        value[2]: Number[30,33] value=100 integer value[30,33]
        value[3]: Whitespace[33,34] value=" "
        value[4]: Number[34,38] value=-100 integer value[34,38]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #c65d06;
  color: lab(50% 100 -100);
}

```

## prints {"mode":"minify"}: code

```
a{color:#c65d06;color:lab(50% 100 -100)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18","op_mini all"]}}: code

```
a{color:#c65d06;color:lab(50% 100 -100)}
```

## prints {"mode":"copy"}: code

```
a{color:#c65d06;color:lab(50% 100 -100)}
```
