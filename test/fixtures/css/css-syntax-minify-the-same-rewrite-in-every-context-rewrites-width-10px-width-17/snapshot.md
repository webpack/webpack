## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] function[17,22|17,21] function[22,26|22,25] ident[26,29] right-parenthesis[29,30] delim[30,31] number[31,32]integer right-parenthesis[32,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,34] block[10,34]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,33] name="width" name[11,16] value[17,33]
        value: Function[17,33] name="calc" name[17,21]
          value[0]: Function[22,30] name="var" name[22,25]
            value: Ident[26,29] value="--w"
          value[1]: Delim[30,31] value="*"
          value[2]: Number[31,32] value=2 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{width:calc(var(--w)*2)}}
```
