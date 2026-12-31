## tokenizes: tokens

```
left-curly-bracket[0,1] left-curly-bracket[1,2] right-curly-bracket[2,3] right-curly-bracket[3,4] at-keyword[4,14|5,14] string[14,17|15,16] left-curly-bracket[17,18] percentage[18,20|18,19]integer left-curly-bracket[20,21] ident[21,32] colon[32,33] function[33,44|33,43] ident[44,45] comma[45,46] ident[46,47] right-parenthesis[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules[0]: QualifiedRule[0,4] block[0,4]
    rules: QualifiedRule[1,3] block[1,3]
  rules[1]: AtRule[4,48] name="keyframes" name[5,14] block[17,48]
    prelude: String[14,17] value="a" value[15,16]
    rules: QualifiedRule[18,48] block[20,48]
      prelude: Percentage[18,20] value=0 integer value[18,19]
      declarations: Declaration[21,48] name="caret-color" name[21,32] value[33,48]
        value: Function[33,48] name="light-dark" name[33,43]
          value[0]: Ident[44,45] value="a"
          value[1]: Comma[45,46] value=","
          value[2]: Ident[46,47] value="a"
```

## prints {"mode":"beautify"}: code

```
 {
   {
  }
}
@keyframes "a" {
  0% {
    caret-color: light-dark(a, a);
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes"a"{0%{caret-color:light-dark(a,a)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
@keyframes"a"{0%{caret-color:light-dark(a,a)}}
```

## prints {"mode":"copy"}: code

```
{{}}@keyframes"a"{0%{caret-color:light-dark(a,a)
```
