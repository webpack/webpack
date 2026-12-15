## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] number[12,13]integer whitespace[13,14] number[14,15]integer whitespace[15,16] number[16,17]integer whitespace[17,18] warning[18,19]:invalid-escape delim[18,19] whitespace[19,20] right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="color" name[2,7] value[8,21]
      value: Function[8,21] name="rgb" name[8,11]
        value[0]: Number[12,13] value=1 integer value[12,13]
        value[1]: Whitespace[13,14] value=" "
        value[2]: Number[14,15] value=2 integer value[14,15]
        value[3]: Whitespace[15,16] value=" "
        value[4]: Number[16,17] value=3 integer value[16,17]
        value[5]: Whitespace[17,18] value=" "
        value[6]: Delim[18,19] value="�"
        value[7]: Whitespace[19,20] value="\n"
```

## parses: errors

```
warning[18,19]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(1 2 3 \
);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(1 2 3 \
)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(1 2 3 \
)}
```
