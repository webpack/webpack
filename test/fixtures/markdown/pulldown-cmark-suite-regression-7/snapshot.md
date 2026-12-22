## tokenizes: tokens

```
enter:html-flow[0,46] exit:html-flow[0,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:paragraph[47,86] enter:chunk-text[47,85] enter:data[47,85] exit:data[47,85] exit:chunk-text[47,85] exit:paragraph[47,86] enter:line-ending-blank[86,87] exit:line-ending-blank[86,87] enter:html-flow[87,98] exit:html-flow[87,98] end=98
```

## parses: tree

```
Root[0,98]
  children[0]: Html[0,46] value="<details><summary>Testing 1..2..3..</summary>\n"
  children[1]: Paragraph[47,86]
    children: Text[47,85] value="This is a test of the details element."
  children[2]: Html[87,98] value="</details>\n"
```

## prints {"mode":"beautify"}: code

```
<details><summary>Testing 1..2..3..</summary>

This is a test of the details element.

</details>

```
