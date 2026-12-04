## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] default[13,20] :[20,21] name[22,23] ([23,24] )[24,25] ;[25,26] default[27,34] :[34,35] name[36,37] ([37,38] )[38,39] ;[39,40] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: SwitchStatement[0,42]
    discriminant: Identifier[8,9] name="x"
    cases[0]: SwitchCase[13,26]
      consequent: ExpressionStatement[22,26]
        expression: CallExpression[22,25]
          callee: Identifier[22,23] name="a"
    cases[1]: SwitchCase[27,40]
      consequent: ExpressionStatement[36,40]
        expression: CallExpression[36,39]
          callee: Identifier[36,37] name="b"
```

## parses: errors

```
warning[27,34]:multiple-defaults-in-switch
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Multiple default clauses (1:27)
```

## parses {"options":{"ecmaVersion":"latest","sourceType":"script","comments":false,"allowHashBang":false,"allowReturnOutsideFunction":false,"ranges":true}}: estree

```
throws: Multiple default clauses (1:27)
```
