## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] number[13,14]integer whitespace[14,15] delim[15,16] whitespace[16,17] number[17,18]integer right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="width" name[2,7] value[8,19]
      value: Function[8,19] name="calc" name[8,12]
        value[0]: Number[13,14] value=1 integer value[13,14]
        value[1]: Whitespace[14,15] value=" "
        value[2]: Delim[15,16] value="-"
        value[3]: Whitespace[16,17] value=" "
        value[4]: Number[17,18] value=1 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(1 - 1);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(0)}
```

## prints {"mode":"copy"}: code

```
a{width:calc(1 - 1)}
```
