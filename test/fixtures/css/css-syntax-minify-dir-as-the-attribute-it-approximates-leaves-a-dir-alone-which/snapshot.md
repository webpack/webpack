## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] function[3,7|3,6] ident[7,10] right-parenthesis[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,11] name="dir" name[3,6]
      value: Ident[7,10] value="rtl"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
a::dir(rtl) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a::dir(rtl){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]},"transforms":{"rewriteDirSelector":true}}: code

```
a::dir(rtl){color:red}
```

## prints {"mode":"copy"}: code

```
a::dir(rtl){color:red}
```
