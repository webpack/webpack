## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:code-fenced[1,328] enter:code-fenced-fence[1,8] enter:code-fenced-fence-sequence[1,4] exit:code-fenced-fence-sequence[1,4] enter:code-fenced-fence-info[4,7] exit:code-fenced-fence-info[4,7] exit:code-fenced-fence[1,8] enter:code-fenced-value[8,324] exit:code-fenced-value[8,324] enter:code-fenced-fence[324,328] enter:code-fenced-fence-sequence[324,327] exit:code-fenced-fence-sequence[324,327] exit:code-fenced-fence[324,328] exit:code-fenced[1,328] end=328
```

## parses: tree

```
Root[0,328]
  children: Code[1,328] name="css" value="\n\n.multi-bg-example {\n  width: 100%;  height: 400px;\n  background-image: url(firefox.png),       url(bubbles.png), linear-gradient(to right, rgb(30\n          75 115 / 100%), rgb(255 255 255 / 0%));\n    background-repeat: no-repeat, no-repeat, no-repeat;\nbackground-position:\n    bottom right,\n    left,\n    right;\n}\n" lang[4,7]
```

## prints {"mode":"beautify"}: code

````
```css


.multi-bg-example {
  width: 100%;  height: 400px;
  background-image: url(firefox.png),       url(bubbles.png), linear-gradient(to right, rgb(30
          75 115 / 100%), rgb(255 255 255 / 0%));
    background-repeat: no-repeat, no-repeat, no-repeat;
background-position:
    bottom right,
    left,
    right;
}
```
````

## prints {"mode":"copy"}: code

````

```css


.multi-bg-example {
  width: 100%;  height: 400px;
  background-image: url(firefox.png),       url(bubbles.png), linear-gradient(to right, rgb(30
          75 115 / 100%), rgb(255 255 255 / 0%));
    background-repeat: no-repeat, no-repeat, no-repeat;
background-position:
    bottom right,
    left,
    right;
}
```

````
