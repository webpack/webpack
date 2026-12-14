## tokenizes: tokens

```
enter:code-fenced[0,16] enter:code-fenced-fence[0,4] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,4] enter:code-fenced-value[4,12] exit:code-fenced-value[4,12] enter:code-fenced-fence[12,16] enter:code-fenced-fence-sequence[12,15] exit:code-fenced-fence-sequence[12,15] exit:code-fenced-fence[12,16] exit:code-fenced[0,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:code-fenced[17,34] enter:code-fenced-fence[17,21] enter:code-fenced-fence-sequence[17,20] exit:code-fenced-fence-sequence[17,20] exit:code-fenced-fence[17,21] enter:code-fenced-value[21,29] exit:code-fenced-value[21,29] enter:code-fenced-fence[29,34] enter:code-fenced-fence-sequence[29,32] exit:code-fenced-fence-sequence[29,32] exit:code-fenced-fence[29,34] exit:code-fenced[17,34] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:code-fenced[35,55] enter:code-fenced-fence[35,40] enter:code-fenced-fence-sequence[35,38] exit:code-fenced-fence-sequence[35,38] exit:code-fenced-fence[35,40] enter:code-fenced-value[40,50] exit:code-fenced-value[40,50] enter:code-fenced-fence[50,55] enter:code-fenced-fence-sequence[50,53] exit:code-fenced-fence-sequence[50,53] exit:code-fenced-fence[50,55] exit:code-fenced[35,55] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:code-fenced[56,82] enter:code-fenced-fence[56,66] enter:code-fenced-fence-sequence[56,60] exit:code-fenced-fence-sequence[56,60] enter:code-fenced-fence-info[60,64] exit:code-fenced-fence-info[60,64] exit:code-fenced-fence[56,66] enter:code-fenced-value[66,76] exit:code-fenced-value[66,76] enter:code-fenced-fence[76,82] enter:code-fenced-fence-sequence[76,80] exit:code-fenced-fence-sequence[76,80] exit:code-fenced-fence[76,82] exit:code-fenced[56,82] end=82
```

## parses: tree

````
Root[0,82]
  children[0]: Code[0,16] value="aaa\n```\n"
  children[1]: Code[17,34] value="aaa\r```\r"
  children[2]: Code[35,55] value="aaa\r\n```\r\n"
  children[3]: Code[56,82] name="a`b" value="aaa\r\n~~~\r\n" lang[61,64]
````

## prints {"mode":"beautify"}: code

`````
"````\naaa\n```\n````\n\n````\naaa\r```\r\n````\n\n````\naaa\r\n```\r\n````\n\n~~~~a`b\naaa\r\n~~~\r\n~~~~"
`````

## prints {"mode":"copy"}: code

````
"~~~\naaa\n```\n~~~\n\n~~~\raaa\r```\r~~~\r\n\n~~~\r\naaa\r\n```\r\n~~~\r\n\n~~~~ a`b\r\naaa\r\n~~~\r\n~~~~\r\n"
````
