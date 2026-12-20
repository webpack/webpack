## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:code-fenced[1,152] enter:code-fenced-fence[1,8] enter:code-fenced-fence-sequence[1,4] exit:code-fenced-fence-sequence[1,4] enter:code-fenced-fence-info[4,7] exit:code-fenced-fence-info[4,7] exit:code-fenced-fence[1,8] enter:code-fenced-value[8,148] exit:code-fenced-value[8,148] enter:code-fenced-fence[148,152] enter:code-fenced-fence-sequence[148,151] exit:code-fenced-fence-sequence[148,151] exit:code-fenced-fence[148,152] exit:code-fenced[1,152] end=152
```

## parses: tree

```
Root[0,152]
  children: Code[1,152] name="css" value="\n/* Multiple values */\nmask-image: image(url(mask.png), skyblue),                          linear-gradient(rgb(0 0 0 / 100%), transparent);\n" lang[4,7]
```

## prints {"mode":"beautify"}: code

````
```css

/* Multiple values */
mask-image: image(url(mask.png), skyblue),                          linear-gradient(rgb(0 0 0 / 100%), transparent);
```
````

## prints {"mode":"copy"}: code

````

```css

/* Multiple values */
mask-image: image(url(mask.png), skyblue),                          linear-gradient(rgb(0 0 0 / 100%), transparent);
```

````
