## tokenizes: tokens

```
name[0,1] =[2,3] string[4,22|5,21]="é😀Ā" ;[22,23] name[24,25] =[26,27] regexp[28,41|29,39|40,41]=/é\u{1F600}/u end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,22] value="é😀Ā" raw="'é\\u{1F600}\\u0100'"
  body[1]: ExpressionStatement[24,41]
    expression: AssignmentExpression[24,41] operator="="
      left: Identifier[24,25] name="y"
      right: Literal[28,41] raw="/é\\u{1F600}/u"
```

## prints {"mode":"beautify"}: code

```
x = "é😀Ā";
y = /é\u{1F600}/u;
```

## prints {"mode":"minify"}: code

```
x="é😀Ā";y=/é\u{1F600}/u;
```

## prints {"mode":"minify","ecma":2015,"format":{"ascii_only":true}}: code

```
x="\xe9\u{1f600}\u0100";y=/\xe9\u{1F600}/u;
```

## prints {"mode":"copy"}: code

```
x = 'é\u{1F600}\u0100'; y = /é\u{1F600}/u
```
