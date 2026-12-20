## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,17] colon[17,18] hash[18,25|19,25] right-curly-bracket[25,26] whitespace[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] function[35,39|35,38] whitespace[39,47] ident[47,58] whitespace[58,63] right-parenthesis[63,64] whitespace[64,69] semicolon[69,70] whitespace[70,71] right-curly-bracket[71,72] whitespace[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules[0]: QualifiedRule[0,26] block[5,26]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    declarations: Declaration[6,25] name="--mainColor" name[6,17] value[18,25]
      value: Hash[18,25] value="123456" name[19,25]
  rules[1]: QualifiedRule[27,72] block[28,72]
    prelude: Ident[27,28] value="a"
    declarations: Declaration[29,69] name="color" name[29,34] value[35,64]
      value: Function[35,64] name="var" name[35,38]
        value[0]: Whitespace[39,47] value="        "
        value[1]: Ident[47,58] value="--mainColor"
        value[2]: Whitespace[58,63] value="     "
```

## prints {"mode":"beautify"}: code

```
:root {
  --mainColor: #123456;
}
a {
  color: var(--mainColor);
}

```

## prints {"mode":"minify"}: code

```
:root{--mainColor:#123456}a{color:var(--mainColor)}
```

## prints {"mode":"copy"}: code

```
:root{--mainColor:#123456}
a{color:var(        --mainColor     )     ; }

```
