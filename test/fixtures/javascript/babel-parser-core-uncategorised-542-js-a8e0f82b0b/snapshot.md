## tokenizes: tokens

```
string[0,5|1,4]="foo" .[6,7] name[7,12] ([12,13] string[13,16|14,15]=" " )[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: CallExpression[0,17]
      callee: MemberExpression[0,12]
        object: Literal[0,5] value="foo" raw="\"foo\""
        property: Identifier[7,12] name="split"
      arguments: Literal[13,16] value=" " raw="\" \""
```

## prints {"mode":"beautify"}: code

```
"foo".split(" ");
```

## prints {"mode":"copy"}: code

```
"foo"
.split(" ")

```
