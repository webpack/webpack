## tokenizes: tokens

```
string[0,3|1,2]="a" in[3,5] {[5,6] }[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: BinaryExpression[0,7] operator="in"
      left: Literal[0,3] value="a" raw="\"a\""
      right: ObjectExpression[5,7]
```

## prints {"mode":"beautify"}: code

```
"a" in {};
```

## prints {"mode":"minify"}: code

```
"a"in{};
```

## prints {"mode":"copy"}: code

```
"a"in{}
```
