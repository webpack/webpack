## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] hash[29,34|30,34] comma[34,35] hash[35,39|36,39]# right-parenthesis[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="background" name[2,12] value[13,40]
      value: Function[13,40] name="linear-gradient" name[13,28]
        value[0]: Hash[29,34] value="0008" name[30,34]
        value[1]: Comma[34,35] value=","
        value[2]: Hash[35,39] value="fff" id name[36,39]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(#0008, #fff);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(#0008,#fff)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{background:linear-gradient(rgba(0,0,0,.533),#fff)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(#0008,#fff)}
```
