## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,15|9,15]# right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="color" name[2,7] value[8,15]
      value: Hash[8,15] value="ffffff" id name[9,15]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #ffffff;
}

```

## prints {"mode":"minify"}: code

```
a{color:#fff}
```

## prints {"mode":"copy"}: code

```
a{color:#ffffff}
```

## prints {"mode":"minify","visit":{"fixture":"replaceFortyTimes"}}: code

```
a{color:red}
```

## prints {"mode":"minify","visit":{"fixture":"replaceFortyTimes"}}: visits

```
1 #ffffff
2 #ff0000
3 #ff0000
4 #ff0000
5 #ff0000
6 #ff0000
7 #ff0000
8 #ff0000
9 #ff0000
10 #ff0000
11 #ff0000
12 #ff0000
13 #ff0000
14 #ff0000
15 #ff0000
16 #ff0000
17 #ff0000
18 #ff0000
19 #ff0000
20 #ff0000
21 #ff0000
22 #ff0000
23 #ff0000
24 #ff0000
25 #ff0000
26 #ff0000
27 #ff0000
28 #ff0000
29 #ff0000
30 #ff0000
31 #ff0000
32 #ff0000
33 #ff0000
34 #ff0000
35 #ff0000
36 #ff0000
37 #ff0000
38 #ff0000
39 #ff0000
40 #ff0000
41 #ff0000
```
