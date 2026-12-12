## tokenizes: tokens

```
for[0,3] name[4,9] ([10,11] name[11,16] name[17,24]="of" name[25,27] name[28,30] )[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ForOfStatement[0,32] await
    left: VariableDeclaration[11,24] kind="using"
      declarations: VariableDeclarator[17,24]
        id: Identifier[17,24] name="of"
    right: Identifier[28,30] name="of"
    body: EmptyStatement[31,32]
```

## prints {"mode":"beautify"}: code

```
for await (using o\u0066 of of) ;
```

## prints {"mode":"minify"}: code

```
for await(using o\u0066 of of);
```

## prints {"mode":"copy"}: code

```
for await (using \u006ff of of);

```
