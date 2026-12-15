## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] warning[20,21]:newline-in-string bad-string[13,20|14,20] whitespace[20,23] ident[23,26] error[30,30]:eof-in-string string[26,30|27,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="content" name[4,11] value[13,30]
      value[0]: BadString[13,20] value="\"foo \t " value[14,20]
      value[1]: Whitespace[20,23] value="\n  "
      value[2]: Ident[23,26] value="bar"
      value[3]: String[26,30] value="; }" value[27,30]
```

## parses: errors

```
warning[20,21]:newline-in-string error[30,30]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  content: "foo 	 
 bar "; }";
}

```

## prints {"mode":"minify"}: code

```
a{content:"foo 	 
bar"; }"}
```

## prints {"mode":"copy"}: code

```
a { content: "foo 	 
  bar"; }
```
