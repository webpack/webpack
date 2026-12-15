## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] comment[3,7|5,5|3,5]/* warning[7,8]:invalid-escape delim[7,8] whitespace[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,20] block[9,20]
      prelude[0]: Ident[2,3] value="b"
      prelude[1]: Delim[7,8] value="�"
      prelude[2]: Whitespace[8,9] value="\n"
      declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
        value: Ident[16,19] value="red"
```

## parses: errors

```
warning[7,8]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
a {
  b/**/\
 {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{b/**/\
{color:red}}
```

## prints {"mode":"copy"}: code

```
a{b/**/\
{color:red}}
```
