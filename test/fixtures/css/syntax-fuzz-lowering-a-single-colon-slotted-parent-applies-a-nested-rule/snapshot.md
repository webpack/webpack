## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] string[3,7|4,6] right-square-bracket[7,8] comma[8,9] colon[9,10] function[10,18|10,17] ident[18,19] right-parenthesis[19,20] hash[20,23|21,23]# left-curly-bracket[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] delim[26,27] left-curly-bracket[27,28] ident[28,40] colon[40,41] ident[41,46] whitespace[46,47] ident[47,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[23,54]
    prelude[0]: SimpleBlock[0,8] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="="
      value[2]: String[3,7] value="\"" value[4,6]
    prelude[1]: Comma[8,9] value=","
    prelude[2]: Colon[9,10] value=":"
    prelude[3]: Function[10,20] name="slotted" name[10,17]
      value: Ident[18,19] value="a"
    prelude[4]: Hash[20,23] value=" " id name[21,23]
    rules[0]: QualifiedRule[24,26] block[24,26]
    rules[1]: QualifiedRule[26,53] block[27,53]
      prelude: Delim[26,27] value="*"
      declarations: Declaration[28,52] name="border-style" name[28,40] value[41,52]
        value[0]: Ident[41,46] value="solid"
        value[1]: Whitespace[46,47] value=" "
        value[2]: Ident[47,52] value="ridge"
```

## prints {"mode":"beautify"}: code

```
[a='"'],
:slotted(a)#\  {
   {
  }
  * {
    border-style: solid ridge;
  }
}

```

## prints {"mode":"minify"}: code

```
:slotted(a)#\ ,[a='"']{*{border-style:solid ridge}}
```

## prints {"mode":"copy"}: code

```
[a="\""],:slotted(a)#\ {{}*{border-style:solid ridge}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
:not(:not(:slotted(a)#\ ,[a='"'])) *{border-style:solid ridge}
```
