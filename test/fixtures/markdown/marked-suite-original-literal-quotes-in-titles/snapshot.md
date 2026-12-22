## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:paragraph[1,14] enter:chunk-text[1,13] enter:data[1,5] exit:data[1,5] enter:data[5,10] exit:data[5,10] enter:data[10,13] exit:data[10,13] exit:chunk-text[1,13] exit:paragraph[1,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:paragraph[15,62] enter:chunk-text[15,61] enter:data[15,19] exit:data[15,19] enter:data[19,61] exit:data[19,61] exit:chunk-text[15,61] exit:paragraph[15,62] enter:line-ending-blank[62,63] exit:line-ending-blank[62,63] enter:line-ending-blank[63,64] exit:line-ending-blank[63,64] enter:paragraph[64,108] enter:chunk-text[64,107] enter:data[64,66] exit:data[64,66] enter:data[66,107] exit:data[66,107] exit:chunk-text[64,107] exit:paragraph[64,108] end=108
```

## parses: tree

```
Root[0,108]
  children[0]: Paragraph[1,14]
    children: Text[1,13] value="Foo [bar][]."
  children[1]: Paragraph[15,62]
    children: Text[15,61] value="Foo [bar](/url/ \"Title with \"quotes\" inside\")."
  children[2]: Paragraph[64,108]
    children: Text[66,107] value="[bar]: /url/ \"Title with \"quotes\" inside\""
```

## prints {"mode":"beautify"}: code

```
Foo [bar][].

Foo [bar](/url/ "Title with "quotes" inside").

[bar]: /url/ "Title with "quotes" inside"
```

## prints {"mode":"copy"}: code

```

Foo [bar][].

Foo [bar](/url/ "Title with "quotes" inside").


  [bar]: /url/ "Title with "quotes" inside"

```
