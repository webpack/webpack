## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] percentage[12,14|12,13]integer whitespace[14,15] number[15,16]integer whitespace[16,17] number[17,18]integer right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="color" name[2,7] value[8,19]
      value: Function[8,19] name="lab" name[8,11]
        value[0]: Percentage[12,14] value=1 integer value[12,13]
        value[1]: Whitespace[14,15] value=" "
        value[2]: Number[15,16] value=0 integer value[15,16]
        value[3]: Whitespace[16,17] value=" "
        value[4]: Number[17,18] value=0 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  color: lab(1% 0 0);
}

```

## prints {"mode":"minify"}: code

```
a{color:#040404}
```

## prints {"mode":"copy"}: code

```
a{color:lab(1% 0 0)}
```
