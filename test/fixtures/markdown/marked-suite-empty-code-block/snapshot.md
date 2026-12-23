## tokenizes: tokens

```
enter:code-fenced[0,8] enter:code-fenced-fence[0,4] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,4] enter:code-fenced-fence[4,8] enter:code-fenced-fence-sequence[4,7] exit:code-fenced-fence-sequence[4,7] exit:code-fenced-fence[4,8] exit:code-fenced[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,13] enter:chunk-text[9,12] enter:data[9,12] exit:data[9,12] exit:chunk-text[9,12] exit:paragraph[9,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:code-fenced[14,25] enter:code-fenced-fence[14,20] enter:code-fenced-fence-sequence[14,18] exit:code-fenced-fence-sequence[14,18] enter:code-fenced-fence-info[18,19] exit:code-fenced-fence-info[18,19] exit:code-fenced-fence[14,20] enter:code-fenced-fence[20,25] enter:code-fenced-fence-sequence[20,24] exit:code-fenced-fence-sequence[20,24] exit:code-fenced-fence[20,25] exit:code-fenced[14,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,30] enter:chunk-text[26,29] enter:data[26,29] exit:data[26,29] exit:chunk-text[26,29] exit:paragraph[26,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:code-fenced[31,41] enter:code-fenced-fence[31,35] enter:code-fenced-fence-sequence[31,34] exit:code-fenced-fence-sequence[31,34] exit:code-fenced-fence[31,35] enter:code-fenced-value[35,37] exit:code-fenced-value[35,37] enter:code-fenced-fence[37,41] enter:code-fenced-fence-sequence[37,40] exit:code-fenced-fence-sequence[37,40] exit:code-fenced-fence[37,41] exit:code-fenced[31,41] enter:line-ending-blank[41,42] exit:line-ending-blank[41,42] enter:paragraph[42,46] enter:chunk-text[42,45] enter:data[42,45] exit:data[42,45] exit:chunk-text[42,45] exit:paragraph[42,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:code-fenced[47,51] enter:code-fenced-fence[47,51] enter:code-fenced-fence-sequence[47,50] exit:code-fenced-fence-sequence[47,50] exit:code-fenced-fence[47,51] exit:code-fenced[47,51] error[47,51]:unclosed-code-fence end=51
```

## parses: tree

```
Root[0,51]
  children[0]: Code[0,8]
  children[1]: Paragraph[9,13]
    children: Text[9,12] value="sep"
  children[2]: Code[14,25] name=";" lang[18,19]
  children[3]: Paragraph[26,30]
    children: Text[26,29] value="sep"
  children[4]: Code[31,41] value="x\n"
  children[5]: Paragraph[42,46]
    children: Text[42,45] value="sep"
  children[6]: Code[47,51]
```

## prints {"mode":"beautify"}: code

````
```
```

sep

```;
```

sep

```
x
```

sep

```
```
````

## prints {"mode":"copy"}: code

`````
```
```

sep

````;
````

sep

```
x
```

sep

```

`````
