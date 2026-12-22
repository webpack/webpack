## tokenizes: tokens

```
enter:paragraph[0,38] enter:chunk-text[0,37] enter:data[0,4] exit:data[0,4] enter:data[4,8] exit:data[4,8] enter:data[8,12] exit:data[8,12] enter:data[12,16] exit:data[12,16] enter:data[16,20] exit:data[16,20] enter:data[20,24] exit:data[20,24] enter:data[24,28] exit:data[24,28] enter:data[28,32] exit:data[28,32] enter:data[32,37] exit:data[32,37] exit:chunk-text[0,37] exit:paragraph[0,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,120] enter:chunk-text[39,119] enter:data[39,48] exit:data[39,48] enter:data[48,57] exit:data[48,57] enter:data[57,66] exit:data[57,66] enter:data[66,75] exit:data[66,75] enter:data[75,84] exit:data[75,84] enter:data[84,93] exit:data[84,93] enter:data[93,102] exit:data[93,102] enter:data[102,111] exit:data[102,111] enter:data[111,119] exit:data[111,119] exit:chunk-text[39,119] exit:paragraph[39,120] end=120
```

## parses: tree

```
Root[0,120]
  children[0]: Paragraph[0,38]
    children[0]: LinkReference[0,8] name="^2" value="^2"
      children: Text[1,3] value="^1"
    children[1]: LinkReference[8,16] name="^4" value="^4"
      children: Text[9,11] value="^3"
    children[2]: LinkReference[16,24] name="^6" value="^6"
      children: Text[17,19] value="^5"
    children[3]: LinkReference[24,32] name="^8" value="^8"
      children: Text[25,27] value="^7"
    children[4]: LinkReference[32,36] name="^9" value="^9"
      children: Text[33,35] value="^9"
    children[5]: Text[36,37] value="."
  children[1]: Definition[39,48] name="^1" value="^1" url[45,47]
  children[2]: Definition[48,57] name="^2" value="^2" url[54,56]
  children[3]: Definition[57,66] name="^3" value="^3" url[63,65]
  children[4]: Definition[66,75] name="^4" value="^4" url[72,74]
  children[5]: Definition[75,84] name="^5" value="^5" url[81,83]
  children[6]: Definition[84,93] name="^6" value="^6" url[90,92]
  children[7]: Definition[93,102] name="^7" value="^7" url[99,101]
  children[8]: Definition[102,111] name="^8" value="^8" url[108,110]
  children[9]: Definition[111,120] name="^9" value="^9" url[117,119]
```

## prints {"mode":"beautify"}: code

```
[^1][^2][^3][^4][^5][^6][^7][^8][^9].

[^1]: A.

[^2]: B.

[^3]: C.

[^4]: D.

[^5]: E.

[^6]: F.

[^7]: G.

[^8]: H.

[^9]: I.
```

## prints {"mode":"copy"}: code

```
[^1][^2][^3][^4][^5][^6][^7][^8][^9].

[^1]: A.
[^2]: B.
[^3]: C.
[^4]: D.
[^5]: E.
[^6]: F.
[^7]: G.
[^8]: H.
[^9]: I.

```
