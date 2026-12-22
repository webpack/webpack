## tokenizes: tokens

```
enter:paragraph[0,33] enter:chunk-text[0,32] enter:data[0,32] exit:data[0,32] exit:chunk-text[0,32] exit:paragraph[0,33] enter:html-flow[33,54] exit:html-flow[33,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] enter:paragraph[55,92] enter:chunk-text[55,91] enter:data[55,91] exit:data[55,91] exit:chunk-text[55,91] exit:paragraph[55,92] enter:html-flow[92,112] exit:html-flow[92,112] enter:line-ending-blank[112,113] exit:line-ending-blank[112,113] enter:paragraph[113,155] enter:chunk-text[113,154] enter:data[113,154] exit:data[113,154] exit:chunk-text[113,154] exit:paragraph[113,155] enter:html-flow[155,172] exit:html-flow[155,172] enter:line-ending-blank[172,173] exit:line-ending-blank[172,173] enter:paragraph[173,204] enter:chunk-text[173,203] enter:data[173,203] exit:data[173,203] exit:chunk-text[173,203] exit:paragraph[173,204] enter:html-flow[204,220] exit:html-flow[204,220] enter:line-ending-blank[220,221] exit:line-ending-blank[220,221] enter:paragraph[221,244] enter:chunk-text[221,243] enter:data[221,243] exit:data[221,243] exit:chunk-text[221,243] exit:paragraph[221,244] enter:html-flow[244,260] exit:html-flow[244,260] enter:line-ending-blank[260,261] exit:line-ending-blank[260,261] enter:block-quote[261,307] enter:block-quote-prefix[261,263] exit:block-quote-prefix[261,263] enter:chunk-text[263,288] enter:data[263,288] exit:data[263,288] exit:chunk-text[263,288] enter:block-quote-prefix[289,291] exit:block-quote-prefix[289,291] enter:chunk-text[291,297] enter:data[291,297] exit:data[291,297] exit:chunk-text[291,297] enter:block-quote-prefix[298,300] exit:block-quote-prefix[298,300] enter:chunk-text[300,306] enter:data[300,306] exit:data[300,306] exit:chunk-text[300,306] exit:block-quote[261,307] end=307
```

## parses: tree

```
Root[0,307]
  children[0]: Paragraph[0,33]
    children: Text[0,32] value="Paragraph before an indented div"
  children[1]: Html[33,54] value="  <div>\n*raw*\n</div>\n"
  children[2]: Paragraph[55,92]
    children: Text[55,91] value="Paragraph before an indented comment"
  children[3]: Html[92,112] value="   <!-- comment -->\n"
  children[4]: Paragraph[113,155]
    children: Text[113,154] value="Paragraph before a processing instruction"
  children[5]: Html[155,172] value="<?php echo 1; ?>\n"
  children[6]: Paragraph[173,204]
    children: Text[173,203] value="Paragraph before a declaration"
  children[7]: Html[204,220] value="<!DOCTYPE html>\n"
  children[8]: Paragraph[221,244]
    children: Text[221,243] value="Paragraph before CDATA"
  children[9]: Html[244,260] value="<![CDATA[ x ]]>\n"
  children[10]: Blockquote[261,307]
    children[0]: Paragraph[263,289]
      children: Text[263,288] value="Paragraph in a blockquote"
    children[1]: Html[291,307] value=" <div>\n</div>\n"
```

## prints {"mode":"beautify"}: code

```
Paragraph before an indented div

  <div>
*raw*
</div>

Paragraph before an indented comment

   <!-- comment -->

Paragraph before a processing instruction

<?php echo 1; ?>

Paragraph before a declaration

<!DOCTYPE html>

Paragraph before CDATA

<![CDATA[ x ]]>

> Paragraph in a blockquote
>
>  <div>
> </div>

```

## prints {"mode":"copy"}: code

```
Paragraph before an indented div
  <div>
*raw*
</div>

Paragraph before an indented comment
   <!-- comment -->

Paragraph before a processing instruction
<?php echo 1; ?>

Paragraph before a declaration
<!DOCTYPE html>

Paragraph before CDATA
<![CDATA[ x ]]>

> Paragraph in a blockquote
>  <div>
> </div>

```
