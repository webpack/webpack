## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] semicolon[16,17] ident[17,27] colon[27,28] function[28,44|28,43] hash[44,49|45,49]# comma[49,50] hash[50,54|51,54]# right-parenthesis[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[1,56]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="background" name[2,12] value[13,16]
      value: Ident[13,16] value="red"
    declarations[1]: Declaration[17,55] name="background" name[17,27] value[28,55]
      value: Function[28,55] name="linear-gradient" name[28,43]
        value[0]: Hash[44,49] value="f008" id name[45,49]
        value[1]: Comma[49,50] value=","
        value[2]: Hash[50,54] value="fff" id name[51,54]
```

## prints {"mode":"beautify"}: code

```
a {
  background: red;
  background: linear-gradient(#f008, #fff);
}

```

## prints {"mode":"minify"}: code

```
a{background:red;background:linear-gradient(#f008,#fff)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]},"transforms":{"lowerUnsupported":false}}: code

```
a{background:linear-gradient(#f008,#fff)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]},"transforms":{"lowerUnsupported":false}}: code

```
a{background:red;background:linear-gradient(#f008,#fff)}
```

## prints {"mode":"copy"}: code

```
a{background:red;background:linear-gradient(#f008,#fff)}
```
