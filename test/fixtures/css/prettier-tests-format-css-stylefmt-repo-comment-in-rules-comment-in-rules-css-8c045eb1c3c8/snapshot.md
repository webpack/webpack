## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] left-curly-bracket[7,8] ident[8,15] colon[15,16] whitespace[16,17] ident[17,29] semicolon[29,30] whitespace[30,31] comment[31,44|33,42|31,33]/* whitespace[44,45] ident[45,50] colon[50,51] whitespace[51,52] ident[52,56] semicolon[56,57] right-curly-bracket[57,58] whitespace[58,60] hash[60,63|61,63]# whitespace[63,64] left-curly-bracket[64,65] whitespace[65,68] ident[68,77] colon[77,78] whitespace[78,79] dimension[79,83|79,81|81,83]integer semicolon[83,84] whitespace[84,88] comment[88,100|90,98|88,90]/* whitespace[100,104] ident[104,109] colon[109,110] whitespace[110,111] ident[111,115] semicolon[115,116] whitespace[116,119] ident[119,129] colon[129,130] whitespace[130,131] hash[131,135|132,135]# semicolon[135,136] whitespace[136,137] right-curly-bracket[137,138] whitespace[138,139] end=139
```

## parses: tree

```
Stylesheet[0,139]
  rules[0]: QualifiedRule[0,58] block[7,58]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Whitespace[6,7] value="\n"
    declarations[0]: Declaration[8,29] name="display" name[8,15] value[17,29]
      value: Ident[17,29] value="inline-block"
    declarations[1]: Declaration[45,56] name="float" name[45,50] value[52,56]
      value: Ident[52,56] value="left"
  rules[1]: QualifiedRule[60,138] block[64,138]
    prelude[0]: Hash[60,63] value="id" id name[61,63]
    prelude[1]: Whitespace[63,64] value=" "
    declarations[0]: Declaration[68,83] name="font-size" name[68,77] value[79,83]
      value: Dimension[79,83] name="px" value=12 integer name[81,83] value[79,81]
    declarations[1]: Declaration[104,115] name="color" name[104,109] value[111,115]
      value: Ident[111,115] value="pink"
    declarations[2]: Declaration[119,135] name="background" name[119,129] value[131,135]
      value: Hash[131,135] value="fff" id name[132,135]
```

## prints {"mode":"beautify"}: code

```
.class {
  display: inline-block;
  /* comment */
  float: left;
}

#id {
  font-size: 12px;

  /* colors */

  color: pink;
  background: #fff;
}

```

## prints {"mode":"minify"}: code

```
.class{float:left;display:inline-block}#id{color:pink;background:#fff;font-size:12px}
```

## prints {"mode":"copy"}: code

```
.class
{display: inline-block;
/* comment */
float: left;}

#id {
  font-size: 12px;

  /* colors */

  color: pink;
  background: #fff;
}

```
