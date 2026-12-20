## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:code-fenced[1,147] enter:code-fenced-fence[1,8] enter:code-fenced-fence-sequence[1,4] exit:code-fenced-fence-sequence[1,4] enter:code-fenced-fence-info[4,7] exit:code-fenced-fence-info[4,7] exit:code-fenced-fence[1,8] enter:code-fenced-value[8,143] exit:code-fenced-value[8,143] enter:code-fenced-fence[143,147] enter:code-fenced-fence-sequence[143,146] exit:code-fenced-fence-sequence[143,146] exit:code-fenced-fence[143,147] exit:code-fenced[1,147] end=147
```

## parses: tree

```
Root[0,147]
  children: Code[1,147] name="css" value="\n\n\nbackground-image: linear-gradient(\n    to bottom,\n              rgb(255 255 0 / 50%),\n rgb(0 0 255 / 50%)\n  ), url(\"catfront.png\");\n" lang[4,7]
```

## prints {"mode":"beautify"}: code

````
```css



background-image: linear-gradient(
    to bottom,
              rgb(255 255 0 / 50%),
 rgb(0 0 255 / 50%)
  ), url("catfront.png");
```
````

## prints {"mode":"copy"}: code

````

```css



background-image: linear-gradient(
    to bottom,
              rgb(255 255 0 / 50%),
 rgb(0 0 255 / 50%)
  ), url("catfront.png");
```

````
