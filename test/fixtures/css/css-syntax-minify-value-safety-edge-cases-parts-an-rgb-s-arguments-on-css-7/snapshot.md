## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] number[12,13]integer whitespace[13,14] number[14,15]integer whitespace[15,16] number[16,17]integer right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="color" name[2,7] value[8,18]
      value: Function[8,18] name="rgb" name[8,11]
        value[0]: Number[12,13] value=1 integer value[12,13]
        value[1]: Whitespace[13,14] value="\f"
        value[2]: Number[14,15] value=2 integer value[14,15]
        value[3]: Whitespace[15,16] value=" "
        value[4]: Number[16,17] value=3 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(1 2 3);
}

```

## prints {"mode":"minify"}: code

```
a{color:#010203}
```

## prints {"mode":"copy"}: code

```
"a{color:rgb(1\f2 3)}"
```
