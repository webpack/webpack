## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,20|4,19] hash[20,27|21,27]# comma[27,28] hash[28,35|29,35]# right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="b" name[2,3] value[4,36]
      value: Function[4,36] name="linear-gradient" name[4,19]
        value[0]: Hash[20,27] value="AABBCC" id name[21,27]
        value[1]: Comma[27,28] value=","
        value[2]: Hash[28,35] value="FF0000" id name[29,35]
```

## prints {"mode":"beautify"}: code

```
a {
  b: linear-gradient(#aabbcc, #ff0000);
}

```

## prints {"mode":"minify"}: code

```
a{b:linear-gradient(#abc,red)}
```

## prints {"mode":"copy"}: code

```
a{b:linear-gradient(#AABBCC,#FF0000)}
```
