## tokenizes: tokens

```
{[0,1] ;[2,3] }[4,5] {[6,7] debugger[8,16] ;[16,17] }[18,19] {[20,21] name[22,23] :[23,24] name[25,26] ;[26,27] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: BlockStatement[0,5]
    body: EmptyStatement[2,3]
  body[1]: BlockStatement[6,19]
    body: DebuggerStatement[8,17]
  body[2]: BlockStatement[20,29]
    body: LabeledStatement[22,27]
      label: Identifier[22,23] name="l"
      body: ExpressionStatement[25,27]
        expression: Identifier[25,26] name="m"
```

## prints {"mode":"beautify"}: code

```
{}
{
  debugger;
}
{
  l: m;
}
```

## prints {"mode":"minify"}: code

```
{}{debugger}{l:m}
```

## prints {"mode":"copy"}: code

```
{ ; } { debugger; } { l: m; }
```
