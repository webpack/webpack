## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] percentage[12,14|12,13]integer whitespace[14,15] number[15,18]integer whitespace[18,19] number[19,21]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="color" name[2,7] value[8,22]
      value: Function[8,22] name="lab" name[8,11]
        value[0]: Percentage[12,14] value=5 integer value[12,13]
        value[1]: Whitespace[14,15] value=" "
        value[2]: Number[15,18] value=-10 integer value[15,18]
        value[3]: Whitespace[18,19] value=" "
        value[4]: Number[19,21] value=10 integer value[19,21]
```

## prints {"mode":"beautify"}: code

```
a {
  color: lab(5% -10 10);
}

```

## prints {"mode":"minify"}: code

```
a{color:lab(5% -10 10)}
```

## prints {"mode":"copy"}: code

```
a{color:lab(5% -10 10)}
```
