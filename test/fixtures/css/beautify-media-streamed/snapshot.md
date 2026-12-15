## prints {"mode":"beautify"}: code

```
length 110505, sha256 4d70c9dc6bbb0f0b
@media print {
  @media screen and (min-width: 768px), print and (orientation: landscape) {
    a {
      color: red;
    }
  }
  @media only screen and (min-width: 1000px) and (max-width: 1500px) and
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
length 54252, sha256 ea866cab8d865a41
@media print{@media screen and (width>=768px),print and (orientation:landscape){a{color:red}}@media only screen and (1000px<=width<=1500px) and (orientation:landscape),print and (color),(prefers-reduc
…
85}.n3986{x:3986}.n3987{x:3987}.n3988{x:3988}.n3989{x:3989}.n3990{x:3990}.n3991{x:3991}.n3992{x:3992}.n3993{x:3993}.n3994{x:3994}.n3995{x:3995}.n3996{x:3996}.n3997{x:3997}.n3998{x:3998}.n3999{x:3999}}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
length 142641, sha256 9563ca51fd21c2cf
@media print {
    @media screen and (min-width: 768px),
        print and (orientation: landscape) {
        a {
            color: red;
        }
    }
    @media only screen and (min-width: 1000px)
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
length 54391, sha256 80905fff6a3295d9
@media print{@media screen and (min-width:768px),print and (orientation:landscape) { a { color:red; } }
@media only screen and (min-width:1000px) and (max-width:1500px) and (orientation:landscape), pr
…
85}.n3986{x:3986}.n3987{x:3987}.n3988{x:3988}.n3989{x:3989}.n3990{x:3990}.n3991{x:3991}.n3992{x:3992}.n3993{x:3993}.n3994{x:3994}.n3995{x:3995}.n3996{x:3996}.n3997{x:3997}.n3998{x:3998}.n3999{x:3999}}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
length 110529, sha256 efa577ceb45d0ec5
@media print {
  @media screen and (min-width: 768px),
    print and (orientation: landscape) {
    a {
      color: red;
    }
  }
  @media only screen and (min-width: 1000px) and (max-width: 1500px)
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

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
length 110501, sha256 56f44b12a28a6503
@media print {
  @media screen and (min-width: 768px), print and (orientation: landscape) {
    a {
      color: red;
    }
  }
  @media only screen and (min-width: 1000px) and (max-width: 1500px) and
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

## tokenizes: tokens

```
length 664737, sha256 77f0b1c528a5151a
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] at-keyword[13,19|14,19] whitespace[19,20] ident[20,26] whitespace[26,27] ident[27,30] whitespace[30,31] left-parenthesis[31,32
…
6,54377] ident[54377,54382] left-curly-bracket[54382,54383] ident[54383,54384] colon[54384,54385] number[54385,54389]integer right-curly-bracket[54389,54390] right-curly-bracket[54390,54391] end=54391
```

## parses: tree

```
length 1289918, sha256 2e6aaabcd538f21d
Stylesheet[0,54391]
  rules: AtRule[0,54391] name="media" name[1,6] block[12,54391]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: AtRule[13,103] nam
…
1]: Ident[54377,54382] value="n3999"
      declarations: Declaration[54383,54389] name="x" name[54383,54384] value[54385,54389]
        value: Number[54385,54389] value=3999 integer value[54385,54389]
```
