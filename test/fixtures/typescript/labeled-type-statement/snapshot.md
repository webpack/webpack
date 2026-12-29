## blanks: code

```
label: ;                 

```

## tokenizes: tokens

```
name[0,5] :[5,6] ;[7,8] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: LabeledStatement[0,8]
    label: Identifier[0,5] name="label"
    body: EmptyStatement[7,8]
```

## prints {"mode":"beautify"}: code

```
label: ;
```

## prints {"mode":"minify"}: code

```
label:;
```

## prints {"mode":"copy"}: code

```
label: ;                 

```
