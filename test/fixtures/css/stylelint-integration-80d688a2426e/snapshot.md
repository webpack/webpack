## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,32|16,31] hash[32,36|33,36]# comma[36,37] whitespace[37,38] hash[38,43|39,43] right-parenthesis[43,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="background" name[4,14] value[16,44]
      value: Function[16,44] name="linear-gradient" name[16,31]
        value[0]: Hash[32,36] value="abc" id name[33,36]
        value[1]: Comma[36,37] value=","
        value[2]: Whitespace[37,38] value=" "
        value[3]: Hash[38,43] value="00fc" name[39,43]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(#abc, #00fc);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(#abc,#00fc)}
```

## prints {"mode":"copy"}: code

```
a { background: linear-gradient(#abc, #00fc); }
```
