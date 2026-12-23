## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:data[0,9] exit:data[0,9] exit:chunk-text[0,9] exit:paragraph[0,10] enter:line-ending-blank[10,13] exit:line-ending-blank[10,13] enter:paragraph[13,18] enter:chunk-text[13,17] enter:data[13,17] exit:data[13,17] exit:chunk-text[13,17] exit:paragraph[13,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:code-indented[19,47] exit:code-indented[19,47] enter:line-ending-blank[47,48] exit:line-ending-blank[47,48] enter:code-fenced[48,63] enter:code-fenced-fence[48,52] enter:code-fenced-fence-sequence[48,51] exit:code-fenced-fence-sequence[48,51] exit:code-fenced-fence[48,52] enter:code-fenced-value[52,59] exit:code-fenced-value[52,59] enter:code-fenced-fence[59,63] enter:code-fenced-fence-sequence[59,62] exit:code-fenced-fence-sequence[59,62] exit:code-fenced-fence[59,63] exit:code-fenced[48,63] end=63
```

## parses: tree

```
Root[0,63]
  children[0]: Paragraph[0,10]
    children: Text[0,9] value="paragraph"
  children[1]: Paragraph[13,18]
    children: Text[13,17] value="test"
  children[2]: Code[19,47] value="a\n  \nb\n\nc\n" indented
  children[3]: Code[48,63] value="a\n  \nb\n"
```

## prints {"mode":"beautify"}: code

````
paragraph

test

    a
      
    b

    c

```
a
  
b
```
````

## prints {"mode":"copy"}: code

````
paragraph
  
test

    a
      
    b
  
    c

```
a
  
b
```

````
