## tokenizes: tokens

```
name[0,1] =[2,3] name[4,13] ;[13,14] name[15,24] =[25,26] num[27,28] ;[28,29] for[30,33] ([34,35] name[35,44] in[45,47] name[48,49] )[49,50] ;[50,51] name[52,61] ++/--[61,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: Identifier[4,13] name="undefined"
  body[1]: ExpressionStatement[15,29]
    expression: AssignmentExpression[15,28] operator="="
      left: Identifier[15,24] name="undefined"
      right: Literal[27,28] value=1 raw="1"
  body[2]: ForInStatement[30,51]
    left: Identifier[35,44] name="undefined"
    right: Identifier[48,49] name="o"
    body: EmptyStatement[50,51]
  body[3]: ExpressionStatement[52,63]
    expression: UpdateExpression[52,63] operator="++"
      argument: Identifier[52,61] name="undefined"
```

## prints {"mode":"beautify"}: code

```
x = undefined;
undefined = 1;
for (undefined in o) ;
undefined++;
```

## prints {"mode":"minify"}: code

```
x=undefined;undefined=1;for(undefined in o);undefined++;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=undefined,undefined=1;for(undefined in o);undefined++;
```

## prints {"mode":"copy"}: code

```
x = undefined; undefined = 1; for (undefined in o); undefined++
```
