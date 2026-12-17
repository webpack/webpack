## tokenizes: tokens

```
comment[0,3200007|4,3200004|0,4]<!-- open[3200007,3200010|3200008,3200009] text[3200010,3200011] close[3200011,3200015|3200013,3200014] end=3200015
```

## parses: tree

```
length 3200395, sha256 069a3b94a227e60e
Document[0,3200015]
  childNodes[0]: Comment[0,3200007] value="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
…
      childNodes: Element[3200007,3200015] name="p" name[3200008,3200009] content[3200010,3200011] startTag[3200007,3200010] endTag[3200011,3200015]
        childNodes: Text[3200010,3200011] value="x"
```

## parses: errors

```
warning[3200007,3200010]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 3200019, sha256 180b3ac7e2195a22
<!--xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
…
xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx--><p
  >x</p
>
```

## prints {"mode":"minify"}: code

```
<p>x
```

## prints {"mode":"copy"}: code

```
length 3200015, sha256 c4809ff53777a9bd
<!--xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
…
xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx--><p>x</p>
```
