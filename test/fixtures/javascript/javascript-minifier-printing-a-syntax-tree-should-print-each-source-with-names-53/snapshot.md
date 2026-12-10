## tokenizes: tokens

```
comment[0,8|2,6|0,2]/* ([9,10] string[10,14|11,13]="\u0001" )[14,15] ;[15,16] function[17,25] name[26,27] ([27,28] )[28,29] {[30,31] comment[32,40|34,38|32,34]/* ;[41,42] ([43,44] string[44,48|45,47]="\u0001" )[48,49] }[50,51] comment[52,58|54,58|52,54]// ([59,60] string[60,64|61,63]="\u0001" )[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="script"
  body[0]: ExpressionStatement[9,16]
    expression: Literal[10,14] value="\u0001" raw="'\\1'"
  body[1]: FunctionDeclaration[17,51]
    id: Identifier[26,27] name="f"
    body: BlockStatement[30,51]
      body[0]: EmptyStatement[41,42]
      body[1]: ExpressionStatement[43,49]
        expression: Literal[44,48] value="\u0001" raw="'\\1'"
  body[2]: ExpressionStatement[59,65]
    expression: Literal[60,64] value="\u0001" raw="'\\1'"
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:11)
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
/*! a */function f(){/*! b */}//! c;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
/*! a */function f(){/*! b */}//! c;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
/*! a */function f(){/*! b */}//! c;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
/*! a */function f(){/*! b */}//! c;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
/*! a */function f(){/*! b */}//! c;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
/*! a */function f(){/*! b */}//! c;
```
