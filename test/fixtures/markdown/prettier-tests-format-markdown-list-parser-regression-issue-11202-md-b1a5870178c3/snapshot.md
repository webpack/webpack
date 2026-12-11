## tokenizes: tokens

```
enter:code-fenced[0,64] enter:code-fenced-fence[0,12] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,11] exit:code-fenced-fence-info[3,11] exit:code-fenced-fence[0,12] enter:code-fenced-value[12,60] exit:code-fenced-value[12,60] enter:code-fenced-fence[60,64] enter:code-fenced-fence-sequence[60,63] exit:code-fenced-fence-sequence[60,63] exit:code-fenced-fence[60,64] exit:code-fenced[0,64] enter:line-ending-blank[64,65] exit:line-ending-blank[64,65] end=65
```

## parses: tree

```
Root[0,65]
  children: Code[0,64] name="markdown" value="<!-- comment -->\n<!-- another comment -->\n-\n-\n-\n" lang[3,11]
```

## prints {"mode":"beautify"}: code

````
```markdown
<!-- comment -->
<!-- another comment -->
-
-
-
```
````

## prints {"mode":"copy"}: code

````
```markdown
<!-- comment -->
<!-- another comment -->
-
-
-
```


````
