## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,10] colon[10,11] string[11,14|12,13] semicolon[14,15] ident[15,22] colon[22,23] function[23,28|23,27] ident[28,33] right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,14] name="content" name[3,10] value[11,14]
      value: String[11,14] value="a" value[12,13]
    declarations[1]: Declaration[15,34] name="content" name[15,22] value[23,34]
      value: Function[23,34] name="attr" name[23,27]
        value: Ident[28,33] value="title"
```

## prints {"mode":"beautify"}: code

```
.a {
  content: "a";
  content: attr(title);
}

```

## prints {"mode":"minify"}: code

```
.a{content:"a";content:attr(title)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{content:"a";content:attr(title)}
```

## prints {"mode":"copy"}: code

```
.a{content:"a";content:attr(title)}
```
