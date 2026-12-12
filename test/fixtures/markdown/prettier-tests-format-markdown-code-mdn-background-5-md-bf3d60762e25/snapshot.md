## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:line-ending-blank[1,2] exit:line-ending-blank[1,2] enter:code-fenced[2,289] enter:code-fenced-fence[2,9] enter:code-fenced-fence-sequence[2,5] exit:code-fenced-fence-sequence[2,5] enter:code-fenced-fence-info[5,8] exit:code-fenced-fence-info[5,8] exit:code-fenced-fence[2,9] enter:code-fenced-value[9,285] exit:code-fenced-value[9,285] enter:code-fenced-fence[285,289] enter:code-fenced-fence-sequence[285,288] exit:code-fenced-fence-sequence[285,288] exit:code-fenced-fence[285,289] exit:code-fenced[2,289] end=289
```

## parses: tree

```
Root[0,289]
  children: Code[2,289] name="css" value="\n.stacked-linear {\n  background: linear-gradient(\n      217deg,\n      rgb(255 0 0 / 80%),\n      rgb(255 0 0 / 0%) 70.71%\n    ), linear-gradient(127deg, rgb(0 255 0 / 80%), rgb(0 255 0 / 0%) 70.71%),\n    linear-gradient(336deg, rgb(0 0 255 / 80%), rgb(0 0 255 / 0%) 70.71%);\n}\n" lang[5,8]
```

## prints {"mode":"beautify"}: code

````
```css

.stacked-linear {
  background: linear-gradient(
      217deg,
      rgb(255 0 0 / 80%),
      rgb(255 0 0 / 0%) 70.71%
    ), linear-gradient(127deg, rgb(0 255 0 / 80%), rgb(0 255 0 / 0%) 70.71%),
    linear-gradient(336deg, rgb(0 0 255 / 80%), rgb(0 0 255 / 0%) 70.71%);
}
```
````

## prints {"mode":"copy"}: code

````


```css

.stacked-linear {
  background: linear-gradient(
      217deg,
      rgb(255 0 0 / 80%),
      rgb(255 0 0 / 0%) 70.71%
    ), linear-gradient(127deg, rgb(0 255 0 / 80%), rgb(0 255 0 / 0%) 70.71%),
    linear-gradient(336deg, rgb(0 0 255 / 80%), rgb(0 0 255 / 0%) 70.71%);
}
```

````
