## tokenizes: tokens

```
enter:code-fenced[0,13] enter:code-fenced-fence[0,4] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,4] enter:code-fenced-value[4,8] exit:code-fenced-value[4,8] enter:code-fenced-fence[8,13] enter:code-fenced-fence-sequence[8,12] exit:code-fenced-fence-sequence[8,12] exit:code-fenced-fence[8,13] exit:code-fenced[0,13] enter:paragraph[13,17] enter:chunk-text[13,16] enter:data[13,16] exit:data[13,16] exit:chunk-text[13,16] exit:paragraph[13,17] end=17
```

## parses: tree

```
Root[0,17]
  children[0]: Code[0,13] value="foo\n"
  children[1]: Paragraph[13,17]
    children: Text[13,16] value="bar"
```

## prints {"mode":"beautify"}: code

````
```
foo
```

bar
````

## prints {"mode":"copy"}: code

````
```
foo
```	
bar

````
