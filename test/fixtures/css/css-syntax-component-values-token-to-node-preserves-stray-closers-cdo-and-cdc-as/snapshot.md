## tokenizes: tokens

```
right-parenthesis[0,1] right-square-bracket[1,2] right-curly-bracket[2,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
warning[2,3]:unexpected-right-curly-bracket error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
RightParenthesis[0,1] value=")"
RightSquareBracket[1,2] value="]"
RightCurlyBracket[2,3] value="}"
```

## parses {"entry":"parseAListOfComponentValues"}: errors

```
warning[2,3]:unexpected-right-curly-bracket
```

## prints {"mode":"copy"}: code

```
)]}
```
