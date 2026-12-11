## tokenizes: tokens

```
length 1764062, sha256 e4e299d618364f7f
open[0,6|1,5] open[6,11|7,10] text[11,12] comment[12,19|16,16|12,16]<!-- text[19,20] comment[20,27|24,24|20,24]<!-- text[27,28] comment[28,35|32,32|28,32]<!-- text[35,36] comment[36,43|40,40|36,40]<!-
…
200003|200000,200000|199996,200000]<!-- text[200003,200004] comment[200004,200011|200008,200008|200004,200008]<!-- text[200011,200012] close[200012,200019|200014,200018] text[200019,200020] end=200020
```

## parses: tree

```
length 2708739, sha256 b376895dad6437fb
Document[0,200020]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,6] name="form" name[1,5] c
…
9997]: Comment[199996,200003]
          childNodes[49998]: Text[200003,200004] value="a"
          childNodes[49999]: Comment[200004,200011]
          childNodes[50000]: Text[200011,200020] value="bc"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[200012,200019]:end-tag-too-early-ignored warning[200020,200020]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
length 200026, sha256 248054b64ca71130
<form><div>a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!--
…
>a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->bc</div></form>
```

## prints {"mode":"minify"}: code

```
length 25026, sha256 8296162e1da1701b
<form><div>aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
…
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabc</div></form>
```

## prints {"visit":{"fixture":"walk"}}: visits

```
+html
+head
-head
+body
+form
+div
-div
-form
-body
-html
```

## prints {"mode":"copy"}: code

```
length 200020, sha256 59e891c210d19fd9
<form><div>a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!--
…
<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->a<!---->b</form>c
```
