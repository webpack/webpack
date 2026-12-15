## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,20|13,19] string[20,23|21,22] right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="background" name[2,12] value[13,24]
      value: Function[13,24] name="url" name[13,19]
        value: String[20,23] value="a" value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  background: u\72 l("a");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(a)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"rewriteEscapes":false}}: code

```
a{background:u\72 l("a")}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"rewriteEscapes":true}}: code

```
a{background:url(a)}
```

## prints {"mode":"copy"}: code

```
a{background:u\72 l("a")}
```
