## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] exit:paragraph[0,4] enter:code-fenced[4,7] enter:code-fenced-fence[4,7] enter:code-fenced-fence-sequence[4,7] exit:code-fenced-fence-sequence[4,7] exit:code-fenced-fence[4,7] exit:code-fenced[4,7] error[4,7]:unclosed-code-fence end=7
```

## parses: tree

```
Root[0,7]
  children[0]: Paragraph[0,4]
    children: Text[0,3] value="foo"
  children[1]: Code[4,7]
```

## prints {"mode":"beautify"}: code

````
foo

```
```
````

## prints {"mode":"copy"}: code

````
foo
```
````
