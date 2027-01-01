## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,30] colon[30,31] ident[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[0,32]
    declarations: Declaration[1,32] name="timeline-trigger-active-range" name[1,30] value[31,32]
      value: Ident[31,32] value="R"
```

## prints {"mode":"beautify"}: code

```
 {
  timeline-trigger-active-range: r;
}

```

## prints {"mode":"minify"}: code

```
{timeline-trigger-active-range:r}
```

## prints {"mode":"copy"}: code

```
{timeline-trigger-active-range:R
```
