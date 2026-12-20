## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,21] colon[21,22] hash[22,26|23,26]# semicolon[26,27] ident[27,32] colon[32,33] function[33,37|33,36] ident[37,40] right-parenthesis[40,41] right-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="keyframes" name[1,10] block[12,43]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,42] block[15,42]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,26] name="color" name[16,21] value[22,26]
        value: Hash[22,26] value="fff" id name[23,26]
      declarations[1]: Declaration[27,41] name="color" name[27,32] value[33,41]
        value: Function[33,41] name="var" name[33,36]
          value: Ident[37,40] value="--c"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    color: #fff;
    color: var(--c);
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{color:#fff;color:var(--c)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{color:var(--c)}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{color:#fff;color:var(--c)}}
```
