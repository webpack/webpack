## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:code-fenced[1,259] enter:code-fenced-fence[1,8] enter:code-fenced-fence-sequence[1,4] exit:code-fenced-fence-sequence[1,4] enter:code-fenced-fence-info[4,7] exit:code-fenced-fence-info[4,7] exit:code-fenced-fence[1,8] enter:code-fenced-value[8,255] exit:code-fenced-value[8,255] enter:code-fenced-fence[255,259] enter:code-fenced-fence-sequence[255,258] exit:code-fenced-fence-sequence[255,258] exit:code-fenced-fence[255,259] exit:code-fenced[1,259] end=259
```

## parses: tree

```
Root[0,259]
  children: Code[1,259] name="css" value="\nimg {\n  filter: drop-shadow(2px 2px 0 hsl(300deg 100% 50%)) drop-shadow(\n      -2px -2px 0 hsl(210deg 100% 50%) ) drop-shadow(2px 2px 0 hsl(120deg 100% 50%)) drop-shadow(\n      -2px -2px 0 hsl(30deg 100% 50%)\n    );\n}\nimg + img {\nfilter: none;\n}\n" lang[4,7]
```

## prints {"mode":"beautify"}: code

````
```css

img {
  filter: drop-shadow(2px 2px 0 hsl(300deg 100% 50%)) drop-shadow(
      -2px -2px 0 hsl(210deg 100% 50%) ) drop-shadow(2px 2px 0 hsl(120deg 100% 50%)) drop-shadow(
      -2px -2px 0 hsl(30deg 100% 50%)
    );
}
img + img {
filter: none;
}
```
````

## prints {"mode":"copy"}: code

````

```css

img {
  filter: drop-shadow(2px 2px 0 hsl(300deg 100% 50%)) drop-shadow(
      -2px -2px 0 hsl(210deg 100% 50%) ) drop-shadow(2px 2px 0 hsl(120deg 100% 50%)) drop-shadow(
      -2px -2px 0 hsl(30deg 100% 50%)
    );
}
img + img {
filter: none;
}
```

````
