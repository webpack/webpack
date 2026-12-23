## tokenizes: tokens

```
enter:paragraph[0,44] enter:chunk-text[0,43] enter:data[0,43] exit:data[0,43] exit:chunk-text[0,43] exit:paragraph[0,44] enter:block-quote[44,59] enter:block-quote-prefix[44,46] exit:block-quote-prefix[44,46] enter:chunk-text[46,58] enter:data[46,58] exit:data[46,58] exit:chunk-text[46,58] exit:block-quote[44,59] enter:line-ending-blank[59,60] exit:line-ending-blank[59,60] enter:paragraph[60,104] enter:chunk-text[60,103] enter:data[60,103] exit:data[60,103] exit:chunk-text[60,103] exit:paragraph[60,104] enter:block-quote[104,122] enter:block-quote-prefix[107,109] exit:block-quote-prefix[107,109] enter:chunk-text[109,121] enter:data[109,121] exit:data[109,121] exit:chunk-text[109,121] exit:block-quote[104,122] end=122
```

## parses: tree

```
Root[0,122]
  children[0]: Paragraph[0,44]
    children[0]: Text[1,10] value="abc | def"
    children[1]: Text[10,11] value="\n"
    children[2]: Text[12,21] value="--- | ---"
    children[3]: Text[21,22] value="\n"
    children[4]: Text[23,32] value="bar | foo"
    children[5]: Text[32,33] value="\n"
    children[6]: Text[34,43] value="baz | boo"
  children[1]: Blockquote[44,59]
    children: Paragraph[46,59]
      children: Text[46,58] value="a blockquote"
  children[2]: Paragraph[60,104]
    children[0]: Text[61,70] value="abc | def"
    children[1]: Text[70,71] value="\n"
    children[2]: Text[72,81] value="--- | ---"
    children[3]: Text[81,82] value="\n"
    children[4]: Text[83,92] value="bar | foo"
    children[5]: Text[92,93] value="\n"
    children[6]: Text[94,103] value="baz | boo"
  children[3]: Blockquote[104,122]
    children: Paragraph[109,122]
      children: Text[109,121] value="a blockquote"
```

## prints {"mode":"beautify"}: code

```
abc | def
--- | ---
bar | foo
baz | boo

> a blockquote

abc | def
--- | ---
bar | foo
baz | boo

> a blockquote
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| abc | def |
| --- | --- |
| bar | foo |
| baz | boo |

> a blockquote

| abc | def |
| --- | --- |
| bar | foo |
| baz | boo |

> a blockquote
```

## prints {"mode":"copy"}: code

```
 abc | def
 --- | ---
 bar | foo
 baz | boo
> a blockquote

 abc | def
 --- | ---
 bar | foo
 baz | boo
   > a blockquote

```
