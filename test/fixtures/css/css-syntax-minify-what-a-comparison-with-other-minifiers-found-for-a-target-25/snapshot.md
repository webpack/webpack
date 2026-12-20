## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,35|19,34] dimension[35,40|35,37|37,40]integer comma[40,41] hash[41,50|42,50]# whitespace[50,51] percentage[51,54|51,53]integer comma[54,55] ident[55,58] right-parenthesis[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[1,60]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,59] name="background-image" name[2,18] value[19,59]
      value: Function[19,59] name="linear-gradient" name[19,34]
        value[0]: Dimension[35,40] name="deg" value=45 integer name[37,40] value[35,37]
        value[1]: Comma[40,41] value=","
        value[2]: Hash[41,50] value="ffffff26" id name[42,50]
        value[3]: Whitespace[50,51] value=" "
        value[4]: Percentage[51,54] value=25 integer value[51,53]
        value[5]: Comma[54,55] value=","
        value[6]: Ident[55,58] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(45deg, #ffffff26 25%, red);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(45deg,#ffffff26 25%,red)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{background-image:linear-gradient(45deg,#ffffff26 25%,red)}
```

## prints {"mode":"copy"}: code

```
a{background-image:linear-gradient(45deg,#ffffff26 25%,red)}
```
