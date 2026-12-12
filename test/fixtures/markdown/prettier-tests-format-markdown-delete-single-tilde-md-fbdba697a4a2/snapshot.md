## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,47] enter:chunk-text[7,46] enter:data[7,46] exit:data[7,46] exit:chunk-text[7,46] exit:paragraph[7,47] end=47
```

## parses: tree

```
Root[0,47]
  children[0]: Paragraph[0,6]
    children: Text[0,5] value="H~2~O"
  children[1]: Paragraph[7,47]
    children: Text[7,46] value="~~2~~ and ~1~ and ~~~3~~~ and ~~~~4~~~~"
```

## prints {"mode":"beautify"}: code

```
H~2~O

~~2~~ and ~1~ and ~~~3~~~ and ~~~~4~~~~
```

## prints {"mode":"copy"}: code

```
H~2~O

~~2~~ and ~1~ and ~~~3~~~ and ~~~~4~~~~

```
