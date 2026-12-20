## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,25] whitespace[25,26] ident[26,32] delim[32,33] percentage[33,36|33,35]integer whitespace[36,37] function[37,41|37,40] string[41,75|42,74] right-parenthesis[75,76] semicolon[76,77] whitespace[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: QualifiedRule[0,79] block[2,79]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,76] name="background" name[4,14] value[16,76]
      value[0]: Ident[16,25] value="no-repeat"
      value[1]: Whitespace[25,26] value=" "
      value[2]: Ident[26,32] value="center"
      value[3]: Delim[32,33] value="/"
      value[4]: Percentage[33,36] value=80 integer value[33,35]
      value[5]: Whitespace[36,37] value=" "
      value[6]: Function[37,76] name="url" name[37,40]
        value: String[41,75] value="https://www.example.com/file.jpg" value[42,74]
```

## prints {"mode":"beautify"}: code

```
a {
  background: no-repeat center/80% url("https://www.example.com/file.jpg");
}

```

## prints {"mode":"minify"}: code

```
a{background:no-repeat center/80%url(https://www.example.com/file.jpg)}
```

## prints {"mode":"copy"}: code

```
a { background: no-repeat center/80% url('https://www.example.com/file.jpg'); }
```
