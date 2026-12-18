## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,13] colon[13,14] error[26,26]:eof-in-comment comment[14,26|16,26|14,16]/* end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="b"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="RED"
    declarations[1]: Declaration[12,26] name="c" name[12,13]
```

## parses: errors

```
error[26,26]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
b {
  color: red;
  c:/* unclosed
*/ ;
}

```

## prints {"mode":"minify"}: code

```
b{color:red}
```

## prints {"mode":"copy"}: code

```
b{color:RED;c:/* unclosed

```
