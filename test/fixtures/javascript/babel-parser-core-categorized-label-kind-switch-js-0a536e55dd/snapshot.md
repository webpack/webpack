## tokenizes: tokens

```
{[0,1] name[4,5] :[5,6] switch[7,13] ([14,15] name[15,16] )[16,17] {[18,19] }[22,23] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: BlockStatement[0,25]
    body: LabeledStatement[4,23]
      label: Identifier[4,5] name="a"
      body: SwitchStatement[7,23]
        discriminant: Identifier[15,16] name="i"
```

## prints {"mode":"beautify"}: code

```
{
  a: switch (i) {}
}
```

## prints {"mode":"minify"}: code

```
{a:switch(i){}}
```

## prints {"mode":"copy"}: code

```
{
  a: switch (i) {
  }
}
```
