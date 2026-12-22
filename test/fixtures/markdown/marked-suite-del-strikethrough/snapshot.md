## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:data[0,8] exit:data[0,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,18] enter:chunk-text[10,17] enter:data[10,17] exit:data[10,17] exit:chunk-text[10,17] exit:paragraph[10,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,27] enter:chunk-text[19,26] enter:data[19,26] exit:data[19,26] exit:chunk-text[19,26] exit:paragraph[19,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:paragraph[28,35] enter:chunk-text[28,34] enter:data[28,34] exit:data[28,34] exit:chunk-text[28,34] exit:paragraph[28,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:paragraph[36,50] enter:chunk-text[36,49] enter:data[36,49] exit:data[36,49] exit:chunk-text[36,49] exit:paragraph[36,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:paragraph[51,58] enter:chunk-text[51,57] enter:data[51,57] exit:data[51,57] exit:chunk-text[51,57] exit:paragraph[51,58] enter:line-ending-blank[58,59] exit:line-ending-blank[58,59] enter:paragraph[59,66] enter:chunk-text[59,65] enter:data[59,65] exit:data[59,65] exit:chunk-text[59,65] exit:paragraph[59,66] enter:line-ending-blank[66,67] exit:line-ending-blank[66,67] enter:paragraph[67,75] enter:chunk-text[67,74] enter:data[67,74] exit:data[67,74] exit:chunk-text[67,74] exit:paragraph[67,75] enter:line-ending-blank[75,76] exit:line-ending-blank[75,76] enter:paragraph[76,86] enter:chunk-text[76,85] enter:data[76,85] exit:data[76,85] exit:chunk-text[76,85] exit:paragraph[76,86] enter:line-ending-blank[86,87] exit:line-ending-blank[86,87] enter:code-fenced[87,98] enter:code-fenced-fence[87,98] enter:code-fenced-fence-sequence[87,90] exit:code-fenced-fence-sequence[87,90] enter:code-fenced-fence-info[90,97] exit:code-fenced-fence-info[90,97] exit:code-fenced-fence[87,98] exit:code-fenced[87,98] error[87,98]:unclosed-code-fence end=98
```

## parses: tree

```
Root[0,98]
  children[0]: Paragraph[0,9]
    children: Text[0,8] value="~~test~~"
  children[1]: Paragraph[10,18]
    children: Text[10,17] value="~~test~"
  children[2]: Paragraph[19,27]
    children: Text[19,26] value="~test~~"
  children[3]: Paragraph[28,35]
    children: Text[28,34] value="~test~"
  children[4]: Paragraph[36,50]
    children[0]: Text[36,42] value="~~test"
    children[1]: Text[42,43] value="\n"
    children[2]: Text[43,49] value="test~~"
  children[5]: Paragraph[51,58]
    children: Text[51,57] value="~~test"
  children[6]: Paragraph[59,66]
    children: Text[59,65] value="test~~"
  children[7]: Paragraph[67,75]
    children: Text[67,74] value="~1  a~2"
  children[8]: Paragraph[76,86]
    children: Text[76,85] value="~~1  a~~2"
  children[9]: Code[87,98] name="test~~~" lang[90,97]
```

## prints {"mode":"beautify"}: code

````
~~test~~

~~test~

~test~~

~test~

~~test
test~~

~~test

test~~

~1  a~2

~~1  a~~2

```test~~~
```
````

## prints {"mode":"copy"}: code

```
~~test~~

~~test~

~test~~

~test~

~~test
test~~

~~test

test~~

~1  a~2

~~1  a~~2

~~~test~~~

```
