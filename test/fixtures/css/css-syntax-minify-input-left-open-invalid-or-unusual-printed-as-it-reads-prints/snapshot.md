## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] dimension[7,10|7,8|8,10]integer whitespace[10,11] left-parenthesis[11,12] error[17,17]:eof-in-comment comment[12,17|14,17|12,14]/* end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[2,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,17] name="--x" name[3,6] value[7,17]
      value[0]: Dimension[7,10] name="px" value=1 integer name[8,10] value[7,8]
      value[1]: Whitespace[10,11] value=" "
      value[2]: SimpleBlock[11,17] value="("
```

## parses: errors

```
error[17,17]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
.a {
  --x: 1px (/*!k**/);
}

```

## prints {"mode":"minify"}: code

```
.a{--x:1px (/*!k*
```

## prints {"environment":{"browsers":["chrome 130"]},"mode":"minify"}: code

```
.a{--x:1px (/*!k*
```

## prints {"mode":"copy"}: code

```
.a{--x:1px (/*!k*
```
