## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,7] ident[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,13] ident[13,18] colon[18,19] whitespace[19,20] ident[20,25] semicolon[25,26] whitespace[26,30] delim[30,31] colon[31,32] ident[32,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,43] ident[43,59] colon[59,60] whitespace[60,61] hash[61,65|62,65]# semicolon[65,66] whitespace[66,69] right-curly-bracket[69,70] whitespace[70,72] right-curly-bracket[72,73] whitespace[73,74] right-curly-bracket[74,75] whitespace[75,77] ident[77,82] whitespace[82,83] left-curly-bracket[83,84] whitespace[84,86] ident[86,87] whitespace[87,88] left-curly-bracket[88,89] whitespace[89,92] ident[92,97] colon[97,98] whitespace[98,99] ident[99,103] semicolon[103,104] whitespace[104,108] delim[108,109] colon[109,110] ident[110,115] whitespace[115,116] left-curly-bracket[116,117] whitespace[117,121] ident[121,136] colon[136,137] whitespace[137,138] ident[138,147] semicolon[147,148] whitespace[148,151] right-curly-bracket[151,152] whitespace[152,154] right-curly-bracket[154,155] whitespace[155,156] right-curly-bracket[156,157] end=157
```

## parses: tree

```
Stylesheet[0,157]
  rules[0]: QualifiedRule[0,75] block[4,75]
    prelude[0]: Ident[0,3] value="nav"
    prelude[1]: Whitespace[3,4] value=" "
    rules: QualifiedRule[7,73] block[9,73]
      prelude[0]: Ident[7,8] value="a"
      prelude[1]: Whitespace[8,9] value=" "
      declarations: Declaration[13,25] name="color" name[13,18] value[20,25]
        value: Ident[20,25] value="green"
      rules: QualifiedRule[30,70] block[38,70]
        prelude[0]: Delim[30,31] value="&"
        prelude[1]: Colon[31,32] value=":"
        prelude[2]: Ident[32,37] value="hover"
        prelude[3]: Whitespace[37,38] value=" "
        declarations: Declaration[43,65] name="background-color" name[43,59] value[61,65]
          value: Hash[61,65] value="ccc" id name[62,65]
  rules[1]: QualifiedRule[77,157] block[83,157]
    prelude[0]: Ident[77,82] value="aside"
    prelude[1]: Whitespace[82,83] value=" "
    rules: QualifiedRule[86,155] block[88,155]
      prelude[0]: Ident[86,87] value="a"
      prelude[1]: Whitespace[87,88] value=" "
      declarations: Declaration[92,103] name="color" name[92,97] value[99,103]
        value: Ident[99,103] value="blue"
      rules: QualifiedRule[108,152] block[116,152]
        prelude[0]: Delim[108,109] value="&"
        prelude[1]: Colon[109,110] value=":"
        prelude[2]: Ident[110,115] value="hover"
        prelude[3]: Whitespace[115,116] value=" "
        declarations: Declaration[121,147] name="text-decoration" name[121,136] value[138,147]
          value: Ident[138,147] value="underline"
```

## prints {"mode":"beautify"}: code

```
nav {
  a {
    color: green;

    &:hover {
      background-color: #ccc;
    }
  }
}

aside {
  a {
    color: blue;

    &:hover {
      text-decoration: underline;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
nav{a{color:green;&:hover{background-color:#ccc}}}aside{a{color:blue;&:hover{text-decoration:underline}}}
```

## prints {"mode":"copy"}: code

```
nav {
	a {
		color: green;

		&:hover {
			background-color: #ccc;
		}
	}
}

aside {
	a {
		color: blue;

		&:hover {
			text-decoration: underline;
		}
	}
}
```
