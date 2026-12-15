## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] string[6,12|7,11] whitespace[12,14] ident[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="--x" name[2,5] value[6,15]
      value[0]: String[6,12] value="a  b" value[7,11]
      value[1]: Whitespace[12,14] value="  "
      value[2]: Ident[14,15] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: "a  b"  c;
}

```

## prints {"mode":"minify"}: code

```
a{--x:"a  b" c}
```

## prints {"mode":"copy"}: code

```
a{--x:"a  b"  c}
```
