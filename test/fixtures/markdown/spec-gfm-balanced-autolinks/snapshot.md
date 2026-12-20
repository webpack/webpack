## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:data[0,25] exit:data[0,25] exit:chunk-text[0,25] exit:paragraph[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,49] enter:chunk-text[27,48] enter:data[27,48] exit:data[27,48] exit:chunk-text[27,48] exit:paragraph[27,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:paragraph[50,78] enter:chunk-text[50,77] enter:data[50,77] exit:data[50,77] exit:chunk-text[50,77] exit:paragraph[50,78] enter:line-ending-blank[78,79] exit:line-ending-blank[78,79] enter:paragraph[79,107] enter:chunk-text[79,106] enter:data[79,106] exit:data[79,106] exit:chunk-text[79,106] exit:paragraph[79,107] end=107
```

## parses: tree

```
Root[0,107]
  children[0]: Paragraph[0,26]
    children: Text[0,25] value="https://example.com/a_(b)"
  children[1]: Paragraph[27,49]
    children: Text[27,48] value="www.example.com/a_(b)"
  children[2]: Paragraph[50,78]
    children: Text[50,77] value="https://example.com/a_(b))."
  children[3]: Paragraph[79,107]
    children: Text[79,106] value="https://example.com/a_((b))"
```

## prints {"mode":"beautify"}: code

```
https://example.com/a_(b)

www.example.com/a_(b)

https://example.com/a_(b)).

https://example.com/a_((b))
```

## prints {"mode":"copy"}: code

```
https://example.com/a_(b)

www.example.com/a_(b)

https://example.com/a_(b)).

https://example.com/a_((b))

```
