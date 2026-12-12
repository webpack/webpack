## tokenizes: tokens

```
length 1402371, sha256 01a628bc0ad3311d
comment[0,4|2,2|0,2]/* whitespace[4,5] comment[5,9|7,7|5,7]/* whitespace[9,10] comment[10,14|12,12|10,12]/* whitespace[14,15] comment[15,19|17,17|15,17]/* whitespace[19,20] comment[20,24|22,22|20,22]/
…
99999|99997,99997|99995,99997]/* whitespace[99999,100000] left-curly-bracket[100000,100001] ident[100001,100006] colon[100006,100007] ident[100007,100010] right-curly-bracket[100010,100011] end=100011
```

## parses: tree

```
Stylesheet[4,100011]
  rules: QualifiedRule[100000,100011] block[100000,100011]
    declarations: Declaration[100001,100010] name="color" name[100001,100006] value[100007,100010]
      value: Ident[100007,100010] value="red"
```

## prints {"mode":"beautify"}: code

```
 {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
{color:red}
```

## prints {"mode":"copy"}: code

```
length 100011, sha256 aeaccea8bc61e3fa
/**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ 
…
**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ {color:red}
```
