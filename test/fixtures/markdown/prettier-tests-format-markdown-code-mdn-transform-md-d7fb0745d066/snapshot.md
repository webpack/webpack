## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:code-fenced[1,262] enter:code-fenced-fence[1,8] enter:code-fenced-fence-sequence[1,4] exit:code-fenced-fence-sequence[1,4] enter:code-fenced-fence-info[4,7] exit:code-fenced-fence-info[4,7] exit:code-fenced-fence[1,8] enter:code-fenced-value[8,258] exit:code-fenced-value[8,258] enter:code-fenced-fence[258,262] enter:code-fenced-fence-sequence[258,261] exit:code-fenced-fence-sequence[258,261] exit:code-fenced-fence[258,262] exit:code-fenced[1,262] end=262
```

## parses: tree

```
Root[0,262]
  children: Code[1,262] name="css" value="\n#example-element:focus {\n  transform: rotate3d(1, 1, 1,      30deg) matrix3d(\n      1,\n      0,\n      0,\n                      0,\n      0,\n    1,\n      6,\n      0,\n      0,\n      0,\n      1,\n      0,\n      50,\n      100,\n      0,\n      1.1\n    );\n}\n" lang[4,7]
```

## prints {"mode":"beautify"}: code

````
```css

#example-element:focus {
  transform: rotate3d(1, 1, 1,      30deg) matrix3d(
      1,
      0,
      0,
                      0,
      0,
    1,
      6,
      0,
      0,
      0,
      1,
      0,
      50,
      100,
      0,
      1.1
    );
}
```
````

## prints {"mode":"copy"}: code

````

```css

#example-element:focus {
  transform: rotate3d(1, 1, 1,      30deg) matrix3d(
      1,
      0,
      0,
                      0,
      0,
    1,
      6,
      0,
      0,
      0,
      1,
      0,
      50,
      100,
      0,
      1.1
    );
}
```

````
