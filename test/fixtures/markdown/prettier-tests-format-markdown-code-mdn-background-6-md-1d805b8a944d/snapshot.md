## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:code-fenced[1,416] enter:code-fenced-fence[1,8] enter:code-fenced-fence-sequence[1,4] exit:code-fenced-fence-sequence[1,4] enter:code-fenced-fence-info[4,7] exit:code-fenced-fence-info[4,7] exit:code-fenced-fence[1,8] enter:code-fenced-value[8,412] exit:code-fenced-value[8,412] enter:code-fenced-fence[412,416] enter:code-fenced-fence-sequence[412,415] exit:code-fenced-fence-sequence[412,415] exit:code-fenced-fence[412,416] exit:code-fenced[1,416] end=416
```

## parses: tree

```
Root[0,416]
  children: Code[1,416] name="css" value="\n\n\n.stacked-radial {\n  background:\n    radial-gradient(\n      circle at 50% 0,\n      rgb(255 0 0 / 50%),\n      rgb(255 0 0 / 0%) 70.71%\n    ),\n    radial-gradient(\n      circle at 6.7% 75%,\n      rgb(0 0 255 / 50%),\n      rgb(0 0 255 / 0%) 70.71%\n    ),\n    radial-gradient(\n        circle at 93.3% 75%,\n        rgb(0 255 0 / 50%),\n        rgb(0 255 0 / 0%) 70.71%\n      ) beige;\n  border-radius: 50%;\n}\n" lang[4,7]
```

## prints {"mode":"beautify"}: code

````
```css



.stacked-radial {
  background:
    radial-gradient(
      circle at 50% 0,
      rgb(255 0 0 / 50%),
      rgb(255 0 0 / 0%) 70.71%
    ),
    radial-gradient(
      circle at 6.7% 75%,
      rgb(0 0 255 / 50%),
      rgb(0 0 255 / 0%) 70.71%
    ),
    radial-gradient(
        circle at 93.3% 75%,
        rgb(0 255 0 / 50%),
        rgb(0 255 0 / 0%) 70.71%
      ) beige;
  border-radius: 50%;
}
```
````

## prints {"mode":"copy"}: code

````

```css



.stacked-radial {
  background:
    radial-gradient(
      circle at 50% 0,
      rgb(255 0 0 / 50%),
      rgb(255 0 0 / 0%) 70.71%
    ),
    radial-gradient(
      circle at 6.7% 75%,
      rgb(0 0 255 / 50%),
      rgb(0 0 255 / 0%) 70.71%
    ),
    radial-gradient(
        circle at 93.3% 75%,
        rgb(0 255 0 / 50%),
        rgb(0 255 0 / 0%) 70.71%
      ) beige;
  border-radius: 50%;
}
```

````
