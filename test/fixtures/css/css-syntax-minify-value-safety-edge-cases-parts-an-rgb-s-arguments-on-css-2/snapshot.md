## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] number[12,13]integer delim[13,14] number[14,15]integer whitespace[15,16] number[16,17]integer whitespace[17,18] number[18,19]integer right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="color" name[2,7] value[8,20]
      value: Function[8,20] name="rgb" name[8,11]
        value[0]: Number[12,13] value=1 integer value[12,13]
        value[1]: Delim[13,14] value="\u000b"
        value[2]: Number[14,15] value=2 integer value[14,15]
        value[3]: Whitespace[15,16] value=" "
        value[4]: Number[16,17] value=3 integer value[16,17]
        value[5]: Whitespace[17,18] value=" "
        value[6]: Number[18,19] value=4 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
"a {\n  color: rgb(1\u000b2 3 4);\n}\n"
```

## prints {"mode":"minify"}: code

```
"a{color:rgb(1\u000b2 3 4)}"
```

## prints {"mode":"copy"}: code

```
"a{color:rgb(1\u000b2 3 4)}"
```
