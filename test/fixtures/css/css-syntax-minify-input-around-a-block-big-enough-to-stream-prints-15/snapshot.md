## tokenizes: tokens

```
length 522786, sha256 8bddf5639c9c3a42
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] ident[20,
…
ident[59611,59617] colon[59617,59618] dimension[59618,59624|59618,59622|59622,59624]integer right-curly-bracket[59624,59625] right-curly-bracket[59625,59626] right-curly-bracket[59626,59627] end=59627
```

## parses: tree

```
length 1046651, sha256 344b57b315071b5d
Stylesheet[0,59627]
  rules: AtRule[0,59627] name="media" name[1,6] block[12,59627]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,5962
…
  declarations[1]: Declaration[59611,59624] name="margin" name[59611,59617] value[59618,59624]
          value: Dimension[59618,59624] name="px" value=1700 integer name[59622,59624] value[59618,59622]
```

## parses: errors

```
warning[42,43]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
length 107308, sha256 60aee930f1d352e9
@media print {
  .p {
    a {
      b: c;
    }
    @scope (.x) {
       {
        y/**/;
      }
    }
    a {
      b: c;
    }
    .c0>d0 {
      color: red;
      margin: 1px;
    }
    .c1>d1 {
 
…
    .c1697>d1697 {
      color: red;
      margin: 1698px;
    }
    .c1698>d1698 {
      color: red;
      margin: 1699px;
    }
    .c1699>d1699 {
      color: red;
      margin: 1700px;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 59616, sha256 eb4522f88c68e998
@media print{.p{@scope(.x){{y/**/}}a{b:c}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;ma
…
argin:1695px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}}}
```

## prints {"mode":"copy"}: code

```
length 59627, sha256 03ff0c261973b4ae
@media print{.p{a{b:c}@scope (.x){ {
y/**/;
}}a{b:c}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{c
…
argin:1695px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}}}
```
