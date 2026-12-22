## tokenizes: tokens

```
enter:paragraph[0,145] enter:chunk-text[0,144] enter:data[0,12] exit:data[0,12] enter:data[12,32] exit:data[12,32] enter:data[32,54] exit:data[32,54] enter:data[54,77] exit:data[54,77] enter:data[77,100] exit:data[77,100] enter:data[100,123] exit:data[100,123] enter:data[123,144] exit:data[123,144] exit:chunk-text[0,144] exit:paragraph[0,145] enter:line-ending-blank[145,146] exit:line-ending-blank[145,146] enter:paragraph[146,195] enter:chunk-text[146,194] enter:data[146,152] exit:data[146,152] enter:data[152,162] exit:data[152,162] enter:data[162,173] exit:data[162,173] enter:data[173,184] exit:data[173,184] enter:data[184,194] exit:data[184,194] exit:chunk-text[146,194] exit:paragraph[146,195] end=195
```

## parses: tree

```
Root[0,195]
  children[0]: Definition[0,12] name="foo" value="foo" url[7,11]
  children[1]: Definition[12,32] name="qnptgbh" value="qnptgbh" url[23,31]
  children[2]: Definition[32,54] name="abgbrwcv" value="abgbrwcv" url[44,53]
  children[3]: Definition[54,77] name="abgbrwcv" value="abgbrwcv" url[66,76]
  children[4]: Definition[77,100] name="abgbrwcv" value="abgbrwcv" url[89,99]
  children[5]: Definition[100,123] name="abgbrwcv" value="abgbrwcv" url[112,122]
  children[6]: Definition[123,145] name="alqadfgn" value="alqadfgn" url[135,144]
  children[7]: Paragraph[146,195]
    children[0]: LinkReference[146,151] name="foo" value="foo"
      children: Text[147,150] value="foo"
    children[1]: Text[151,152] value="\n"
    children[2]: LinkReference[152,161] name="qnptgbh" value="qnptgbh"
      children: Text[153,160] value="qnptgbh"
    children[3]: Text[161,162] value="\n"
    children[4]: LinkReference[162,172] name="abgbrwcv" value="abgbrwcv"
      children: Text[163,171] value="abgbrwcv"
    children[5]: Text[172,173] value="\n"
    children[6]: LinkReference[173,183] name="alqadfgn" value="alqadfgn"
      children: Text[174,182] value="alqadfgn"
    children[7]: Text[183,184] value="\n"
    children[8]: Text[184,194] value="[axgydtdu]"
```

## prints {"mode":"beautify"}: code

```
[foo]: /foo

[qnptgbh]: /qnptgbh

[abgbrwcv]: /abgbrwcv

[abgbrwcv]: /abgbrwcv2

[abgbrwcv]: /abgbrwcv3

[abgbrwcv]: /abgbrwcv4

[alqadfgn]: /alqadfgn

[foo]
[qnptgbh]
[abgbrwcv]
[alqadfgn]
[axgydtdu]
```

## prints {"mode":"copy"}: code

```
[foo]: /foo
[qnptgbh]: /qnptgbh
[abgbrwcv]: /abgbrwcv
[abgbrwcv]: /abgbrwcv2
[abgbrwcv]: /abgbrwcv3
[abgbrwcv]: /abgbrwcv4
[alqadfgn]: /alqadfgn

[foo]
[qnptgbh]
[abgbrwcv]
[alqadfgn]
[axgydtdu]

```
