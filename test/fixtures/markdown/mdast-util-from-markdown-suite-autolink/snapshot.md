## tokenizes: tokens

```
enter:paragraph[0,34] enter:chunk-text[0,33] enter:data[0,12] exit:data[0,12] enter:autolink[12,32] enter:autolink-protocol[13,31] exit:autolink-protocol[13,31] exit:autolink[12,32] enter:data[32,33] exit:data[32,33] exit:chunk-text[0,33] exit:paragraph[0,34] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:paragraph[35,75] enter:chunk-text[35,74] enter:data[35,52] exit:data[35,52] enter:autolink[52,73] enter:autolink-email[53,72] exit:autolink-email[53,72] exit:autolink[52,73] enter:data[73,74] exit:data[73,74] exit:chunk-text[35,74] exit:paragraph[35,75] enter:line-ending-blank[75,76] exit:line-ending-blank[75,76] enter:paragraph[76,115] enter:chunk-text[76,114] enter:data[76,114] exit:data[76,114] exit:chunk-text[76,114] exit:paragraph[76,115] end=115
```

## parses: tree

```
Root[0,115]
  children[0]: Paragraph[0,34]
    children[0]: Text[0,12] value="An autolink "
    children[1]: Link[12,32] autolink url[13,31]
      children: Text[13,31] value="http://example.com"
    children[2]: Text[32,33] value="."
  children[1]: Paragraph[35,75]
    children[0]: Text[35,52] value="Another autolink "
    children[1]: Link[52,73] autolink email url[53,72]
      children: Text[53,72] value="alpha@bravo.charlie"
    children[2]: Text[73,74] value="."
  children[2]: Paragraph[76,115]
    children: Text[76,114] value="Not an autolink <alpha.bravo.charlie>."
```

## prints {"mode":"beautify"}: code

```
An autolink <http://example.com>.

Another autolink <alpha@bravo.charlie>.

Not an autolink <alpha.bravo.charlie>.
```

## prints {"mode":"copy"}: code

```
An autolink <http://example.com>.

Another autolink <alpha@bravo.charlie>.

Not an autolink <alpha.bravo.charlie>.

```
