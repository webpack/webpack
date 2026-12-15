## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] function[18,22|18,21] percentage[22,25|22,24]integer whitespace[25,26] number[26,29]integer whitespace[29,30] number[30,34]integer right-parenthesis[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,35] name="color" name[12,17] value[18,35]
      value: Function[18,35] name="lab" name[18,21]
        value[0]: Percentage[22,25] value=50 integer value[22,24]
        value[1]: Whitespace[25,26] value=" "
        value[2]: Number[26,29] value=100 integer value[26,29]
        value[3]: Whitespace[29,30] value=" "
        value[4]: Number[30,34] value=-100 integer value[30,34]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  color: lab(50% 100 -100);
}

```

## prints {"mode":"minify"}: code

```
a{color:red;color:lab(50% 100 -100)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{color:lab(50% 100 -100)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60","firefox 60","safari 11"]}}: code

```
a{color:red;color:lab(50% 100 -100)}
```

## prints {"mode":"copy"}: code

```
a{color:red;color:lab(50% 100 -100)}
```
