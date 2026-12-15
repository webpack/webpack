## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,20] comma[20,21] whitespace[21,22] hash[22,26|23,26]# right-parenthesis[26,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="color" name[4,9] value[11,27]
      value: Function[11,27] name="var" name[11,14]
        value[0]: Ident[15,20] value="--foo"
        value[1]: Comma[20,21] value=","
        value[2]: Whitespace[21,22] value=" "
        value[3]: Hash[22,26] value="fff" id name[23,26]
```

## prints {"mode":"beautify"}: code

```
a {
  color: var(--foo, #fff);
}

```

## prints {"mode":"minify"}: code

```
a{color:var(--foo,#fff)}
```

## prints {"mode":"copy"}: code

```
a { color: var(--foo, #fff); }
```
