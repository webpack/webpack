## tokenizes: tokens

```
ident[0,6] left-curly-bracket[6,7] ident[7,17] colon[17,18] function[18,29|18,28] hash[29,33|30,33]# comma[33,34] hash[34,38|35,38] right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[6,40]
    prelude: Ident[0,6] value="button"
    declarations: Declaration[7,39] name="background" name[7,17] value[18,39]
      value: Function[18,39] name="light-dark" name[18,28]
        value[0]: Hash[29,33] value="aaa" id name[30,33]
        value[1]: Comma[33,34] value=","
        value[2]: Hash[34,38] value="444" name[35,38]
```

## prints {"mode":"beautify"}: code

```
button {
  background: light-dark(#aaa, #444);
}

```

## prints {"mode":"minify"}: code

```
button{background:light-dark(#aaa,#444)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]},"transforms":{"lowerUnsupported":false}}: code

```
button{background:light-dark(#aaa,#444)}
```

## prints {"mode":"copy"}: code

```
button{background:light-dark(#aaa,#444)}
```
