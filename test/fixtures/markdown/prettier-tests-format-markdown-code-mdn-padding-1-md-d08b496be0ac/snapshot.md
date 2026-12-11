## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:line-ending-blank[1,2] exit:line-ending-blank[1,2] enter:code-fenced[2,191] enter:code-fenced-fence[2,9] enter:code-fenced-fence-sequence[2,5] exit:code-fenced-fence-sequence[2,5] enter:code-fenced-fence-info[5,8] exit:code-fenced-fence-info[5,8] exit:code-fenced-fence[2,9] enter:code-fenced-value[9,187] exit:code-fenced-value[9,187] enter:code-fenced-fence[187,191] enter:code-fenced-fence-sequence[187,190] exit:code-fenced-fence-sequence[187,190] exit:code-fenced-fence[187,191] exit:code-fenced[2,191] end=191
```

## parses: tree

```
Root[0,191]
  children: Code[2,191] name="css" value="\nbody {\npadding: env(safe-area-inset-top, 20px) env(safe-area-inset-right, 20px) env(\n      safe-area-inset-bottom,\n                20px\n    ) env(safe-area-inset-left, 20px);\n}\n" lang[5,8]
```

## prints {"mode":"beautify"}: code

````
```css

body {
padding: env(safe-area-inset-top, 20px) env(safe-area-inset-right, 20px) env(
      safe-area-inset-bottom,
                20px
    ) env(safe-area-inset-left, 20px);
}
```
````

## prints {"mode":"copy"}: code

````


```css

body {
padding: env(safe-area-inset-top, 20px) env(safe-area-inset-right, 20px) env(
      safe-area-inset-bottom,
                20px
    ) env(safe-area-inset-left, 20px);
}
```

````
