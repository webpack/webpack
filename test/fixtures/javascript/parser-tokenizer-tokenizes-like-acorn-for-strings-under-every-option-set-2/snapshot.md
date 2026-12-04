## tokenizes: tokens

```
string[0,27|1,26]="AAA😀" end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27] directive="\\x41\\u0041\\u{41}\\u{1F600}"
    expression: Literal[0,27] value="AAA😀" raw="'\\x41\\u0041\\u{41}\\u{1F600}'"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
'\x41\u0041\u{41}\u{1F600}';
```
