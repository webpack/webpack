## tokenizes: tokens

```
enter:block-quote[0,4] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:block-quote[0,4] enter:code-fenced[4,8] enter:code-fenced-fence[4,8] enter:code-fenced-fence-sequence[4,7] exit:code-fenced-fence-sequence[4,7] enter:code-fenced-fence-info[7,8] exit:code-fenced-fence-info[7,8] exit:code-fenced-fence[4,8] exit:code-fenced[4,8] error[4,8]:unclosed-code-fence end=8
```

## parses: tree

```
Root[0,8]
  children[0]: Blockquote[0,4]
    children: Paragraph[2,4]
      children: Text[2,3] value="a"
  children[1]: Code[4,8] name="b" lang[7,8]
```

## prints {"mode":"beautify"}: code

````
> a

```b
```
````

## prints {"mode":"copy"}: code

````
> a
```b
````
