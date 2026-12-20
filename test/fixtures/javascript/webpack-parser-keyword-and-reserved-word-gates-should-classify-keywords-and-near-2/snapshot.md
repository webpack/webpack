## tokenizes: tokens

```
string[0,3|1,2]="x" in[4,6] name[7,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: BinaryExpression[0,8] operator="in"
      left: Literal[0,3] value="x" raw="'x'"
      right: Identifier[7,8] name="a"
```

## prints {"mode":"beautify"}: code

```
"x" in a;
```

## prints {"mode":"minify"}: code

```
"x"in a;
```

## prints {"mode":"copy"}: code

```
'x' in a;
```
