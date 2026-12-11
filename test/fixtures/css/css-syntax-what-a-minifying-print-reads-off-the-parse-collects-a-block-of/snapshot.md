## tokenizes: tokens

```
length 1443295, sha256 247a2de863442b78
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] ident[17,29] colon[29,30] dimension[30,33|30,31|31,33]integer semicolon[33,34] ident[34
…
er semicolon[197985,197986] ident[197986,197997] colon[197997,197998] dimension[197998,198001|197998,197999|197999,198001]integer semicolon[198001,198002] right-curly-bracket[198002,198003] end=198003
```

## parses: tree

```
length 2518203, sha256 82c1efeee36acf44
Stylesheet[0,198003]
  rules: QualifiedRule[0,198003] block[1,198003]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Di
…
[11999]: Declaration[197986,198001] name="margin-left" name[197986,197997] value[197998,198001]
      value: Dimension[197998,198001] name="px" value=4 integer name[197999,198001] value[197998,197999]
```

## prints {"mode":"beautify"}: code

```
length 246005, sha256 c3f4a0f0dc9ff00c
a {
  margin-top: 1px;
  margin-right: 2px;
  margin-bottom: 3px;
  margin-left: 4px;
  margin-top: 1px;
  margin-right: 2px;
  margin-bottom: 3px;
  margin-left: 4px;
  margin-top: 1px;
  margin-righ
…
n-bottom: 3px;
  margin-left: 4px;
  margin-top: 1px;
  margin-right: 2px;
  margin-bottom: 3px;
  margin-left: 4px;
  margin-top: 1px;
  margin-right: 2px;
  margin-bottom: 3px;
  margin-left: 4px;
}
```

## prints {"mode":"minify"}: code

```
a{margin:1px 2px 3px 4px}
```

## prints {"mode":"copy"}: code

```
length 198003, sha256 b442dae76ad69de2
a{margin-top:1px;margin-right:2px;margin-bottom:3px;margin-left:4px;margin-top:1px;margin-right:2px;margin-bottom:3px;margin-left:4px;margin-top:1px;margin-right:2px;margin-bottom:3px;margin-left:4px;
…
;margin-top:1px;margin-right:2px;margin-bottom:3px;margin-left:4px;margin-top:1px;margin-right:2px;margin-bottom:3px;margin-left:4px;margin-top:1px;margin-right:2px;margin-bottom:3px;margin-left:4px;}
```
