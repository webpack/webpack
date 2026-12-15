## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] function[12,17|12,16] function[17,21|17,20] ident[21,24] right-parenthesis[24,25] delim[25,26] number[26,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,29] block[5,29]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,28] name="width" name[6,11] value[12,28]
        value: Function[12,28] name="calc" name[12,16]
          value[0]: Function[17,25] name="var" name[17,20]
            value: Ident[21,24] value="--w"
          value[1]: Delim[25,26] value="*"
          value[2]: Number[26,27] value=2 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
.p{.a{width:calc(var(--w)*2)}}
```
