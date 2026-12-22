## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] delim[5,6] ident[6,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="b" important name[2,3] value[4,5]
      value: Ident[4,5] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c !important;
}

```

## prints {"mode":"minify"}: code

```
a{b:c!important}
```

## prints {"mode":"copy"}: code

```
a{b:c!important}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule","Declaration"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":[{"Field":"rules"},"d{e:f}"]},{"type":"Declaration","do":"setFlag","args":[{"Flag":"important"},false]}]}}: code

```
a{b:c;d{e:f}}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule","Declaration"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":[{"Field":"rules"},"d{e:f}"]},{"type":"Declaration","do":"setFlag","args":[{"Flag":"important"},false]}]}}: visits

```
QualifiedRule[0,16] !insert
Declaration[2,15] !setFlag
QualifiedRule[16,22]
Declaration[18,21] !setFlag
```
