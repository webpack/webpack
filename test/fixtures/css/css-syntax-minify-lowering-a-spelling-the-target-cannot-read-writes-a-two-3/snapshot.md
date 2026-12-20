## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,36] whitespace[36,37] percentage[37,40|37,39]integer whitespace[40,41] percentage[41,44|41,43]integer comma[44,45] ident[45,48] comma[48,49] ident[49,53] right-parenthesis[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,54] name="background" name[2,12] value[13,54]
      value: Function[13,54] name="radial-gradient" name[13,28]
        value[0]: Ident[29,36] value="ellipse"
        value[1]: Whitespace[36,37] value=" "
        value[2]: Percentage[37,40] value=50 integer value[37,39]
        value[3]: Whitespace[40,41] value=" "
        value[4]: Percentage[41,44] value=50 integer value[41,43]
        value[5]: Comma[44,45] value=","
        value[6]: Ident[45,48] value="red"
        value[7]: Comma[48,49] value=","
        value[8]: Ident[49,53] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: radial-gradient(ellipse 50% 50%, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:radial-gradient(ellipse 50% 50%,red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60"]}}: code

```
a{background:radial-gradient(ellipse 50% 50%,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:radial-gradient(ellipse 50% 50%,red,blue)}
```
