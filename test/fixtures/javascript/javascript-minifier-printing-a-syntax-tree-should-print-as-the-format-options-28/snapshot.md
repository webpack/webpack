## tokenizes: tokens

```
name[0,1] =[2,3] string[4,134|5,133]="a\tb\tc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc " end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body: ExpressionStatement[0,134]
    expression: AssignmentExpression[0,134] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,134] value="a\tb\tc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc " raw="'a\\tb\\tc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc '"
```

## prints {"mode":"beautify"}: code

```
x =
  "a	b	c abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc ";
```

## prints {"mode":"minify"}: code

```
x="a	b	c abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc ";
```

## prints {"mode":"copy"}: code

```
x = 'a\tb\tc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc abc '
```
