## tokenizes: tokens

```
length 861, sha256 ef1e971f3fdddaa5
delim[0,1] ident[1,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] semicolon[17,18] whitespace[18,20] ident[20,26] colon[26,27] number[27,28]integer semicolon[28,29] whitespace[29,33]
…
ent[105,110] colon[110,111] ident[111,114] semicolon[114,115] whitespace[115,117] ident[117,123] colon[123,124] number[124,125]integer right-curly-bracket[125,126] right-curly-bracket[126,127] end=127
```

## parses: tree

```
length 1467, sha256 efba6ac411c3e74a
Stylesheet[0,127]
  rules: QualifiedRule[0,127] block[7,127]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,7] value="sample"
    declarations[0]: Declaration[8,17] name="color" name[8,1
…
[111,114]
        value: Ident[111,114] value="red"
      declarations[1]: Declaration[117,125] name="margin" name[117,123] value[124,125]
        value: Number[124,125] value=0 integer value[124,125]
```

## prints {"mode":"beautify"}: code

```
.sample {
  color: red;

  margin: 0;

  padding: 0;
  display: block;

  position: relative;

  .a {
    x: 1;
  }

  @media print {
    color: red;

    margin: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.sample{color:red;margin:0;padding:0;display:block;position:relative;.a{x:1}@media print{color:red;margin:0}}
```

## prints {"mode":"beautify","tabWidth":4,"source":"input.css"}: code

```
.sample {
    color: red;

    margin: 0;

    padding: 0;
    display: block;

    position: relative;

    .a {
        x: 1;
    }

    @media print {
        color: red;

        margin: 0;
    }
}

```

## prints {"mode":"copy"}: code

```
.sample{color:red;

margin:0;\r
\r
padding:0;\f\fdisplay:block;\r\rposition:relative;
 	
.a{x:1}

@media print{color:red;

margin:0}}
```

## prints {"mode":"beautify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","source":"red","do":"setValue","args":["rebeccapurple"]}]}}: code

```
.sample {
  color: rebeccapurple;

  margin: 0;

  padding: 0;
  display: block;

  position: relative;

  .a {
    x: 1;
  }

  @media print {
    color: rebeccapurple;

    margin: 0;
  }
}

```

## prints {"mode":"beautify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","source":"red","do":"setValue","args":["rebeccapurple"]}]}}: visits

```
Ident[1,7]
Ident[14,17] !setValue
Ident[53,58]
Ident[70,78]
Ident[84,85]
Ident[99,104]
Ident[111,114] !setValue
```
