## tokenizes: tokens

```
enter:block-quote[0,29] enter:block-quote-prefix[3,5] exit:block-quote-prefix[3,5] enter:chunk-text[5,14] enter:data[5,14] exit:data[5,14] exit:chunk-text[5,14] enter:block-quote-prefix[15,16] exit:block-quote-prefix[15,16] enter:chunk-text[16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] enter:block-quote-prefix[18,19] exit:block-quote-prefix[18,19] enter:chunk-text[19,28] enter:data[19,28] exit:data[19,28] exit:chunk-text[19,28] exit:block-quote[0,29] enter:paragraph[29,33] enter:chunk-text[29,32] enter:data[29,32] exit:data[29,32] exit:chunk-text[29,32] exit:paragraph[29,33] enter:code-fenced[33,45] enter:code-fenced-fence[33,37] enter:code-fenced-fence-sequence[33,36] exit:code-fenced-fence-sequence[33,36] exit:code-fenced-fence[33,37] enter:code-fenced-value[37,41] exit:code-fenced-value[37,41] enter:code-fenced-fence[41,45] enter:code-fenced-fence-sequence[41,44] exit:code-fenced-fence-sequence[41,44] exit:code-fenced-fence[41,45] exit:code-fenced[33,45] enter:paragraph[45,49] enter:chunk-text[45,48] enter:data[45,48] exit:data[45,48] exit:chunk-text[45,48] exit:paragraph[45,49] end=49
```

## parses: tree

```
Root[0,49]
  children[0]: Blockquote[0,33]
    children: Blockquote[5,33]
      children: List[7,33] value=1 ordered
        children: ListItem[7,33] spread
          children[0]: Paragraph[11,15]
            children: Text[11,14] value="one"
          children[1]: Paragraph[25,33]
            children[0]: Text[25,28] value="two"
            children[1]: Text[28,29] value="\n"
            children[2]: Text[29,32] value="foo"
  children[1]: Code[33,45] value="bar\n"
  children[2]: Paragraph[45,49]
    children: Text[45,48] value="baz"
```

## prints {"mode":"beautify"}: code

````
> > 1. one
> >    
> >    two
> >    foo

```
bar
```

baz
````

## prints {"mode":"copy"}: code

````
   > > 1.  one
>>
>>     two
foo
```
bar
```
baz

````
