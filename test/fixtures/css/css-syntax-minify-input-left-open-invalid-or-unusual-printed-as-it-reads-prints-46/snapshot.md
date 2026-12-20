## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] string[4,12|5,11] error[13,14]:eof-in-escape ident[12,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="b" name[2,3] value[4,14]
      value[0]: String[4,12] value="x\n{b:" value[5,11]
      value[1]: Ident[12,14] value="x�"
```

## parses: errors

```
error[13,14]:eof-in-escape
```

## prints {"mode":"beautify"}: code

```
a {
  b: "x\a{b:" x�;
}

```

## prints {"mode":"minify"}: code

```
a{b:"x\a{b:"x�}
```

## prints {"mergeDistantRules":true,"mode":"minify"}: code

```
a{b:"x\a{b:"x�}
```

## prints {"mode":"copy"}: code

```
a{b:"x\a{b:"x\
```
