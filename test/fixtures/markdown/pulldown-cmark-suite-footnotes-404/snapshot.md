## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:data[0,3] exit:data[0,3] enter:data[3,14] exit:data[3,14] enter:data[14,19] exit:data[14,19] exit:chunk-text[0,19] exit:paragraph[0,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,52] enter:chunk-text[21,51] enter:data[21,24] exit:data[21,24] enter:data[24,35] exit:data[24,35] enter:data[35,46] exit:data[35,46] enter:data[46,51] exit:data[46,51] exit:chunk-text[21,51] exit:paragraph[21,52] enter:line-ending-blank[52,53] exit:line-ending-blank[52,53] enter:paragraph[53,75] enter:chunk-text[53,74] enter:data[53,56] exit:data[53,56] enter:data[56,67] exit:data[56,67] enter:data[67,69] exit:data[67,69] enter:data[69,74] exit:data[69,74] exit:chunk-text[53,74] exit:paragraph[53,75] enter:line-ending-blank[75,76] exit:line-ending-blank[75,76] enter:paragraph[76,97] enter:chunk-text[76,96] enter:data[76,79] exit:data[76,79] enter:data[79,91] exit:data[79,91] enter:data[91,96] exit:data[91,96] exit:chunk-text[76,96] exit:paragraph[76,97] enter:line-ending-blank[97,98] exit:line-ending-blank[97,98] enter:paragraph[98,118] enter:chunk-text[98,117] enter:data[98,101] exit:data[98,101] enter:data[101,111] exit:data[101,111] enter:data[111,117] exit:data[111,117] exit:chunk-text[98,117] exit:paragraph[98,118] enter:line-ending-blank[118,119] exit:line-ending-blank[118,119] enter:paragraph[119,239] enter:chunk-text[119,238] enter:data[119,238] exit:data[119,238] exit:chunk-text[119,238] exit:paragraph[119,239] enter:line-ending-blank[239,240] exit:line-ending-blank[239,240] enter:paragraph[240,363] enter:chunk-text[240,362] enter:data[240,362] exit:data[240,362] exit:chunk-text[240,362] exit:paragraph[240,363] enter:line-ending-blank[363,364] exit:line-ending-blank[363,364] enter:line-ending-blank[364,365] exit:line-ending-blank[364,365] enter:paragraph[365,385] enter:chunk-text[365,384] enter:data[365,368] exit:data[365,368] enter:data[368,378] exit:data[368,378] enter:data[378,384] exit:data[378,384] exit:chunk-text[365,384] exit:paragraph[365,385] enter:line-ending-blank[385,386] exit:line-ending-blank[385,386] enter:paragraph[386,510] enter:chunk-text[386,509] enter:data[386,396] exit:data[386,396] enter:data[396,509] exit:data[396,509] exit:chunk-text[386,509] exit:paragraph[386,510] end=510
```

## parses: tree

```
Root[0,510]
  children[0]: Paragraph[0,20]
    children: Text[0,19] value="My [cmark-gfm][^c]."
  children[1]: Paragraph[21,52]
    children[0]: Text[21,24] value="My "
    children[1]: LinkReference[24,46] name="cmark-gfm" value="cmark-gfm"
      children: Text[25,34] value="cmark-gfm"
    children[2]: Text[46,51] value="[^c]."
  children[2]: Paragraph[53,75]
    children[0]: Text[53,56] value="My "
    children[1]: LinkReference[56,69] name="cmark-gfm" value="cmark-gfm"
      children: Text[57,66] value="cmark-gfm"
    children[2]: Text[69,74] value="[^c]."
  children[3]: Paragraph[76,97]
    children[0]: Text[76,79] value="My "
    children[1]: LinkReference[79,90] name="cmark-gfm" value="cmark-gfm"
      children: Text[80,89] value="cmark-gfm"
    children[2]: Text[90,96] value=" [^c]."
  children[4]: Paragraph[98,118]
    children: Text[98,117] value="My [cmark-gfm[^c]]."
  children[5]: Definition[119,239] name="cmark-gfm" value="cmark-gfm" url[132,238]
  children[6]: Paragraph[240,363]
    children[0]: Text[240,311] value="[^c]: cmark-gfm is under the MIT license, so incorporating parts of its"
    children[1]: Text[311,312] value="\n"
    children[2]: Text[316,362] value="test suite into pulldown-cmark should be fine."
  children[7]: Paragraph[365,385]
    children: Text[365,384] value="My [otherlink[^c]]."
  children[8]: Paragraph[386,510]
    children: Text[386,509] value="[otherlink[^c]]: https://github.com/github/cmark-gfm/blob/1e230827a584ebc9938c3eadc5059c55ef3c9abf/test/extensions.txt#L702"
```

## prints {"mode":"beautify"}: code

```
My [cmark-gfm][^c].

My [cmark-gfm][cmark-gfm][^c].

My [cmark-gfm][][^c].

My [cmark-gfm] [^c].

My [cmark-gfm[^c]].

[cmark-gfm]: https://github.com/github/cmark-gfm/blob/1e230827a584ebc9938c3eadc5059c55ef3c9abf/test/extensions.txt#L702

[^c]: cmark-gfm is under the MIT license, so incorporating parts of its
test suite into pulldown-cmark should be fine.

My [otherlink[^c]].

[otherlink[^c]]: https://github.com/github/cmark-gfm/blob/1e230827a584ebc9938c3eadc5059c55ef3c9abf/test/extensions.txt#L702
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
My [cmark-gfm][^c].

My [cmark-gfm][cmark-gfm][^c].

My [cmark-gfm][][^c].

My [cmark-gfm] [^c].

My [cmark-gfm[^c]].

[cmark-gfm]: https://github.com/github/cmark-gfm/blob/1e230827a584ebc9938c3eadc5059c55ef3c9abf/test/extensions.txt#L702

[^c]: cmark-gfm is under the MIT license, so incorporating parts of its
    test suite into pulldown-cmark should be fine.

My [otherlink[^c]].

[otherlink[^c]]: https://github.com/github/cmark-gfm/blob/1e230827a584ebc9938c3eadc5059c55ef3c9abf/test/extensions.txt#L702
```

## prints {"mode":"copy"}: code

```
My [cmark-gfm][^c].

My [cmark-gfm][cmark-gfm][^c].

My [cmark-gfm][][^c].

My [cmark-gfm] [^c].

My [cmark-gfm[^c]].

[cmark-gfm]: https://github.com/github/cmark-gfm/blob/1e230827a584ebc9938c3eadc5059c55ef3c9abf/test/extensions.txt#L702

[^c]: cmark-gfm is under the MIT license, so incorporating parts of its
    test suite into pulldown-cmark should be fine.


My [otherlink[^c]].

[otherlink[^c]]: https://github.com/github/cmark-gfm/blob/1e230827a584ebc9938c3eadc5059c55ef3c9abf/test/extensions.txt#L702

```
