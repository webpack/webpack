## tokenizes: tokens

```
enter:html-flow[0,5] exit:html-flow[0,5] enter:paragraph[5,9] enter:chunk-text[5,8] enter:emphasis[5,8] enter:attention-sequence[5,6] exit:attention-sequence[5,6] enter:chunk-text[6,7] enter:data[6,7] exit:data[6,7] exit:chunk-text[6,7] enter:attention-sequence[7,8] exit:attention-sequence[7,8] exit:emphasis[5,8] exit:chunk-text[5,8] exit:paragraph[5,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:html-flow[10,21] exit:html-flow[10,21] enter:paragraph[21,25] enter:chunk-text[21,24] enter:emphasis[21,24] enter:attention-sequence[21,22] exit:attention-sequence[21,22] enter:chunk-text[22,23] enter:data[22,23] exit:data[22,23] exit:chunk-text[22,23] enter:attention-sequence[23,24] exit:attention-sequence[23,24] exit:emphasis[21,24] exit:chunk-text[21,24] exit:paragraph[21,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:html-flow[26,35] exit:html-flow[26,35] enter:paragraph[35,39] enter:chunk-text[35,38] enter:emphasis[35,38] enter:attention-sequence[35,36] exit:attention-sequence[35,36] enter:chunk-text[36,37] enter:data[36,37] exit:data[36,37] exit:chunk-text[36,37] enter:attention-sequence[37,38] exit:attention-sequence[37,38] exit:emphasis[35,38] exit:chunk-text[35,38] exit:paragraph[35,39] end=39
```

## parses: tree

```
Root[0,39]
  children[0]: Html[0,5] value="<!a>\n"
  children[1]: Paragraph[5,9]
    children: Emphasis[5,8]
      children: Text[6,7] value="x"
  children[2]: Html[10,21] value="<!-- a -->\n"
  children[3]: Paragraph[21,25]
    children: Emphasis[21,24]
      children: Text[22,23] value="y"
  children[4]: Html[26,35] value="<?a\n\nb?>\n"
  children[5]: Paragraph[35,39]
    children: Emphasis[35,38]
      children: Text[36,37] value="z"
```

## prints {"mode":"beautify"}: code

```
<!a>

*x*

<!-- a -->

*y*

<?a

b?>

*z*

```

## prints {"mode":"copy"}: code

```
<!a>
*x*

<!-- a -->
*y*

<?a

b?>
*z*

```
