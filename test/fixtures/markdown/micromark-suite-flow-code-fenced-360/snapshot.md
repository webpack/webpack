## tokenizes: tokens

```
enter:block-quote[0,7] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] exit:block-quote[0,7] enter:code-fenced[7,10] enter:code-fenced-fence[7,10] enter:code-fenced-fence-sequence[7,10] exit:code-fenced-fence-sequence[7,10] exit:code-fenced-fence[7,10] exit:code-fenced[7,10] error[7,10]:unclosed-code-fence end=10
```

## parses: tree

```
Root[0,10]
  children[0]: Blockquote[0,7]
    children: Code[2,7] name="a" lang[5,6]
  children[1]: Code[7,10]
```

## prints {"mode":"beautify"}: code

````
> ```a
> ```

```
```
````

## prints {"mode":"copy"}: code

````
> ```a
```
````
