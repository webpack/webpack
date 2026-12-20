## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] ident[6,9] right-parenthesis[9,10] colon[10,11] colon[11,12] ident[12,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,10] name="dir" name[2,5]
      value: Ident[6,9] value="rtl"
    prelude[3]: Colon[10,11] value=":"
    prelude[4]: Colon[11,12] value=":"
    prelude[5]: Ident[12,18] value="before"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
a:dir(rtl)::before {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:dir(rtl):before{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]},"transforms":{"rewriteDirSelector":true}}: code

```
a[dir=rtl]:before{color:red}
```

## prints {"mode":"copy"}: code

```
a:dir(rtl)::before{color:red}
```
