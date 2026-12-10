## tokenizes: tokens

```
comment[0,6|2,6|0,2]// comment[7,14|9,12|7,9]/* ([15,16] string[16,20|17,19]="\u0001" )[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="script"
  body: ExpressionStatement[15,21]
    expression: Literal[16,20] value="\u0001" raw="'\\1'"
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (2:10)
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
//! a;

```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
//! a;
/* b */
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
//! a;
/* b */
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
//! a;
/* b */
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
//! a;

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
//! a;

```
