## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:line-ending-blank[1,2] exit:line-ending-blank[1,2] enter:code-fenced[2,223] enter:code-fenced-fence[2,9] enter:code-fenced-fence-sequence[2,5] exit:code-fenced-fence-sequence[2,5] enter:code-fenced-fence-info[5,8] exit:code-fenced-fence-info[5,8] exit:code-fenced-fence[2,9] enter:code-fenced-value[9,219] exit:code-fenced-value[9,219] enter:code-fenced-fence[219,223] enter:code-fenced-fence-sequence[219,222] exit:code-fenced-fence-sequence[219,222] exit:code-fenced-fence[219,223] exit:code-fenced[2,223] end=223
```

## parses: tree

```
Root[0,223]
  children: Code[2,223] name="css" value="\np {\n  width: 300px;\n  border: 2px solid red;\n        padding: env(safe-area-inset-top, 50px) env(safe-area-inset-right, 50px) env(\n      safe-area-inset-bottom,\n  50px\n    ) env(SAFE-AREA-INSET-LEFT, 50px);\n}\n" lang[5,8]
```

## prints {"mode":"beautify"}: code

````
```css

p {
  width: 300px;
  border: 2px solid red;
        padding: env(safe-area-inset-top, 50px) env(safe-area-inset-right, 50px) env(
      safe-area-inset-bottom,
  50px
    ) env(SAFE-AREA-INSET-LEFT, 50px);
}
```
````

## prints {"mode":"copy"}: code

````


```css

p {
  width: 300px;
  border: 2px solid red;
        padding: env(safe-area-inset-top, 50px) env(safe-area-inset-right, 50px) env(
      safe-area-inset-bottom,
  50px
    ) env(SAFE-AREA-INSET-LEFT, 50px);
}
```

````
