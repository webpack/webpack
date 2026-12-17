## tokenizes: tokens

```
length 31838, sha256 38e9ff8e0e3ffd6a
open[0,6|1,5] open[6,11|7,10] close[11,17|13,16] open[17,23|18,22] close[23,30|25,29] open[30,37|31,36] close[37,45|39,44] open[45,53|46,52] close[53,62|55,61] open[62,71|63,70] close[71,81|73,80] ope
…
1|264178,264690] close[264691,265206|264693,265205] open[265206,265721|265207,265720] close[265721,266237|265723,266236] open[266237,266753|266238,266752] close[266753,267270|266755,267269] end=267270
```

## parses: tree

```
length 201255, sha256 7cda76a63e33b0c1
Document[0,267270]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,267270] name="body" name[1,5] content[6,267270] startTag[0,6]
      c
…
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" name[266238,266752] content[266753,266753] startTag[266237,266753] endTag[266753,267270]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 268814, sha256 15700dafd39c453a
<body
  ><x-a></x-a
  ><x-aa></x-aa
  ><x-aaa></x-aaa
  ><x-aaaa></x-aaaa
  ><x-aaaaa></x-aaaaa
  ><x-aaaaaa></x-aaaaaa
  ><x-aaaaaaa></x-aaaaaaa
  ><x-aaaaaaaa></x-aaaaaaaa
  ><x-aaaaaaaaa></x-aaaaaa
…
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa></body
>
```

## prints {"mode":"copy"}: code

```
length 267270, sha256 5bf45744ded5a40d
<body><x-a></x-a><x-aa></x-aa><x-aaa></x-aaa><x-aaaa></x-aaaa><x-aaaaa></x-aaaaa><x-aaaaaa></x-aaaaaa><x-aaaaaaa></x-aaaaaaa><x-aaaaaaaa></x-aaaaaaaa><x-aaaaaaaaa></x-aaaaaaaaa><x-aaaaaaaaaa></x-aaaaa
…
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa>
```

## prints {"mode":"minify"}: code

```
length 267277, sha256 a0b71bc5ba0dbe1a
<body><x-a></x-a><x-aa></x-aa><x-aaa></x-aaa><x-aaaa></x-aaaa><x-aaaaa></x-aaaaa><x-aaaaaa></x-aaaaaa><x-aaaaaaa></x-aaaaaaa><x-aaaaaaaa></x-aaaaaaaa><x-aaaaaaaaa></x-aaaaaaaaa><x-aaaaaaaaaa></x-aaaaa
…
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa></body>
```
