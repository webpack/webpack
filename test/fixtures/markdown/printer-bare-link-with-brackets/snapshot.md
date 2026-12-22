## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,16] exit:data[0,16] exit:chunk-text[0,16] exit:paragraph[0,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,36] enter:chunk-text[18,35] enter:data[18,35] exit:data[18,35] exit:chunk-text[18,35] exit:paragraph[18,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:paragraph[37,58] enter:chunk-text[37,57] enter:data[37,57] exit:data[37,57] exit:chunk-text[37,57] exit:paragraph[37,58] enter:line-ending-blank[58,59] exit:line-ending-blank[58,59] enter:paragraph[59,68] enter:chunk-text[59,67] enter:data[59,67] exit:data[59,67] exit:chunk-text[59,67] exit:paragraph[59,68] end=68
```

## parses: tree

```
Root[0,68]
  children[0]: Paragraph[0,17]
    children[0]: Text[0,11] value="!http://a.b"
    children[1]: Text[11,16] value="&"
  children[1]: Paragraph[18,36]
    children[0]: Text[18,30] value="~~;~~www.a.b"
    children[1]: Text[30,35] value="&"
  children[2]: Paragraph[37,58]
    children[0]: LinkReference[37,42] name="one" value="one"
      children: Text[38,41] value="one"
    children[1]: Text[42,52] value="http://a.b"
    children[2]: Text[52,57] value="&"
  children[3]: Definition[59,68] name="one" value="one" url[66,67]
```

## prints {"mode":"beautify"}: code

```
!http://a.b&amp;

~~;~~www.a.b&amp;

[one]http://a.b&amp;

[one]: #
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
\![http://a.b](http://a.b)&amp;

~~;\~\~[www.a.b](http://www.a.b)&amp;

[one][][http://a.b](http://a.b)&amp;

[one]: #
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
\![http://a.b](http://a.b)&amp;

~~;\~\~[www.a.b](http://www.a.b)&amp;

[one][][http://a.b](http://a.b)&amp;

[one]: #
```

## prints {"mode":"copy"}: code

```
!http://a.b&amp;

~~;~~www.a.b&amp;

[one]http://a.b&amp;

[one]: #

```
