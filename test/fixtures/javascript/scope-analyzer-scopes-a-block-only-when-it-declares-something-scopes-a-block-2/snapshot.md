## tokenizes: tokens

```
{[0,1] name[2,7] :[7,8] name[9,10] ;[10,11] }[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: BlockStatement[0,13]
    body: LabeledStatement[2,11]
      label: Identifier[2,7] name="label"
      body: ExpressionStatement[9,11]
        expression: Identifier[9,10] name="x"
```

## prints {"mode":"beautify"}: code

```
{
  label: x;
}
```

## prints {"mode":"minify"}: code

```
{label:x}
```

## prints {"mode":"copy"}: code

```
{ label: x; }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 block BlockStatement@0
free: x 9#2
```
