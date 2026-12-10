## tokenizes: tokens

```
comment[0,8|2,6|0,2]/* ([9,10] string[10,14|11,13]="\u0001" )[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="script"
  body: ExpressionStatement[9,15]
    expression: Literal[10,14] value="\u0001" raw="'\\1'"
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:11)
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
/*! a */
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
/*! a */
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
/*! a */
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
/*! a */
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
/*! a */
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
/*! a */
```
