## tokenizes: tokens

```
length 1580, sha256 564ce0f63ddc3013
enter:setext-heading[0,4] enter:chunk-text[0,1] enter:data[0,1] exit:data[0,1] exit:chunk-text[0,1] enter:setext-heading-line[2,4] exit:setext-heading-line[2,4] exit:setext-heading[0,4] enter:setext-h
…
text-heading[28,32] enter:chunk-text[28,29] enter:data[28,29] exit:data[28,29] exit:chunk-text[28,29] enter:setext-heading-line[30,32] exit:setext-heading-line[30,32] exit:setext-heading[28,32] end=32
```

## parses: tree

```
length 647, sha256 834b20cc42b31313
Root[0,32]
  children[0]: Heading[0,4] value=1 setext
    children: Text[0,1] value="a"
  children[1]: Heading[4,8] value=1 setext
    children: Text[4,5] value="a"
  children[2]: Heading[8,12] value=
…
xt
    children: Text[20,21] value="a"
  children[6]: Heading[24,28] value=1 setext
    children: Text[24,25] value="a"
  children[7]: Heading[28,32] value=1 setext
    children: Text[28,29] value="a"
```

## prints {"mode":"beautify"}: code

```
a
===

a
===

a
===

a
===

a
===

a
===

a
===

a
===
```

## prints {"mode":"copy"}: code

```
a
=
a
=
a
=
a
=
a
=
a
=
a
=
a
=

```
