## tokenizes: tokens

```
length 827072, sha256 e3da813ae7165355
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] whitespace[12,14] ident[14,20] colon[20,21] number[21,22]integer semicolon[22,23] whitespace[23,25] at-keyword[25,
…
er right-curly-bracket[67817,67818] right-curly-bracket[67818,67819] whitespace[67819,67821] ident[67821,67828] colon[67828,67829] number[67829,67830]integer right-curly-bracket[67830,67831] end=67831
```

## parses: tree

```
length 1655169, sha256 bc9f48a747b59bfe
Stylesheet[0,67831]
  rules: QualifiedRule[0,67831] block[1,67831]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] 
…
Ident[67805,67810] value="n4999"
        declarations: Declaration[67811,67817] name="x" name[67811,67812] value[67813,67817]
          value: Number[67813,67817] value=4999 integer value[67813,67817]
```

## prints {"mode":"beautify"}: code

```
length 167851, sha256 9c6ef7ad0c0f879d
a {
  color: red;

  margin: 0;

  @media print {
    .n0 {
      x: 0;
    }
    .n1 {
      x: 1;
    }
    .n2 {
      x: 2;
    }
    .n3 {
      x: 3;
    }
    .n4 {
      x: 4;
    }
    .n5 {

…
4;
    }
    .n4995 {
      x: 4995;
    }
    .n4996 {
      x: 4996;
    }
    .n4997 {
      x: 4997;
    }
    .n4998 {
      x: 4998;
    }
    .n4999 {
      x: 4999;
    }
  }

  padding: 0;
}

```

## prints {"mode":"minify"}: code

```
length 67825, sha256 bdb8cff018e59ba8
a{color:red;margin:0;@media print{.n0{x:0}.n1{x:1}.n2{x:2}.n3{x:3}.n4{x:4}.n5{x:5}.n6{x:6}.n7{x:7}.n8{x:8}.n9{x:9}.n10{x:10}.n11{x:11}.n12{x:12}.n13{x:13}.n14{x:14}.n15{x:15}.n16{x:16}.n17{x:17}.n18{x
…
x:4986}.n4987{x:4987}.n4988{x:4988}.n4989{x:4989}.n4990{x:4990}.n4991{x:4991}.n4992{x:4992}.n4993{x:4993}.n4994{x:4994}.n4995{x:4995}.n4996{x:4996}.n4997{x:4997}.n4998{x:4998}.n4999{x:4999}}padding:0}
```

## prints {"mode":"beautify","tabWidth":4,"source":"input.css"}: code

```
length 237861, sha256 edde1a38b58f6fe8
a {
    color: red;

    margin: 0;

    @media print {
        .n0 {
            x: 0;
        }
        .n1 {
            x: 1;
        }
        .n2 {
            x: 2;
        }
        .n3 {
    
…
            x: 4996;
        }
        .n4997 {
            x: 4997;
        }
        .n4998 {
            x: 4998;
        }
        .n4999 {
            x: 4999;
        }
    }

    padding: 0;
}

```

## prints {"mode":"copy"}: code

```
length 67831, sha256 b6b5ef58d78e1092
a{color:red;

margin:0;

@media print{.n0{x:0}.n1{x:1}.n2{x:2}.n3{x:3}.n4{x:4}.n5{x:5}.n6{x:6}.n7{x:7}.n8{x:8}.n9{x:9}.n10{x:10}.n11{x:11}.n12{x:12}.n13{x:13}.n14{x:14}.n15{x:15}.n16{x:16}.n17{x:17}.n
…
4986}.n4987{x:4987}.n4988{x:4988}.n4989{x:4989}.n4990{x:4990}.n4991{x:4991}.n4992{x:4992}.n4993{x:4993}.n4994{x:4994}.n4995{x:4995}.n4996{x:4996}.n4997{x:4997}.n4998{x:4998}.n4999{x:4999}}

padding:0}
```

## prints {"mode":"beautify","tabWidth":4}: code

```
length 237861, sha256 edde1a38b58f6fe8
a {
    color: red;

    margin: 0;

    @media print {
        .n0 {
            x: 0;
        }
        .n1 {
            x: 1;
        }
        .n2 {
            x: 2;
        }
        .n3 {
    
…
            x: 4996;
        }
        .n4997 {
            x: 4997;
        }
        .n4998 {
            x: 4998;
        }
        .n4999 {
            x: 4999;
        }
    }

    padding: 0;
}

```
