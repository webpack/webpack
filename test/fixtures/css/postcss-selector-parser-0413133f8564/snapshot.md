## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,2] comment[2,12|4,10|2,4]/* whitespace[12,13] ident[13,17] whitespace[17,18] comment[18,34|20,32|18,20]/* whitespace[34,35] delim[35,36] whitespace[36,37] comment[37,57|39,55|37,39]/* whitespace[57,58] ident[58,60] comment[60,76|62,74|60,62]/* ident[76,78] comment[78,87|80,85|78,80]/* whitespace[87,88] comment[88,95|90,93|88,90]/* ident[95,96] comment[96,103|98,101|96,98]/* whitespace[103,104] comment[104,119|106,117|104,106]/* right-square-bracket[119,120] left-curly-bracket[120,121] ident[121,126] colon[126,127] ident[127,130] right-curly-bracket[130,131] end=131
```

## parses: tree

```
Stylesheet[0,131]
  rules: QualifiedRule[0,131] block[120,131]
    prelude: SimpleBlock[0,120] value="["
      value[0]: Whitespace[1,2] value=" "
      value[1]: Whitespace[12,13] value=" "
      value[2]: Ident[13,17] value="href"
      value[3]: Whitespace[17,18] value=" "
      value[4]: Whitespace[34,35] value=" "
      value[5]: Delim[35,36] value="="
      value[6]: Whitespace[36,37] value=" "
      value[7]: Whitespace[57,58] value=" "
      value[8]: Ident[58,60] value="te"
      value[9]: Ident[76,78] value="st"
      value[10]: Whitespace[87,88] value=" "
      value[11]: Ident[95,96] value="i"
      value[12]: Whitespace[103,104] value=" "
    declarations: Declaration[121,130] name="color" name[121,126] value[127,130]
      value: Ident[127,130] value="red"
```

## prints {"mode":"beautify"}: code

```
[/*before*/ href /* after-attr */ = /* after-operator */ te/*inside-value*/st/* wow */ /*omg*/i/*bbq*/ /*whodoesthis*/] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href=te st i]{color:red}
```

## prints {"mode":"copy"}: code

```
[ /*before*/ href /* after-attr */ = /* after-operator */ te/*inside-value*/st/* wow */ /*omg*/i/*bbq*/ /*whodoesthis*/]{color:red}
```
