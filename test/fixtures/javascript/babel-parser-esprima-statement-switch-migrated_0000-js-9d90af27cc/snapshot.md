## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] }[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: SwitchStatement[0,13]
    discriminant: Identifier[8,9] name="x"
```

## prints {"mode":"beautify"}: code

```
switch (x) {}
```

## prints {"mode":"minify"}: code

```
switch(x){}
```

## prints {"mode":"copy"}: code

```
switch (x) {}

```
