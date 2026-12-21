## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* name[14,17] ([17,18] )[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[14,20]
    expression: CallExpression[14,19]
      callee: Identifier[14,17] name="run"
```

## prints {"mode":"beautify"}: code

```
run();
```

## prints {"mode":"copy"}: code

```
/* comment */ run();
```

## prints {"format":{"comments":"["},"print":"jsMinify","minimizer":{"asset":"commented.js","extractComments":false}}: code

```
throws: Invalid regular expression: /[/: Unterminated character class
```

## prints {"print":"jsMinify","minimizer":{"asset":"commented.js","extractComments":{"condition":"["}}}: code

```
throws: Invalid regular expression: /[/: Unterminated character class
```
