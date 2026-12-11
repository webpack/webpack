## tokenizes: tokens

```
for[0,3] ([4,5] name[8,13] ;[13,14] name[17,23] =[24,25] name[26,35] ([35,36] )[36,37] ;[37,38] )[38,39] ;[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ForStatement[0,40]
    init: Identifier[8,13] name="using"
    test: AssignmentExpression[17,37] operator="="
      left: Identifier[17,23] name="reader"
      right: CallExpression[26,37]
        callee: Identifier[26,35] name="getReader"
    body: EmptyStatement[39,40]
```

## prints {"mode":"beautify"}: code

```
for (using; reader = getReader();) ;
```

## prints {"mode":"minify"}: code

```
for(using;reader=getReader(););
```

## prints {"mode":"copy"}: code

```
for (
  using;
  reader = getReader(););

```
