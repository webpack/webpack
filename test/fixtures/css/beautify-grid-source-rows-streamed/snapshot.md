## tokenizes: tokens

```
length 662504, sha256 e2969778dc31222c
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,34] colon[34,35] string[35,50|36,49] whitespace[50,51] string[51,67|52,66] whi
…
8,54179] ident[54179,54184] left-curly-bracket[54184,54185] ident[54185,54186] colon[54186,54187] number[54187,54191]integer right-curly-bracket[54191,54192] right-curly-bracket[54192,54193] end=54193
```

## parses: tree

```
length 1286461, sha256 e8dd9b94cef99edf
Stylesheet[0,54193]
  rules: AtRule[0,54193] name="media" name[1,6] block[12,54193]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,4
…
1]: Ident[54179,54184] value="n3999"
      declarations: Declaration[54185,54191] name="x" name[54185,54186] value[54187,54191]
        value: Number[54187,54191] value=3999 integer value[54187,54191]
```

## prints {"mode":"beautify"}: code

```
length 110321, sha256 71965b470bc3691a
@media print {
  a {
    grid-template-areas:
      "header header"
      "main   sidebar"
      "footer footer";
    grid-template-columns:
      [full-start] minmax(1em, 1fr)
      [main-start] 500p
…
}
  .n3993 {
    x: 3993;
  }
  .n3994 {
    x: 3994;
  }
  .n3995 {
    x: 3995;
  }
  .n3996 {
    x: 3996;
  }
  .n3997 {
    x: 3997;
  }
  .n3998 {
    x: 3998;
  }
  .n3999 {
    x: 3999;
  }
}

```

## prints {"mode":"minify"}: code

```
length 54163, sha256 e1bdb7f54f35be4a
@media print{a{grid-template-areas:"header header""main sidebar""footer footer";grid-template-columns:[full-start]minmax(1em,1fr)[main-start]500px[full-end];grid-template:"a a"10px"b b"20px/minmax(1em
…
85}.n3986{x:3986}.n3987{x:3987}.n3988{x:3988}.n3989{x:3989}.n3990{x:3990}.n3991{x:3991}.n3992{x:3992}.n3993{x:3993}.n3994{x:3994}.n3995{x:3995}.n3996{x:3996}.n3997{x:3997}.n3998{x:3998}.n3999{x:3999}}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
length 142431, sha256 42b5f684dfcdd140
@media print {
    a {
        grid-template-areas:
            "header header"
            "main   sidebar"
            "footer footer";
        grid-template-columns:
            [full-start] minmax
…
   x: 3994;
    }
    .n3995 {
        x: 3995;
    }
    .n3996 {
        x: 3996;
    }
    .n3997 {
        x: 3997;
    }
    .n3998 {
        x: 3998;
    }
    .n3999 {
        x: 3999;
    }
}

```

## prints {"mode":"copy"}: code

```
length 54216, sha256 80d64e9c2f1f18c8
"@media print{a{grid-template-areas:\"header header\"\n\"main   sidebar\"\n\"footer footer\";grid-template-columns:[full-start] minmax(1em, 1fr)\r\n[main-start] 500px\r\n[full-end];grid-template:\"a a
…
5}.n3986{x:3986}.n3987{x:3987}.n3988{x:3988}.n3989{x:3989}.n3990{x:3990}.n3991{x:3991}.n3992{x:3992}.n3993{x:3993}.n3994{x:3994}.n3995{x:3995}.n3996{x:3996}.n3997{x:3997}.n3998{x:3998}.n3999{x:3999}}"
```
